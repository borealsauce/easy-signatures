import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { LONGTAIL_BATCH3 } from '../seo/longtail-batch3-2026-12-30.js'

test('batch 3 long-tail pages render, are in the sitemap, and have their own card image', async () => {
  assert.equal(LONGTAIL_BATCH3.length, 18)
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-lt3-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const page of LONGTAIL_BATCH3) {
      const res = await fetch(base + page.path)
      assert.equal(res.status, 200, page.path)
      const html = await res.text()
      assert.match(html, /<h1[ >]/, page.path)
      assert.match(html, /First document free|first document is free|Signing a PDF yourself is free|signature tools are free/i, page.path)
      assert.ok(sitemap.includes('https://easydigitalsignatures.com' + page.path), page.path + ' sitemap')
      const slug = page.path.slice(1)
      assert.match(html, new RegExp(`/og/p/${slug}\\.png`), page.path)
      const img = await fetch(base + '/og/p/' + slug + '.png')
      assert.equal(img.status, 200, slug)
    }
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
