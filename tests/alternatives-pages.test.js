import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { ALTERNATIVES_PAGES } from '../seo/alternatives-2026-12-30.js'

test('alternatives roundup pages include a comparison table and honest limits', async () => {
  assert.equal(ALTERNATIVES_PAGES.length, 5)
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-alt-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const page of ALTERNATIVES_PAGES) {
      const res = await fetch(base + page.path)
      assert.equal(res.status, 200, page.path)
      const html = await res.text()
      assert.match(html, /<table>/, page.path)
      assert.match(html, /Listed price/, page.path)
      assert.match(html, /not affiliated|Trademarks belong/, page.path)
      assert.doesNotMatch(html, /★|5-star|rated \d/i, page.path)
      assert.ok(sitemap.includes('https://easydigitalsignatures.com' + page.path), page.path)
    }
    const alias = await fetch(base + '/hello-sign-alternatives', { redirect: 'manual' })
    assert.equal(alias.status, 301)
    assert.equal(alias.headers.get('location'), '/hellosign-alternatives')
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
