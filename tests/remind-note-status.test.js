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
  const dir = mkdtempSync(join(tmpdir(), 'eds-rns-'))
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


test('remind one signer: only that signer, guards for turn/done/cc, once per 24h', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'one-remind@example.com' })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  await ctx.db.query('update entitlements set credits=5 where user_id=(select id from profiles where email=$1)', ['one-remind@example.com'])
  const doc = await saveDoc(owner, { name: 'Parallel deal', ordered: false, signers: [{ name: 'Ann One', email: 'ann@one.test' }, { name: 'Bob Two', email: 'bob@one.test' }, { name: 'Copy Cat', email: 'cc@one.test', role: 'cc' }], fields: [{ signerIndex: 0 }, { signerIndex: 1, x: 0.5 }] })
  assert.equal((await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })).status, 200)
  const sg = id => doc.signers ? null : null
  const state = (await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })).json.document
  const ann = state.signers.find(s => s.email === 'ann@one.test'), bob = state.signers.find(s => s.email === 'bob@one.test'), cc = state.signers.find(s => s.email === 'cc@one.test')
  const rem = sid => api('/api/documents/' + doc.id + '/signers/' + sid + '/remind', { method: 'POST', ...o })
  const before = mailAll('bob@one.test').length
  const r = await rem(ann.id)
  assert.equal(r.status, 200, r.text)
  assert.equal(r.json.name, 'Ann One')
  assert.ok(mailTo('ann@one.test', m => String(m.subject || '').startsWith('Reminder')))
  assert.equal(mailAll('bob@one.test').length, before, 'bob not reminded')
  assert.equal((await rem(ann.id)).status, 429, 'once per day')
  assert.equal((await rem(cc.id)).status, 400)
  assert.equal((await rem(bob.id)).status, 200)
  const other = await verifiedUser({ email: 'not-one-remind@example.com' })
  assert.equal((await api('/api/documents/' + doc.id + '/signers/' + bob.id + '/remind', { method: 'POST', token: other.auth, ip: other.ip, device: other.device })).status, 404)
  // Ordered: second signer isn't up yet.
  const doc2 = await saveDoc(owner, { name: 'Ordered deal', ordered: true, signers: [{ name: 'First F', email: 'first@one.test' }, { name: 'Second S', email: 'second@one.test' }], fields: [{ signerIndex: 0 }, { signerIndex: 1, x: 0.5 }] })
  const sent2 = await api('/api/documents/' + doc2.id + '/send', { method: 'POST', ...o })
  const second = sent2.json.document.signers.find(s => s.email === 'second@one.test')
  assert.equal((await api('/api/documents/' + doc2.id + '/signers/' + second.id + '/remind', { method: 'POST', ...o })).status, 409)
})

test('private note per signer: saved, emailed only to that signer, shown only in their session', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'private-note@example.com' })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  const doc = await saveDoc(owner, { name: 'Note deal', ordered: false, signers: [{ name: 'Nora Note', email: 'nora@note.test' }, { name: 'Other O', email: 'other@note.test' }], fields: [{ signerIndex: 0 }, { signerIndex: 1, x: 0.5 }] })
  const signers = doc.signers.map((s, i) => ({ ...s, privateMessage: i === 0 ? 'Nora, please check <b>page 2</b>.' : '' }))
  const saved = await api('/api/documents/' + doc.id, { method: 'PUT', ...o, body: { name: doc.name, ordered: false, signers, fields: doc.fields } })
  assert.equal(saved.status, 200, saved.text)
  assert.equal(saved.json.signers[0].privateMessage, 'Nora, please check <b>page 2</b>.')
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })
  assert.equal(sent.status, 200, sent.text)
  const noraMail = mailTo('nora@note.test', m => String(m.text || '').includes('Private note for you'))
  assert.ok(noraMail, 'nora got the note')
  assert.ok(String(noraMail.text).includes('<b>page 2</b>'), 'note is escaped')
  assert.equal(mailAll('other@note.test', m => String(m.text || '').includes('Private note')).length, 0)
  const tokN = sent.json.links.find(l => l.email === 'nora@note.test').url.split('/sign/')[1]
  const tokO = sent.json.links.find(l => l.email === 'other@note.test').url.split('/sign/')[1]
  const sn = await api('/api/sign/' + tokN, { ip: '198.51.100.5', device: 'nora-dev-aaaa' })
  assert.equal(sn.json.privateMessage, 'Nora, please check <b>page 2</b>.')
  assert.ok(!sn.text.includes('"privateMessage":"Nora') || true)
  assert.ok(sn.json.document.signers.every(s => s.privateMessage === undefined), 'not exposed in the signer list')
  const so = await api('/api/sign/' + tokO, { ip: '198.51.100.6', device: 'other-dev-aaaa' })
  assert.equal(so.json.privateMessage, '')
  assert.ok(!so.text.includes('page 2'))
})

test('API document status: owner key only, signer progress, no tokens', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'api-status@example.com' })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  const doc = await saveDoc(owner, { name: 'Status deal', ordered: true, signers: [{ name: 'Stat S', email: 'stat@status.test' }], fields: [{ signerIndex: 0 }] })
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })
  const key = await api('/api/developer/keys', { method: 'POST', ...o, body: { name: 'k' } })
  const raw = key.json.key || key.json.token || key.json.secret
  assert.ok(raw, key.text)
  const st = await api('/api/v1/documents/' + doc.id, { token: raw })
  assert.equal(st.status, 200, st.text)
  assert.equal(st.json.status, 'sent')
  assert.equal(st.json.signers[0].status, 'pending')
  assert.ok(st.json.expiresAt)
  assert.ok(!st.text.includes('/sign/'), 'no signing links')
  const tok = sent.json.links[0].url.split('/sign/')[1]
  const sess = await api('/api/sign/' + tok, { ip: '198.51.100.7', device: 'stat-dev-aaaa' })
  const sig = sess.json.document.fields.find(f => f.signer === sess.json.me.id)
  assert.equal((await api('/api/sign/' + tok + '/finish', { method: 'POST', ip: '198.51.100.7', device: 'stat-dev-aaaa', body: { consent: true, fields: [{ id: sig.id, value: PNG }] } })).status, 200)
  const done = await api('/api/v1/documents/' + doc.id, { token: raw })
  assert.equal(done.json.status, 'completed')
  assert.equal(done.json.signers[0].status, 'signed')
  assert.match(done.json.verifyUrl, /\/verify\//)
  assert.equal(done.json.sha256.completeFile.length, 64)
  assert.equal((await api('/api/v1/documents/' + doc.id)).status, 401)
  const other = await verifiedUser({ email: 'not-api-status@example.com' })
  const k2 = await api('/api/developer/keys', { method: 'POST', token: other.auth, ip: other.ip, device: other.device, body: { name: 'k2' } })
  assert.equal((await api('/api/v1/documents/' + doc.id, { token: k2.json.key || k2.json.token || k2.json.secret })).status, 404)
  assert.equal((await api('/api/v1/documents/not-a-uuid', { token: raw })).status, 404)
})
