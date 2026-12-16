import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { sealPdf, blankPdf } from '../server/pdf.js'
import { layoutLine } from '../server/pdf-text.js'
import { contentDisposition } from '../server/app.js'
import { HEBREW_PAGES } from '../seo/hebrew-2026-12.js'
import { TEMPLATES_HUB } from '../seo/hubs-2026-12.js'
import { LIBRARY_TEMPLATE_LIST } from '../seo/library-template-list.js'
import { createApp } from '../server/app.js'

const width = ch => (ch === ' ' ? 4 : 10)

test('Hebrew layout puts the first letter on the right and keeps numbers in order', () => {
  const word = layoutLine('שלום', width, 'auto')
  assert.equal(word.base, 1)
  assert.ok(word.xAt[0] > word.xAt[3], 'shin sits to the right of final mem')
  assert.equal(word.runs[0].text, 'םולש')
  const mixed = layoutLine('שלום 123', width, 'auto')
  assert.ok(mixed.xAt[5] < mixed.xAt[0], 'the number stays to the left of the Hebrew word')
  assert.match(mixed.runs.map(r => r.text).join(''), /123/)
  assert.ok(mixed.xAt[5] < mixed.xAt[6] && mixed.xAt[6] < mixed.xAt[7], 'digits stay in order')
  const english = layoutLine('Document: ייפוי', width, 'ltr')
  assert.equal(english.base, 0)
  assert.equal(english.xAt[0], 0)
  assert.ok(english.xAt[10] > english.xAt[14], 'the Hebrew word reads right to left after the label')
})

test('sealed PDF keeps Hebrew field text and Hebrew names', async () => {
  const r = await sealPdf({
    original: await blankPdf(1),
    verifyUrl: 'https://easydigitalsignatures.com/verify/abc',
    doc: {
      id: 'heb-1',
      name: 'ייפוי כוח',
      sender: 'דוד כהן <david@example.com>',
      sent: '2026-12-16T10:00:00.000Z',
      completed: '2026-12-16T11:00:00.000Z',
      signers: [{ name: 'דוד כהן', email: 'david@example.com', role: 'signer', doneAt: '2026-12-16T11:00:00.000Z' }],
      events: [{ ts: '2026-12-16T11:00:00.000Z', t: 'Signed', who: 'דוד כהן', email: 'david@example.com', ip: '203.0.113.9' }],
      fields: [
        { type: 'text', page: 0, x: 0.1, y: 0.2, w: 0.5, h: 0.05, value: 'שלום 123' },
        { type: 'text', page: 0, x: 0.1, y: 0.4, w: 0.5, h: 0.05, value: 'Hello' }
      ]
    }
  })
  const file = join(mkdtempSync(join(tmpdir(), 'eds-he-')), 'out.pdf')
  writeFileSync(file, r.bytes)
  const page1 = execFileSync('pdftotext', ['-bbox', '-f', '1', '-l', '1', file, '-'], { encoding: 'utf8' })
  const words = [...page1.matchAll(/<word xMin="([\d.]+)"[^>]*xMax="([\d.]+)"[^>]*>([^<]*)<\/word>/g)].map(m => ({ x1: +m[1], x2: +m[2], t: m[3] }))
  const he = words.find(w => w.t.includes('ש') || w.t.includes('ם'))
  const hello = words.find(w => w.t === 'Hello')
  assert.ok(he, 'Hebrew field text extracted')
  assert.ok([...he.t].some(c => 'שלום'.includes(c)))
  assert.ok(he.t.includes('123'))
  assert.ok(he.x2 > 280, 'Hebrew line sits toward the right of the field')
  assert.ok(hello && hello.x1 < 120, 'English line stays on the left')
  const page2 = execFileSync('pdftotext', ['-raw', '-f', '2', '-l', '2', file, '-'], { encoding: 'utf8' })
  assert.match(page2, /Certificate of Completion/)
  assert.match(page2, /Document ID: heb-1/)
  assert.match(page2, /david@example.com/)
  for (const ch of 'ייפויכוחדוד') assert.ok(page2.includes(ch), 'missing ' + ch)
  assert.doesNotMatch(page2, /Document: \?+/)
})

test('download names keep Hebrew in filename* and ASCII names unchanged', () => {
  assert.match(contentDisposition(true, 'Redirect deal certificate', 'pdf'), /attachment; filename="Redirect_deal_certificate\.pdf"/)
  const he = contentDisposition(true, 'ייפוי כוח', 'pdf')
  assert.match(he, /filename\*=UTF-8''/)
  assert.match(he, /%D7%99/)
  assert.doesNotMatch(he, /[\u0590-\u05FF]/)
})

test('Hebrew guide is a real page and the template table lists each agreement once', async () => {
  const page = HEBREW_PAGES[0]
  assert.ok(page.title.length <= 70, page.title.length + ' ' + page.title)
  assert.ok(page.description.length <= 170, page.description.length + ' ' + page.description)
  assert.equal(page.faqs.length >= 4, true)
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-hepage-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const html = await (await fetch(base + '/sign-hebrew-documents')).text()
    assert.match(html, /<h1>Send a Hebrew document for signature<\/h1>/)
    assert.match(html, /חתימה אלקטרונית מאושרת/)
    assert.match(html, /not a certification authority/)
    assert.match(html, /href="\/send-document-for-signature"/)
    const send = await (await fetch(base + '/send-document-for-signature')).text()
    assert.match(send, /href="\/sign-hebrew-documents"/)
    const hub = await (await fetch(base + '/free-templates')).text()
    assert.match(hub, /id="tplq"/)
    assert.doesNotMatch(hub, /Nanny Work Agreement,Household/)
    for (const t of LIBRARY_TEMPLATE_LIST) assert.match(hub, new RegExp('<td>' + t.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</td>'))
    const rows = hub.match(/<tr/g) || []
    assert.ok(rows.length >= LIBRARY_TEMPLATE_LIST.length, 'each library template is its own row')
    assert.match(TEMPLATES_HUB.scripts, /tplq/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
