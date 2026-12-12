import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { apply } from '../index.js'

function boot(t, initial, backup) {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'bot-overview-'))
  const old = process.env.DSH_HOME
  t.after(() => {
    if (old === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = old
    assert.equal(path.dirname(home), path.resolve(os.tmpdir()))
    fs.rmSync(home, { recursive: true, force: true })
  })
  process.env.DSH_HOME = home
  const dir = path.join(home, 'storages', 'dsh-bot')
  const state = path.join(dir, 'state.json')
  const memory = path.join(dir, 'memory', 'bot-newer', 'memory.md')
  fs.mkdirSync(path.dirname(memory), { recursive: true })
  fs.writeFileSync(memory, 'preserve me')
  if (initial !== undefined) fs.writeFileSync(state, initial)
  if (backup !== undefined) fs.writeFileSync(path.join(dir, 'state-backup-1000000000000.json'), backup)
  let handle
  apply({
    get: () => undefined, effect() {}, on: () => () => {},
    webServer: {
      getOrigin: () => 'http://127.0.0.1:0',
      register({ handler }) { handle = handler; return () => {} },
    },
  })
  async function get(route, headers = {}) {
    let status, data
    await handle({ method: 'GET', url: '/dsh-bot/api/' + route, socket: { remoteAddress: '127.0.0.1' }, headers },
      { writeHead(code) { status = code }, end(body) { data = JSON.parse(body) } })
    return { status, data }
  }
  return { get, state, memory }
}

test('overview collapses group members and avoids opening sessions or exposing message content', async (t) => {
  const threads = ['one','two','group','child','old'].map((id) => ({ id, sessionId: id, title: id }))
  threads[1].checkpoint = { prompt: 'private prompt' }
  Object.assign(threads[2], { kind: 'group', sessionId: '', memberIds: ['bot-default'], messages: [{ text: 'private message' }] })
  Object.assign(threads[3], { kind: 'member', channelId: 'group' })
  threads[4].archived = true
  const runs = [
    { threadId: 'one', startedAt: 1, status: 'failed' },
    { threadId: 'one', startedAt: 2, status: 'success', summary: 'private result', inputTokens: 17, outputTokens: 4, reasoningTokens: 7 },
    { threadId: 'child', startedAt: 3, status: 'failed', budgetExceeded: true, budgetReason: 'private reason' },
  ]
  const { get, state } = boot(t, JSON.stringify({ threads, runs }))
  const before = fs.readFileSync(state, 'utf8')
  const { status, data } = await get('overview')
  assert.equal(status, 200)
  assert.equal(data.threads.length, 4)
  assert.deepEqual(Object.fromEntries(data.threads.map((row) => [row.id, row.status])),
    { one: 'success', two: 'resume', group: 'failed', old: 'idle' })
  assert.equal(data.threads.find((row) => row.id === 'old').archived, true)
  assert.doesNotMatch(JSON.stringify(data), /private|sessionId|messages|prompt|summary|workspace|botId/)
  assert.equal((await get('health')).data.liveAgents, 0)
  assert.equal((await get('overview', { 'sec-fetch-site': 'cross-site' })).status, 403)
  assert.equal(fs.readFileSync(state, 'utf8'), before)
  const saved = JSON.parse(before)
  assert.equal(saved.runs[0].budgetExceeded, true)
  assert.equal(saved.runs[0].budgetReason, 'private reason')
  assert.deepEqual([saved.runs[1].inputTokens, saved.runs[1].outputTokens, saved.runs[1].reasoningTokens], [17,4,7])
})

for (const initial of ['{', undefined]) {
  test('unrecoverable state suspends writes and keeps memories (primary ' + (initial ? 'invalid' : 'missing') + ')', async (t) => {
    const { state, get, memory } = boot(t, initial, '{}')
    assert.equal((await get('bootstrap')).status, 503)
    assert.equal((await get('overview')).data.code, 'STATE_UNAVAILABLE')
    assert.equal(fs.existsSync(state) ? fs.readFileSync(state, 'utf8') : undefined, initial)
    assert.equal(fs.readFileSync(memory, 'utf8'), 'preserve me')
  })
}

test('restoring an older backup preserves unlisted memory directories', async (t) => {
  const { get, memory } = boot(t, '{', '{"threads":[]}')
  assert.equal((await get('health')).status, 200)
  assert.equal(fs.readFileSync(memory, 'utf8'), 'preserve me')
})

test('new installations can still initialize', async (t) => {
  const { state, get } = boot(t)
  assert.equal((await get('overview')).data.threads.length, 1)
  assert.equal(JSON.parse(fs.readFileSync(state, 'utf8')).bots.length, 1)
})
