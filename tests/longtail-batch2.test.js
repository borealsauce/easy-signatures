import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { LONGTAIL_BATCH2 } from '../seo/longtail-batch2-2026-12-30.js'

test('second long-tail batch and pricing conversion copy are public and indexable', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-lt2-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    assert.equal(LONGTAIL_BATCH2.length, 16)
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const page of LONGTAIL_BATCH2) {
      assert.ok(page.title.length <= 70, page.path)
      assert.ok(page.description.length <= 170, page.path)
      const res = await fetch(base + page.path)
      assert.equal(res.status, 200, page.path)
      const html = await res.text()
      assert.match(html, /<meta name="robots" content="index,follow">/, page.path)
      assert.match(html, new RegExp(`<link rel="canonical" href="https://easydigitalsignatures.com${page.path}">`))
      assert.match(html, /href="\/#\/signup"/, page.path)
      if (page.howTo || /sign-lease-on-iphone|sign-contract-on-mac|sign-nda-on-windows|sign-offer-letter-on-iphone/.test(page.path)) assert.match(html, /"@type":"HowTo"/, page.path)
      assert.doesNotMatch(html, /VIP10|VIP50|VIP100|referral/i)
      assert.ok(sitemap.includes(`<loc>https://easydigitalsignatures.com${page.path}</loc><lastmod>2026-12-30</lastmod>`), page.path)
    }
    for (const path of ['/blog/how-to-sign-a-lease-on-an-iphone', '/blog/how-to-sign-a-contract-on-a-mac', '/blog/how-to-sign-an-nda-on-windows', '/blog/how-to-sign-an-offer-letter-on-an-iphone']) {
      assert.equal((await fetch(base + path)).status, 200, path)
      assert.ok(sitemap.includes(`<loc>https://easydigitalsignatures.com${path}</loc>`), path)
    }
    const home = await (await fetch(base + '/')).text()
    assert.match(home, /Send your first document free/)
    assert.match(home, /One credit sends one document/)
    assert.match(home, /href="\/e-signature-pricing"/)
    assert.doesNotMatch(home, /VIP10|VIP50|VIP100/)
    const pricing = await (await fetch(base + '/e-signature-pricing')).text()
    assert.match(pricing, /data-cta="pricing-send"/)
    assert.match(pricing, /Signers do not pay and do not need an account/)
    assert.match(pricing, /href="\/sign-pdf-online"/)
    assert.doesNotMatch(pricing, /VIP10|VIP50|VIP100/)
    assert.ok(sitemap.includes('<loc>https://easydigitalsignatures.com/e-signature-pricing</loc><lastmod>2026-12-30</lastmod>'))
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
