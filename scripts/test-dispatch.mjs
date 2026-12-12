import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { test } from 'node:test'
import { apply } from '../index.js'

const thread = (id, extra = {}) => ({
  id, sessionId: id, created: true, botId: id === 'source' ? 'bot-default' : 'expert', ...extra,
})
const assignment = (id, toThreadId = 'worker', extra = {}) => ({
  id, fromBotId: 'bot-default', fromThreadId: 'source', toBotId: 'expert', toThreadId,
  prompt: 'test task', status: 'failed', ...extra,
})

// Use the actual request handler and durable state, with fake session logs and no network.
function fixture(t, options = {}) {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-dispatch-'))
  const oldHome = process.env.DSH_HOME
  t.after(() => {
    if (oldHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = oldHome
    assert.equal(path.dirname(home), path.resolve(os.tmpdir()))
    fs.rmSync(home, { recursive: true, force: true })
  })
  process.env.DSH_HOME = home
  const file = path.join(home, 'storages', 'dsh-bot', 'state.json')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify({
    bots: [
      { id: 'bot-default', name: 'Boss', role: 'lead', workspace: home },
      { id: 'expert', name: 'Expert', workspace: home },
    ],
    activeBotId: 'bot-default', lastThreadId: 'source',
    threads: [thread('source', options.source), thread('worker', { assignmentId: 'root' }), ...(options.threads || [])],
    assignments: [assignment('root'), ...(options.assignments || [])],
  }))
  let handle
  const messages = []
  const sessions = new Map()
  const tools = new Map()
  const start = () => apply({
    effect() {}, on: () => () => {}, get: () => undefined,
    webServer: {
      getOrigin: () => 'http://127.0.0.1:0',
      register({ handler }) { handle = handler; return () => {} },
    },
    agents: {
      async resume({ resumeSessionId: id }) {
        if (options.failOpen === id) throw new Error('resume refused')
        const events = [{ type: 'turn/end', seq: 1, data: { reason: { kind: 'completed' } } }]
        const sender = (message) => {
          if (options.failSend === id) throw new Error('send refused')
          if (options.rejectSend) return Promise.reject(new Error('send rejected'))
          messages.push({ id, text: message.content[0].text })
        }
        const agent = {
          status: options.busy === id ? 'running' : 'idle', followup: sender, steer: sender,
          ctx: { tools: { register(tool) { tools.set(id + '/' + tool.name, tool.execute) } } },
          session: { get seq() { return events.length }, snapshotEvents: (from, to) => events.slice(from, to) },
        }
        sessions.set(id, events)
        return { agent, dispose() {} }
      },
    },
  })
  start()
  async function request(route, body) {
    const req = Object.assign(Readable.from(body ? [Buffer.from(JSON.stringify(body))] : []), {
      url: '/dsh-bot/api/' + route, headers: { 'x-dsh-bot-client': '1' },
      method: body ? 'POST' : 'GET', socket: { remoteAddress: '127.0.0.1' },
    })
    let status, data
    await handle(req, { writeHead(code) { status = code }, end(buffer) { data = JSON.parse(buffer) } })
    return { status, data }
  }
  return {
    request, start, messages, sessions, tools, saved: () => JSON.parse(fs.readFileSync(file, 'utf8')),
    retry: (assignmentId = 'root') => request('assignment/retry', { assignmentId }),
  }
}

test('concurrent retries send once, ignore replayed turns and report the new result to the source', async (t) => {
  const { retry, messages, request, sessions, saved } = fixture(t)
  const responses = await Promise.all([retry(), retry()])
  assert.deepEqual(responses.map((result) => result.status).sort(), [200, 409])
  const id = responses.find((result) => result.status === 200).data.assignmentId
  assert.equal(messages.length, 1)
  assert.equal(messages[0].id, 'worker')
  assert.equal(saved().assignments[0].status, 'running')
  const source = async () => (await request('state?thread=source')).data.items.find((item) => item.assignmentId === id)
  assert.equal((await source()).status, 'running')
  sessions.get('worker').push(
    { type: 'turn/start', seq: 2 },
    { type: 'assistant/message', seq: 3, data: { message: { content: [{ type: 'text', text: 'result-42' }] } } },
    { type: 'turn/end', seq: 4, data: { reason: { kind: 'completed' } } },
  )
  await request('state?thread=worker')
  assert.equal((await source()).status, 'success')
  assert.equal(messages.length, 2)
  assert.equal(messages[1].id, 'source')
  assert.match(messages[1].text, /result-42/)
  assert.equal((await retry()).status, 409)
  const history = (await request('team')).data.assignments
  assert.ok(history.every((row) => row.canRetry === false))
  assert.equal(history.find((row) => row.id === id).error, '')
  assert.equal(history.find((row) => row.id === id).reported, true)
})

test('retry lineage survives restarts and the original ID cannot bypass the cap', async (t) => {
  const { retry, saved, start, messages } = fixture(t, { failSend: 'worker' })
  for (let n = 1; n <= 3; n++) {
    assert.equal((await retry()).status, 502)
    const latest = saved().assignments[0]
    assert.equal(latest.status, 'failed')
    assert.match(latest.error, /send refused/)
    assert.equal(latest.retryCount, n)
    assert.equal(latest.retryOf, 'root')
    start()
  }
  assert.equal((await retry()).status, 409)
  assert.equal((await retry(saved().assignments[0].id)).status, 409)
  assert.equal(saved().assignments.length, 4)
  assert.equal(messages.length, 0)
})

test('failed session open leaves no phantom assignment', async (t) => {
  const { retry, saved, request } = fixture(t, { failOpen: 'worker' })
  assert.equal((await retry()).status, 502)
  assert.equal((await request('team')).data.total, 1)
  assert.equal(saved().assignments.length, 1)
})

test('archived source disables retry on both API surfaces before opening a session', async (t) => {
  const { retry, request, sessions } = fixture(t, { source: { archived: true } })
  assert.equal((await request('team')).data.assignments[0].canRetry, false)
  assert.equal((await retry()).status, 400)
  assert.equal(sessions.size, 0)
})

test('both private and group dispatch settle failed when their agent rejects the message', async (t) => {
  const { request, saved, tools } = fixture(t, {
    rejectSend: true, source: { kind: 'member', channelId: 'channel' },
    threads: [
      thread('channel', { kind: 'group', memberIds: ['bot-default', 'expert'] }),
      thread('member', { kind: 'member', channelId: 'channel' }),
    ],
  })
  await request('state?thread=source')
  for (const name of ['bot_delegate', 'bot_dispatch']) {
    const execute = tools.get('source/' + name)
    assert.equal(typeof execute, 'function')
    await assert.rejects(execute({ bot: 'expert', task: name }), /send rejected/)
    const row = saved().assignments.find((entry) => entry.prompt === name)
    assert.equal(row.status, 'failed')
    assert.equal(row.error, 'send rejected')
    assert.ok(row.endedAt >= row.createdAt)
  }
  const { data } = await request('state?thread=source')
  assert.deepEqual(data.items.filter((item) => item.kind === 'assignment').map((item) => item.status), ['failed', 'failed'])
})

test('group dispatch drains the previous member turn and never steals its reply or pending input', async (t) => {
  const { request, tools, sessions, messages } = fixture(t, {
    source: { kind: 'member', channelId: 'channel' },
    threads: [
      thread('channel', { kind: 'group', memberIds: ['bot-default', 'expert'] }),
      thread('member', { kind: 'member', channelId: 'channel' }),
    ],
  })
  await request('state?thread=source')
  await request('state?thread=member')
  const dispatch = () => tools.get('source/bot_dispatch')({ bot: 'expert', task: 'new assignment' })
  const events = sessions.get('member')
  const add = (type, data = {}) => events.push({ type, data, seq: events.length + 1 })
  add('turn/start')
  await assert.rejects(dispatch, /成员/)
  add('assistant/message', { message: { content: [{ type: 'text', text: 'independent reply' }] } })
  add('turn/end', { reason: { kind: 'completed' } })
  add('approval/asked', { id: 'pending' })
  await assert.rejects(dispatch, /成员/)
  assert.equal(messages.length, 0)
  add('approval/decided', { id: 'pending' })
  // The agent has finished another independent turn, but the poller hasn't seen it yet.
  add('turn/start')
  add('turn/end', { reason: { kind: 'completed' } })
  const { assignmentId } = await dispatch()
  const channel = (await request('state?thread=channel')).data
  assert.ok(channel.items.some((item) => item.text === 'independent reply'))
  assert.equal(channel.assignments.find((entry) => entry.id === assignmentId).status, 'running')
  assert.deepEqual(messages.map((entry) => entry.id), ['member'])
  add('turn/start')
  add('turn/end', { reason: { kind: 'completed' } })
  await request('state?thread=member')
  await tools.get('member/bot_ask')({ question: 'Continue?' })
  await assert.rejects(dispatch, /成员/)
  assert.deepEqual(messages.map((entry) => entry.id), ['member', 'source'])
})

test('an interrupted retry restores as aborted and consumes its original slot', async (t) => {
  const { retry, start, saved } = fixture(t)
  assert.equal((await retry()).status, 200)
  start()
  assert.equal(saved().assignments[0].status, 'aborted')
  assert.equal((await retry()).status, 200)
  assert.equal(saved().assignments[0].retryCount, 2)
})

test('cleanup keeps active, shared, group and unrelated threads, even when the CLI sends false', async (t) => {
  const { retry, request, saved } = fixture(t, {
    busy: 'busy',
    threads: [
      thread('shared'), thread('member', { kind: 'member', channelId: 'channel', assignmentId: 'g' }),
      thread('busy', { assignmentId: 'b' }), thread('exclusive', { assignmentId: 'x' }),
    ],
    assignments: [assignment('s', 'shared'), assignment('g', 'member'), assignment('b', 'busy'),
      assignment('x', 'exclusive'), assignment('x2', 'exclusive')],
  })
  assert.equal((await retry()).status, 200)
  await request('state?thread=busy')
  const { data } = await request('team/cleanup', { keepRunning: false })
  assert.equal(data.keptRunning, 1)
  assert.equal(data.removedThreads, 1)
  assert.deepEqual(saved().threads.map((entry) => entry.id).sort(), ['busy', 'member', 'shared', 'source', 'worker'])
  assert.equal(saved().lastThreadId, 'source')
  assert.equal(saved().assignments[0].status, 'running')
})
