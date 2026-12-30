import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

let ctx
let base
let n = 0

async function boot() {
  const dir = mkdtempSync(join(tmpdir(), 'eds-correct-'))
  ctx = await createApp({
    NODE_ENV: 'test',
    APP_URL: 'http://127.0.0.1:9',
    TRUST_PROXY: '1',
    JWT_SECRET: 'test-secret',
    DATA_DIR: dir,
    DEV_MAILBOX: '1',
    IP_FREE_LIMIT: '10',
    SIGNUP_PER_HOUR: '20',
    SIGNUP_PER_DAY: '50'
  })
  await new Promise(resolve => { ctx.server = ctx.app.listen(0, '127.0.0.1', resolve) })
  base = `http://127.0.0.1:${ctx.server.address().port}`
}

async function shutdown() {
  if (!ctx) return
  await new Promise(resolve => ctx.server.close(resolve))
  await ctx.close()
}

function headers({ ip = '203.0.113.80', device = 'device-tpl-aaaa', token } = {}) {
  return {
    'content-type': 'application/json',
    'x-forwarded-for': ip,
    'x-device-local': device,
    cookie: `eds_did=cookie-${device}`,
    'user-agent': 'EDSTest/1.0',
    ...(token ? { authorization: `Bearer ${token}` } : {})
  }
}

async function api(path, { method = 'GET', body, ...opt } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: headers(opt),
    body: body ? JSON.stringify(body) : undefined
  })
  const text = await res.text()
  let json = null
  try { json = text ? JSON.parse(text) : null } catch { json = { raw: text } }
  return { status: res.status, json, text }
}

async function cron() {
  const res = await fetch(base + '/api/cron/reminders', {
    method: 'POST',
    headers: { authorization: 'Bearer dev-cron' }
  })
  const text = await res.text()
  let json = null
  try { json = text ? JSON.parse(text) : null } catch { json = { raw: text } }
  return { status: res.status, json, text }
}

function mailTo(email, pred = () => true) {
  return [...ctx.mailbox].reverse().find(m => m.to === email && pred(m))
}

function mailAll(email, pred = () => true) {
  return ctx.mailbox.filter(m => m.to === email && pred(m))
}

async function verifiedUser({ email, password = 'correct-horse', name = 'Pat Owner', ip, device, phone } = {}) {
  n += 1
  email ||= `owner${n}@example.com`
  ip ||= `198.51.100.${(n % 200) + 1}`
  device ||= `device-tpl-${String(n).padStart(4, '0')}aa`
  phone ||= `+1555100${String(1000 + n)}`
  const signup = await api('/api/auth/signup', { method: 'POST', body: { name, email, password, acceptTerms: true }, ip, device })
  assert.equal(signup.status, 201, signup.text)
  const confirm = mailTo(email, m => String(m.subject || '').includes('Confirm'))
  assert.ok(confirm?.url, 'verification email')
  const token = new URL(confirm.url).searchParams.get('token')
  const verified = await fetch(base + '/auth/verify?token=' + token)
  assert.ok(verified.url.includes('verified=1') || verified.status === 200)
  const login = await api('/api/auth/login', { method: 'POST', body: { email, password }, ip, device })
  assert.equal(login.status, 200, login.text)
  const auth = login.json.token
  const start = await api('/api/phone/start', { method: 'POST', body: { phone }, ip, device, token: auth })
  assert.equal(start.status, 200, start.text)
  const sms = mailTo(phone, m => m.type === 'sms')
  const check = await api('/api/phone/check', { method: 'POST', body: { phone, code: sms.code }, ip, device, token: auth })
  assert.equal(check.status, 200, check.text)
  return { email, auth, ip, device, phone, name }
}

async function saveDoc(user, { name, signers, fields, ordered = true, expiresDays = 30, template = false }) {
  const created = await api('/api/documents/blank', {
    method: 'POST',
    body: { name, pages: 1, template, roles: signers.map(s => s.name) },
    ...user,
    token: user.auth
  })
  assert.equal(created.status, 201, created.text)
  const mappedSigners = created.json.signers.map((s, i) => ({
    ...s,
    name: signers[i].name,
    email: signers[i].email || '',
    role: signers[i].role || 'signer'
  }))
  const mappedFields = fields.map(f => ({
    type: f.type || 'signature',
    signer: mappedSigners[f.signerIndex].id,
    page: 0,
    x: f.x || 0.1,
    y: f.y || 0.7,
    w: 0.3,
    h: 0.08,
    required: true,
    label: f.label || 'Signature'
  }))
  const saved = await api('/api/documents/' + created.json.id, {
    method: 'PUT',
    token: user.auth,
    ip: user.ip,
    device: user.device,
    body: {
      name,
      ordered,
      expiresDays,
      remindDays: 0,
      message: 'Please sign',
      idv: false,
      folder: 'Sales',
      signers: mappedSigners,
      fields: mappedFields
    }
  })
  assert.equal(saved.status, 200, saved.text)
  return saved.json
}


test('e2e: library agreement, ordered send, waiting-turn order, completion, certificate and API status', { timeout: 90000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'e2e-flow@example.com' })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  await ctx.db.query('update entitlements set credits=5 where user_id=(select id from profiles where email=$1)', [owner.email])
  const made = await api('/api/documents/from-library', { method: 'POST', ...o, body: { key: 'mutual-nda' } })
  assert.equal(made.status, 201, made.text)
  const doc = made.json
  assert.deepEqual(doc.signers.map(s => s.name), ['Party A', 'Party B'])
  assert.ok(doc.fields.some(f => f.type === 'signature'))
  const signers = doc.signers.map((s, i) => ({ ...s, name: i ? 'Blair Party' : 'Alex Party', email: i ? 'blair-e2e@example.com' : 'alex-e2e@example.com' }))
  const saved = await api('/api/documents/' + doc.id, { method: 'PUT', ...o, body: { name: 'Mutual NDA e2e', ordered: true, signers, fields: doc.fields } })
  assert.equal(saved.status, 200, saved.text)
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })
  assert.equal(sent.status, 200, sent.text)
  assert.ok(mailTo('alex-e2e@example.com'), 'first signer emailed')
  assert.equal(mailAll('blair-e2e@example.com').length, 0, 'second signer waits for their turn')
  const st = await api('/api/state', o)
  const mine = st.json.documents.find(x => x.id === doc.id)
  const tokA = mine.signers.find(s => s.email === 'alex-e2e@example.com').token
  const tokB = mine.signers.find(s => s.email === 'blair-e2e@example.com').token
  assert.ok(tokA && tokB)
  const waitB = await api('/api/sign/' + tokB, { ip: '198.51.100.92', device: 'blair-dev-aaaa' })
  assert.equal(waitB.json.status, 'waiting_turn')
  assert.equal(waitB.json.waitingFor, 'Alex Party')
  assert.deepEqual(waitB.json.order.map(x => [x.name, x.done, x.current, x.you]), [['Alex Party', false, true, false], ['Blair Party', false, false, true]])
  const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
  const signAll = async tok => {
    const sess = await api('/api/sign/' + tok, { ip: '198.51.100.93', device: 'signer-dev-aaaa' })
    assert.equal(sess.status, 200, sess.text)
    const fields = (sess.json.document.fields || []).filter(f => f.signer === sess.json.me.id && f.type !== 'formula').map(f => ({ id: f.id, value: ['signature', 'initials', 'stamp'].includes(f.type) ? PNG : f.type === 'checkbox' ? true : f.type === 'date' ? '2026-12-14' : 'Signed name' }))
    return api('/api/sign/' + tok + '/finish', { method: 'POST', ip: '198.51.100.93', device: 'signer-dev-aaaa', body: { consent: true, consentVersion: sess.json.consentVersion, fields } })
  }
  const finA = await signAll(tokA)
  assert.equal(finA.status, 200, finA.text)
  assert.ok(mailTo('blair-e2e@example.com'), 'second signer emailed after the first signs')
  const waitB2 = await api('/api/sign/' + tokB, { ip: '198.51.100.92', device: 'blair-dev-aaaa' })
  assert.notEqual(waitB2.json.status, 'waiting_turn')
  assert.equal(waitB2.json.document.ordered, true)
  const finB = await signAll(tokB)
  assert.equal(finB.status, 200, finB.text)
  assert.equal(finB.json.status, 'completed')
  const doneMail = mailTo('blair-e2e@example.com', m => String(m.subject || '').startsWith('Completed:'))
  assert.ok(doneMail, 'signer completion email')
  assert.match(doneMail.html || doneMail.text || '', /Sent with Easy Digital Signatures/)
  assert.match(doneMail.text || '', /send your own free/)
  const cert = await fetch(base + '/api/documents/' + doc.id + '/certificate', { headers: headers(o) })
  assert.equal(cert.status, 200)
  const tl = (await api('/api/state', o)).json.documents.find(x => x.id === doc.id)
  assert.equal(tl.status, 'completed')
  assert.ok(tl.events.length >= 4, 'timeline has events')
})

test('e2e: template library lists the new agreements with roles and fields', async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'e2e-lib@example.com' })
  const list = await api('/api/template-library', { token: owner.auth, ip: owner.ip, device: owner.device })
  const keys = list.json.templates.map(x => x.key)
  for (const k of ['nanny-work-agreement', 'catering-contract', 'mutual-nda', 'roommate-agreement']) assert.ok(keys.includes(k), k)
  assert.ok(keys.length >= 19)
  for (const tp of list.json.templates) assert.ok(tp.roles.length >= 1 && tp.fields >= 3, tp.key)
})
