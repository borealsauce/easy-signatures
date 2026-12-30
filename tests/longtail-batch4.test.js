import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { LONGTAIL_BATCH4 } from '../seo/longtail-batch4-2026-12-30.js'

test('batch 4 pages cover state law and e-sign use cases', async () => {
  assert.equal(LONGTAIL_BATCH4.length, 20)
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-lt4-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const path of ['/is-an-electronic-signature-legal-in-california', '/is-an-electronic-signature-legal-in-new-york', '/e-sign-a-w-9', '/e-sign-a-change-order']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /not legal advice|isn’t legal advice|isn't legal advice/i, path)
      if (path.includes('legal-in')) assert.match(html, /ESIGN/, path)
      assert.ok(sitemap.includes('https://easydigitalsignatures.com' + path), path)
    }
    const ny = await (await fetch(base + '/is-an-electronic-signature-legal-in-new-york')).text()
    assert.match(ny, /Electronic Signatures and Records Act/)
    assert.match(ny, /did not adopt UETA/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
