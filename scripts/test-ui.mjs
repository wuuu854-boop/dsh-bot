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
let historic = false, desktopMode = 'auto', nativeApproval = false, failMode = false, desktopDisabled = false
const desktop = () => ({
  previous: historic, route: desktopDisabled ? 'disabled' : 'ptc', mode: desktopMode, model: 'deepseek-flash', recommended: true, systemInput: 'blocked', skill: true,
  report: { unconfirmed: historic, observations: 7, actions: 3, rechecked: 3, failed: 0, pending: 0, blocked: 1,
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
    window.__ModuleLoader__ = { load({ factory }) {
      const mod = factory((name) => ({ react: window.React, 'react-dom': window.ReactDOM })[name])
      mod.apply({
        effect: (fn) => fn(), layout: { selectPanel() {} },
        get: (name) => name === 'uiWorkspace' ? { openSession(id) { window.chosenSession = id } } : undefined,
        locale: { register() {}, bind: () => (key) => key, getLocale: () => ({ id: 'zh' }), subscribe() {} },
        slots: { inject: (_, fn) => fn(), register({ name }, Page) {
          if (name === 'main') window.ReactDOM.createRoot(document.querySelector('#root')).render(window.React.createElement(Page))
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
  await find('.gb-desktop-assert').click()
  assert.equal(await composer.inputValue(), '测试草稿\n界面验收：')
  assert.equal(sends.length, 0)
  assert.equal(pages.has('/computer'), false, 'viewing CUA counters must not open the legacy screen preview')
  nativeApproval = true
  await find('.gb-pending.is-approval').waitFor()
  assert.match(await find('.gb-pending').innerText(), /DSH Bot Lab/)
  await find('.gb-pending-btn.is-primary').click()
  assert.equal(await page.evaluate(() => window.chosenSession), 'session-demo')
  assert.equal(pages.has('/approval'), false)
  nativeApproval = false
  await find('.gb-pending').waitFor({state:'hidden'})
  console.log('PASS desktop modes, failures, verification draft, native approval routing without screen capture')
  await composer.fill('留在第一个任务')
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
  await composer.fill('发送会失败')
  await composer.press('Enter')
  await composer.fill('下一条草稿')
  await find('.gb-toast').filter({ hasText: '模拟发送失败' }).waitFor()
  const notice = await find('.gb-toast').boundingBox()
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
} catch (error) {
  await capture('failure')
  console.error(errors, [...pages], (await find('body').innerText()).slice(0, 340))
  throw error
} finally {
  await browser.close()
}
