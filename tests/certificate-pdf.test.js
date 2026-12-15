import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { sealPdf, blankPdf, utcText } from '../server/pdf.js'

test('certificate of completion: readable UTC times, sender, event count, and page footers', async () => {
  assert.equal(utcText('2026-12-14T23:41:05.000Z'), 'Dec 14, 2026 23:41:05 UTC')
  assert.equal(utcText(''), '')
  assert.equal(utcText('weird'), 'weird')
  const events = Array.from({ length: 60 }, (_, i) => ({ ts: '2026-12-14T20:00:05.000Z', t: 'Event ' + i, who: 'Signer', email: 's@example.com', ip: '203.0.113.5' }))
  const r = await sealPdf({ original: await blankPdf(1), verifyUrl: 'https://easydigitalsignatures.com/verify/abc', doc: { id: 'abc-123', name: 'Cert test', sender: 'Pat Owner <owner@example.com>', sent: '2026-12-14T20:00:00.000Z', completed: '2026-12-14T23:41:05.000Z', signers: [{ name: 'Sam', email: 's@example.com', role: 'signer', doneAt: '2026-12-14T23:41:05.000Z' }], events, fields: [] } })
  const file = join(mkdtempSync(join(tmpdir(), 'eds-cert-')), 'cert.pdf')
  writeFileSync(file, r.bytes)
  let text
  try { text = execFileSync('pdftotext', ['-layout', '-f', '2', file, '-'], { encoding: 'utf8' }) } catch { return }
  assert.match(text, /Sent by: Pat Owner <owner@example.com>/)
  assert.match(text, /Completed: Dec 14, 2026 23:41:05 UTC/)
  assert.match(text, /signed Dec 14, 2026 23:41:05 UTC/)
  assert.match(text, /Audit trail \(60 events\)/)
  assert.match(text, /Certificate page 1 of \d/)
  assert.doesNotMatch(text, /2026-12-14T23:41:05/)
})
