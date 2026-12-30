import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('homepage and pricing page show security facts without reviews or customer logos', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-trust-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    for (const path of ['/', '/e-signature-pricing']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /Security and compliance/, path)
      assert.match(html, /HTTPS/, path)
      assert.match(html, /audit/i, path)
      assert.match(html, /ESIGN/, path)
      assert.match(html, /UETA/, path)
      assert.doesNotMatch(html, /testimonial|trusted by|customer logo/i, path)
    }
    const pricing = await (await fetch(base + '/e-signature-pricing')).text()
    assert.match(pricing, /has not completed a SOC 2 audit/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
