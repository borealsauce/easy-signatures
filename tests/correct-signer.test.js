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



test('correct a recipient after sending: new link to the new address, old link dead, audited, limits', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'fixer@example.com' })
  const doc = await saveDoc(owner, {
    name: 'Typo agreement', ordered: true,
    signers: [{ name: 'Jo Typo', email: 'jo@exmaple.test' }, { name: 'Second', email: 'second2@sign.test' }],
    fields: [{ signerIndex: 0, label: 'A' }, { signerIndex: 1, label: 'B', x: 0.5 }]
  })
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(sent.status, 200, sent.text)
  const oldTok = sent.json.links[0].url.split('/sign/')[1]
  const jo = sent.json.document.signers.find(s => s.email === 'jo@exmaple.test')
  const second = sent.json.document.signers.find(s => s.email === 'second2@sign.test')
  const path = id => '/api/documents/' + doc.id + '/signers/' + id
  const bad = await api(path(jo.id), { method: 'PATCH', token: owner.auth, ip: owner.ip, device: owner.device, body: { email: 'not-an-email' } })
  assert.equal(bad.status, 400)
  const dup = await api(path(jo.id), { method: 'PATCH', token: owner.auth, ip: owner.ip, device: owner.device, body: { email: 'second2@sign.test' } })
  assert.equal(dup.status, 409)
  const fixed = await api(path(jo.id), { method: 'PATCH', token: owner.auth, ip: owner.ip, device: owner.device, body: { name: 'Jo Fixed', email: 'jo@example.test' } })
  assert.equal(fixed.status, 200, fixed.text)
  assert.equal(fixed.json.emailed, true)
  assert.ok(mailTo('jo@example.test', m => String(m.subject || '').includes('Typo agreement')), 'new address emailed')
  const dead = await api('/api/sign/' + oldTok, { ip: '198.51.100.60', device: 'jo-dev-aaaa' })
  assert.notEqual(dead.status, 200, 'old link must stop working')
  const newTok = fixed.json.link.url.split('/sign/')[1]
  const live = await api('/api/sign/' + newTok, { ip: '198.51.100.60', device: 'jo-dev-aaaa' })
  assert.equal(live.status, 200, live.text)
  assert.equal(live.json.me.name, 'Jo Fixed')
  const events = fixed.json.document.events.map(e => e.t).join(' | ')
  assert.match(events, /Recipient corrected: name Jo Typo → Jo Fixed, email jo@exmaple.test → jo@example.test/)
  // Second signer is not up yet in an ordered document: corrected but not emailed.
  const fix2 = await api(path(second.id), { method: 'PATCH', token: owner.auth, ip: owner.ip, device: owner.device, body: { email: 'second3@sign.test' } })
  assert.equal(fix2.status, 200, fix2.text)
  assert.equal(fix2.json.emailed, false)
  assert.equal(mailAll('second3@sign.test').length, 0)
  // Another account can't touch it.
  const other = await verifiedUser({ email: 'other-fixer@example.com' })
  const nope = await api(path(jo.id), { method: 'PATCH', token: other.auth, ip: other.ip, device: other.device, body: { email: 'x@example.test' } })
  assert.equal(nope.status, 404)
  // Daily limit: 5 corrections per document.
  let last
  for (let i = 0; i < 4; i++) last = await api(path(second.id), { method: 'PATCH', token: owner.auth, ip: owner.ip, device: owner.device, body: { email: 'second' + (10 + i) + '@sign.test' } })
  assert.equal(last.status, 429, last.text)
})


test('signer reassigns to someone else: new person emailed, old link dead, sender notified, audited, guarded', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'reassign-owner@example.com' })
  const doc = await saveDoc(owner, {
    name: 'Vendor agreement', ordered: true,
    signers: [{ name: 'Assistant', email: 'assistant@acme.test' }, { name: 'Later', email: 'later@acme.test' }],
    fields: [{ signerIndex: 0, label: 'A' }, { signerIndex: 1, label: 'B', x: 0.5 }]
  })
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  const tokA = sent.json.links.find(l => l.email === 'assistant@acme.test').url.split('/sign/')[1]
  const tokB = sent.json.links.find(l => l.email === 'later@acme.test').url.split('/sign/')[1]
  const ra = body => api('/api/sign/' + tokA + '/reassign', { method: 'POST', ip: '198.51.100.70', device: 'ra-dev-aaaa', body })
  assert.equal((await api('/api/sign/' + tokB + '/reassign', { method: 'POST', ip: '198.51.100.71', device: 'rb-dev-aaaa', body: { name: 'X', email: 'x@acme.test' } })).status, 409, 'not your turn yet')
  assert.equal((await ra({ name: 'Boss', email: 'nope' })).status, 400)
  assert.equal((await ra({ name: 'Boss', email: 'later@acme.test' })).status, 409, 'already a signer')
  const ok = await ra({ name: 'Bea Boss', email: 'bea@acme.test', reason: 'Bea signs contracts.' })
  assert.equal(ok.status, 200, ok.text)
  const mail = mailTo('bea@acme.test', m => /Vendor agreement/.test(m.subject || ''))
  assert.ok(mail?.url || /\/sign\//.test(mail?.text || ''), 'new signer emailed')
  assert.ok(mailTo('reassign-owner@example.com', m => /reassigned to Bea Boss/.test(m.subject || '')), 'sender notified')
  assert.notEqual((await api('/api/sign/' + tokA, { ip: '198.51.100.70', device: 'ra-dev-aaaa' })).status, 200, 'old link dead')
  const newTok = (mail.url || mail.text).match(/\/sign\/([A-Za-z0-9_-]+)/)[1]
  const s = await api('/api/sign/' + newTok, { ip: '198.51.100.72', device: 'bea-dev-aaaa' })
  assert.equal(s.status, 200, s.text)
  assert.equal(s.json.me.name, 'Bea Boss')
  const state = await api('/api/state', { token: owner.auth, ip: owner.ip, device: owner.device })
  const d = (state.json.docs || state.json.documents).find(x => x.id === doc.id)
  assert.ok(d.events.some(e => /Reassigned by Assistant \(assistant@acme.test\) to Bea Boss \(bea@acme.test\): Bea signs contracts/.test(e.t)))
})
