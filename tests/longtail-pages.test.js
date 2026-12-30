import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { LONGTAIL_PAGES } from '../seo/longtail-2026-12-30.js'

test('Dec 30 long-tail pages are indexable, in the sitemap, and linked from the footer or blog', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-lt-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    assert.equal(LONGTAIL_PAGES.length, 15)
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const page of LONGTAIL_PAGES) {
      assert.ok(page.title.length <= 70, page.path + ' title')
      assert.ok(page.description.length <= 170, page.path + ' description')
      const html = await (await fetch(base + page.path)).text()
      assert.match(html, /<meta name="robots" content="index,follow">/, page.path)
      assert.match(html, new RegExp(`<link rel="canonical" href="https://easydigitalsignatures.com${page.path}">`))
      assert.match(html, /href="\/#\/signup"/, page.path)
      assert.doesNotMatch(html, /VIP10|VIP50|VIP100/)
      assert.ok(sitemap.includes(`<loc>https://easydigitalsignatures.com${page.path}</loc><lastmod>2026-12-30</lastmod>`), page.path)
    }
    for (const path of ['/blog/pay-per-document-vs-subscription', '/blog/cheap-docusign-alternatives', '/blog/how-to-sign-a-pdf-without-an-account', '/blog/how-to-get-a-contractor-agreement-signed']) {
      const html = await (await fetch(base + path)).text()
      assert.equal((await fetch(base + path)).status, 200, path)
      assert.match(html, /December 30, 2026/)
      assert.ok(sitemap.includes(`<loc>https://easydigitalsignatures.com${path}</loc><lastmod>2026-12-30</lastmod>`), path)
    }
    const blog = await (await fetch(base + '/blog')).text()
    assert.match(blog, /href="\/blog\/pay-per-document-vs-subscription"/)
    const footer = await (await fetch(base + '/cheap-docusign-alternative')).text()
    assert.match(footer, /href="\/adobe-sign-pricing"/)
    assert.match(footer, /href="\/sign-pdf-without-an-account"/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
