import { VS_PAGES_2 } from '../seo/vs-2-2026-12.js'
import { USECASE_PAGES_7 } from '../seo/usecases-2-2026-12.js'
import { STATE_RE_PAGES_3 } from '../seo/state-re-3-2026-12.js'
import { STATE_RE_PAGES_2 } from '../seo/state-re-2-2026-12.js'
import { MORE_HOWTO_PAGES, EMAIL_HOWTO_PAGES } from '../seo/howto-email-2026-12.js'
import { ROUND_I_PAGES } from '../seo/round-i-2026-12.js'
import { USECASE_PAGES_6 } from '../seo/usecases-2026-12.js'
import { VS_PAGES } from '../seo/vs-2026-12.js'
import { TOOL_PAGES_5 } from '../seo/tools-2026-12.js'
import { HUB_PAGES } from '../seo/hubs-2026-12.js'
import { INDUSTRY_PAGES_5 } from '../seo/industries-2026-12.js'
import { STATE_RE_PAGES } from '../seo/state-re-2026-12.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { renderPage } from '../seo/layout.js'
import { SEO_PAGES } from '../seo/routes.js'
import { RE_PAGES } from '../seo/re-agents-2026-12.js'
import { TOOL_PAGES_4 } from '../seo/tools-2026-12.js'

test('agent, tool, and calculator pages', () => {
  const paths = SEO_PAGES.map(p => p.path)
  for (const p of [...RE_PAGES, ...TOOL_PAGES_4, ...TOOL_PAGES_5, ...HUB_PAGES, ...INDUSTRY_PAGES_5, ...STATE_RE_PAGES, ...VS_PAGES, ...USECASE_PAGES_6, ...ROUND_I_PAGES, ...EMAIL_HOWTO_PAGES, ...STATE_RE_PAGES_2, ...STATE_RE_PAGES_3, ...USECASE_PAGES_7, ...MORE_HOWTO_PAGES, ...VS_PAGES_2]) {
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
