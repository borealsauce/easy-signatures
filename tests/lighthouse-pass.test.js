import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('top pages preload fonts, and the homepage waits to load the app until it is needed', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-lh-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const home = await (await fetch(base + '/')).text()
    assert.match(home, /rel="preload" as="style"/)
    assert.match(home, /display=optional/)
    assert.doesNotMatch(home, /<script type="module" src="\/app\.js"><\/script>/)
    assert.match(home, /__edsApp/)
    assert.doesNotMatch(home, /rel="modulepreload"/)
    for (const path of ['/sign-pdf-online', '/compare', '/free-templates', '/blog/how-to-sign-a-pdf']) {
      const html = await (await fetch(base + path)).text()
      assert.match(html, /rel="preload" as="style"/, path)
      assert.doesNotMatch(html, /\n\.s-nav/, path)
    }
    const signer = await (await fetch(base + '/sign-pdf-online')).text()
    assert.match(signer, /id="sp-up-prev"[^>]*width="320"/)
    assert.match(signer, /id="sp-up-prev"[^>]*loading="lazy"/)
    const login = await (await fetch(base + '/login')).text()
    assert.match(login, /<script type="module" src="\/app\.js"><\/script>/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
