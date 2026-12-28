import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { test } from 'node:test'
import { apply } from '../index.js'

// DSH 0.3.0-rc.2 exports the CUA provider on the host. The tool registry,
// question waterfall and tools/result notifications are scoped per agent.
function fixture(t, options = {}) {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval', 'Date'], now: 1800000000000 })
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-cua-'))
  const oldHome = process.env.DSH_HOME
  t.after(() => {
    if (oldHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = oldHome
    assert.equal(path.dirname(home), path.resolve(os.tmpdir()))
    fs.rmSync(home, { recursive: true, force: true })
  })
  process.env.DSH_HOME = home
  const dir = path.join(home, 'storages', 'dsh-bot')
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, 'state.json')
  const model = options.model || { provider: 'deepseek-official', model: 'deepseek-flash' }
  const botWorkspace = Object.hasOwn(options, 'botWorkspace') ? options.botWorkspace : home
  fs.writeFileSync(file, JSON.stringify({
    bots: [{ id: 'bot-default', name: 'Test', role: 'lead', workspace: botWorkspace, ...model }],
    activeBotId: 'bot-default', lastThreadId: 'a',
    threads: ['a', 'b'].map((id) => ({
      id, sessionId: 'session-' + id, botId: 'bot-default', created: id === 'b', title: '演示',
    })),
  }))
  const actors = new Map()
  let handle
  let routeAuth
  const preset = options.preset || 'ptc'
  const services = {
    agentDefaultModel: { currentSelection: () => model },
    agentPresets: {
      async resolve() { return { id: preset } },
      async mount(scope) { scope.preset = preset },
      composedPreset(scope) { return scope.preset },
    },
    llm: { listModels: async () => options.models || [model] },
    ...(options.enabled === false ? { cuaEnabled: false } : {
      cuaEnabled: true,
      computerUse: { providerName: 'dsh-cua' },
      cuaAccess: { systemInputConfiguration: () => ({ blocked: true }) },
      userQuestions: {},
    }),
    ...(options.workspaceRegistry ? { workspaceRegistry: options.workspaceRegistry } : {}),
  }
  async function open(init) {
    const sessionId = init.sessionId || init.resumeSessionId
    const id = sessionId.startsWith('session-') && sessionId.length === 9 ? sessionId.slice(-1) : sessionId
    const events = []
    const hooks = new Map()
    const prompts = new Map()
    const skills = new Map()
    let disposed = false
    const toolNames = new Set(options.enabled === false ? [] : [preset === 'ptc' ? 'run_code' : 'cua_run_code'])
    const scoped = {
      systemPrompt: {
        section: (s) => prompts.set(s.name, s.text),
        context: (s) => prompts.set(s.name, s.text),
      },
      skills: {
        async get(name) { return name === 'computer-use' ? { name, provider: 'dsh-cua' } : skills.get(name) },
        register(s) { skills.set(s.name, s) },
      },
      get(key) { return this[key] ?? services[key] },
      tools: {
        get: (name) => toolNames.has(name) ? { name } : undefined,
        register(tool) { toolNames.add(tool.name) },
        guard(guard) { hooks.set('guard', guard) },
      },
      on(key, handler) { hooks.set(key, handler); return () => hooks.delete(key) },
    }
    await init.setup(scoped)
    const event = (type, data = {}) => events.push({ seq: events.length + 1, type, data, time: Date.now() })
    const agent = {
      id: sessionId, ctx: scoped, status: 'idle',
      session: { get seq() { return events.length }, snapshotEvents: (a, b) => events.slice(a, b) },
      cancel() { this.status = 'idle' },
      followup(message) {
        this.lastInput = message.content[0].text
        this.status = 'running'
        event('user/message', message)
        event('turn/start')
      },
    }
    let calls = 0
    const call = (method, params = {}) => ({
      agent, name: 'cua', arguments: { method, params },
      callId: 'inner-' + (++calls), rootCallId: 'ptc-' + calls, signal: new AbortController().signal,
    })
    const guard = (exec) => hooks.get('guard')(exec)
    const result = (exec, value, error) => hooks.get('tools/result')?.(exec, error
      ? { isError: true, error: { code: error }, content: [] }
      : { isError: false, value, content: [] })
    const run = (method, params, value, error) => {
      const exec = call(method, params)
      assert.equal(guard(exec), undefined, 'guard rejected ' + method)
      result(exec, value, error)
    }
    const read = (tree, snapshotId = 's1', target = win) =>
      run('getState', target, { ...target, tree, snapshotId, windows: [], truncated: false })
    const finish = (text = '已按要求处理并检查窗口结果。') => {
      event('assistant/message', { message: { content: [{ type: 'text', text }] } })
      event('turn/end', { reason: { kind: 'completed' } })
      agent.status = 'idle'
    }
    actors.set(id, { agent, hooks, prompts, skills, call, guard, run, read, finish, event, result, init, get disposed() { return disposed } })
    return { agent, dispose() { disposed = true } }
  }
  const hostListeners = new Map()
  const hostOn = (name, fn) => {
    const list = hostListeners.get(name) || []
    list.push(fn)
    hostListeners.set(name, list)
    return () => {
      const index = list.indexOf(fn)
      if (index >= 0) list.splice(index, 1)
    }
  }
  const hostEmit = async (name, ...args) => {
    await Promise.all([...(hostListeners.get(name) || [])].map((fn) => fn(...args)))
  }
  const host = {
    effect() {}, on: hostOn, get: (name) => services[name],
    agents: { create: open, resume: open },
    webServer: {
      getOrigin: () => 'http://127.0.0.1:0',
      register(route) { handle = route.handler; routeAuth = route.auth; return () => {} },
    },
  }
  const restart = () => apply(host)
  restart()
  async function request(route, body, expected = 200) {
    const req = Object.assign(Readable.from(body ? [Buffer.from(JSON.stringify(body))] : []), {
      url: '/dsh-bot/api/' + route, headers: { 'x-dsh-bot-client': '1' },
      method: body ? 'POST' : 'GET', socket: { remoteAddress: '127.0.0.1' },
    })
    let status, data
    await handle(req, { writeHead(code) { status = code }, end(buffer) { data = JSON.parse(buffer) } })
    assert.equal(status, expected, route + ': ' + (data.error || ''))
    return data
  }
  const state = (id = 'a') => request('state?thread=' + id)
  const start = async (id = 'a', text = '在演示应用中保存草稿') => {
    await request('send', { threadId: id, text })
    await state(id)
    return actors.get(id)
  }
  return { request, services, actors, dir, restart, start, state, routeAuth: () => routeAuth, hostEmit, saved: () => JSON.parse(fs.readFileSync(file, 'utf8')) }
}

const win = { appHandle: 'demo-app', windowId: 'editor' }
const other = { appHandle: 'demo-app', windowId: 'preview' }
const click = { ...win, snapshotId: 's1', elementId: 'save' }
const ok = { dispatched: true }

test('the host capability, preset and current model determine the native route on create and resume', async (t) => {
  const { state, actors, services } = fixture(t)
  for (const id of ['a', 'b']) {
    const { desktop } = await state(id)
    assert.equal(desktop.route, 'ptc')
    assert.equal(desktop.model, 'deepseek-flash')
    assert.equal(desktop.recommended, true)
    assert.equal(desktop.skill, true)
    assert.equal(desktop.systemInput, 'blocked')
    const { prompts, skills } = actors.get(id)
    const persona = prompts.get('dsh-bot/identity')
    assert.doesNotMatch(persona, /uia\.py|computer\.py|edge\.py|apps\.py|web_batch\.py/)
    assert.match(prompts.get('dsh-bot/runtime')(), /computer-use/)
    assert.match(skills.get('bot-desktop').content, /getAccessibilityTree/)
    assert.equal(skills.has('computer-use'), false, 'never replace host rules')
  }
  services.cuaEnabled = false
  assert.equal((await state()).desktop.route, 'disabled')
})

test('other presets use cua_run_code and custom provider selections survive a catalog refresh', async (t) => {
  const model = { provider: 'custom', model: 'vision-1214' }
  const { state, start } = fixture(t, { preset: 'native', model, models: [{ id: 'deepseek-flash' }, { id: model.model }] })
  const actor = await start()
  assert.equal(actor.init.agentOptions.model, model.model)
  const { desktop } = await state()
  assert.equal(desktop.route, 'program')
  assert.equal(desktop.recommended, false)
  assert.match(actor.prompts.get('dsh-bot/runtime')(), /cua_run_code/)
})

test('disabled provider leaves ordinary tasks available and never advertises CUA as ready', async (t) => {
  const { state, start } = fixture(t, { enabled: false })
  await start()
  assert.equal((await state()).desktop.route, 'disabled')
})

test('re-observe the same window after each input, including repeated PTC reads', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  assert.match(a.guard(a.call('click', click)), /观察/)
  a.read('待保存')
  assert.match(a.guard(a.call('click', { ...click, windowId: 'preview' })), /观察/)
  assert.match(a.guard(a.call('click', { ...click, snapshotId: 'old' })), /快照/)
  a.run('click', click, ok)
  assert.match(a.guard(a.call('click', click)), /观察/)
  a.read('另一个窗口', 's2', other)
  assert.equal((await state()).desktop.report.pending, 1)
  a.read('保存中', 's3')
  a.read('已保存', 's4')
  a.read('已同步', 's5')
  const { report } = (await state()).desktop
  assert.equal(report.observations, 5)
  assert.equal(report.actions, 1)
  assert.equal(report.rechecked, 1)
  assert.equal(report.pending, 0)
  assert.equal(report.blocked, 4)
  t.mock.timers.tick(100_000)
  assert.match(a.guard(a.call('typeText', { ...win, text: 'x' })), /观察/)
})

test('unchanged screen prevents duplicate submission, but a different action or real progress is allowed', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  a.read('提交订单')
  a.run('click', click, ok)
  a.read('提交订单', 's2')
  assert.match(a.guard(a.call('click', { ...click, snapshotId: 's2' })), /重复/)
  a.read('已进入下一页', 's3')
  a.run('click', { ...click, snapshotId: 's3' }, ok)
  a.read('已完成', 's4')
  const { report } = (await state()).desktop
  assert.equal(report.actions, 2)
  assert.equal(report.unchanged, 1)
  assert.equal(report.rechecked, 2)
})

test('failed dispatch, stale reads and held-input release have distinct outcomes', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  a.read('编辑')
  a.run('click', click, { dispatched: false })
  a.run('getState', win, null, 'STALE_WINDOW')
  assert.match(a.guard(a.call('typeText', { ...win, text: 'x' })), /观察/)
  a.read('编辑', 's2')
  a.run('sendKeyEvent', { ...win, key: 'Shift', direction: 'down' }, ok)
  a.run('sendKeyEvent', { ...win, key: 'Shift', direction: 'up' }, ok)
  a.read('编辑', 's3')
  const { report } = (await state()).desktop
  assert.equal(report.failed, 2)
  assert.equal(report.pending, 0)
  assert.equal(report.actions, 2)
  assert.equal(report.observations, 3)
})

test('only one Bot can modify the desktop, even across sessions, and stop invalidates old reads', async (t) => {
  const { start, request, state } = fixture(t)
  const a = await start()
  const b = await start('b')
  a.read('编辑')
  b.read('编辑')
  a.run('click', click, ok)
  assert.match(b.guard(b.call('click', click)), /占用/)
  await request('stop', { threadId: 'a' })
  assert.match(b.guard(b.call('click', click)), /观察/)
  b.read('已就绪')
  b.run('click', click, ok)
  assert.equal((await state('b')).desktop.report.pending, 1)
})

test('observation mode rejects CUA writes even from a program, and is immutable while running', async (t) => {
  const { start, request, state, saved } = fixture(t)
  await request('desktop/mode', { threadId: 'a', mode: 'unexpected' }, 400)
  await request('desktop/mode', { threadId: 'a', mode: 'inspect' })
  const a = await start()
  assert.equal((await state()).desktop.mode, 'inspect')
  a.read('演示')
  assert.match(a.guard(a.call('click', click)), /观察/)
  assert.match(a.guard(a.call('newNativeAction', win)), /观察|支持/)
  await request('desktop/mode', { threadId: 'a', mode: 'auto' }, 409)
  assert.equal(saved().threads.find((r) => r.id === 'a').desktopMode, 'inspect')
  await request('stop', { threadId: 'a' })
  await request('desktop/mode', { threadId: 'a', mode: 'off' })
  assert.match(a.guard(a.call('getState', win)), /关闭/)
  assert.match(a.guard({ name: 'cua_run_code', arguments: { code: 'f()' } }), /关闭/)
  assert.equal(a.guard({ name: 'read', arguments: { file_path: 'example.md' } }), undefined)
})

test('screenshot coordinates are validated against the returned image and never exposed as pixels or data', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  const shot = { windowId: win.windowId, pixelWidth: 600, pixelHeight: 450, data: 'PRIVATE_PIXELS', coordinateSpace: 'screenshot-pixels' }
  a.run('screenshot', win, shot)
  assert.match(a.guard(a.call('click', { ...win, x: 600, y: 42 })), /范围/)
  a.run('click', { ...win, x: 599, y: 449 }, ok)
  a.run('screenshot', win, { ...shot, data: 'NEW_PIXELS' })
  const { desktop } = await state()
  assert.equal(desktop.report.rechecked, 1)
  assert.equal(desktop.report.screenshots, 2)
  assert.doesNotMatch(JSON.stringify(desktop), /PIXELS|demo-app|editor|pixelWidth/)
})

test('normalized coordinates and relative pointer motion follow the DSH 0.4 CUA contract', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  a.read('窗口内容')
  const normalized = { ...win, x: 500, y: 500, normalized: true }
  // a.run asserts the guard's undefined result: a tree observation is enough for normalized coordinates.
  a.run('click', normalized, ok)
  a.read('已点击', 's2')
  assert.match(a.guard(a.call('click', { ...win, x: 1000, y: 0, normalized: true })), /范围/)
  a.read('已刷新', 's3')
  assert.match(a.guard(a.call('click', { ...win, x: 5, y: 5 })), /观察/, 'absolute pixels still need a screenshot')
  a.read('已刷新', 's4')
  const motion = { ...win, x: -30, y: 20, moveBy: true }
  // a.run asserts the guard's undefined result: moveBy accepts relative pixel deltas.
  a.run('mouseMove', motion, ok)
  const { report } = (await state()).desktop
  assert.equal(report.actions, 2)
})

test('workspace resolution reads the default environment directory from DSH 0.4', async (t) => {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-bot-workspace-'))
  t.after(() => fs.rmSync(workspace, { recursive: true, force: true }))
  const registry = {
    list: () => [{ id: 'w1', defaultEnvironmentId: 'env1', updatedAt: Date.now() }],
    environments: { mainDirectory: (id) => (id === 'env1' ? workspace : null) },
  }
  const { start, actors } = fixture(t, { botWorkspace: null, workspaceRegistry: registry })
  await start()
  assert.equal(actors.get('a').init.meta.cwd, workspace)
})

test('DSH workspace/session-stop requests dispose only the matching Bot agent', async (t) => {
  const { start, actors, hostEmit } = fixture(t)
  await start('a')
  await start('b')
  assert.equal(actors.get('a').disposed, false)
  assert.equal(actors.get('b').disposed, false)
  await hostEmit('workspace/session-stop', { sessionIds: ['session-a'] })
  assert.equal(actors.get('a').disposed, true)
  assert.equal(actors.get('b').disposed, false)
  await hostEmit('workspace/session-stop', { sessionId: 'session-b' })
  assert.equal(actors.get('b').disposed, true)
})

test('DSH session-stop also disables a local routine on the stopped session', async (t) => {
  const { request, hostEmit, state, actors } = fixture(t)
  const created = await request('routine/create', {
    botId: 'bot-default', title: 'Stop me', prompt: 'run', schedule: { kind: 'every', seconds: 600 }, enabled: true,
  })
  let snapshot = await state()
  const thread = snapshot.threads.find((item) => item.id === created.threadId)
  assert.ok(thread)
  assert.equal(snapshot.routines.find((item) => item.id === created.routine.id).enabled, true)
  await hostEmit('workspace/session-stop', { sessionIds: [thread.sessionId] })
  snapshot = await state()
  assert.equal(snapshot.routines.find((item) => item.id === created.routine.id).enabled, false)
  assert.equal(actors.get(thread.sessionId).disposed, true)
})

test('native permission is delegated to DSH exactly once, never granted by the Bot API, and cleared on abort', async (t) => {
  const { start, state, request } = fixture(t)
  const a = await start()
  const ask = a.hooks.get('user-questions/request')
  const signal = new AbortController()
  const questions = [{ id: 'cua-app-access', intent: { kind: 'approval', subject: { name: 'Demo', icon: 'PRIVATE_ICON' } } }]
  let calls = 0
  const pending = Promise.withResolvers()
  const delegated = ask({ questions, agent: a.agent, signal: signal.signal }, () => { calls++; return pending.promise })
  const first = await state()
  assert.equal(first.approval.native, true)
  assert.equal(first.approval.sessionId, a.agent.id)
  assert.equal(first.approval.toolName, 'cua-app-access')
  assert.match(first.approval.reason, /Demo/)
  assert.doesNotMatch(JSON.stringify(first), /PRIVATE_ICON/)
  await request('approval', { threadId: 'a', approvalId: first.approval.id, decision: 'allowed-once' }, 409)
  assert.equal((await state()).approval.id, first.approval.id)
  const answer = { answers: [{ id: 'cua-app-access', selected: ['Deny'] }] }
  pending.resolve(answer)
  assert.equal(await delegated, answer)
  assert.equal(calls, 1)
  assert.equal((await state()).approval, null)
  const system = { id: 'cua-system-input', intent: { kind: 'approval' } }
  const native = Promise.withResolvers()
  const active = ask({ questions: [system], agent: a.agent, signal: signal.signal }, () => native.promise)
  assert.equal((await state()).approval.toolName, 'cua-system-input')
  signal.abort()
  assert.equal((await state()).approval, null)
  native.reject(new Error('cancelled'))
  await assert.rejects(active, /cancelled/)
  assert.equal(await ask({ questions: [{ id: 'other' }] }, () => 'ordinary'), 'ordinary')
})

function consentRequest(agent, name, signal, id = 'cua-app-access') {
  return { agent, signal, questions: [{ id, intent: { kind: 'approval', subject: { name } } }] }
}

test('one new application prompt per turn, even with many getApp calls and cached grants', async (t) => {
  const { start, state, saved } = fixture(t)
  const a = await start()
  const ask = a.hooks.get('user-questions/request')
  const controller = new AbortController()
  let prompts = 0
  const approved = { answers: [{ id: 'cua-app-access', selected: ['Allow for this session'] }] }
  const show = async () => { prompts++; return approved }
  const consent = () => ask(consentRequest(a.agent, 'TEST_PRIVATE_APP', controller.signal), show)
  const get = a.call('getApp', { selector: 'Demo' })
  assert.equal(a.guard(get), undefined)
  assert.equal(await consent(), approved)
  a.result(get, { appHandle: 'demo' })
  // A cached grant causes no new question and remains usable.
  a.run('getApp', { selector: 'Demo' }, { appHandle: 'demo' })
  const next = a.call('getApp', { selector: 'Other' })
  assert.equal(a.guard(next), undefined)
  await assert.rejects(consent(), /授权/)
  a.result(next, null, 'PROVIDER_ERROR')
  for (let i = 0; i < 10; i++) assert.match(a.guard(a.call('getApp', { selector: 'Other' + i })), /授权|权限/)
  assert.equal(prompts, 1)
  assert.equal((await state()).approval, null)
  a.finish()
  await state()
  t.mock.timers.tick(1200)
  assert.equal(saved().runs[0].desktop.consentPaused, true)
  assert.notEqual(saved().runs[0].verification.status, 'passed')
  assert.doesNotMatch(JSON.stringify(saved()), /TEST_PRIVATE_APP/)
  await start()
  assert.equal(await consent(), approved)
  assert.equal(prompts, 2)
})

test('overlapping native application requests cannot hide the first prompt or open another card', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  const b = await start('b')
  const first = Promise.withResolvers()
  const ask = (actor, name, next) => actor.hooks.get('user-questions/request')(
    consentRequest(actor.agent, name, new AbortController().signal), next)
  const delegated = ask(a, 'First', () => first.promise)
  let extra = 0
  for (const actor of [b, a]) await assert.rejects(ask(actor, 'Second', () => { extra++ }), /授权/)
  assert.equal(extra, 0)
  assert.equal((await state()).approval.reason, 'First')
  assert.equal((await state('b')).approval, null)
  first.resolve({ answers: [] })
  await delegated
  assert.equal((await state()).approval, null)
})

test('late native replies and aborted requests cannot reopen a stopped task', async (t) => {
  const { start, state, request } = fixture(t)
  const a = await start()
  const ask = a.hooks.get('user-questions/request')
  const controller = new AbortController()
  const first = Promise.withResolvers()
  const delegated = ask(consentRequest(a.agent, 'Stopped', controller.signal), () => first.promise)
  await request('stop', { threadId: 'a' })
  assert.equal((await state()).approval, null)
  const b = await start('b')
  const second = Promise.withResolvers()
  const active = b.hooks.get('user-questions/request')(consentRequest(b.agent, 'Current'), () => second.promise)
  first.resolve({ answers: [{ id: 'cua-app-access', selected: ['Allow for this session'] }] })
  await assert.rejects(delegated, /停止|取消/)
  assert.equal((await state('b')).approval.reason, 'Current')
  controller.abort()
  let opened = false
  await assert.rejects(ask(consentRequest(a.agent, 'Late', controller.signal), () => { opened = true }), /停止|取消/)
  assert.equal(opened, false)
  second.resolve({ answers: [] })
  await active
})

test('a claimed success cannot satisfy a UI assertion without fresh matching native evidence', async (t) => {
  const { start, state, saved } = fixture(t)
  const prompt = '编辑并保存\n界面验收：已保存'
  const a = await start('a', prompt)
  a.read('已保存')
  a.run('click', click, ok)
  a.read('已保存', 's2', other)
  a.finish('已经保存成功，提示已保存。')
  const snap = await state()
  assert.equal(snap.desktop.report.expectation, 'unread')
  t.mock.timers.tick(1200)
  const run = saved().runs.find((r) => r.threadId === 'a')
  assert.equal(run.desktop.pending, 1)
  assert.notEqual(run.verification.status, 'passed')
  assert.match(run.verification.note, /回读|复查/)
  const b = await start('b', prompt)
  b.read('待保存')
  b.run('click', click, ok)
  b.read('目标文件已保存', 's3')
  b.finish()
  await state('b')
  t.mock.timers.tick(1200)
  const good = saved().runs.find((r) => r.threadId === 'b')
  assert.equal(good.desktop.expectation, 'matched')
  assert.equal(good.verification.status, 'passed')
  assert.doesNotMatch(JSON.stringify(good), /目标文件/)
})

test('raw desktop inputs, program source, UI trees, errors and screenshots stay out of Bot records', async (t) => {
  const { start, state, dir, saved } = fixture(t)
  const a = await start()
  a.read('PRIVATE_WINDOW_TREE')
  const payloads = [
    ['cua', { method: 'typeText', params: { ...win, text: 'PRIVATE_TEXT' } }],
    ['run_code', { code: 'await hiddenAlias("PRIVATE_JS")', description: 'PRIVATE_DESC' }],
    ['cua_run_code', { code: 'PRIVATE_PROGRAM' }],
  ]
  for (const [name, args] of payloads) {
    const callId = name + '-id'
    a.event('tool/call', { name, callId, arguments: JSON.stringify(args) })
    const exec = { callId, agent: a.agent, name, arguments: args }
    assert.equal(a.guard(exec), undefined)
    a.result(exec, ok)
    a.event('tool/result', {
      message: { toolCallId: callId, content: [{ type: 'text', text: 'PRIVATE_RESULT' }] },
      error: { name: 'Error', reason: 'PRIVATE_ERROR' },
    })
  }
  a.finish()
  const snap = await state()
  t.mock.timers.tick(1200)
  const audit = fs.readFileSync(path.join(dir, 'audit/tool-audit.jsonl'), 'utf8')
  assert.ok(snap.items.some((row) => row.kind === 'activity'))
  assert.doesNotMatch(JSON.stringify(snap) + JSON.stringify(saved()) + audit, /PRIVATE_/)
})

test('a late result after cancellation cannot approve or unlock another turn', async (t) => {
  const { start, request, state } = fixture(t)
  const a = await start()
  a.read('目标')
  const pending = a.call('click', click)
  assert.equal(a.guard(pending), undefined)
  await request('stop', { threadId: 'a' })
  const b = await start('b')
  b.read('目标')
  assert.match(b.guard(b.call('click', click)), /占用/)
  a.result(pending, ok)
  assert.equal((await state()).desktop.report.actions, 0)
  assert.match(b.guard(b.call('click', click)), /观察/)
})

test('PTC program wrappers can read a changing window repeatedly, without exempting ordinary program loops', async (t) => {
  const { start } = fixture(t)
  const a = await start()
  const wrapper = (id, code) => ({ agent: a.agent, name: 'run_code', arguments: { code }, callId: id, rootCallId: id })
  for (let i = 0; i < 7; i++) {
    const id = 'program-' + i
    const program = wrapper(id, 'await inspectWindow()')
    assert.equal(a.guard(program), undefined)
    const exec = { ...a.call('getState', win), rootCallId: id }
    assert.equal(a.guard(exec), undefined)
    a.result(exec, { ...win, tree: 'page ' + i, snapshotId: 't' + i })
    a.result(program, {})
  }
  assert.equal(a.guard(wrapper('x1', 'repeat()')), undefined)
  assert.equal(a.guard(wrapper('x2', 'repeat()')), undefined)
  assert.match(a.guard(wrapper('x3', 'repeat()')), /重复/)
})

test('a final failed read or an empty tree cannot certify a screen text match', async (t) => {
  const { start, state, saved } = fixture(t)
  const a = await start('a', '确认保存\n界面验收：已保存')
  a.read('草稿')
  a.run('click', click, ok)
  a.read('', 's2')
  assert.equal((await state()).desktop.report.pending, 1)
  a.read('已保存', 's3')
  a.run('getState', win, null, 'WINDOW_NOT_FOUND')
  assert.equal((await state()).desktop.report.expectation, 'unread')
  a.finish()
  await state()
  t.mock.timers.tick(1200)
  assert.notEqual(saved().runs[0].verification.status, 'passed')
})

test('rejected access and missing observations are never retried by the unattended watchdog', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  a.run('getApp', { selector: 'test' }, null, 'APP_ACCESS_DENIED')
  assert.match(a.guard(a.call('getApp', { selector: 'test' })), /拒绝|权限/)
  a.finish()
  await state()
  assert.equal((await state()).desktop.report.failed, 1)
})

test('desktop controls respect the latest live model, without mutating a resumed session', async (t) => {
  const { actors, state } = fixture(t)
  await state('b')
  const actor = actors.get('b')
  actor.agent.model = { current: () => ({ provider: 'custom', model: 'alternate' }) }
  const { desktop } = await state('b')
  assert.equal(desktop.model, 'alternate')
  assert.equal(desktop.recommended, false)
})

test('ordinary PTC output remains useful when the session has never accessed a window', async (t) => {
  const { start, state } = fixture(t)
  const a = await start('a', '数一下项目文件')
  const callId = 'plain'
  a.event('tool/call', { callId, name: 'run_code', arguments: JSON.stringify({ code: 'countFiles()' }) })
  a.event('tool/result', { message: { toolCallId: callId, content: [{ type: 'text', text: 'count=42' }] } })
  assert.equal((await state()).items.find((row) => row.kind === 'activity').result, 'count=42')
})

test('restart keeps a sanitized checkpoint, restores the CUA mode and never replays the click', async (t) => {
  const { request, state, saved, start, restart, actors } = fixture(t)
  const a = await start('a', '保存草稿\n界面验收：草稿已保存')
  a.read('未保存')
  a.run('click', click, ok)
  t.mock.timers.tick(600)
  assert.equal(saved().runs[0].desktop.pending, 1)
  restart()
  const revived = await state()
  assert.equal(revived.desktop.report.pending, 1)
  assert.equal(revived.desktop.previous, true)
  assert.match(revived.checkpoint.lastTool, /click/)
  assert.doesNotMatch(JSON.stringify(revived.checkpoint), /demo-app|editor|elementId/)
  assert.equal(actors.get('a').agent.lastInput, undefined)
  await request('resume', { threadId: 'a' })
  const resumed = actors.get('a')
  assert.match(resumed.agent.lastInput, /禁止重放/)
  await state()
  assert.match(resumed.guard(resumed.call('click', click)), /观察/)
  resumed.read('草稿已保存')
  assert.equal((await state()).desktop.report.expectation, 'matched')
})

test('an unchanged window with pre-existing text stays in review until a human checks it', async (t) => {
  const { start, request, state, saved } = fixture(t)
  const a = await start('a', '保存一份新副本\n界面验收：已保存')
  a.read('已保存')
  a.run('click', click, ok)
  a.read('已保存', 's2')
  a.finish()
  await state()
  t.mock.timers.tick(500)
  const run = saved().runs[0]
  assert.equal(run.verification.status, 'needs_review')
  const overview = async () => (await request('overview')).threads.find((r) => r.id === 'a')
  assert.equal((await overview()).status, 'review')
  await request('run/verify', {runId: run.id, status: 'passed'})
  assert.equal((await overview()).status, 'success')
})

test('capturing an inspection skill keeps the read-only boundary and discards all stale arguments', async (t) => {
  const { request, start, state, actors } = fixture(t)
  await request('desktop/mode', {threadId:'a', mode:'inspect'})
  const a = await start('a', '查看批次\n界面验收：演示')
  a.read('演示窗口')
  a.finish()
  await state()
  await request('desktop/mode', {threadId:'a', mode:'auto'})
  const { skill } = await request('skill/capture', { threadId:'a' })
  assert.equal(skill.desktopMode, 'inspect')
  assert.deepEqual(skill.workflow, [])
  assert.match(skill.steps.join(' '), /getState/)
  assert.doesNotMatch(JSON.stringify(skill), /demo-app|editor|演示窗口/)
  const { threadId } = await request('skill/run', { id: skill.id })
  const fresh = await state(threadId)
  assert.equal(fresh.desktop.mode, 'inspect')
  assert.match(actors.get(fresh.thread.sessionId).agent.lastInput, /重新定位/)
})

test('only an input actually held by this Bot may be released outside the read/write sequence', async (t) => {
  const { start, request, state } = fixture(t)
  await request('desktop/mode', { threadId: 'a', mode: 'inspect' })
  const a = await start()
  a.read('静态信息')
  const up = { ...win, key: 'Shift', direction: 'up' }
  assert.match(a.guard(a.call('sendKeyEvent', up)), /仅观察|按下/)
  assert.match(a.guard(a.call('toggleMouse', { ...win, direction: 'up', mouseButton: 'left' })), /仅观察|按下/)
  assert.equal((await state()).desktop.report.actions, 0)
  const b = await start('b')
  b.read('准备')
  b.run('sendKeyEvent', { ...up, direction: 'down' }, ok)
  for (const mismatch of [{ key: 'Control' }, other, { useSystemInput: true }]) {
    assert.match(b.guard(b.call('sendKeyEvent', { ...up, ...mismatch })), /按下|匹配/)
  }
  b.run('sendKeyEvent', up, ok)
  b.read('已松开')
  assert.match(b.guard(b.call('sendKeyEvent', up)), /按下|匹配/)
})

test('all UI check lines must be present in one current tree, including English checks', async (t) => {
  const { start, state, saved } = fixture(t)
  const a = await start('a', '查看订单\n界面验收：订单已保存\nUI check: LAB-042')
  a.read('订单已保存')
  assert.equal((await state()).desktop.report.expectation, 'missing')
  a.read('LAB-042')
  assert.equal((await state()).desktop.report.expectation, 'missing')
  a.read('LAB-042 订单已保存')
  assert.equal((await state()).desktop.report.expectation, 'matched')
  a.finish()
  await state()
  t.mock.timers.tick(600)
  assert.equal(saved().runs[0].verification.status, 'passed')
  const b = await start('b', 'Check the sample\nUI check: Saved')
  b.read('Pending')
  assert.equal((await state('b')).desktop.report.expectation, 'missing')
})

test('changing unrelated window content cannot prove a label that predates the write', async (t) => {
  const { start, state, saved } = fixture(t)
  const a = await start('a', '保存\n界面验收：已保存')
  a.read('旧记录 已保存 12:00')
  a.run('click', click, ok)
  a.read('旧记录 已保存 12:01', 's2')
  a.finish()
  await state()
  t.mock.timers.tick(500)
  assert.equal(saved().runs[0].verification.status, 'needs_review')
  assert.match(saved().runs[0].verification.note, /操作前/)
})

test('a different observation format does not silently authorize an identical submission', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  a.read('发送')
  a.run('click', click, ok)
  a.read('发送', 's2')
  a.run('screenshot', win, { ...win, data: 'demo image', pixelWidth: 256, pixelHeight: 128 })
  a.read('发送', 's3')
  assert.match(a.guard(a.call('click', { ...click, snapshotId: 's3' })), /重复/)
  assert.equal((await state()).desktop.report.unconfirmed, true)
  a.read('已发送', 's4')
  assert.equal((await state()).desktop.report.unconfirmed, false)
})

test('desktop diagnostics inspect cold and finished tasks without opening an agent or reading windows', async (t) => {
  const { request, start, state, actors, restart } = fixture(t)
  await request('desktop', null, 400)
  await request('desktop?thread=missing', null, 404)
  await request('desktop/mode', { threadId: 'a', mode: 'inspect' })
  const cold = await request('desktop?thread=a')
  assert.equal(cold.loaded, false)
  assert.equal(cold.desktop.mode, 'inspect')
  assert.equal(cold.desktop.report, null)
  assert.equal(actors.size, 0)
  const a = await start('a', '检查演示界面\n界面验收：已完成')
  a.read('已完成 / 非公开控件文本')
  a.finish()
  await state()
  const hot = await request('desktop?thread=a')
  assert.equal(hot.loaded, true)
  assert.equal(hot.desktop.previous, true)
  assert.equal(hot.desktop.report.observations, 1)
  assert.equal(hot.desktop.report.expectation, 'matched')
  assert.doesNotMatch(JSON.stringify(hot), /非公开控件文本|已完成|界面验收/)
  t.mock.timers.tick(1000)
  restart()
  const reopened = await request('desktop?thread=a')
  assert.equal(reopened.loaded, false)
  assert.deepEqual(reopened.desktop.report, hot.desktop.report)
  assert.equal(reopened.desktop.previous, true)
})

test('desktop CLI uses only scoped diagnostics and mode endpoints, including IDs with separators', async (t) => {
  const { createServer } = await import('node:http')
  const { execFile } = await import('node:child_process')
  const { fileURLToPath } = await import('node:url')
  const { promisify } = await import('node:util')
  const requests = []
  const server = createServer(async (req, res) => {
    let text = ''
    for await (const chunk of req) text += chunk
    requests.push([req.method, req.url, text ? JSON.parse(text) : null])
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ ok: true, mode: 'inspect' }))
  })
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const run = async (...args) => promisify(execFile)(process.execPath, [
    fileURLToPath(new URL('./bot_cli.mjs', import.meta.url)),
    'desktop', '--api', 'http://127.0.0.1:' + server.address().port, ...args,
  ])
  const id = 'a & b/1'
  for (const opts of [[], ['--mode', 'inspect']]) {
    const read = await run('--thread', id, ...opts)
    assert.equal(JSON.parse(read.stdout).mode, 'inspect')
  }
  await assert.rejects(run('--mode', 'off'), { code: 1 })
  await assert.rejects(run('--thread', id, '--mode', 'invalid'), { code: 1 })
  await assert.rejects(run('--thread', id, '--mode'), { code: 1 })
  assert.deepEqual(requests, [
    ['GET', '/desktop?thread=a%20%26%20b%2F1', null],
    ['POST', '/desktop/mode', { threadId: id, mode: 'inspect' }],
  ])
})

test('an app-level launch or activation can be rechecked on Windows through its concrete window', async (t) => {
  const { start, state } = fixture(t)
  const a = await start('a', '启动演示应用\n界面验收：欢迎')
  const app = { appHandle: win.appHandle }
  a.run('launchApp', app, ok)
  a.read('欢迎', 'other', { ...win, appHandle: 'other' })
  assert.equal((await state()).desktop.report.expectation, 'unread')
  a.run('listWindows', app, [{ windowId: win.windowId }])
  a.read('欢迎')
  const { report } = (await state()).desktop
  assert.equal(report.expectation, 'matched')
  assert.equal(report.pending, 0)
  assert.equal(report.rechecked, 1)
  a.run('show', app, { ...ok, windowId: win.windowId })
  a.read('欢迎', 's2', other)
  assert.equal((await state()).desktop.report.pending, 1)
  a.read('欢迎', 's3')
  assert.equal((await state()).desktop.report.pending, 0)
  a.run('launchApp', app, {})
  assert.equal((await state()).desktop.report.failed, 1)
})

test('a window that closes during an action requires review without stranding the next window', async (t) => {
  const { start, state, saved } = fixture(t)
  const a = await start('a', '从弹窗回到主界面\n界面验收：返回完成')
  a.read('确定')
  a.run('invoke', click, ok)
  a.read('主界面', 's2', other)
  assert.match(a.guard(a.call('pressKey', { ...other, key: 'Enter' })), /原窗口/)
  a.run('listWindows', { appHandle: 'unrelated' }, [])
  assert.equal((await state()).desktop.report.pending, 1)
  a.run('listWindows', { appHandle: win.appHandle }, [{ windowId: other.windowId }])
  a.read('主界面', 's3', other)
  a.run('pressKey', { ...other, key: 'Enter' }, ok)
  a.read('返回完成', 's4', other)
  a.finish()
  await state()
  t.mock.timers.tick(550)
  const run = saved().runs[0]
  assert.equal(run.desktop.closedWindows, 1)
  assert.equal(run.desktop.pending, 0)
  assert.equal(run.desktop.rechecked, 1)
  assert.equal(run.verification.status, 'needs_review')
})

test('a nested CUA program shares the task tool limit and leaves room for readback', async (t) => {
  const { request, start, state } = fixture(t)
  await request('budget', { maxTools: 3 })
  const a = await start()
  a.event('tool/call', { name: 'run_code', callId: 'outer', arguments: '{}' })
  a.read('开始')
  assert.match(a.guard(a.call('click', click)), /预算/)
  a.read('浏览', 's2')
  assert.equal((await state()).run.toolCalls, 3)
  assert.match(a.guard(a.call('getState', win)), /预算|停止/)
})

test('known focus mismatch blocks system input and preserves background actions', async (t) => {
  const { start, services } = fixture(t)
  services.cuaAccess.systemInputConfiguration = () => ({ blocked: false })
  const a = await start()
  a.run('getState', win, { ...win, snapshotId: 's1', tree: '未聚焦', focusedWindowId: 'unrelated' })
  assert.match(a.guard(a.call('pressKey', { ...win, key: 'Tab', useSystemInput: true })), /焦点/)
  a.run('invoke', click, ok)
  a.read('已完成')
})

test('explicit Bot model choices survive edits, default refresh and restart, and can return to follow mode', async (t) => {
  const { request, services, actors, restart, state, saved } = fixture(t)
  const botId = 'bot-default'
  const picked = await request('bot/update', { botId, provider: 'lab', model: 'pixel-reader' })
  assert.equal(picked.bot.provider, 'lab')
  assert.equal(picked.bot.model, 'pixel-reader')
  assert.equal(picked.bot.modelPinned, true)
  await request('bot/update', { botId, tagline: 'desktop' })
  services.agentDefaultModel.currentSelection = () => ({ provider: 'custom', model: 'default-two' })
  const probe = await request('model/refresh', {})
  assert.equal(probe.model, 'pixel-reader')
  assert.equal(saved().bots[0].provider, 'lab')
  t.mock.timers.tick(1600)
  restart()
  const active = await state()
  assert.equal(active.desktop.model, 'pixel-reader')
  assert.equal(actors.get('a').init.agentOptions.provider, 'lab')
  const reset = await request('bot/update', { botId, provider: null, model: null })
  assert.equal(reset.bot.modelPinned, false)
  assert.equal(reset.bot.provider, 'custom')
  assert.equal(reset.bot.model, 'default-two')
  services.agentDefaultModel.currentSelection = () => ({ provider: 'deepseek-official', model: 'deepseek-flash' })
  await request('model/refresh', {})
  const resumed = await state('b')
  assert.equal(resumed.desktop.model, 'deepseek-flash')
  assert.equal(actors.get('b').init.agentOptions.provider, 'deepseek-official')
  assert.equal(actors.get('a').init.agentOptions.model, 'pixel-reader')
})

test('the admin and unattended prompts keep application access and external effects under user control', async (t) => {
  const { request, start } = fixture(t)
  await request('bot/update', { botId: 'bot-default', autonomy: 'unattended', privilege: 'admin' })
  const a = await start()
  const identity = a.prompts.get('dsh-bot/identity')
  assert.doesNotMatch(identity, /覆盖前面所有|按最小影响方式执行/)
  assert.match(identity, /应用授权/)
  assert.match(a.prompts.get('dsh-bot/runtime')(), /管理员和无人值守模式也不例外/)
})

test('a new agent follows a changed DSH default without a manual refresh or a rewrite of the live session', async (t) => {
  const { services, state, actors } = fixture(t)
  await state('a')
  services.agentDefaultModel.currentSelection = () => ({ provider: 'lab', model: 'vision-two' })
  await state('b')
  assert.equal(actors.get('b').init.agentOptions.model, 'vision-two')
  assert.equal(actors.get('b').init.agentOptions.provider, 'lab')
  assert.equal(actors.get('a').init.agentOptions.model, 'deepseek-flash')
})

test('a blocked edit cannot certify itself by reading a pre-existing success label', async (t) => {
  const { start, state, saved, request } = fixture(t)
  await request('desktop/mode', { threadId: 'a', mode: 'inspect' })
  const a = await start('a', '新增记录\n界面验收：保存成功')
  a.read('保存成功')
  assert.match(a.guard(a.call('click', click)), /仅观察/)
  a.read('保存成功')
  a.finish()
  await state()
  t.mock.timers.tick(1000)
  assert.equal(saved().runs[0].verification.status, 'needs_review')
  assert.match(saved().runs[0].verification.note, /拦截/)
})

test('a mixed canvas and UIA save can satisfy two checks after fresh readbacks', async (t) => {
  const { start, state, saved } = fixture(t)
  const a = await start('a', '选择演示批次，在本地保存一次\n界面验收：Saved MOSS 26\n界面验收：count 1')
  a.read('Batch selector / No batch selected')
  a.run('screenshot', win, { ...win, data: 'fixture', pixelWidth: 1200, pixelHeight: 883, mimeType: 'image/webp' })
  a.run('click', { ...win, x: 600, y: 293 }, ok)
  a.read('Selected MOSS 26 / 310 units', 's2')
  a.run('setValue', { ...win, elementId: 'field', value: 'LAB-1214', snapshotId: 's2' }, ok)
  a.read('Reference LAB-1214 / Save locally', 's3')
  a.run('invoke', { ...win, elementId: 'save', snapshotId: 's3' }, ok)
  a.read('Saved MOSS 26 / LAB-1214 / count 1', 's4')
  a.finish()
  await state()
  t.mock.timers.tick(1000)
  const run = saved().runs[0]
  assert.equal(run.verification.status, 'passed')
  assert.deepEqual([run.desktop.actions, run.desktop.rechecked, run.desktop.screenshots], [3, 3, 1])
  assert.doesNotMatch(JSON.stringify(run), /LAB-1214|310 units/)
})

test('selecting an app holds the desktop while DSH resolves access and invalidates earlier reads', async (t) => {
  const { start } = fixture(t)
  const a = await start()
  const b = await start('b')
  b.read('准备')
  const access = a.call('getApp', { selector: 'example' })
  assert.equal(a.guard(access), undefined)
  assert.match(b.guard(b.call('click', click)), /占用/)
  a.result(access, { appHandle: 'example' })
  assert.match(b.guard(b.call('click', click)), /观察/)
  b.read('准备')
  b.run('click', click, ok)
  b.read('完成')
})

test('failure to persist a mode is visible and keeps the effective policy unchanged', async (t) => {
  const { request, dir } = fixture(t)
  await request('desktop/mode', { threadId: 'a', mode: 'inspect' })
  const error = t.mock.method(console, 'error', () => {})
  fs.mkdirSync(path.join(dir, 'state.json.tmp'))
  const failed = await request('desktop/mode', { threadId: 'a', mode: 'auto' }, 500)
  assert.match(failed.error, /保存/)
  assert.equal(error.mock.callCount(), 1)
  assert.equal((await request('desktop?thread=a')).desktop.mode, 'inspect')
})

test('host reload clears every plugin timer, including delayed startup work', (t) => {
  const pending = new Map()
  for (const kind of ['Timeout', 'Interval']) {
    t.mock.method(globalThis, 'set' + kind, (_fn, ms) => {
      const token = {}
      pending.set(token, kind + ':' + ms)
      return token
    })
    t.mock.method(globalThis, 'clear' + kind, token => pending.delete(token))
  }
  const root = path.resolve(os.tmpdir())
  const home = fs.mkdtempSync(path.join(root, 'bot-reload-'))
  const prev = process.env.DSH_HOME
  process.env.DSH_HOME = home
  t.after(() => {
    if (prev === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = prev
    assert.equal(path.dirname(home), root)
    fs.rmSync(home, { recursive: true, force: true })
  })
  for (let i = 0; i < 5; i++) {
    const cleanup = []
    apply({
      get() {}, on: () => () => {}, effect(fn) { cleanup.push(fn()) },
      webServer: { getOrigin: () => 'http://127.0.0.1:0', register: () => () => {} },
    })
    assert.ok(pending.size)
    for (const off of cleanup.reverse()) off?.()
    assert.deepEqual([...pending.values()], [])
  }
})

test('unloading CUA services block native operations without breaking chat', async (t) => {
  const { start, services, state } = fixture(t)
  const a = await start()
  Object.defineProperty(services, 'cuaEnabled', { get() { throw Error('service disposed') } })
  assert.match(a.guard(a.call('getApp')), /不可用|暂停/)
  assert.equal((await state()).desktop.route, 'unavailable')
  assert.equal(a.guard({ name: 'ordinary', arguments: {} }), undefined)
  a.finish()
  assert.equal((await state()).approval, null)
})

test('a broken result callback cannot escape into the host or hold the desktop', async (t) => {
  const { start, state } = fixture(t)
  const a = await start()
  const b = await start('b')
  const exec = a.call('getApp')
  assert.equal(a.guard(exec), undefined)
  const result = { isError: false, get value() { throw Error('detached payload') } }
  const onResult = a.hooks.get('tools/result')
  assert.doesNotThrow(() => onResult(exec, result))
  assert.doesNotThrow(() => onResult(null, null))
  assert.match(a.guard(a.call('getApp')), /不可用|暂停/)
  assert.equal((await state()).desktop.route, 'unavailable')
  b.run('getApp', { selector: 'fixture' }, {})
})

test('new approval timeout codes stop retries before a second tool call', async (t) => {
  const { start, state } = fixture(t)
  for (const [id, code] of [['a', 'APP_ACCESS_TIMED_OUT'], ['b', 'SYSTEM_INPUT_APPROVAL_TIMED_OUT']]) {
    const a = await start(id)
    a.run('getApp', { selector: 'fixture' }, null, code)
    assert.match(a.guard(a.call('getApp')), /超时|暂停/)
    assert.equal((await state(id)).desktop.report.consentTimeout, true)
  }
})

test('a rejected asynchronous host cancellation does not crash the process', async (t) => {
  const { start, request } = fixture(t)
  const a = await start()
  a.agent.cancel = async () => { a.agent.status = 'idle'; throw Error('host unloading') }
  await request('stop', { threadId: 'a' })
  await new Promise(resolve => setImmediate(resolve))
})

test('the API route is explicitly anonymous for loopback helpers only', (t) => {
  const { routeAuth } = fixture(t)
  const auth = routeAuth()
  assert.equal(typeof auth, 'function', 'DSH requires an explicit auth policy for an old public handler')
  assert.equal(auth({ socket: { remoteAddress: '127.0.0.1' } }), 'anonymous')
  assert.equal(auth({ socket: { remoteAddress: '::1' } }), 'anonymous')
  assert.equal(auth({ socket: { remoteAddress: '192.168.1.20' } }), 'deny')
  assert.equal(auth({}), 'deny')
})

test('runtime context is stable across steps so DSH does not re-inject it', async (t) => {
  const { start } = fixture(t)
  const a = await start()
  const runtime = a.prompts.get('dsh-bot/runtime')
  const first = runtime()
  t.mock.timers.tick(7_000)
  assert.equal(runtime(), first, 'a wall-clock change alone must not make the runtime snapshot new')
  assert.doesNotMatch(first, /当前时间：\d/)
})

test('standard difficulty uses high effort even for the lead', async (t) => {
  const { start } = fixture(t)
  const a = await start()
  assert.equal(a.init.agentOptions.reasoningEffort, 'high')
})
