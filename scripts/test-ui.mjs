// Run with React 18, react-dom 18 and playwright installed in an isolated test directory.
// No DSH host, user profile, network or model is used.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(process.env.DSH_TEST_DEPS ? path.resolve(process.env.DSH_TEST_DEPS, 'package.json') : import.meta.url)
const { chromium } = require('playwright')
const browser = await chromium.launch(process.env.DSH_TEST_BROWSER ? { executablePath: process.env.DSH_TEST_BROWSER } : {})
const output = process.env.DSH_TEST_OUTPUT
if (output) fs.mkdirSync(output, { recursive: true })
const page = await browser.newPage({ viewport: { width: 1320, height: 820 }, reducedMotion: 'reduce' })
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const errors = []
page.on('pageerror', (error) => errors.push(error.message))
page.on('console', (message) => {
  if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) errors.push(message.text().slice(0, 160))
})
page.setDefaultTimeout(4500)
const bots = [
  { id: 'lead', name: '老大', emoji: '👑', role: 'lead', modelLabel: '本地测试' },
  { id: 'writer', name: '文案', emoji: '✍️', role: 'member' },
  { id: 'research', name: '研究员', emoji: '🔎', role: 'member' },
]
const quota = { day: 'local', tokens: 16400, limit: 20000 }
const threads = [
  ['a', '整理本周的工作记录', 0, 'success'],
  ['b', '复核交付清单', 0, 'resume'],
  ['c', '准备周报', 0, 'review'],
  ['d', '整理访谈纪要', 1, 'question'],
  ['e', '调研同类产品的更新记录', 2, 'running'],
  ['f', '团队晨会', 0, 'idle', 'group'],
  ['g', '上个月的归档', 0, 'success', 'task', true],
].map(([id, title, n, status, kind = 'task', archived = false], i) => ({
  id, title, kind, archived, botId: bots[n].id, running: status === 'running', status,
  owners: kind === 'group' ? bots.map((bot) => bot.name) : [bots[n].name],
  emoji: kind === 'group' ? '☀️' : bots[n].emoji, updatedAt: Date.now() - (i + 1) * 1200000,
}))
const messages = { a: [{ kind: 'user', id: '1', seq: 1, text: '请整理周一到周五的记录。', time: Date.now() - 60000 }] }
let consentPaused = false, historic = false, desktopMode = 'auto', nativeApproval = false, failMode = false, desktopDisabled = false
const desktop = () => ({
  previous: historic, route: desktopDisabled ? 'disabled' : 'ptc', mode: desktopMode, model: 'deepseek-flash', recommended: true, systemInput: 'blocked', skill: true,
  report: { consentPaused, unconfirmed: historic, observations: 7, actions: 3, rechecked: 3, failed: 0, pending: 0, blocked: 1,
    screenshots: 1, unchanged: 0, expectation: 'matched', recent: [
      { method: 'getState', status: 'observed' }, { method: 'click', status: 'dispatched' },
      { method: 'getState', status: 'rechecked' },
    ].map((item, i) => ({ ...item, at: 1800000000000 + i * 1000 })) },
})
function snapshot(id) {
  const thread = threads.find((item) => item.id === id)
  const bot = bots.find((item) => item.id === thread.botId)
  return {
    ...(id === 'f' ? {} : { desktop: desktop() }),
    ...(nativeApproval ? { approval: { id: 'request', native: true, toolName: 'cua-app-access', sessionId: 'session-demo', reason: 'DSH Bot Lab' } } : {}),
    ok: true, bot, bots, activeBotId: bot.id, quota, thread, items: messages[id] || [],
    ...(id === 'f' && {
      channel: { id, name: thread.title, members: bots },
      channelHistory: { hasMore: true, oldestTime: 200, oldestId: 'last & 3' },
      items: [{ kind: 'user', time: 200, id: 'last & 3', text: '同一毫秒的第三条' }],
    }),
    threads: threads.filter((row) => row.botId === bot.id || row.kind === 'group'),
    modelReady: true, roster: bots, ts: Date.now(), stats: {}, budget: {}, assignments: [], skills: [],
  }
}
const sends = []
let delayOpen = false, failOpen = false, failSend = false, failOverview = false
let failSearchPage = false
const pages = new Set()
await page.route('**/*', async (route) => {
  const req = route.request()
  const url = new URL(req.url())
  if (url.hostname !== 'bot.invalid') return route.abort()
  if (url.pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><meta charset="utf-8"><style>body{margin:0}</style><div id="root"></div>' })
  const api = url.pathname.replace('/dsh-bot/api', '')
  pages.add(api)
  const body = req.postDataJSON() || {}
  const json = (data, status = 200) => route.fulfill({ status, json: data })
  if (api === '/computer') return json({ ok: true, ts: Date.now(), screen: { available: false } })
  if (api === '/file' && url.searchParams.get('name') === 'sample.png') return route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="650"><rect width="1200" height="650" fill="#769acd"/></svg>',
  })
  if (api === '/bootstrap') return json(snapshot('a'))
  if (api === '/state') return json(snapshot(url.searchParams.get('thread')))
  if (api === '/desktop/mode') {
    assert.equal(body.threadId, 'a')
    if (failMode) return json({ ok: false, error: '请稍后再试' }, 409)
    desktopMode = body.mode
    return json({ ok: true, mode: body.mode })
  }
  if (api === '/channel/messages') {
    const cursor = url.searchParams.get('beforeId')
    if (url.searchParams.get('threadId') !== 'f' || url.searchParams.get('before') !== '200' ||
        !['last & 3', 'z2'].includes(cursor)) {
      errors.push('Wrong group history cursor')
      return json({ ok: false }, 400)
    }
    const more = cursor === 'last & 3'
    return json({ ok: true, hasMore: more, messages: [{
      id: more ? 'z2' : 'z3', time: 200, kind: 'user', text: more ? '同一毫秒的第二条' : '同一毫秒的第一条',
    }] })
  }
  if (api === '/overview') return failOverview ? json({ ok: false, error: '模拟断网' }, 503) : json({ ok: true, threads, quota })
  if (api === '/open') {
    if (delayOpen && body.threadId === 'b') await sleep(500)
    if (failOpen) return json({ ok: false, error: '模拟打开失败' }, 503)
    return json(snapshot(body.threadId))
  }
  if (api === '/upload') {
    await sleep(550)
    return json({ ok: true, name: body.name, path: 'D:/mock/' + body.name, bytes: 3 })
  }
  if (api === '/send') {
    sends.push(body)
    if (failSend) { await sleep(350); return json({ ok: false, error: '模拟发送失败' }, 409) }
    const items = messages[body.threadId] ||= []
    const seq = items.length + 1
    items.push({ kind: 'user', seq, id: String(seq), time: Date.now(), text: body.text })
    return json({ ok: true })
  }
  if (api === '/search' && url.searchParams.get('q') === '记录') {
    const offset = Number(url.searchParams.get('offset'))
    if (offset && failSearchPage) return json({ ok: false, error: '翻页失败' }, 503)
    const total = url.searchParams.get('scope') === 'all' ? 43 : 1
    const results = Array.from({ length: total }, (_, i) => ({
      threadId: 'a', id: String(42 - i), kind: 'user', text: '记录第' + (i + 1) + '条', time: 500 - i,
    }))
    return json({ ok: true, total, results: results.slice(offset, offset + 40) })
  }
  if (api === '/search') return json({ ok: true, results: [
    { threadId: 'a', id: '0', kind: 'user', text: '最早的消息', time: 100 },
  ], unavailableThreads: 2 })
  if (api === '/message/context') {
    assert.equal(url.searchParams.get('threadId'), 'a')
    assert.equal(url.searchParams.get('messageId'), '0')
    return json({ ok: true, threadId: 'a', messages: [{ id: '0', kind: 'user', text: '最早的消息全文', time: 100 }] })
  }
  if (api === '/export') {
    assert.equal(url.searchParams.get('threadId'), 'b')
    return json({ ok: true, filename: 'review.md', markdown: '# 复核\n\n**交付**\n' })
  }
  errors.push('Unexpected endpoint ' + api)
  return json({ ok: false }, 404)
})
const find = (selector) => page.locator(selector)
const capture = async (name) => {
  if (output) await page.screenshot({ path: path.join(output, name + '.png'), animations: 'disabled' })
}
const threadButton = (name) => find('.gb-thread-main').filter({ hasText: name })
const titleIs = (name) => find('.gb-topbar-name').filter({ hasText: name }).waitFor()
const composer = find('textarea.gb-input')
const typeAfterInsert = async (expected) => {
  await find('textarea.gb-input:focus').waitFor()
  const text = await composer.inputValue()
  assert.match(text, expected)
  assert.deepEqual(await composer.evaluate((el) => [el.selectionStart, el.selectionEnd]), [text.length, text.length])
  await page.keyboard.type(' OK')
  assert.equal(await composer.inputValue(), text + ' OK')
}
const placeCaretAtStart = () => composer.evaluate((el) => el.setSelectionRange(0, 0))
const overview = find('.gb-overview-entry')
const rows = find('.gb-overview-row')
const filterBy = (word) => find('.gb-overview-filters button').filter({ hasText: word }).click()
const checkBox = async (selector) => {
  const box = await find(selector).boundingBox()
  const { width, height } = page.viewportSize()
  assert.ok(box && box.width > 0 && box.height > 0 && box.x >= -1 && box.y >= -1 &&
    box.x + box.width <= width + 1 && box.y + box.height <= height + 1, selector + ' clipped: ' + JSON.stringify(box))
}
try {
  await page.goto('http://bot.invalid/')
  for (const lib of ['react','react-dom']) {
    await page.addScriptTag({ path: path.join(path.dirname(require.resolve(lib)), 'umd', lib + '.production.min.js') })
  }
  await page.evaluate(() => {
    localStorage.setItem('dsh-bot-guide-v1', '1')
    localStorage.setItem('dshbot.autoOpened.v3', '1')
    const cleanups = []
    let root, Main
    window.mountBot = () => {
      root = window.ReactDOM.createRoot(document.querySelector('#root'))
      root.render(window.React.createElement(Main))
    }
    window.unmountBot = () => root.unmount()
    window.stopPlugin = () => {
      window.unmountBot()
      for (const dispose of cleanups.reverse()) dispose?.()
    }
    window.panelSelections = []
    window.__ModuleLoader__ = { load({ factory }) {
      const mod = factory((name) => ({ react: window.React, 'react-dom': window.ReactDOM })[name])
      mod.apply({
        effect: (fn) => cleanups.push(fn()), layout: { selectPanel(id) { window.panelSelections.push(id) } },
        get: (name) => name === 'uiWorkspace' ? { openSession(id) {
          window.chosenSession = id
          window.openCount = (window.openCount || 0) + 1
          return new Promise(resolve => { window.resolveOpen = resolve })
        } } : undefined,
        locale: { register() {}, bind: () => (key) => key, getLocale: () => ({ id: 'zh' }), subscribe() {} },
        slots: { inject: (_, fn) => fn(), register({ name }, Page) {
          if (name === 'main') {
            Main = Page
            window.mountBot()
          }
        } },
      })
    } }
  })
  await page.addScriptTag({ path: fileURLToPath(new URL('../client.js', import.meta.url)) })
  await titleIs('整理本周')
  const openDesktop = () => find('.gb-desktop-toggle').click()
  const modes = find('.gb-desktop-modes button')
  await openDesktop()
  await find('.gb-desktop').waitFor()
  assert.match(await find('.gb-desktop').innerText(), /PTC/)
  assert.match(await find('.gb-desktop').innerText(), /验收文字已命中/)
  await modes.nth(1).click()
  await find('.gb-desktop-modes button:nth-child(2)[aria-pressed=true]').waitFor()
  assert.equal(desktopMode, 'inspect')
  await capture('computer-use')
  historic = true
  await find('.gb-desktop').filter({ hasText: '上轮桌面操作' }).waitFor({ timeout: 4000 })
  assert.match(await find('.gb-desktop [role=status]').innerText(), /回读后界面未变/)
  consentPaused = true
  await find('.gb-desktop [role=status]').filter({ hasText: '已暂停连续授权' }).waitFor()
  consentPaused = false
  historic = false
  await find('.gb-tab').filter({ hasText: '活动' }).click()
  await openDesktop()
  await find('.gb-desktop-modes').waitFor({ timeout: 4000 })
  failMode = true
  await modes.nth(2).click()
  await find('.gb-desktop-error').waitFor()
  assert.equal(await modes.nth(1).getAttribute('aria-pressed'), 'true')
  failMode = false
  await modes.first().click()
  await find('.gb-desktop-modes button:first-child[aria-pressed=true]').waitFor()
  await composer.fill('测试草稿')
  await placeCaretAtStart()
  await find('.gb-desktop-assert').click()
  await typeAfterInsert(/^测试草稿\n界面验收：$/)
  assert.equal(sends.length, 0)
  assert.equal(pages.has('/computer'), false, 'viewing CUA counters must not open the legacy screen preview')
  nativeApproval = true
  await find('.gb-pending.is-approval').waitFor()
  assert.match(await find('.gb-pending').innerText(), /DSH Bot Lab/)
  const jump = find('.gb-pending-btn.is-primary')
  await jump.evaluate(button => { button.click(); button.click() })
  assert.equal(await page.evaluate(() => window.chosenSession), 'session-demo')
  assert.equal(await page.evaluate(() => window.openCount), 1)
  assert.equal(await jump.isDisabled(), true)
  assert.equal(await find('.gb-pending-btn:not(.is-primary)').isEnabled(), true)
  await page.evaluate(() => window.resolveOpen())
  await find('.gb-pending-btn.is-primary:enabled').waitFor()
  assert.equal(pages.has('/approval'), false)
  nativeApproval = false
  await find('.gb-pending').waitFor({state:'hidden'})
  console.log('PASS desktop modes, failures, verification draft, native approval routing without screen capture')
  const draftFlag = threadButton('整理本周').locator('.gb-draft-flag')
  await composer.fill('临时草稿')
  await draftFlag.waitFor({ state: 'attached' })
  await composer.fill('')
  await draftFlag.waitFor({ state: 'detached' })
  await composer.fill('留在第一个任务')
  await draftFlag.waitFor({ state: 'attached' })
  await capture('workspace')
  await overview.click()
  await rows.first().waitFor()
  assert.equal(await rows.count(), 6)
  assert.match(await rows.first().textContent(), /待回答/)
  assert.match(await find('.gb-overview .gb-quota').textContent(), /82%/)
  await checkBox('.gb-overview')
  await capture('overview')
  await filterBy('待处理')
  assert.equal(await rows.count(), 3)
  assert.match(await rows.filter({ hasText: '准备周报' }).textContent(), /待复核/)
  await filterBy('运行中')
  assert.match(await rows.innerText(), /调研/)
  await filterBy('草稿')
  assert.match(await rows.innerText(), /整理本周/)
  await filterBy('已归档')
  assert.match(await rows.innerText(), /上个月/)
  await filterBy('全部')
  const search = find('.gb-overview-search input')
  await search.fill('没有这个任务')
  await find('.gb-overview-empty button').click()
  await search.fill('研究员')
  assert.equal(await rows.count(), 2)
  await search.press('Enter')
  await titleIs('调研同类')
  assert.equal(await composer.inputValue(), '')
  await overview.click()
  await rows.filter({ hasText: '整理本周' }).click()
  await titleIs('整理本周')
  assert.equal(await composer.inputValue(), '留在第一个任务')
  console.log('PASS overview filters, quota, search, keyboard, cross-bot navigation and draft isolation')

  delayOpen = true
  await threadButton('复核').click()
  await threadButton('准备周报').click()
  await titleIs('准备周报')
  await sleep(610)
  assert.equal(await find('.gb-topbar-name').textContent(), '准备周报')
  delayOpen = false
  failOpen = true
  await threadButton('复核').click()
  await find('.gb-toast').filter({ hasText: '模拟打开失败' }).waitFor()
  failOpen = false
  await composer.fill('测试附件')
  await find('.gb-composer input[type=file]').setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('abc') })
  await find('.gb-attach-busy').waitFor()
  await composer.press('Enter')
  assert.equal(sends.length, 0)
  await threadButton('整理本周').click()
  await titleIs('整理本周')
  await sleep(650)
  assert.equal(await find('.gb-attach-chip').count(), 0)
  await threadButton('准备周报').click()
  await find('.gb-attach-chip').waitFor()
  assert.equal(await composer.inputValue(), '测试附件')
  await composer.press('Enter')
  await find('.gb-user:not(.is-pending) .gb-user-text').filter({ hasText: '测试附件' }).waitFor()
  await find('.gb-user.is-pending').waitFor({ state: 'detached' })
  assert.equal(await find('.gb-user').count(), 1)
  assert.equal(sends.length, 1)
  assert.equal(sends[0].threadId, 'c')
  assert.match(sends[0].text, /notes\.txt/)
  console.log('PASS stale and failed navigation, delayed upload, Enter guard, exact payload, pending deduplication')
  failSend = true
  const spaced = '  保留首尾空格与换行\n '
  await composer.fill(spaced)
  await composer.press('Enter')
  await find('.gb-toast').filter({ hasText: '模拟发送失败' }).waitFor()
  assert.equal(sends.at(-1).text, spaced.trim())
  assert.equal(await composer.inputValue(), spaced)
  await find('.gb-toast-close').click()
  await composer.fill('发送会失败')
  await composer.press('Enter')
  await composer.fill('下一条草稿')
  await find('.gb-toast').filter({ hasText: '模拟发送失败' }).waitFor()
  const notice = await find('.gb-chat-view > .gb-toast').boundingBox()
  assert.ok(notice.y + notice.height < (await composer.boundingBox()).y)
  await find('.gb-toast-close').click()
  assert.equal(await composer.inputValue(), '下一条草稿')
  failSend = false
  await threadButton('整理本周').click()
  await titleIs('整理本周')
  await composer.press('Enter')
  await threadButton('复核').click()
  await titleIs('复核')
  await sleep(720)
  assert.match(await find('.gb-topbar-name').innerText(), /复核/)
  assert.equal(sends.at(-1).threadId, 'a')
  console.log('PASS failed send preserves subsequent edits and delayed snapshots do not replace a new task')
  failOverview = true
  await page.keyboard.press('Control+k')
  await find('.gb-command-item').filter({ hasText: '任务总览' }).click()
  await find('.gb-overview-alert').waitFor()
  assert.equal(await rows.count(), 0)
  failOverview = false
  await find('.gb-overview-alert button').click()
  await rows.first().waitFor()
  await page.keyboard.press('Escape')
  await find('.gb-overview').waitFor({ state: 'detached' })
  await page.keyboard.press('Control+k')
  const searchInput = find('.gb-search-overlay input')
  await searchInput.fill('记录')
  const pager = find('.gb-search-pager')
  const next = pager.getByRole('button', { name: '下一页' })
  const prev = pager.getByRole('button', { name: '上一页' })
  await next.waitFor()
  assert.equal(await find('.gb-search-item').count(), 40)
  assert.equal(await prev.isDisabled(), true)
  failSearchPage = true
  await next.click()
  await find('.gb-search-empty[role=alert]').filter({ hasText: '翻页失败' }).waitFor()
  failSearchPage = false
  await find('.gb-search-panel').getByRole('button', { name: '重试' }).click()
  await find('.gb-search-item').filter({ hasText: '记录第43条' }).waitFor()
  assert.equal(await find('.gb-search-item').count(), 3)
  assert.equal(await next.isDisabled(), true)
  await prev.click()
  await find('.gb-search-item').filter({ hasText: '记录第1条' }).waitFor()
  await next.click()
  await find('.gb-search-item').filter({ hasText: '记录第43条' }).waitFor()
  await find('.gb-search-scope-btn').first().click()
  await find('.gb-search-item').filter({ hasText: '记录第1条' }).waitFor()
  assert.equal(await find('.gb-search-item').count(), 1)
  assert.equal(await pager.count(), 0)
  await find('.gb-search-scope-btn').last().click()
  await next.click()
  await find('.gb-search-item').filter({ hasText: '记录第43条' }).waitFor()
  console.log('PASS search pagination, failed-page retry and scope reset')
  await find('.gb-search-overlay input').fill('最早')
  await find('.gb-search-hint').filter({ hasText: '有 2 个会话' }).waitFor()
  await find('.gb-search-item').click()
  await find('.gb-context-list [aria-current=true]').filter({ hasText: '最早的消息全文' }).waitFor()
  await titleIs('整理本周')
  await page.keyboard.press('Escape')
  await find('.gb-context-list').waitFor({ state: 'detached' })
  await page.keyboard.press('Control+f')
  await find('.gb-search-scope-btn.is-active').waitFor()
  assert.equal(await find('.gb-search-scope-btn.is-active').innerText(), '本会话')
  await page.keyboard.press('Escape')
  await threadButton('团队晨会').click()
  await titleIs('团队晨会')
  const earlier = find('.gb-history-load button')
  await earlier.click()
  await find('.gb-user-text').filter({ hasText: '同一毫秒的第二条' }).waitFor()
  await earlier.click()
  await find('.gb-history-end').waitFor()
  assert.deepEqual(await find('.gb-user-text').allTextContents(),
    ['同一毫秒的第一条', '同一毫秒的第二条', '同一毫秒的第三条'])
  console.log('PASS group history cursor encoding, page boundaries and chronological order')
  await threadButton('复核').click()
  await titleIs('复核')
  for (const [width, height] of [[1060, 650], [600, 640], [390, 710]]) {
    await page.setViewportSize({ width, height })
    await checkBox('.gb-send-btn')
    const title = await find('.gb-topbar-name').boundingBox()
    const tools = await find('.gb-topbar-meta').boundingBox()
    assert.ok(title.width > 30 && (title.x + title.width <= tools.x + 1 || title.y + title.height <= tools.y), 'Title overlaps toolbar')
    await checkBox('.gb-theme-trigger')
    if (width === 390) {
      await capture('phone-workspace')
      desktopDisabled = true
      await openDesktop()
      await find('.gb-desktop').filter({ hasText: '未开启' }).waitFor()
      await checkBox('.gb-desktop-modes')
      assert.ok(await find('.gb-desktop').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
      await capture('phone-computer-use')
      await find('.gb-deck-close').click()
      desktopDisabled = false
      await page.keyboard.press('Control+k')
      await searchInput.fill('记录')
      await next.waitFor()
      await checkBox('.gb-search-pager')
      await checkBox('.gb-search-pager button:last-child')
      assert.ok(await find('.gb-search-text').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize) >= 12))
      assert.ok(await find('.gb-search-results').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
      assert.match(await pager.innerText(), /1–40.*43/)
      await capture('phone-search')
      await page.keyboard.press('Escape')
    }
    await find('.gb-rail-toggle').click()
    await overview.click()
    await rows.first().waitFor()
    await checkBox('.gb-overview')
    await checkBox('.gb-overview-search')
    assert.ok(await find('.gb-overview').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
    if (width === 390) await capture('narrow')
    await page.keyboard.press('Escape')
    await find('.gb-rail-backdrop').click({ position: { x: width - 5, y: 100 } })
  }
  assert.deepEqual(errors, [])
  console.log('PASS failure recovery, partial search, old-message context, 1060/600/390 px, zero page errors')

  // Keep the outer viewport wide, as it is when DSH's own sidebars are open.
  await page.setViewportSize({ width: 1720, height: 910 })
  const host = await page.evaluate(() => {
    const sibling = document.createElement('button')
    sibling.id = 'host-control'
    sibling.textContent = 'Host'
    document.body.append(sibling)
    return document.documentElement.getAttribute('data-dsh-bot-theme')
  })
  const panelWidth = async (width, height = 760) => {
    await page.evaluate(([w, h]) => {
      const pane = document.getElementById('root')
      Object.assign(pane.style, { position: 'absolute', left: '96px', top: '44px', width: w + 'px', height: h + 'px',
        display: 'flex', flexDirection: 'column', overflow: 'hidden' })
    }, [width, height])
    await page.waitForFunction(([w, h]) => {
      const panel = document.querySelector('.gb-root')
      return panel?.clientWidth === w && panel.clientHeight === h
    }, [width, height])
  }
  const insidePanel = async (selectors) => {
    const root = await find('.gb-root').boundingBox()
    for (const selector of selectors) {
      const box = await find(selector).first().boundingBox()
      assert.ok(box && box.width > 0 && box.height > 0 && box.x >= root.x - 1 && box.y >= root.y - 1 &&
        box.x + box.width <= root.x + root.width + 1 && box.y + box.height <= root.y + root.height + 1,
        selector + ' escaped the DSH slot ' + JSON.stringify({ root, box }))
    }
  }
  const themeButton = find('.gb-theme-trigger')
  const themeIds = ['dark', 'warm', 'ink', 'aurora', 'ember']
  const colors = new Set()
  await panelWidth(1170)
  await themeButton.click()
  await find('.gb-theme-option[aria-selected=true]:focus').waitFor()
  await page.keyboard.press('End')
  await find('.gb-theme-option:last-child:focus').waitFor()
  await page.keyboard.press('Enter')
  await find('.gb-root[data-theme=ember]').waitFor()
  await find('.gb-theme-trigger:focus').waitFor()
  await page.keyboard.press('Control+k')
  await searchInput.fill('')
  await find('.gb-command-item').filter({ hasText: '界面主题' }).click()
  await find('.gb-root[data-theme=dark]').waitFor()
  for (const [i, id] of themeIds.entries()) {
    await themeButton.click()
    await find('.gb-theme-option').nth(i).click()
    await find('.gb-root[data-theme=' + id + ']').waitFor()
    assert.equal(await page.evaluate(() => localStorage.getItem('dsh-bot-theme')), id)
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute('data-dsh-bot-theme')), host)
    const result = await page.evaluate(() => {
      const css = (q) => getComputedStyle(document.querySelector(q))
      return { scheme: css('.gb-root').colorScheme, bg: css('.gb-main').backgroundColor,
        surface: css('.gb-composer').backgroundColor, rail: css('.gb-rail').backgroundColor }
    })
    assert.equal(result.scheme, ['warm', 'ink'].includes(id) ? 'light' : 'dark')
    assert.notEqual(result.bg, result.rail)
    assert.notEqual(result.surface, result.bg)
    colors.add(result.bg)
    await insidePanel(['.gb-rail', '.gb-topbar', '.gb-chip', '.gb-send-btn', '.gb-composer-foot'])
    await capture('theme-' + id)
  }
  assert.equal(colors.size, 5)
  await themeButton.click()
  await page.keyboard.press('Escape')
  await find('.gb-theme-pop').waitFor({ state: 'detached' })
  await find('.gb-more-trigger').click()
  await insidePanel(['.gb-more-pop'])
  await page.keyboard.press('Escape')
  await find('.gb-more-pop').waitFor({ state: 'detached' })
  await find('.gb-more-trigger').click()
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    find('.gb-more-pop button').filter({ hasText: '导出会话' }).click(),
  ])
  assert.equal(download.suggestedFilename(), 'review.md')
  const chunks = []
  for await (const chunk of await download.createReadStream()) chunks.push(chunk)
  assert.equal(Buffer.concat(chunks).toString(), '# 复核\n\n**交付**\n')
  await find('.gb-rail-toggle').click()
  await find('.gb-rail').waitFor({ state: 'hidden' })
  await find('.gb-rail-toggle').click()
  await overview.waitFor()
  await find('.gb-bot-current').click()
  assert.equal(await find('.gb-bot-chip').count(), bots.length)
  await find('.gb-bot-current').click()
  console.log('PASS five distinct scoped themes, keyboard theme selection, toolbar and bot switcher')

  const sentBeforeDraft = sends.length
  await composer.fill('先确认再操作')
  await placeCaretAtStart()
  await find('.gb-chip').first().click()
  await typeAfterInsert(/^先确认再操作\n.*Computer Use/)
  await composer.fill('使用模板')
  await placeCaretAtStart()
  await find('.gb-template-toggle').click()
  await find('.gb-template-item').first().click()
  await typeAfterInsert(/^使用模板\n.+/)
  // Normal typing in the middle of the draft must keep the browser's caret.
  await placeCaretAtStart()
  await page.keyboard.type('ab')
  assert.match(await composer.inputValue(), /^ab使用模板/)
  assert.equal(sends.length, sentBeforeDraft)
  await composer.fill('')
  for (const [w, h] of [[1100, 640], [780, 570], [600, 610], [390, 680], [320, 560]]) {
    await panelWidth(w, h)
    await find('.gb-rail').waitFor({ state: 'hidden' })
    await insidePanel(['.gb-theme-trigger', '.gb-chip', '.gb-desktop-toggle', '.gb-send-btn', '.gb-composer-foot'])
    for (const selector of ['.gb-chat-scroll', '.gb-composer-row', '.gb-composer-foot']) {
      assert.ok(await find(selector).evaluate((el) => el.scrollWidth <= el.clientWidth + 1), selector + ' too wide at ' + w)
    }
    await find('.gb-rail-toggle').click()
    await insidePanel(['.gb-rail', '.gb-rail-backdrop'])
    if (w === 390) {
      await find('.gb-rail-close:focus').waitFor()
      await page.keyboard.press('Shift+Tab')
      assert.ok(await find('.gb-rail').evaluate((el) => el.contains(document.activeElement)))
      await page.keyboard.press('Escape')
      await find('.gb-rail-toggle:focus').waitFor()
    } else await find('.gb-rail-close').click()
    await openDesktop()
    await insidePanel(['.gb-deck', '.gb-desktop-modes'])
    if (w <= 760) {
      await insidePanel(['.gb-deck-backdrop'])
      await find('.gb-deck-close:focus').waitFor()
      await page.keyboard.press('Escape')
      await find('.gb-desktop-toggle:focus').waitFor()
    } else await find('.gb-deck-close').click()
  }
  assert.equal(pages.has('/computer'), false)
  console.log('PASS bounded 320–1100 px DSH slots, sidebars, draft-only starters and no screen access')


  // The browser picker, media tracks and attachment content are all synthetic.
  await page.evaluate(() => {
    window.stopCount = 0
    window.pickerCount = 0
    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: { getDisplayMedia() {
        window.pickerCount++
        return new Promise((resolve) => {
          window.resolvePicker = () => {
            const stream = new MediaStream()
            const track = new EventTarget()
            track.stop = () => window.stopCount++
            stream.getTracks = stream.getVideoTracks = () => [track]
            resolve(stream)
          }
        })
      } },
    })
  })
  await panelWidth(530, 680)
  const computerTab = find('.gb-tab').filter({ hasText: /^电脑$/ })
  const shareButton = find('.gb-screen-btn').filter({ hasText: '投屏' })
  await openDesktop()
  await computerTab.click()
  await shareButton.click()
  assert.equal(await shareButton.isDisabled(), true)
  await find('.gb-deck-close').click()
  await page.evaluate(() => window.resolvePicker())
  await page.waitForFunction(() => window.stopCount === 1)
  await openDesktop()
  await computerTab.click()
  await shareButton.click()
  await page.evaluate(() => window.resolvePicker())
  await find('.gb-screen video').waitFor()
  await find('.gb-tab').filter({ hasText: '桌面操作' }).click()
  await page.waitForFunction(() => window.stopCount === 2)
  assert.equal(await page.evaluate(() => window.pickerCount), 2)
  assert.equal(pages.has('/screenshot'), false)
  await find('.gb-deck-close').click()
  console.log('PASS simulated media tracks stop on tab switch and when the picker resolves after unmount')

  const refresh = () => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  const reply = { kind: 'assistant', id: 'same', seq: 2, time: Date.now(), text: '最初回复',
    reasoning: '思考草稿', quote: { id: 'quoted', name: '发言人', text: '先前引用' } }
  messages.b = [reply]
  await refresh()
  await find('#gb-msg-same').filter({ hasText: '最初回复' }).waitFor()
  await find('.gb-thought-toggle').click()
  await find('.gb-thought-body').filter({ hasText: '思考草稿' }).waitFor()
  await composer.fill('继续写草稿')
  reply.quote.text = '更新引用'
  await refresh()
  await find('#gb-msg-same .gb-quote').filter({ hasText: '更新引用' }).waitFor()
  reply.text = '**最终回复**'
  reply.reasoning = '思考结束'
  await refresh()
  await find('#gb-msg-same strong').filter({ hasText: '最终回复' }).waitFor()
  await find('.gb-thought-body').filter({ hasText: '思考结束' }).waitFor()
  assert.equal(await composer.inputValue(), '继续写草稿')
  await composer.fill('')
  console.log('PASS same-ID nested quotes, reasoning and Markdown update without resetting the draft')

  messages.b = [{ kind: 'user', id: 'synthetic', seq: 1, time: Date.now(),
    text: '界面测试\n附件：\n- [sample.png](<fixture/sample.png>)' }]
  await refresh()
  await find('.gb-attachment-main').first().click({ timeout: 5000 })
  await find('.gb-attachment-lightbox img').waitFor()
  await insidePanel(['.gb-attachment-lightbox', '.gb-attachment-lightbox-close', '.gb-attachment-lightbox img'])
  assert.equal(await find('.gb-root .gb-attachment-lightbox').count(), 1)
  await page.keyboard.press('Escape')
  await find('.gb-attachment-lightbox').waitFor({ state: 'detached' })
  await panelWidth(320, 560)
  console.log('PASS attachment lightbox opens inside the slot and closes by keyboard')

  // Host-owned shortcuts and input must stay in the host, including pasted files.
  const outside = await page.evaluate(() => {
    const control = document.getElementById('host-control')
    control.focus()
    const fire = (event) => control.dispatchEvent(event)
    const file = new DataTransfer()
    file.items.add(new File(['fixture'], 'outside.png', { type: 'image/png' }))
    return [
      fire(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: file })),
      fire(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: file })),
      ...['f', 'n', 'k'].map((key) => fire(new KeyboardEvent('keydown', { key, ctrlKey: true, bubbles: true, cancelable: true }))),
    ]
  })
  assert.ok(outside.every(Boolean))
  assert.equal(await find('.gb-search-overlay').count(), 0)
  await page.evaluate(() => localStorage.removeItem('dsh-bot-guide-v1'))
  for (let i = 0; i < 4; i++) {
    await page.evaluate(() => window.unmountBot())
    assert.equal(await find('.gb-root').count(), 0)
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute('data-dsh-bot-theme')), host)
    await page.evaluate(() => window.mountBot())
    await titleIs('整理本周')
    await find('.gb-root[data-theme=ember]').waitFor()
    assert.equal(await find('.gb-root').count(), 1)
    assert.equal(await find('.gb-deck').count(), 0, 'auto-open uses the panel width')
    if (!i) {
      await find('.gb-guide').waitFor()
      await insidePanel(['.gb-guide'])
      await find('.gb-guide-foot .is-primary').click()
      assert.equal(await find('.gb-guide-dot[aria-current=step]').innerText(), '2')
      await page.keyboard.press('Escape')
      await find('.gb-guide').waitFor({ state: 'detached' })
    }
    await composer.focus()
    await page.keyboard.press('Control+Shift+c')
    await find('.gb-deck').waitFor()
    await find('.gb-deck-close').click()
  }
  await page.keyboard.press('Control+Shift+b')
  assert.deepEqual(await page.evaluate(() => window.panelSelections), ['dsh-bot'])
  await page.evaluate(() => window.stopPlugin())
  await page.keyboard.press('Control+Shift+b')
  assert.deepEqual(await page.evaluate(() => window.panelSelections), ['dsh-bot'])
  assert.equal(await find('.gb-root').count(), 0)
  assert.equal(await page.evaluate(() => localStorage.getItem('dsh-bot-last-error')), null)
  assert.deepEqual(errors, [])
  console.log('PASS host input isolation, first-use guide, four panel remounts and plugin disposal')
} catch (error) {
  await capture('failure')
  console.error(errors, [...pages], (await find('body').innerText()).slice(0, 340))
  throw error
} finally {
  await browser.close()
}
