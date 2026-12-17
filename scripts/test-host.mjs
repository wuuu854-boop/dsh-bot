// Run in its own Node process against an isolated installation of official DSH packages.
// Synthetic tools and answers only. No model, native helper, desktop or real user profile.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createRequire } from 'node:module'
import { Readable } from 'node:stream'
import * as bot from '../index.js'

const root = path.resolve(process.argv[2])
const requireHost = createRequire(path.join(root, 'package.json'))
const host = name => requireHost('@deepseek-ai/' + name)
const version = JSON.parse(fs.readFileSync(path.join(root, 'node_modules/@deepseek-ai/dsh-user-questions/package.json'))).version
const temp = path.resolve(os.tmpdir())
const home = fs.mkdtempSync(path.join(temp, 'bot-compat-'))
delete process.env.DEEPSEEK_API_KEY
process.env.DSH_HOME = process.env.USERPROFILE = process.env.HOME = home
globalThis.fetch = async () => { throw Error('Offline test') }
const cwd = process.cwd()
process.chdir(home)

async function exercise(ptc, timeout) {
  const ctx = new (host('cordis').Context)()
  const store = path.join(home, 'storages/dsh-bot')
  const sessionId = 'session-' + crypto.randomUUID()
  const intro = version !== '0.3.0-rc.2'
  let handler, agent, prompts = 0, notices = 0, toolCalls = 0, displayed = false
  const state = async () => {
    const req = Object.assign(Readable.from([]), {
      method: 'GET', url: '/dsh-bot/api/state?thread=demo', headers: {}, socket: { remoteAddress: '127.0.0.1' },
    })
    let status, value
    await handler(req, { writeHead(code) { status = code }, end(body) { value = JSON.parse(body) } })
    assert.equal(status, 200)
    return value
  }
  try {
    for (const name of ['llm', 'session-store', 'session-data-persisted', 'session-projection',
      'system-prompt', 'fs-local', 'working-directory', 'tools', ptc ? 'tool-registry-ptc' : 'tool-registry-native',
      'agent', 'agent-loop', 'user-questions', 'computer-use', 'skill']) {
      const mod = host('dsh-' + name)
      await ctx.plugin(mod.default || mod, {}).await()
    }
    if (ptc) {
      await ctx.plugin(class FixtureRuntime extends host('dsh-ptc-runtime').PtcRuntime {
        language = 'typescript'
        isolation = 'fake'
        resolve(req) { return { ...req, cwd: home, timeoutMs: 5000 } }
        async run(req) {
          await req.bindings[0].functions.cua({ method: 'getApp', params: { selector: 'App-' + toolCalls } })
          return { output: [] }
        }
      }).await()
    }
    await ctx.plugin({
      name: 'test-provider', inject: ['computerUse', 'tools', 'userQuestions'],
      apply(scope) {
        scope.effect(() => scope.computerUse.register('dsh-cua'))
        scope.tools.register({
          name: 'cua', description: 'fixture', parameters: { type: 'object' }, output: { schema: {}, render: () => [] },
          async execute(args) {
            toolCalls++
            const signal = new AbortController().signal
            if (intro && toolCalls === 1) {
              await scope.userQuestions.ask({ agent, signal, questions: [{
                id: 'cua-first-use', question: 'New feature: computer use', detail: 'Fixture only', options: [{ label: 'Got it' }],
              }] })
            }
            const approve = 'Allow for this session', reject = 'Deny'
            const result = await scope.userQuestions.ask({
              agent, signal, ...(timeout ? { timeoutMs: 80 } : {}),
              questions: [{ id: 'cua-app-access', question: 'Fixture', detail: 'Synthetic',
                options: [{ label: approve }, { label: reject }],
                intent: { kind: 'approval', approve, reject, subject: { name: args.params.selector } } }],
            })
            assert.equal(result.answers[0].selected[0], approve)
            return { appHandle: 'fixture' }
          },
        })
      },
    }).await()
    ctx.provide('webServer', { getOrigin: () => 'http://127.0.0.1:0', register(route) {
      handler = route.handler
      return () => { if (handler === route.handler) handler = null }
    } })
    ctx.provide('agentDefaultModel', { currentSelection: () => ({ provider: 'deepseek-official', model: 'deepseek-flash' }) })
    fs.mkdirSync(store, { recursive: true })
    fs.writeFileSync(path.join(store, 'state.json'), JSON.stringify({
      bots: [{ id: 'bot-default', name: 'Fixture', role: 'lead', workspace: home }],
      threads: [{ id: 'demo', sessionId, botId: 'bot-default', created: false, title: 'test' }],
      lastThreadId: 'demo', activeBotId: 'bot-default',
    }))
    const mounted = ctx.plugin(bot)
    await mounted.await()
    await state()
    agent = ctx.agents.get(sessionId)
    assert.ok(agent)
    let sawDeadline = false
    ctx.on('user-questions/request', async (req, next) => {
      if (req.agent !== agent) return next()
      const q = req.questions[0]
      if (q.id === 'cua-first-use') {
        notices++
        displayed = (await state()).approval?.toolName === q.id
        return { answers: [{ id: q.id, selected: ['Got it'] }] }
      }
      prompts++
      sawDeadline = Boolean(req.timeout?.id)
      if (timeout) return new Promise(resolve => {
        req.signal.addEventListener('abort', () => resolve({ answers: [] }), { once: true })
      })
      return { answers: [{ id: q.id, selected: [q.intent.approve] }] }
    })
    const results = []
    for (let i = 0; i < 12; i++) {
      const args = ptc ? { code: '/* fixture ' + i + ' */', description: 'fixture' }
        : { method: 'getApp', params: { selector: 'App-' + i } }
      const batch = await ctx.tools.execute({ agent, signal: new AbortController().signal, calls: [{
        type: 'tool-call', id: 'call-' + i, name: ptc ? 'run_code' : 'cua', arguments: JSON.stringify(args),
      }] })
      results.push(batch.results[0].result.isError)
    }
    assert.equal(prompts, 1)
    assert.equal(notices, Number(intro))
    assert.equal(displayed, intro, 'DSH first-use notice must be reachable from Bot')
    assert.equal(sawDeadline, timeout)
    assert.equal(results[0], timeout)
    assert.ok(results.slice(1).every(Boolean))
    const snapshot = await state()
    assert.equal(snapshot.approval, null)
    assert.equal(snapshot.desktop.report.consentPaused, true)
    if (timeout) assert.equal(toolCalls, 1, 'a timed out prompt must stop retries before provider dispatch')
    await mounted.dispose()
    assert.equal(handler, null)
    console.log('PASS', version, ptc ? 'PTC' : 'direct', timeout ? 'timeout' : 'approval')
  } finally {
    await ctx.fiber.dispose()
  }
}

const deadline = setTimeout(() => { throw Error('Host contract test timed out') }, 60000)
try {
  for (const ptc of [false, true]) {
    await exercise(ptc, false)
    if (version !== '0.3.0-rc.2') await exercise(ptc, true)
  }
} finally {
  clearTimeout(deadline)
  process.chdir(cwd)
  assert.equal(path.dirname(home), temp)
  fs.rmSync(home, { recursive: true, force: true, maxRetries: 3 })
}
