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
  const dir = mkdtempSync(join(tmpdir(), 'eds-sched-'))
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


test('scheduled send: charged once, nothing emailed early, cancel/reschedule, dispatch sends, send-now', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'scheduler@example.com' })
  const doc = await saveDoc(owner, { name: 'Later contract', signers: [{ name: 'Sam Later', email: 'sam-later@sched.test' }], fields: [{ signerIndex: 0 }] })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  const sch = at => api('/api/documents/' + doc.id + '/schedule', { method: 'POST', ...o, body: { at } })
  assert.equal((await sch(new Date(Date.now() + 60e3).toISOString())).status, 400, 'too soon')
  assert.equal((await sch(new Date(Date.now() + 100 * 864e5).toISOString())).status, 400, 'too far')
  assert.equal((await sch('nonsense')).status, 400)
  const ok = await sch(new Date(Date.now() + 2 * 36e5).toISOString())
  assert.equal(ok.status, 200, ok.text)
  assert.equal(ok.json.document.status, 'scheduled')
  assert.ok(ok.json.document.scheduledAt)
  const source = ok.json.billingSource
  assert.ok(source)
  assert.equal(mailAll('sam-later@sched.test').length, 0, 'nothing sent yet')
  assert.equal((await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })).status, 409, 'plain send blocked while scheduled')
  assert.equal((await api('/api/documents/' + doc.id, { method: 'PUT', ...o, body: { name: 'x', signers: doc.signers, fields: doc.fields } })).status, 409, 'locked while scheduled')
  // Not due yet: dispatcher leaves it alone.
  await ctx.db.query('select 1')
  const early = await fetch(base + '/api/cron/scheduled').then(r => r.json())
  assert.equal(early.sent, 0)
  // Cancel -> draft, still paid for.
  const cancel = await api('/api/documents/' + doc.id + '/schedule', { method: 'DELETE', ...o })
  assert.equal(cancel.status, 200, cancel.text)
  assert.equal(cancel.json.document.status, 'draft')
  // Reschedule, then make it due and let the cron run it.
  assert.equal((await sch(new Date(Date.now() + 36e5).toISOString())).status, 200)
  await ctx.db.query("update documents set scheduled_at = now() - interval '1 minute' where id=$1", [doc.id])
  const run = await cron()
  assert.equal(run.status, 200, run.text)
  assert.equal(run.json.scheduled, 1)
  assert.ok(mailTo('sam-later@sched.test', m => String(m.subject || '').includes('Later contract')), 'signer emailed on schedule')
  const row = (await ctx.db.query('select status, billing_source from documents where id=$1', [doc.id])).rows[0]
  assert.equal(row.status, 'sent')
  assert.equal(row.billing_source, source, 'charged once')
  const st = await api('/api/state', o)
  const d = st.json.documents.find(x => x.id === doc.id)
  assert.match(d.events.map(e => e.t).join(' | '), /Scheduled to send .* UTC.*Scheduled send canceled.*Scheduled to send.*on schedule/s)
  // Send now path.
  await ctx.db.query('update entitlements set credits=5 where user_id=(select id from profiles where email=$1)', ['scheduler@example.com'])
  const doc2 = await saveDoc(owner, { name: 'Now contract', signers: [{ name: 'Nia Now', email: 'nia-now@sched.test' }], fields: [{ signerIndex: 0 }] })
  assert.equal((await api('/api/documents/' + doc2.id + '/schedule', { method: 'POST', ...o, body: { at: new Date(Date.now() + 864e5).toISOString() } })).status, 200)
  const other = await verifiedUser({ email: 'not-scheduler@example.com' })
  assert.equal((await api('/api/documents/' + doc2.id + '/send-now', { method: 'POST', token: other.auth, ip: other.ip, device: other.device })).status, 404)
  const now = await api('/api/documents/' + doc2.id + '/send-now', { method: 'POST', ...o })
  assert.equal(now.status, 200, now.text)
  assert.equal(now.json.links.length, 1)
  assert.ok(mailTo('nia-now@sched.test'))
})

test('redirect after signing and standalone certificate PDF', { timeout: 60000 }, async t => {
  await boot()
  t.after(shutdown)
  const owner = await verifiedUser({ email: 'redirector@example.com' })
  const doc = await saveDoc(owner, { name: 'Redirect deal', signers: [{ name: 'Rae Signer', email: 'rae@redir.test' }], fields: [{ signerIndex: 0 }] })
  const o = { token: owner.auth, ip: owner.ip, device: owner.device }
  const put = redirectUrl => api('/api/documents/' + doc.id, { method: 'PUT', ...o, body: { name: doc.name, ordered: true, signers: doc.signers, fields: doc.fields, redirectUrl } })
  assert.equal((await put('javascript:alert(1)')).status, 400)
  assert.equal((await put('not a url')).status, 400)
  const saved = await put('https://example.com/thanks?x=1')
  assert.equal(saved.status, 200, saved.text)
  assert.equal(saved.json.redirectUrl, 'https://example.com/thanks?x=1')
  // A save that doesn't mention it keeps it.
  const keep = await api('/api/documents/' + doc.id, { method: 'PUT', ...o, body: { name: doc.name, ordered: true, signers: doc.signers, fields: saved.json.fields } })
  assert.equal(keep.json.redirectUrl, 'https://example.com/thanks?x=1')
  const sent = await api('/api/documents/' + doc.id + '/send', { method: 'POST', ...o })
  assert.equal(sent.status, 200, sent.text)
  const tok = sent.json.links[0].url.split('/sign/')[1]
  const sess = await api('/api/sign/' + tok, { ip: '198.51.100.91', device: 'rae-dev-aaaa' })
  assert.equal(sess.json.redirectUrl, 'https://example.com/thanks?x=1')
  // Certificate not ready before completion.
  assert.equal((await api('/api/documents/' + doc.id + '/certificate', o)).status, 409)
  const sig = sess.json.document.fields.find(f => f.signer === sess.json.me.id)
  const fin = await api('/api/sign/' + tok + '/finish', { method: 'POST', ip: '198.51.100.91', device: 'rae-dev-aaaa', body: { consent: true, consentVersion: sess.json.consentVersion, fields: [{ id: sig.id, value: PNG }] } })
  assert.equal(fin.status, 200, fin.text)
  assert.equal(fin.json.status, 'completed')
  const res = await fetch(base + '/api/documents/' + doc.id + '/certificate', { headers: headers(o) })
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-disposition'), /attachment; filename="Redirect_deal_certificate.pdf"/)
  const bytes = Buffer.from(await res.arrayBuffer())
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-')
  const { PDFDocument } = await import('pdf-lib')
  const certDoc = await PDFDocument.load(bytes)
  assert.ok(certDoc.getPageCount() >= 1)
  const full = await PDFDocument.load(Buffer.from(await (await fetch(base + '/api/documents/' + doc.id + '/download', { headers: headers(o) })).arrayBuffer()))
  assert.equal(full.getPageCount(), 1 + certDoc.getPageCount(), 'certificate = sealed PDF minus the signed pages')
  const signerCert = await fetch(base + '/api/sign/' + tok + '/certificate')
  assert.equal(signerCert.status, 200)
  assert.equal((await fetch(base + '/api/sign/' + 'x'.repeat(40) + '/certificate')).status, 404)
  const other = await verifiedUser({ email: 'not-redirector@example.com' })
  assert.equal((await api('/api/documents/' + doc.id + '/certificate', { token: other.auth, ip: other.ip, device: other.device })).status, 404)
})
