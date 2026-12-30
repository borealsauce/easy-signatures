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


test('template library lists ready-made agreements and creates a draft with roles and fields placed', async () => {
  await boot()
  try {
    const u = await verifiedUser({ email: 'lib@example.com' })
    const list = await api('/api/template-library', { token: u.auth })
    assert.equal(list.status, 200, list.text)
    assert.ok(list.json.templates.length >= 47)
    const { readdirSync } = await import('node:fs')
    const publicFiles = readdirSync(new URL('../seo/assets/templates/', import.meta.url)).filter(f => f.endsWith('.pdf'))
    for (const file of publicFiles) assert.ok(list.json.templates.some(t => t.file === '/templates/' + file), file)
    const slip = await api('/api/documents/from-library', { method: 'POST', token: u.auth, body: { key: 'permission-slip-shell' } })
    assert.equal(slip.status, 201, slip.text)
    assert.equal(slip.json.status, 'draft')
    assert.ok(slip.json.fields.some(x => x.type === 'signature'))
    const bill = list.json.templates.find(t => t.key === 'bill-of-sale')
    assert.deepEqual(bill.roles, ['Seller', 'Buyer'])
    const made = await api('/api/documents/from-library', { method: 'POST', token: u.auth, body: { key: 'bill-of-sale' } })
    assert.equal(made.status, 201, made.text)
    assert.equal(made.json.name, 'Bill of sale')
    assert.equal(made.json.status, 'draft')
    assert.deepEqual(made.json.signers.map(s => s.name), ['Seller', 'Buyer'])
    const f = made.json.fields
    assert.equal(f.filter(x => x.type === 'signature').length, 2)
    assert.deepEqual([...new Set(f.filter(x => x.type === 'signature').map(x => x.signer))].sort(), made.json.signers.map(s => s.id).sort())
    assert.ok(f.some(x => x.signer === 'me' && x.type === 'text'))
    for (const x of f) { assert.ok(x.x >= 0 && x.x + x.w <= 1.0001 && x.y >= 0 && x.y + x.h <= 1.0001, JSON.stringify(x)) }
    const tpl = await api('/api/documents/from-library', { method: 'POST', token: u.auth, body: { key: 'lease-renewal-acknowledgment', template: true } })
    assert.equal(tpl.status, 201, tpl.text)
    assert.equal(tpl.json.tpl, true)
    const bad = await api('/api/documents/from-library', { method: 'POST', token: u.auth, body: { key: 'nope' } })
    assert.equal(bad.status, 404)
    const anon = await api('/api/template-library')
    assert.equal(anon.status, 401)
  } finally { await shutdown() }
})
