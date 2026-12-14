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

test('bulk reminders for selected documents: only selected docs, 24h skip, owner only', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'bulkrem-owner@example.com' })
  await ctx.db.query('update entitlements set credits = 10')
  const mk = async (name, email) => {
    const doc = await saveDoc(owner, { name, signers: [{ name: 'Signer ' + name, email }], fields: [{ signerIndex: 0 }] })
    const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
    assert.equal(sent.status, 200, sent.text)
    return doc.id
  }
  const a1 = await mk('Alpha', 'alpha@sign.test')
  const b1 = await mk('Beta', 'beta@sign.test')
  const c1 = await mk('Gamma', 'gamma@sign.test')
  const draft = await saveDoc(owner, { name: 'Delta draft', signers: [{ name: 'Dee', email: 'dee@sign.test' }], fields: [{ signerIndex: 0 }] })
  const call = (body, u = owner) => api('/api/documents/remind-all', { method: 'POST', token: u.auth, ip: u.ip, device: u.device, body })
  const pre = await call({ dryRun: true, ids: [a1, b1, draft.id] })
  assert.equal(pre.status, 200, pre.text)
  assert.equal(pre.json.documents, 2, 'draft not counted')
  assert.equal(pre.json.signers, 2)
  const r = await call({ ids: [a1, b1, draft.id] })
  assert.equal(r.status, 200, r.text)
  assert.equal(r.json.reminded, 2)
  const rem = e => mailAll(e, m => /^Reminder/.test(m.subject || '')).length
  assert.equal(rem('alpha@sign.test'), 1)
  assert.equal(rem('beta@sign.test'), 1)
  assert.equal(rem('gamma@sign.test'), 0, 'unselected document not reminded')
  const again = await call({ ids: [a1] })
  assert.equal(again.json.reminded, 0)
  assert.equal(again.json.skipped, 1)
  const other = await verifiedUser({ email: 'bulkrem-other@example.com' })
  const foreign = await call({ ids: [c1] }, other)
  assert.equal(foreign.json.reminded, 0, 'another account cannot remind')
  assert.equal(rem('gamma@sign.test'), 0)
  const tooMany = await call({ ids: Array.from({ length: 101 }, () => c1) })
  assert.equal(tooMany.status, 400)
  const all = await call({})
  assert.equal(all.json.reminded, 1, 'without ids, all waiting documents as before')
  assert.equal(rem('gamma@sign.test'), 1)
})
