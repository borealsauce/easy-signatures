import test from 'node:test'
import assert from 'node:assert/strict'
import { renderPage } from '../seo/layout.js'
import { COMPARE_PAGES_4 } from '../seo/compare-2026-12.js'
import { HOWTO_PAGES_4 } from '../seo/howto-2026-12.js'
import { SEO_PAGES } from '../seo/routes.js'

test('December 2026 comparison and how-to pages', () => {
  const all = [...COMPARE_PAGES_4, ...HOWTO_PAGES_4]
  assert.equal(all.length, 10)
  const registered = SEO_PAGES.map(p => p.path)
  for (const page of all) {
    assert.ok(registered.includes(page.path), page.path + ' registered')
    const html = renderPage(page)
    assert.match(html, /"@type":"FAQPage"/, page.path)
    assert.match(html, /href="\/sign-pdf-online"/, page.path)
    assert.ok(page.faqs.length >= 4, page.path)
    assert.ok(page.title.length <= 70, page.path)
    assert.ok(page.description.length <= 170, page.path)
    assert.doesNotMatch(html, /VIP(10|50|100)/, page.path)
  }
  for (const page of COMPARE_PAGES_4) assert.match(renderPage(page), /December 14, 2026/, page.path)
  assert.equal(new Set(registered).size, registered.length, 'no duplicate paths')
})
