import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { ogImagePath } from '../seo/og-slug.js'

test('public pages point at a title-specific Open Graph image that is served', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-og-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    for (const path of ['/', '/sign-pdf-online', '/blog/how-to-sign-a-pdf', '/easy-digital-signatures-vs-docusign', '/free-templates']) {
      const html = await (await fetch(base + path)).text()
      const image = ogImagePath(path)
      assert.match(html, new RegExp(`property="og:image" content="https://easydigitalsignatures.com${image}"`), path)
      assert.match(html, new RegExp(`name="twitter:image" content="https://easydigitalsignatures.com${image}"`), path)
      const img = await fetch(base + image)
      assert.equal(img.status, 200, image)
      assert.match(img.headers.get('content-type') || '', /png/)
      const buf = Buffer.from(await img.arrayBuffer())
      assert.equal(buf.subarray(1, 4).toString(), 'PNG')
      assert.ok(buf.length > 1000, image)
    }
    const home = Buffer.from(await (await fetch(base + ogImagePath('/'))).arrayBuffer())
    const lease = Buffer.from(await (await fetch(base + ogImagePath('/sign-lease-on-iphone'))).arrayBuffer())
    assert.notEqual(home.equals(lease), true)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
