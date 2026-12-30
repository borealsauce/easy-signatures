import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

const PATHS = ['/sign-pdf-from-gmail', '/sign-pdf-from-outlook', '/sign-pdf-from-google-drive', '/sign-pdf-from-dropbox', '/sign-pdf-on-chromebook', '/sign-pdf-on-android', '/sign-pdf-on-ipad']

test('source how-to pages describe download then upload, not a direct integration', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-howto-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    for (const path of PATHS) {
      const res = await fetch(base + path)
      assert.equal(res.status, 200, path)
      const html = await res.text()
      assert.match(html, /download/i, path)
      assert.match(html, /upload/i, path)
      assert.doesNotMatch(html, /connects? (Gmail|Outlook|Google Drive|Dropbox) to Easy Digital Signatures/i, path)
    }
    const dropbox = await (await fetch(base + '/sign-pdf-from-dropbox')).text()
    assert.match(dropbox, /does not connect to Easy Digital Signatures/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
