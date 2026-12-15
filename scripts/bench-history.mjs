// Offline comparison. Run from a clean checkout with Node 22 or newer.
// Only synthetic records are sent to the in-process handler.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { mock } from 'node:test'

const small = process.argv.includes('--small')
const tasks = small ? 3 : 36
const size = small ? 45 : 650
const memoryChars = process.argv.includes('--memory') ? 12_000 : 0
const now = 1780000000000
const list = (length, make) => Array.from({ length }, (_, i) => make(i))
const digest = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex')
const bots = list(8, (i) => ({ id: i ? 'bot-' + i : 'bot-default', name: '组员' + i, model: 'test' }))
const memberIds = bots.map((bot) => bot.id)
const groups = list(4, (i) => ({
  id: 'g' + i, kind: 'group', sessionId: '', title: '小组 ' + i, memberIds,
  messages: list(300, (k) => ({
    id: `g${i}m${k}`, time: now + k, text: '山峰项目 Working notes ' + k + ' 甲乙丙丁'.repeat(12),
    botId: k % 2 ? memberIds[0] : null, replyTo: k ? `g${i}m${k - 1}` : null,
  })),
}))
const threads = [
  ...groups,
  ...groups.flatMap((group) => memberIds.map((botId, i) => ({
    kind: 'member', id: group.id + 'c' + i, channelId: group.id, botId, sessionId: 'm-' + group.id + i,
  }))),
  ...list(tasks, (i) => ({
    id: 't' + i, created: true, title: '交付记录 ' + i, sessionId: 's' + i, botId: memberIds[i % 8],
  })),
].map((thread, i) => ({ ...thread, createdAt: now, updatedAt: now + i }))
const runs = list(300, (i) => ({
  id: 'r' + i, threadId: `g${i % 4}c${i % 8}`, botId: memberIds[i % 8],
  startedAt: now - i, endedAt: now + i, status: 'success', inputTokens: 100, outputTokens: 80,
}))
const sessions = list(tasks, (id) => list(size, (seq) => {
  const text = `记录 ${id} / ${seq} ` + 'This is sample text 甲乙测试。'.repeat(4) +
    '山峰项目 Alpha Shipping 状态更新 ' + '版本 ABC 标注测试 '.repeat(6)
  const content = [{ type: 'text', text }]
  return { seq, time: now + seq + id, type: seq % 2 ? 'assistant/message' : 'user/message',
    data: seq % 2 ? { message: { content } } : { content } }
}))

async function benchmark(home) {
  const { apply } = await import('../index.js')
  const dir = path.join(home, 'storages', 'dsh-bot')
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, 'state.json')
  fs.writeFileSync(file, JSON.stringify({ bots, threads, runs, meeting: { enabled: false } }))
  if (memoryChars) {
    for (const { id } of bots) {
      const repo = path.join(dir, 'memory', id)
      fs.mkdirSync(repo, { recursive: true })
      fs.writeFileSync(path.join(repo, 'memory.md'), '交付约定 ABC\n'.repeat(1500).slice(0, memoryChars))
    }
  }
  let handler
  const query = { readSession: async (id) => ({ events: sessions[Number(id.slice(1))] }) }
  apply({
    get: (key) => key === 'sessionQuery' ? query : undefined,
    on: () => () => {}, effect() {}, agents: {},
    webServer: {
      getOrigin: () => 'http://127.0.0.1:0',
      register(route) { handler = route.handler; return () => {} },
    },
  })
  async function call(url, body) {
    const req = Object.assign(Readable.from(body ? [body] : []), {
      method: body ? 'POST' : 'GET', url: '/dsh-bot/api' + url,
      socket: { remoteAddress: '127.0.0.1' }, headers: { 'x-dsh-bot-client': '1' },
    })
    let status, payload
    await handler(req, { writeHead(code) { status = code }, end(data) { payload = data } })
    assert.equal(status, 200)
    return payload
  }

  const overview = JSON.parse(await call('/overview'))
  assert.equal(overview.threads.length, groups.length + tasks)
  for (const group of overview.threads.filter((thread) => thread.kind === 'group')) {
    assert.deepEqual(group.owners, bots.map((bot) => bot.name))
  }
  const stats = []
  async function run(name, count, request, project = (v) => v) {
    const times = [], hashes = []
    for (let i = -3; i < count; i++) {
      const start = performance.now()
      const payload = await request(Math.max(0, i), i < 0)
      const elapsed = performance.now() - start
      if (i < 0) continue
      const data = JSON.parse(payload.toString())
      assert.equal(data.ok, true)
      hashes.push(digest(project(data)))
      times.push(elapsed)
    }
    const sorted = [...times].sort((a, b) => a - b)
    const percentile = (p) => Number(sorted[Math.ceil(p * count) - 1].toFixed(4))
    stats.push({ name, count, p50: percentile(0.5), p95: percentile(0.95), digest: digest(hashes), times })
  }
  const search = (q, page = 0, scope = 'scope=all') =>
    call(`/search?compact=1&limit=40&offset=${40 * page}&q=${encodeURIComponent(q)}&${scope}`)
  await run('group-page', 21, (i) => search('山峰', i % 7, 'threadId=g1'))
  await run('single-task', 30, (i) => search('Alpha', i % (small ? 2 : 10), 'threadId=t1'))
  await run('all-first', 19, () => search('山峰'), (data) => {
    assert.equal(data.total, tasks * size + groups.length * 300)
    return data
  })
  await run('all-pages', 19, (i) => search('山峰', i))
  await run('all-miss', 19, () => search('unavailable target'))
  await run('all-new-miss', 19, (i, warm) => search('测试 ' + (warm ? 0 : i + 1)))
  await run('all-new-hit', 19, (i, warm) => search('记录 ' + (warm ? 0 : (i + 1) % tasks)))
  await run('overview', 45, () => call('/overview'), (data) =>
    data.threads.map((row) => [row.kind, row.owners, row.status, row.running]))
  await run('group-state', 40, () => call('/state?thread=g3'), (data) =>
    [data.items, data.quality, data.channels.map((channel) => channel.members), data.channelHistory])
  await run('channel-page', 40, () => call('/channel/messages?threadId=g0&limit=100'))
  const exported = (data) => [data.count, data.truncated, data.markdown.replace(/- 导出时间：.+/, '')]
  await run('task-export', 9, () => call('/export?threadId=t1'), exported)
  await run('group-export', 9, () => call('/export?threadId=g1'), exported)
  // Prepare distinct batches before timing. Every measured batch supersedes the
  // previous one, so all 300 retained IDs must correspond to the newest input.
  const messages = list(4000, (i) => ({
    time: now + 305 + (i * 11) % 5777, text: 'data-' + i, botId: memberIds[i % 8],
  }))
  const batches = list(12, (i) => Buffer.from(JSON.stringify({
    threadId: 'g1', messages: messages.map((m) => ({ ...m, time: m.time + i * 6000 })),
  })))
  const expected = messages.sort((a, b) => a.time - b.time).slice(-300).map((m) => [m.text, m.botId])
  await run('backfill-4000', 11, (i, warm) => call('/channel/backfill', batches[warm ? 0 : i + 1]), ({ added }) => {
    const saved = JSON.parse(fs.readFileSync(file)).threads.find((thread) => thread.id === 'g1').messages
    assert.equal(added.length, 300)
    assert.deepEqual(saved.map((m) => [m.text, m.botId]), expected)
    return [added.map((id) => saved.findIndex((m) => m.id === id)), saved.map((m) => [m.time, m.text, m.botId])]
  })
  if (process.argv.includes('--json')) console.log(JSON.stringify({ tasks, size, memoryChars, stats }))
  else console.table(stats.map(({ name, count, p50, p95, digest }) => ({ name, count, p50, p95, hash: digest.slice(0, 12) })))
}

const root = path.resolve(os.tmpdir())
const home = fs.mkdtempSync(path.join(root, 'dsh-bot-bench-'))
try {
  process.env.DSH_HOME = home
  if (process.argv.includes('--json')) console.info = console.error
  globalThis.fetch = async () => { throw new Error('Offline benchmark') }
  mock.timers.enable({ apis: ['setInterval', 'setTimeout'] })
  await benchmark(home)
} finally {
  mock.timers.reset()
  assert.equal(path.dirname(home), root)
  fs.rmSync(home, { recursive: true, force: true })
}
