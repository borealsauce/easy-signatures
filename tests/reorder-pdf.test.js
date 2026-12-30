import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('merge and reorder PDF tools are in-browser and offer the send prompt', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-reorder-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    for (const path of ['/merge-pdf', '/rotate-pdf', '/reorder-pdf-pages']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /data-pdf-tool=/, path)
      assert.match(html, /never uploaded|never leaves|stay on your device|stays on your device/, path)
      assert.match(html, /Send this to someone else to sign/, path)
      assert.match(html, /"@type":"WebApplication"/, path)
      assert.match(html, /Frequently asked questions/, path)
    }
    const script = await (await fetch(base + '/pdf-tools.js')).text()
    assert.match(script, /data-up/)
    assert.match(script, /order\.filter/)
    const alias = await fetch(base + '/merge-pdfs', { redirect: 'manual' })
    assert.equal(alias.status, 301)
    assert.equal(alias.headers.get('location'), '/merge-pdf')
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
