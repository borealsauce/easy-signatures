import test from 'node:test'
import assert from 'node:assert/strict'
import { renderPage } from '../seo/layout.js'
import { SEO_PAGES } from '../seo/routes.js'
import { RE_PAGES } from '../seo/re-agents-2026-12.js'
import { TOOL_PAGES_4 } from '../seo/tools-2026-12.js'

test('agent, tool, and calculator pages', () => {
  const paths = SEO_PAGES.map(p => p.path)
  for (const p of [...RE_PAGES, ...TOOL_PAGES_4]) {
    assert.ok(paths.includes(p.path), p.path)
    const html = renderPage(p)
    assert.match(html, /"@type":"FAQPage"/, p.path)
    assert.match(html, /table-sort\.js/, p.path)
    assert.doesNotMatch(html, /VIP(10|50|100)/, p.path)
    assert.ok(p.title.length <= 70 && p.description.length <= 170, p.path)
  }
  assert.match(renderPage(RE_PAGES[0]), /not legal advice/i)
  assert.match(renderPage(TOOL_PAGES_4.find(p => p.path === '/esignature-cost-calculator')), /December 14, 2026/)
  for (const t of ['fill', 'merge', 'signable']) assert.ok(TOOL_PAGES_4.some(p => renderPage(p).includes('data-pdf-tool="' + t + '"')), t)
  assert.equal(new Set(paths).size, paths.length)
})
