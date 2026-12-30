import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

async function withApp(fn) {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-tools-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try { await fn(base) } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
}

test('initials generator page, script, aliases, and sitemap', async () => {
  await withApp(async base => {
    const html = await (await fetch(base + '/initials-generator')).text()
    assert.match(html, /<title>Free Initials Generator: Make Initials as a Transparent PNG<\/title>/)
    assert.match(html, /<h1>Free initials generator<\/h1>/)
    assert.match(html, /id="ini-download"/)
    assert.match(html, /<script src="\/initials-generator.js" defer><\/script>/)
    assert.match(html, /Send this to someone else to sign/)
    assert.match(html, /\$1, 10 for \$5, or 50 for \$10/)
    assert.doesNotMatch(html, /VIP10|VIP50|VIP100/)
    const js = await fetch(base + '/initials-generator.js')
    assert.equal(js.status, 200)
    const src = await js.text()
    assert.match(src, /nothing was uploaded/)
    assert.match(src, /initials\.png/)
    assert.match(src, /toDataURL\('image\/png'\)/)
    for (const a of ['/initials-maker', '/make-initials', '/initials-png']) {
      const r = await fetch(base + a, { redirect: 'manual' })
      assert.equal(r.status, 301, a)
      assert.equal(r.headers.get('location'), '/initials-generator')
    }
    const map = await (await fetch(base + '/sitemap.xml')).text()
    assert.match(map, /<loc>https:\/\/easydigitalsignatures.com\/initials-generator<\/loc><lastmod>2026-12-30<\/lastmod>/)
    const hub = await (await fetch(base + '/free-tools')).text()
    assert.match(hub, /href="\/initials-generator"/)
  })
})

test('signature font picker compares styles and exports a transparent PNG', async () => {
  await withApp(async base => {
    const html = await (await fetch(base + '/signature-font-picker')).text()
    assert.match(html, /<title>Signature Font Picker: Compare Handwriting Styles, PNG<\/title>/)
    assert.match(html, /id="sfp-grid"/)
    assert.match(html, /Download selected style as PNG/)
    assert.match(html, /Send this to someone else to sign/)
    assert.doesNotMatch(html, /VIP10|VIP50|VIP100/)
    const js = await (await fetch(base + '/signature-font-picker.js')).text()
    assert.match(js, /Great Vibes/)
    assert.match(js, /Dancing Script/)
    assert.match(js, /Caveat/)
    assert.match(js, /Allura/)
    assert.match(js, /Sacramento/)
    assert.match(js, /nothing was uploaded/)
    for (const a of ['/signature-fonts', '/handwritten-signature-maker', '/cursive-signature-generator']) {
      const r = await fetch(base + a, { redirect: 'manual' })
      assert.equal(r.status, 301, a)
      assert.equal(r.headers.get('location'), '/signature-font-picker')
    }
    const map = await (await fetch(base + '/sitemap.xml')).text()
    assert.match(map, /signature-font-picker<\/loc><lastmod>2026-12-30/)
  })
})
