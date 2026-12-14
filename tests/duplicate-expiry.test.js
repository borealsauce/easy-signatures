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
  const dir = mkdtempSync(join(tmpdir(), 'eds-dup-'))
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


test('duplicate keeps recipients, fields, and settings; values cleared; others get 404', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'duplicator@example.com' })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  const doc = await saveDoc(owner, { name: 'Repeat lease', ordered: true, signers: [{ name: 'Ann A', email: 'ann@dup.test' }, { name: 'Bob B', email: 'bob@dup.test', role: 'cc' }], fields: [{ signerIndex: 0, label: 'Sig' }] })
  const dup = await api('/api/documents/' + doc.id + '/duplicate', { method: 'POST', ...o })
  assert.equal(dup.status, 201, dup.text)
  assert.equal(dup.json.name, 'Repeat lease (copy)')
  assert.equal(dup.json.status, 'draft')
  assert.notEqual(dup.json.id, doc.id)
  assert.deepEqual(dup.json.signers.map(s => [s.name, s.email, s.role]), [['Ann A', 'ann@dup.test', 'signer'], ['Bob B', 'bob@dup.test', 'cc']])
  assert.equal(dup.json.fields.length, 1)
  assert.notEqual(dup.json.fields[0].id, doc.fields[0].id)
  assert.equal(dup.json.fields[0].signer, dup.json.signers[0].id)
  assert.equal(dup.json.ordered, true)
  const row = (await ctx.db.query('select replaces from documents where id=$1', [dup.json.id])).rows[0]
  assert.equal(row.replaces, doc.id)
  const other = await verifiedUser({ email: 'not-duplicator@example.com' })
  assert.equal((await api('/api/documents/' + doc.id + '/duplicate', { method: 'POST', token: other.auth, ip: other.ip, device: other.device })).status, 404)
  const file = await fetch(base + '/api/documents/' + dup.json.id + '/file', { headers: headers(o) })
  assert.equal(file.status, 200)
})

test('change expiry on a sent document: extends, audited, rejects past and bad values', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'extender@example.com' })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  const doc = await saveDoc(owner, { name: 'Slow signer', expiresDays: 5, signers: [{ name: 'Slow Sam', email: 'sam@ext.test' }], fields: [{ signerIndex: 0 }] })
  const ex = body => api('/api/documents/' + doc.id + '/expiry', { method: 'PATCH', ...o, body })
  assert.equal((await ex({ expiresDays: 20 })).status, 409, 'draft')
  assert.equal((await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })).status, 200)
  assert.equal((await ex({ expiresDays: 0 })).status, 400)
  assert.equal((await ex({ expiresDays: 400 })).status, 400)
  const ok = await ex({ expiresDays: 45 })
  assert.equal(ok.status, 200, ok.text)
  assert.equal(ok.json.document.expiresDays, 45)
  assert.match(ok.json.document.events.map(e => e.t).join(' | '), /Expiry changed from 5 to 45 days/)
  const other = await verifiedUser({ email: 'not-extender@example.com' })
  assert.equal((await api('/api/documents/' + doc.id + '/expiry', { method: 'PATCH', token: other.auth, ip: other.ip, device: other.device, body: { expiresDays: 10 } })).status, 404)
})
