import test from 'node:test'
import assert from 'node:assert/strict'
import { SEO_PAGES, relatedFor } from '../seo/routes.js'
import { renderPage } from '../seo/layout.js'

test('pages updated today have at least three inbound internal links', () => {
  const targets = SEO_PAGES.filter(p => !p.robots && p.lastmod === '2026-12-30').map(p => p.path)
  const inbound = Object.fromEntries(targets.map(path => [path, new Set()]))
  for (const page of SEO_PAGES) {
    const html = renderPage({ ...page, related: page.related || relatedFor(page) })
    for (const path of targets) {
      if (page.path !== path && html.includes(`href="${path}"`)) inbound[path].add(page.path)
    }
  }
  const weak = targets.filter(path => inbound[path].size < 3)
  assert.deepEqual(weak, [], weak.map(path => `${path} has ${inbound[path].size}`).join(', '))
})
