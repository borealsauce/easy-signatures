import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { TEMPLATE_PAGES } from '../seo/template-pages-2026-12-30.js'

test('template landing pages offer a PDF download and a send-for-signature CTA', async () => {
  assert.equal(TEMPLATE_PAGES.length, 6)
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-tpl-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const hub = await (await fetch(base + '/free-templates')).text()
    assert.match(hub, /Start with these templates/)
    assert.match(hub, /Send for signature/)
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const page of TEMPLATE_PAGES) {
      const html = await (await fetch(base + page.path)).text()
      assert.match(html, /Download the PDF/, page.path)
      assert.match(html, /Send for signature/, page.path)
      assert.match(html, /href="\/#\/signup"/, page.path)
      assert.ok(sitemap.includes('https://easydigitalsignatures.com' + page.path), page.path)
      const pdf = html.match(/href="(\/templates\/[^"]+\.pdf)"/)
      assert.ok(pdf, page.path + ' pdf link')
      const file = await fetch(base + pdf[1])
      assert.equal(file.status, 200, pdf[1])
      assert.match(file.headers.get('content-type') || '', /pdf/)
    }
    const rental = await fetch(base + '/templates/residential-rental-agreement.pdf')
    assert.equal(rental.status, 200)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
