import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { ES_PAGES as ES_PAGES_BASE } from '../seo/es-pages-2026-12-30.js'
import { ES_MORE } from '../seo/es-more-2026-12-30.js'
import { ES_INDUSTRY_GLOSSARY } from '../seo/es-industry-glossary-2026-12-30.js'
import { ES_GUIDES_WHY } from '../seo/es-guides-why-2026-12-30.js'
const ES_PAGES = [...ES_PAGES_BASE, ...ES_MORE, ...ES_INDUSTRY_GLOSSARY, ...ES_GUIDES_WHY]

test('Spanish pages are served with hreflang and a language switch', async () => {
  assert.ok(ES_PAGES.length >= 40, 'spanish pages ' + ES_PAGES.length)
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-es-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    const home = await (await fetch(base + '/')).text()
    assert.match(home, /hreflang="es"/)
    assert.match(home, /href="\/es\/"/)
    for (const page of ES_PAGES) {
      const res = await fetch(base + page.path)
      assert.equal(res.status, 200, page.path)
      const html = await res.text()
      assert.match(html, /<html lang="es">/, page.path)
      assert.match(html, /hreflang="en"/, page.path)
      assert.match(html, /hreflang="es"/, page.path)
      assert.match(html, />English</, page.path)
      assert.doesNotMatch(html, />Empezar</, page.path)
      assert.match(html, /Empezar gratis: firmar un PDF/, page.path)
      assert.ok(sitemap.includes('https://easydigitalsignatures.com' + page.path), page.path)
      const en = await (await fetch(base + page.enPath)).text()
      assert.match(en, /hreflang="es"/, page.enPath)
      assert.match(en, />Español</, page.enPath)
    }
    const redirect = await fetch(base + '/es', { redirect: 'manual' })
    assert.equal(redirect.status, 301)
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
