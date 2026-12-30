import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('free tools offer a paid send only after the free download, with clear pricing', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-cta-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const sign = await (await fetch(base + '/sign-pdf-online')).text()
    assert.match(sign, /id="sp-done" hidden/)
    assert.match(sign, /Send this to someone else to sign/)
    assert.match(sign, /\$1, 10 for \$5, or 50 for \$10/)
    assert.match(sign, /data-cta="pdf-tool-done"/)
    assert.doesNotMatch(sign, /VIP10|VIP50|VIP100/)
    for (const path of ['/merge-pdf', '/fill-pdf-online', '/jpg-to-pdf', '/split-pdf', '/rotate-pdf', '/reorder-pdf-pages', '/make-pdf-signable']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /class="pt-next" hidden/, path)
      assert.match(html, /Send this to someone else to sign/, path)
      assert.match(html, /\$1, 10 for \$5, or 50 for \$10/, path)
    }
    for (const path of ['/signature-generator', '/transparent-signature-png', '/initials-generator', '/signature-font-picker']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /Send this to someone else to sign/, path)
      assert.match(html, /\$1, 10 for \$5, or 50 for \$10/, path)
    }
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
