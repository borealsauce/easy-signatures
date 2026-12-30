import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('transparent signature PNG tool: SEO tags, schema, client script, aliases, and home link', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-png-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const html = await (await fetch(base + '/transparent-signature-png')).text()
    assert.match(html, /<title>Transparent Signature PNG Maker: Draw or Type, Download Free<\/title>/)
    assert.match(html, /<h1>Free transparent signature PNG maker<\/h1>/)
    assert.match(html, /"@type":"WebApplication","@id":"https:\/\/easydigitalsignatures.com\/transparent-signature-png#app"/)
    assert.match(html, /"@type":"FAQPage"/)
    assert.match(html, /id="png-download"/)
    assert.match(html, /<script src="\/signature-png.js" defer><\/script>/)
    assert.match(html, /By using this tool you agree to our/)
    assert.match(html, /Send this to someone else to sign/)
    assert.doesNotMatch(html, /VIP10|VIP50|VIP100/)
    const js = await fetch(base + '/signature-png.js')
    assert.equal(js.status, 200)
    assert.match(js.headers.get('content-type'), /javascript/)
    assert.match(await js.text(), /nothing is uploaded/i)
    for (const a of ['/signature-png', '/create-signature-png', '/signature-png-maker']) {
      const r = await fetch(base + a, { redirect: 'manual' })
      assert.equal(r.status, 301, a)
      assert.equal(r.headers.get('location'), '/transparent-signature-png')
    }
    const home = await (await fetch(base + '/')).text()
    assert.match(home, /href="\/transparent-signature-png" data-cta="home-png-tool"/)
    const map = await (await fetch(base + '/sitemap.xml')).text()
    assert.match(map, /<loc>https:\/\/easydigitalsignatures.com\/transparent-signature-png<\/loc>/)
  } finally { server.close(); await ctx.close() }
})
