import test from 'node:test'
import assert from 'node:assert/strict'
import { SEO_PAGES } from '../seo/routes.js'
import { renderPage } from '../seo/layout.js'

// Structured data audit: every page's JSON-LD parses, has @context/@type, and FAQ/HowTo/Breadcrumb entries are complete.
test('structured data on every SEO page is valid', () => {
  const titles = new Map()
  for (const p of SEO_PAGES) {
    const html = renderPage(p)
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]))
    assert.ok(blocks.length >= 2, p.path + ' has JSON-LD')
    for (const b of blocks) {
      assert.equal(b['@context'], 'https://schema.org', p.path)
      assert.ok(b['@type'], p.path)
      if (b['@type'] === 'FAQPage') for (const q of b.mainEntity) assert.ok(q.name && q.acceptedAnswer.text.length > 20, p.path + ' FAQ: ' + q.name)
      if (b['@type'] === 'HowTo') assert.ok(b.step.length >= 2 && b.step.every(s => s.text), p.path + ' HowTo')
      if (b['@type'] === 'BreadcrumbList') assert.ok(b.itemListElement.every(i => /^https:\/\//.test(i.item) && i.name), p.path + ' breadcrumbs')
    }
    if (!p.robots) {
      assert.ok(!titles.has(p.title), 'duplicate title: ' + p.path + ' and ' + titles.get(p.title))
      titles.set(p.title, p.path)
      assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, p.path + ' has one h1')
    }
  }
})
