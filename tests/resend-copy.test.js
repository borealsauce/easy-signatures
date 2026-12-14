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

async function completeDoc(owner, name) {
  const c = await api('/api/documents/blank', { method: 'POST', body: { name, pages: 1, roles: ['Signer', 'Copy'] }, ...owner, token: owner.auth })
  assert.equal(c.status, 201, c.text)
  const signers = c.json.signers.map((s, i) => ({ ...s, name: i ? 'Casey Copy' : 'Sam Signer', email: i ? 'casey@copy.test' : 'sam@sign.test', role: i ? 'cc' : 'signer' }))
  const saved = await api('/api/documents/' + c.json.id, { method: 'PUT', token: owner.auth, ip: owner.ip, device: owner.device, body: { name, ordered: true, expiresDays: 30, remindDays: 0, message: 'Please sign', idv: false, folder: 'Sales', signers, fields: [{ type: 'signature', signer: signers[0].id, page: 0, x: 0.1, y: 0.7, w: 0.3, h: 0.08, required: true, label: 'Signature' }] } })
  assert.equal(saved.status, 200, saved.text)
  return { id: c.json.id, signers }
}

test('resend the completed PDF to one recipient: only that recipient, completed only, owner only, audited, rate limited', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'recopy-owner@example.com' })
  await ctx.db.query('update entitlements set credits = 10')
  const { id, signers } = await completeDoc(owner, 'Lease renewal')
  const path = sid => '/api/documents/' + id + '/signers/' + sid + '/resend-copy'
  const early = await api(path(signers[0].id), { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(early.status, 409, 'not completed yet: ' + early.text)
  const sent = await api('/api/documents/' + id + '/send', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(sent.status, 200, sent.text)
  const tok = sent.json.links.find(l => l.email === 'sam@sign.test').url.split('/sign/')[1]
  const sess = await api('/api/sign/' + tok, { ip: '198.51.100.90', device: 'sam-dev-aaaa' })
  const fid = (sess.json.fields || sess.json.doc?.fields || sess.json.document?.fields)[0].id; 
  const fin = await api('/api/sign/' + tok + '/finish', { method: 'POST', ip: '198.51.100.90', device: 'sam-dev-aaaa', body: { consent: true, fields: [{ id: fid, value: PNG }] } })
  assert.equal(fin.status, 200, fin.text)
  const before = mailAll('sam@sign.test', m => /completed/i.test(m.subject || '')).length
  const ccBefore = mailAll('casey@copy.test').length
  const r = await api(path(signers[0].id), { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(r.status, 200, r.text)
  assert.equal(r.json.email, 'sam@sign.test')
  const copies = mailAll('sam@sign.test', m => m.subject === 'Copy of completed: Lease renewal')
  assert.equal(copies.length, 1)
  assert.match(copies[0].text, /sealed PDF is attached/)
  assert.equal(mailAll('casey@copy.test').length, ccBefore, 'other recipients are not emailed')
  assert.ok(before >= 1)
  const state = await api('/api/state', { token: owner.auth, ip: owner.ip, device: owner.device })
  const d = (state.json.docs || state.json.documents).find(x => x.id === id)
  assert.equal(d.status, 'completed')
  assert.ok(d.events.some(e => /Completed copy resent to Sam Signer/.test(e.t)), JSON.stringify(d.events.map(e => e.t)))
  const again = await api(path(signers[0].id), { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(again.status, 429, 'once per hour per recipient')
  const cc = await api(path(signers[1].id), { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(cc.status, 200, 'cc recipients can get a copy: ' + cc.text)
  assert.equal(mailAll('casey@copy.test', m => m.subject === 'Copy of completed: Lease renewal').length, 1)
  const nope = await api(path('00000000-0000-4000-8000-000000000000'), { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(nope.status, 404)
  const other = await verifiedUser({ email: 'recopy-other@example.com' })
  const foreign = await api(path(signers[1].id), { method: 'POST', token: other.auth, ip: other.ip, device: other.device })
  assert.equal(foreign.status, 404, 'another account cannot resend')
})
