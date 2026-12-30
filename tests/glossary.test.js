import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { GLOSSARY_PAGES } from '../seo/glossary-2026-12-30.js'

test('glossary hub lists 30+ terms and each term has its own page', async () => {
  const terms = GLOSSARY_PAGES.filter(p => p.path.startsWith('/glossary/'))
  assert.ok(terms.length >= 30, 'term count ' + terms.length)
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-gloss-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const hub = await (await fetch(base + '/glossary')).text()
    assert.match(hub, /E-signature glossary/)
    assert.match(hub, /"@type":"DefinedTermSet"/)
    for (const page of terms) {
      assert.match(hub, new RegExp(`href="${page.path}"`), page.path)
      const html = await (await fetch(base + page.path)).text()
      assert.match(html, /"@type":"DefinedTerm"/, page.path)
      assert.match(html, /href="\/glossary"/, page.path)
      assert.match(html, /not legal advice/, page.path)
    }
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
