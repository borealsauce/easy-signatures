import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('head-to-head pages, blog FAQ schema, and non-blocking fonts', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-vs-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const path of ['/easy-digital-signatures-vs-docusign', '/easy-digital-signatures-vs-dropbox-sign', '/easy-digital-signatures-vs-adobe-sign', '/easy-digital-signatures-vs-pandadoc', '/easy-digital-signatures-vs-signnow']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /<meta name="robots" content="index,follow">/, path)
      assert.match(html, /"@type":"FAQPage"/, path)
      assert.match(html, /"@type":"SoftwareApplication"/, path)
      assert.match(html, /property="og:image" content="https:\/\/easydigitalsignatures.com\/og\/p\/[a-z0-9-]+\.png"/, path)
      assert.match(html, /Send your first document free/, path)
      assert.doesNotMatch(html, /VIP10|VIP50|VIP100|referral/i)
      assert.ok(sitemap.includes(`<loc>https://easydigitalsignatures.com${path}</loc><lastmod>2026-12-30</lastmod>`), path)
    }
    const blog = await (await fetch(base + '/blog/e-signature-cost-comparison')).text()
    assert.match(blog, /"@type":"FAQPage"/)
    assert.match(blog, /Is pay per document cheaper than a subscription/)
    const home = await (await fetch(base + '/')).text()
    assert.match(home, /fonts\.googleapis\.com/)
    assert.match(home, /rel="preload" as="style"/)
    assert.match(home, /display=optional/)
    const compare = await (await fetch(base + '/compare')).text()
    assert.match(compare, /href="\/easy-digital-signatures-vs-docusign"/)
    const app = await (await fetch(base + '/app.js')).text()
    assert.match(app, /Your first document is free\. Signers do not need an account/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
