import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { SEO_PAGES, INDEXNOW_KEY } from '../seo/routes.js'
import { GEN_TEMPLATE_LIST } from '../seo/gen-template-list.js'
import { RE_TEMPLATE_LIST } from '../seo/re-template-list.js'
import { LIBRARY_TEMPLATE_LIST } from '../seo/library-template-list.js'

test('sitemap lastmod, template PDFs, IndexNow key, and no accidental noindex', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-idx-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    assert.match(sitemap, /<loc>https:\/\/easydigitalsignatures.com\/<\/loc><lastmod>2026-12-30<\/lastmod>/)
    assert.match(sitemap, /<loc>https:\/\/easydigitalsignatures.com\/blog\/how-to-sign-a-pdf<\/loc><lastmod>2026-12-30<\/lastmod>/)
    assert.doesNotMatch(sitemap, /embed-badge/)
    assert.doesNotMatch(sitemap, /\/login</)
    for (const path of ['/free-templates', '/sign-hebrew-documents', '/faq', '/sign-pdf-online', '/best-free-e-signature-software', '/pay-per-document-e-signature', '/blog/e-signature-cost-comparison']) {
      assert.ok(sitemap.includes(`<loc>https://easydigitalsignatures.com${path}</loc>`), path)
      const html = await (await fetch(base + path)).text()
      assert.match(html, new RegExp(`<link rel="canonical" href="https://easydigitalsignatures.com${path}">`))
      assert.match(html, /<meta name="robots" content="index,follow">/)
    }
    for (const t of [...GEN_TEMPLATE_LIST, ...RE_TEMPLATE_LIST, ...LIBRARY_TEMPLATE_LIST]) {
      const loc = `https://easydigitalsignatures.com/templates/${t.file}`
      assert.ok(sitemap.includes(`<loc>${loc}</loc>`), t.file)
      const pdf = await fetch(base + '/templates/' + t.file)
      assert.equal(pdf.status, 200, t.file)
      assert.match(pdf.headers.get('content-type') || '', /pdf/)
    }
    const key = await fetch(base + '/' + INDEXNOW_KEY + '.txt')
    assert.equal(key.status, 200)
    assert.equal((await key.text()).trim(), INDEXNOW_KEY)
    const badge = SEO_PAGES.find(p => p.path === '/embed-badge')
    assert.match(badge.robots, /noindex/)
    const home = await (await fetch(base + '/')).text()
    for (const href of ['/free-templates', '/faq', '/sign-hebrew-documents', '/pay-per-document-e-signature', '/best-free-e-signature-software', '/blog/e-signature-cost-comparison']) {
      assert.match(home, new RegExp(`href="${href}"`), href)
    }
    const footerPage = await (await fetch(base + '/sign-pdf-online')).text()
    assert.match(footerPage, /href="\/free-templates"/)
    assert.match(footerPage, /href="\/sign-hebrew-documents"/)
    assert.match(footerPage, /href="\/faq"/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
