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
  const dir = mkdtempSync(join(tmpdir(), 'eds-embed-'))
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


test('embedded signing: owner allowlist, frame-ancestors header, embedUrl in links, bad token 404', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'embedder@example.com' })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  assert.deepEqual((await api('/api/developer/embed', o)).json.origins, [])
  assert.equal((await api('/api/developer/embed', { method: 'PUT', ...o, body: { origins: ['http://evil.example.com'] } })).status, 400, 'http only for localhost')
  assert.equal((await api('/api/developer/embed', { method: 'PUT', ...o, body: { origins: ['javascript:alert(1)'] } })).status, 400)
  assert.equal((await api('/api/developer/embed', { method: 'PUT', ...o, body: { origins: ['https://a.test', 'https://b.test', 'https://c.test', 'https://d.test', 'https://e.test', 'https://f.test'] } })).status, 400, 'max 5')
  const doc = await saveDoc(owner, { name: 'Embedded NDA', signers: [{ name: 'Em Bed', email: 'em@embed.test' }], fields: [{ signerIndex: 0 }] })
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })
  assert.equal(sent.status, 200, sent.text)
  const link = sent.json.links[0]
  assert.match(link.embedUrl, /\/embed\/sign\/[A-Za-z0-9_-]{20,}$/)
  const tok = link.embedUrl.split('/embed/sign/')[1]
  // No sites configured: same-origin framing only.
  let r = await fetch(base + '/embed/sign/' + tok)
  assert.equal(r.status, 200)
  assert.equal(r.headers.get('x-frame-options'), 'SAMEORIGIN')
  assert.equal(r.headers.get('content-security-policy'), "frame-ancestors 'self'")
  const saved = await api('/api/developer/embed', { method: 'PUT', ...o, body: { origins: ['https://app.customer.test/path?x=1', 'https://app.customer.test', 'http://localhost:3000'] } })
  assert.equal(saved.status, 200, saved.text)
  assert.deepEqual(saved.json.origins, ['https://app.customer.test', 'http://localhost:3000'])
  r = await fetch(base + '/embed/sign/' + tok)
  assert.equal(r.status, 200)
  assert.equal(r.headers.get('x-frame-options'), null)
  assert.equal(r.headers.get('content-security-policy'), "frame-ancestors 'self' https://app.customer.test http://localhost:3000")
  assert.equal(r.headers.get('cache-control'), 'no-store')
  const html = await r.text()
  assert.match(html, /<meta name="eds-embed-origins" content="https:\/\/app.customer.test http:\/\/localhost:3000">/)
  assert.match(html, /src="\/app.js"/)
  // Another owner's settings don't apply; bad tokens 404.
  assert.equal((await fetch(base + '/embed/sign/' + 'x'.repeat(43))).status, 404)
  assert.equal((await fetch(base + '/embed/sign/short')).status, 404)
  // Normal pages stay unframable.
  assert.equal((await fetch(base + '/')).headers.get('x-frame-options'), 'SAMEORIGIN')
})
