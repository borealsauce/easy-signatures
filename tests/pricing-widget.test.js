import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('homepage and pricing page include the yearly cost widget', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-pw-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    for (const path of ['/', '/e-signature-pricing']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /id="price-widget"/, path)
      assert.match(html, /pricing-widget\.js/, path)
      assert.match(html, /Dropbox Sign/, path)
    }
    const js = await fetch(base + '/pricing-widget.js')
    assert.equal(js.status, 200)
    assert.match(await js.text(), /120\.6/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
