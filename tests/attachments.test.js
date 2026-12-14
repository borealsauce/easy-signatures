import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import crypto from 'node:crypto'

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

let ctx
let base
let n = 0

async function boot() {
  const dir = mkdtempSync(join(tmpdir(), 'eds-att-'))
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



async function upload(token, fieldId, bytes, { type = 'application/pdf', name = 'id card.pdf' } = {}) {
  const res = await fetch(base + '/api/sign/' + token + '/attachments/' + fieldId, { method: 'POST', headers: { 'content-type': type, 'x-filename': encodeURIComponent(name), 'x-forwarded-for': '198.51.100.90', 'x-device-local': 'att-dev-aaaa', cookie: 'eds_did=att-cookie' }, body: bytes })
  const text = await res.text(); let json = null; try { json = JSON.parse(text) } catch {}
  return { status: res.status, json, text }
}

test('signer attachments: real upload required, type/size checked, audited with hash, owner download, delete-content removes it', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'att-owner@example.com' })
  const doc = await saveDoc(owner, {
    name: 'Rental application', ordered: false,
    signers: [{ name: 'Rae Renter', email: 'rae@renter.test' }],
    fields: [{ signerIndex: 0, label: 'Signature' }, { signerIndex: 0, type: 'attachment', label: 'Photo ID', x: 0.5 }]
  })
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(sent.status, 200, sent.text)
  const tok = sent.json.links[0].url.split('/sign/')[1]
  const session = await api('/api/sign/' + tok, { ip: '198.51.100.90', device: 'att-dev-aaaa' })
  const mine = session.json.document.fields.filter(f => f.signer === session.json.me.id)
  const sig = mine.find(f => f.type === 'signature'), att = mine.find(f => f.type === 'attachment')
  // A typed value can't stand in for a real file.
  const fake = await api('/api/sign/' + tok + '/finish', { method: 'POST', ip: '198.51.100.90', device: 'att-dev-aaaa', body: { consent: true, fields: [{ id: sig.id, value: PNG }, { id: att.id, value: '📎 fake.pdf' }] } })
  assert.equal(fake.status, 400, fake.text)
  assert.match(fake.json.message, /Photo ID/)
  assert.equal((await upload(tok, att.id, Buffer.from('just text'), { type: 'text/plain', name: 'x.txt' })).status, 415)
  const big = Buffer.alloc(4 * 1024 * 1024 + 10, 0); big.write('%PDF-1.4')
  assert.equal((await upload(tok, att.id, big)).status, 413)
  assert.equal((await upload(tok, 'nope-field', Buffer.from('%PDF-1.4 x'))).status, 404)
  assert.equal((await upload(tok, sig.id, Buffer.from('%PDF-1.4 x'))).status, 404, 'only attachment fields take files')
  const pdfBytes = Buffer.from('%PDF-1.4\n% test attachment\n%%EOF\n')
  const up = await upload(tok, att.id, pdfBytes, { name: '../../etc/My ID<script>.pdf' })
  assert.equal(up.status, 200, up.text)
  assert.equal(up.json.field.att.name, 'My ID_script_.pdf')
  assert.equal(up.json.field.att.sha256, crypto.createHash('sha256').update(pdfBytes).digest('hex'))
  const done = await api('/api/sign/' + tok + '/finish', { method: 'POST', ip: '198.51.100.90', device: 'att-dev-aaaa', body: { consent: true, fields: [{ id: sig.id, value: PNG }, { id: att.id, value: '📎 anything' }] } })
  assert.equal(done.status, 200, done.text)
  assert.equal(done.json.status, 'completed')
  assert.equal((await upload(tok, att.id, pdfBytes)).status, 409, 'no uploads after finishing')
  // Owner can download the exact bytes; another account can't.
  const dl = await fetch(base + '/api/documents/' + doc.id + '/attachments/' + att.id, { headers: headers({ token: owner.auth, ip: owner.ip, device: owner.device }) })
  assert.equal(dl.status, 200)
  assert.equal(dl.headers.get('content-type'), 'application/pdf')
  assert.match(dl.headers.get('content-disposition'), /My ID_script_\.pdf/)
  assert.deepEqual(Buffer.from(await dl.arrayBuffer()), pdfBytes)
  const other = await verifiedUser({ email: 'att-other@example.com' })
  const no = await fetch(base + '/api/documents/' + doc.id + '/attachments/' + att.id, { headers: headers({ token: other.auth, ip: other.ip, device: other.device }) })
  assert.equal(no.status, 404)
  const state = await api('/api/state', { token: owner.auth, ip: owner.ip, device: owner.device })
  const d = (state.json.docs || state.json.documents).find(x => x.id === doc.id)
  assert.ok(d.events.some(e => /Attachment uploaded by Rae Renter: My ID_script_\.pdf/.test(e.t)), 'audited')
  // Deleting the files removes the attachment too.
  const del = await api('/api/documents/' + doc.id + '/delete-content', { method: 'POST', token: owner.auth, ip: owner.ip, device: owner.device })
  assert.equal(del.status, 200, del.text)
  const gone = await fetch(base + '/api/documents/' + doc.id + '/attachments/' + att.id, { headers: headers({ token: owner.auth, ip: owner.ip, device: owner.device }) })
  assert.equal(gone.status, 404)
})
