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

test('API void and remind: key required, owner only, reason required, reminders limited, one recipient by id', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'apimgr-owner@example.com' })
  await ctx.db.query('update entitlements set credits = 10')
  const kr = await api('/api/developer/keys', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device, body: { name: 'k' } })
  const key = kr.json.key || kr.json.token || kr.json.secret
  const mk = async (name, signers) => {
    const doc = await saveDoc(owner, { name, signers, fields: signers.map((_, i) => ({ signerIndex: i, x: 0.1 + i * 0.3 })) })
    const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
    assert.equal(sent.status, 200, sent.text)
    return doc.id
  }
  const k = (path, body, tok = key) => api(path, { method: 'POST', token: tok, body })
  const id = await mk('Api remind lease', [{ name: 'Ann One', email: 'ann@sign.test' }, { name: 'Bob Two', email: 'bob@sign.test' }])
  assert.equal((await api('/api/v1/documents/' + id + '/remind', { method: 'POST', body: {} })).status, 401)
  const st = await api('/api/v1/documents/' + id, { token: key })
  assert.equal(st.status, 200, st.text)
  const bob = st.json.signers.find(s => s.email === 'bob@sign.test')
  assert.ok(bob.id, 'status lists recipient ids')
  const annBefore = mailAll('ann@sign.test').length
  const r1 = await k('/api/v1/documents/' + id + '/remind', {})
  assert.equal(r1.status, 200, r1.text)
  assert.equal(r1.json.reminded, 1, 'ordered: only the current signer')
  assert.equal(mailAll('ann@sign.test').length, annBefore + 1)
  assert.match(mailTo('ann@sign.test').subject, /^Reminder/)
  assert.equal((await k('/api/v1/documents/' + id + '/remind', {})).status, 429)
  const one = await k('/api/v1/documents/' + id + '/remind', { signerId: bob.id })
  assert.equal(one.status, 409, 'not Bob’s turn: ' + one.text)
  const ann = st.json.signers.find(s => s.email === 'ann@sign.test')
  const oneAnn = await k('/api/v1/documents/' + id + '/remind', { signerId: ann.id })
  assert.equal(oneAnn.status, 200, oneAnn.text)
  assert.equal((await k('/api/v1/documents/' + id + '/remind', { signerId: 'nope' })).status, 404)
  assert.equal((await k('/api/v1/documents/not-a-uuid/remind', {})).status, 404)

  const other = await verifiedUser({ email: 'apimgr-other@example.com' })
  const k2r = await api('/api/developer/keys', { method: 'POST', token: other.auth, ip: other.ip, device: other.device, body: { name: 'k2' } })
  const k2 = k2r.json.key || k2r.json.token || k2r.json.secret
  assert.equal((await k('/api/v1/documents/' + id + '/remind', {}, k2)).status, 404)
  assert.equal((await k('/api/v1/documents/' + id + '/void', { reason: 'Not mine' }, k2)).status, 404)

  assert.equal((await k('/api/v1/documents/' + id + '/void', {})).status, 400, 'reason required')
  const v = await k('/api/v1/documents/' + id + '/void', { reason: 'Wrong price in section 4' })
  assert.equal(v.status, 200, v.text)
  assert.equal(v.json.document.status, 'voided')
  assert.ok(v.json.notified >= 1)
  assert.ok(mailTo('ann@sign.test', m => m.subject === 'Voided: Api remind lease'))
  assert.equal(mailAll('bob@sign.test', m => /^Voided/.test(m.subject || '')).length, 0, 'later signer in ordered doc not told')
  assert.equal((await k('/api/v1/documents/' + id + '/void', { reason: 'Again please' })).status, 409)
  assert.equal((await k('/api/v1/documents/' + id + '/remind', {})).status, 409, 'voided doc cannot be reminded')
})
