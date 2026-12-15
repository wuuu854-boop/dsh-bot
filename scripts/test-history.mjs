import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { test } from 'node:test'
import { apply } from '../index.js'

const messages = [
  { seq: 0, time: 100, type: 'user/message', data: { content: [{ type: 'text', text: '青山在何处' }] } },
  { seq: 1, time: 200, type: 'user/message', data: { content: [{ type: 'text', text: '<system-reminder>青山机密' }] } },
  { seq: 2, time: 300, type: 'assistant/message', data: { message: { content: [
    { type: 'reasoning', text: '青山机密' }, { type: 'text', text: '青山在江南' },
  ] } } },
]

function harness(t, threads, events = messages, storage) {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  const oldHome = process.env.DSH_HOME
  const root = path.resolve(os.tmpdir())
  const home = fs.mkdtempSync(path.join(root, 'dsh-bot-history-'))
  t.after(() => {
    if (oldHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = oldHome
    assert.equal(path.dirname(home), root)
    fs.rmSync(home, { recursive: true, force: true })
  })
  process.env.DSH_HOME = home
  const stateFile = path.join(home, 'storages/dsh-bot/state.json')
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, JSON.stringify({ threads, meeting: { enabled: false } }))
  const reads = []
  const opened = []
  const listeners = new Map()
  const query = {
    async readSession(id) {
      reads.push(id)
      if (id === 'missing') throw new Error('mock unavailable')
      return { events }
    },
  }
  let route
  apply({
    get: (key) => key === 'sessionQuery' ? query : key === 'sessionPersistence' ? storage : undefined,
    effect: () => {},
    on(event, handler) {
      listeners.set(event, handler)
      return () => listeners.delete(event)
    },
    agents: {
      async resume({ resumeSessionId }) {
        opened.push(resumeSessionId)
        return {
          agent: {
            id: resumeSessionId, status: 'idle', ctx: {},
            session: { get seq() { return events.length }, snapshotEvents: (start, end) => events.slice(start, end) },
          },
          dispose() {},
        }
      },
    },
    webServer: {
      getOrigin: () => 'http://127.0.0.1:0',
      register({ handler }) { route = handler; return () => {} },
    },
  })
  async function request(url, body, expected = 200) {
    const req = Object.assign(Readable.from(body ? [Buffer.from(JSON.stringify(body))] : []), {
      method: body ? 'POST' : 'GET',
      url: '/dsh-bot/api' + url,
      headers: { 'x-dsh-bot-client': '1' },
      socket: { remoteAddress: '127.0.0.1' },
    })
    let status, result
    await route(req, {
      writeHead(code) { status = code },
      end(payload) { result = JSON.parse(payload.toString()) },
    })
    assert.equal(status, expected, JSON.stringify(result).slice(0, 250))
    return result
  }
  return { request, opened, reads, listeners, state: () => JSON.parse(fs.readFileSync(stateFile)) }
}

const privateTask = { id: 'task', sessionId: 'session-test', created: true }

test('private search, pin and export agree with live message IDs, including sequence zero', async (t) => {
  const { request, reads, opened } = harness(t, [privateTask])
  const snapshot = await request('/state?thread=task')
  assert.deepEqual(opened, ['session-test'])
  assert.deepEqual(snapshot.items.map((item) => item.id), ['0', '2'])
  const search = await request('/search?threadId=task&q=青山')
  assert.deepEqual(search.results.map((item) => item.id), ['2', '0'])
  assert.doesNotMatch(JSON.stringify(search.results), /机密/)
  const pin = await request('/message/pin', { threadId: 'task', messageId: '2', action: 'add', text: '伪造' })
  assert.equal(pin.pinnedMessage.text, '青山在江南')
  const exported = await request('/export?threadId=task')
  assert.equal(exported.count, 2)
  assert.match(exported.markdown, /青山在何处[\s\S]*青山在江南/)
  assert.doesNotMatch(exported.markdown, /机密/)
  assert.deepEqual(reads, [])
})

test('both host event forms deliver streamed chunks only to the matching active agent', async (t) => {
  const { request, listeners } = harness(t, [privateTask])
  const snapshot = () => request('/state?thread=task')
  await snapshot()
  const agent = { id: privateTask.sessionId }
  const stream = listeners.get('agent/assistant-stream')
  stream({ agent, frame: { type: 'start' } })
  const chunk = (type, text) => ({ frame: { type: 'chunk', chunk: { type, text } } })
  stream({ id: 'other' }, chunk('text-delta', 'other task'))
  stream({ agent, ...chunk('reasoning-delta', 'analysis') })
  stream(agent, chunk('text-delta', 'reply'))
  const live = await snapshot()
  assert.equal(live.stream.text, 'reply')
  assert.equal(live.stream.reasoning, 'analysis')
  stream(agent, { frame: { type: 'end', outcome: { kind: 'abandoned' } } })
  assert.equal((await snapshot()).stream, null)
  listeners.get('agent/error')({ agent, error: new Error('fixture') })
  assert.equal((await snapshot()).thread.error, 'fixture')
  listeners.get('agent/disposed')({ agent })
  assert.equal((await request('/health')).liveAgents, 0)
})

test('refining a query keeps Unicode snippet offsets and picks up new live messages', async (t) => {
  const text = 'İ'.repeat(100) + '甲'.repeat(200) + '青山 17' + '乙'.repeat(250)
  const events = [{ ...messages[0], data: { content: [{ type: 'text', text }] } }]
  const { request } = harness(t, [privateTask], events)
  const search = (q) => request('/search?threadId=task&q=' + encodeURIComponent(q))
  assert.equal((await search('山')).total, 1)
  const q = '青山 17'
  const at = text.toLowerCase().indexOf(q)
  assert.equal((await search(q)).results[0].text, text.slice(at - 160, at + q.length + 160))
  await request('/state?thread=task')
  assert.equal((await search(q)).total, 1)
  events.push({ ...events[0], seq: 1, time: 101 })
  assert.deepEqual((await search(q)).results.map((row) => row.seq), [1, 0])
})

test('unopened sessions use read-only history, report partial results, and skip hidden threads', async (t) => {
  const { request, reads, opened } = harness(t, [
    privateTask,
    { id: 'failed', sessionId: 'missing', created: true },
    { id: 'archived', sessionId: 'archived', created: true, archived: true },
    { id: 'member', sessionId: 'member', created: true, kind: 'member', channelId: 'group' },
    { id: 'empty', sessionId: 'empty', created: false },
  ])
  const search = await request('/search?scope=all&q=青山')
  assert.equal(search.unavailableThreads, 1)
  assert.deepEqual(search.results.map((item) => item.id), ['2', '0'])
  assert.doesNotMatch(JSON.stringify(search.results), /机密/)
  assert.deepEqual(reads.sort(), ['missing', 'session-test'])
  assert.equal((await request('/export?threadId=task')).count, 2)
  assert.equal(reads.filter((id) => id === 'session-test').length, 1)
  assert.equal((await request('/export?threadId=failed', null, 503)).ok, false)
  assert.equal((await request('/export?threadId=empty')).count, 0)
  assert.deepEqual(opened, [])
})

test('group recovery keeps the latest 300 messages and restores quoted text', async (t) => {
  const group = {
    kind: 'group', id: 'group', sessionId: '', memberIds: ['bot-default'],
    messages: Array.from({ length: 301 }, (_, i) => ({
      id: 'message-' + i, time: i + 100, text: '记录 ' + i,
      replyTo: i === 300 ? 'message-1' : null,
    })),
  }
  const { request, state } = harness(t, [group])
  const restored = state().threads[0].messages
  assert.equal(restored.length, 300)
  assert.equal(restored[0].id, 'message-1')
  assert.equal(restored.at(-1).replyTo, 'message-1')
  const recent = await request('/channel/messages?threadId=group')
  assert.equal(recent.messages.at(-1).quote.text, '记录 1')
  const context = await request('/message/context?threadId=group&messageId=message-1')
  assert.deepEqual(context.messages.map((item) => item.id), ['message-1', 'message-2', 'message-3'])
})

test('paging from the group snapshot keeps messages with identical timestamps exactly once', async (t) => {
  const group = {
    kind: 'group', id: 'group', sessionId: '', memberIds: ['bot-default'],
    messages: Array.from({ length: 166 }, (_, i) => ({
      id: 'm-' + (200 - i), time: i < 3 ? 100 : 200, text: '记录 ' + i,
    })),
  }
  const { request } = harness(t, [group])
  const snapshot = await request('/state?thread=group')
  assert.equal(snapshot.items.length, 120)
  const ids = snapshot.items.map((item) => item.id)
  let before = snapshot.channelHistory.oldestTime
  let beforeId = snapshot.channelHistory.oldestId
  let more = snapshot.channelHistory.hasMore
  for (let page = 0; more && page < 5; page++) {
    const data = await request('/channel/messages?' + new URLSearchParams({
      threadId: 'group', limit: 40, before, beforeId,
    }))
    ids.unshift(...data.messages.map((item) => item.id))
    before = data.nextBefore
    beforeId = data.nextBeforeId
    more = data.hasMore
  }
  assert.equal(ids.length, group.messages.length)
  assert.deepEqual(ids, group.messages.map((item) => item.id))
  const legacy = await request('/channel/messages?threadId=group&before=200')
  assert.deepEqual(legacy.messages.map((item) => item.time), [100, 100, 100])
  assert.equal(legacy.hasMore, false)
  const expired = await request('/channel/messages?threadId=group&before=200&beforeId=gone')
  assert.deepEqual(expired.messages, legacy.messages)
})

test('delayed group backfills retain the newest 300 in chronological order across a restart', async (t) => {
  const group = {
    kind: 'group', id: 'group', sessionId: '', memberIds: ['bot-default'], updatedAt: 950,
    messages: Array.from({ length: 299 }, (_, i) => ({
      id: 'm' + i, time: i * 2 + 100, text: '记录 ' + i,
    })).reverse(),
  }
  const { request, state } = harness(t, [group])
  const restored = await request('/state?thread=group')
  assert.equal(restored.channelHistory.oldestId, 'm179')
  const { added } = await request('/channel/backfill', {
    threadId: group.id,
    messages: [
      { botId: 'bot-default', time: 101, text: '补录' },
      { botId: 'bot-default', time: 50, text: '过期' },
    ],
  })
  const saved = state().threads.find((item) => item.id === group.id)
  assert.equal(saved.updatedAt, 950)
  assert.equal(saved.messages.length, 300)
  assert.deepEqual(saved.messages.slice(0, 3).map((m) => m.time), [100, 101, 102])
  assert.deepEqual(added, [saved.messages[1].id])
  assert.equal((await request('/state?thread=group')).channelHistory.oldestId, 'm179')
  const exported = await request('/export?threadId=group')
  assert.match(exported.markdown, /记录 0[\s\S]*补录[\s\S]*记录 1/)
  assert.doesNotMatch(exported.markdown, /过期/)
})

test('read-only storage closes on both success and failure and coalesces concurrent reads', async (t) => {
  const openedHandles = [], closedHandles = []
  const storage = {
    async open(id, access) {
      assert.equal(access, 'read')
      openedHandles.push(id)
      return {
        async read(offset) {
          assert.equal(offset, 0)
          if (id === 'broken') throw new Error('broken session')
          return { events: messages }
        },
        async close() { closedHandles.push(id) },
      }
    },
  }
  const { request, reads, opened } = harness(t, [
    privateTask, { id: 'broken', sessionId: 'broken', created: true },
  ], messages, storage)
  const [search, exported] = await Promise.all([
    request('/search?threadId=task&q=青山'), request('/export?threadId=task'),
  ])
  assert.equal(exported.count, 2)
  assert.equal(search.total, 2)
  await request('/search?threadId=broken&q=青山', null, 503)
  assert.deepEqual(openedHandles, ['session-test', 'broken'])
  assert.deepEqual(closedHandles, openedHandles)
  assert.deepEqual(opened, [])
  assert.deepEqual(reads, [])
})

test('live search and export include messages outside the transcript window', async (t) => {
  const events = Array.from({ length: 902 }, (_, seq) => ({
    seq, time: seq + 100, type: 'user/message', data: { content: [
      { type: 'text', text: seq === 0 ? '最早的消息' : '普通消息' },
    ] },
  }))
  const { request } = harness(t, [privateTask], events)
  const snapshot = await request('/state?thread=task')
  assert.ok(!snapshot.items.some((item) => item.id === '0'))
  const search = await request('/search?threadId=task&q=最早')
  assert.equal(search.results[0].id, '0')
  const early = await request('/message/context?threadId=task&messageId=0')
  assert.equal(early.messages[0].text, '最早的消息')
  const middle = await request('/message/context?threadId=task&messageId=500')
  assert.equal(middle.messages.length, 5)
  assert.equal(middle.messages[2].id, '500')
  assert.doesNotMatch(JSON.stringify(middle), /reasoning|prompt|workspace|sessionId/)
  await request('/message/context?threadId=task&messageId=unknown', null, 404)
  assert.equal((await request('/export?threadId=task')).count, events.length)
})

test('search pages cover titles, long group posts and cold messages without repeating hits', async (t) => {
  const group = {
    kind: 'group', id: 'group', sessionId: '', title: '青山游记', memberIds: ['bot-default'],
    messages: Array.from({ length: 48 }, (_, i) => ({
      id: 'g' + i, time: 500 + i, text: '甲'.repeat(8000) + '青山' + i + '乙'.repeat(8000),
    })),
  }
  const { request, opened, reads } = harness(t, [group, privateTask])
  const path = '/search?scope=all&q=青山&compact=1&limit=40&offset='
  const first = await request(path + '0')
  const last = await request(path + '40')
  assert.equal(first.total, 51)
  assert.equal(first.results.length, 40)
  assert.equal(last.results.length, 11)
  assert.deepEqual([...first.results, ...last.results].map((r) => r.id), [
    'thread-group', ...group.messages.map((m) => m.id).reverse(), '2', '0',
  ])
  assert.ok(first.results[1].text.length < 400)
  assert.match(first.results[1].text, /青山47/)
  assert.equal((await request(path + '100')).results.length, 0)
  assert.deepEqual((await request(path + '-9')).results, first.results)
  assert.deepEqual((await request(path + 'NaN')).results, first.results)
  const original = await request('/search?threadId=group&q=青山&limit=1')
  assert.equal(original.results[0].text, group.messages.at(-1).text)
  assert.deepEqual(opened, [])
  assert.deepEqual(reads, ['session-test'])
})

test('search keeps stable ties across scopes, page sizes and fresh memory edits', async (t) => {
  const group = {
    kind: 'group', id: 'g', sessionId: '', title: '青山', memberIds: ['bot-default'],
    messages: [1, 2, 3].map((i) => ({ id: 'g' + i, time: 300, text: '青山' + i })),
  }
  const { request } = harness(t, [privateTask, group, { ...privateTask, id: 'other', sessionId: 'second' }])
  const page = async (offset, limit) => (await request(`/search?q=青山&offset=${offset}&limit=${limit}`)).results
    .map((item) => [item.threadId, item.id])
  const expected = [
    ['g', 'thread-g'], ['task', '2'], ['g', 'g1'], ['g', 'g2'], ['g', 'g3'],
    ['other', '2'], ['task', '0'], ['other', '0'],
  ]
  assert.deepEqual([...await page(0, 3), ...await page(3, 2), ...await page(5, 10)], expected)
  assert.deepEqual(await page(1, 3), expected.slice(1, 4))
  assert.equal((await request('/search?threadId=g&q=青山2')).total, 1)
  assert.deepEqual(await page(4, 2), expected.slice(4, 6))
  const file = path.join(process.env.DSH_HOME, 'storages/dsh-bot/memory/bot-default/memory.md')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, '青山常在')
  assert.deepEqual(await page(6, 3), expected.slice(5, 8))
  assert.equal((await request('/search?q=青山&limit=1')).results[0].kind, 'memory')
})

test('search and full quotes refresh after an interior backfill evicts the oldest row', async (t) => {
  const group = {
    kind: 'group', id: 'g', sessionId: '', memberIds: ['bot-default'],
    messages: Array.from({ length: 300 }, (_, i) => ({
      id: 'm' + i, time: 100 + 2 * i, text: '内容' + i, replyTo: i === 299 ? 'm0' : null,
    })),
  }
  const { request } = harness(t, [group])
  const search = '/search?threadId=g&q=内容&limit=2'
  const before = await request(search)
  assert.equal(before.results[0].quote.text, '内容0')
  const { added } = await request('/channel/backfill', {
    threadId: 'g', messages: [{ botId: 'bot-default', time: 697, text: '内容补录' }],
  })
  assert.deepEqual((await request(search + '&offset=2')).results.map((row) => row.id), ['m298', 'm297'])
  const after = await request(search)
  assert.equal(after.total, before.total)
  assert.equal(after.results[0].quote, null)
  assert.equal(after.results[1].id, added[0])
  assert.equal('quote' in (await request(search + '&compact=1')).results[0], false)
  assert.equal((await request('/search?threadId=g&q=内容0')).total, 0)
})

test('search refreshes its matches when a read-only history expires', async (t) => {
  const events = messages.slice()
  const { request, reads } = harness(t, [privateTask], events)
  let clock = Date.now()
  t.mock.method(Date, 'now', () => clock)
  const url = '/search?threadId=task&q=青山&limit=1'
  assert.equal((await request(url)).total, 2)
  events.splice(0, 1)
  clock += 60_001
  assert.deepEqual((await request(url + '&offset=1')).results, [])
  assert.equal((await request(url)).total, 1)
  assert.equal(reads.length, 2)
})

test('reset clears checkpoint and pins from the previous session', async (t) => {
  const { request, state } = harness(t, [{
    ...privateTask, checkpoint: { prompt: 'old request' }, pinnedMessages: [{ id: '0', text: 'old pin' }],
  }])
  assert.equal((await request('/overview')).threads[0].status, 'resume')
  await request('/reset', { threadId: 'task' })
  const saved = state().threads[0]
  assert.notEqual(saved.sessionId, privateTask.sessionId)
  assert.equal(saved.checkpoint, null)
  assert.deepEqual(saved.pinnedMessages, [])
  assert.notEqual((await request('/overview')).threads[0].status, 'resume')
})

test('large exports fit the advertised limit and report truncation', async (t) => {
  const events = Array.from({ length: 10 }, (_, seq) => ({
    seq, time: seq + 100, type: 'user/message', data: { content: [{ type: 'text', text: '青'.repeat(24_000) }] },
  }))
  const { request } = harness(t, [privateTask], events)
  const exported = await request('/export?threadId=task')
  assert.equal(exported.truncated, true)
  assert.ok(exported.markdown.length <= 200_000)
  assert.equal(exported.count, (exported.markdown.match(/^## /gm) || []).length)
})
