import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('blog posts include a scroll prompt for the free first send', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-blog-cta-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const html = await (await fetch(base + '/blog/how-to-sign-a-pdf')).text()
    assert.match(html, /id="blog-cta"/)
    assert.match(html, /href="\/#\/signup"/)
    assert.match(html, /Send your first document free/)
    assert.match(html, /src="\/blog-cta\.js"/)
    const script = await fetch(base + '/blog-cta.js')
    assert.equal(script.status, 200)
    assert.match(await script.text(), /0\.5/)
    const index = await (await fetch(base + '/blog')).text()
    assert.doesNotMatch(index, /id="blog-cta"/)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
