import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { PDFDocument } from 'pdf-lib'
import { createApp } from '../server/app.js'

test('signed PDF email uses the existing mailer, fake addresses only, and stores nothing', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', TRUST_PROXY: '1', JWT_SECRET: 'test-secret', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-pdfmail-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  const post = (body, ip = '198.51.100.40') => fetch(base + '/api/signed-pdf-email', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip, 'X-Device-Local': 'dev-' + ip }, body: JSON.stringify(body) })
  try {
    const doc = await PDFDocument.create()
    doc.addPage()
    const pdf = Buffer.from(await doc.save()).toString('base64')
    const email = 'signed-pdf@example.com'
    assert.equal((await post({ email, pdf })).status, 400)
    assert.equal((await post({ email, pdf, consent: true, company: 'bot' })).status, 200)
    assert.equal(ctx.mailbox.filter(m => m.to === 'signed-pdf@example.com').length, 0)
    assert.equal((await post({ email: 'not-an-email', pdf, consent: true })).status, 400)
    assert.equal((await post({ email, pdf: Buffer.from('not a pdf').toString('base64'), consent: true })).status, 400)
    const ok = await post({ email, pdf, consent: true })
    assert.equal(ok.status, 200, await ok.text())
    const mail = ctx.mailbox.find(m => m.to === email)
    assert.ok(mail)
    assert.match(mail.subject, /signed PDF/)
    assert.deepEqual(mail.attachments, ['signed.pdf'])
    const page = await (await fetch(base + '/sign-pdf-online')).text()
    assert.match(page, /Email me this signed PDF/)
    assert.match(page, /do not keep that copy/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
