import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('unknown pages return a 404 with help links and blog search', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-404-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const res = await fetch(base + '/this-page-does-not-exist')
    assert.equal(res.status, 404)
    const html = await res.text()
    assert.match(html, /Page not found/)
    assert.match(html, /id="site-search"/)
    assert.match(html, /href="\/blog"/)
    assert.match(html, /href="\/faq"/)
    assert.match(html, /site-search\.js/)
    const index = await (await fetch(base + '/site-search.json')).json()
    assert.ok(index.some(p => p.path === '/blog/how-to-sign-a-pdf'))
    assert.ok(index.some(p => p.path === '/faq'))
    assert.ok(index.every(p => p.path === '/faq' || p.path === '/blog' || p.path.startsWith('/blog/')))
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
