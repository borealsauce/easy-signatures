import test from 'node:test'
import assert from 'node:assert/strict'
import { SEO_PAGES } from '../seo/routes.js'
import { renderPage } from '../seo/layout.js'

const TOOLS = ['/sign-pdf-online', '/signature-generator', '/transparent-signature-png', '/initials-generator', '/signature-font-picker', '/signature-from-photo', '/add-text-and-date-to-pdf', '/fill-pdf-online', '/merge-pdf', '/jpg-to-pdf', '/split-pdf', '/rotate-pdf', '/reorder-pdf-pages', '/make-pdf-signable', '/esignature-cost-calculator', '/es/sign-pdf-online']

test('each free tool page has WebApplication or SoftwareApplication schema and a FAQ block', () => {
  for (const path of TOOLS) {
    const page = SEO_PAGES.find(p => p.path === path)
    assert.ok(page, path)
    const html = renderPage(page)
    assert.match(html, /"@type":"(WebApplication|SoftwareApplication)"/, path)
    assert.ok((page.faqs || []).length >= 3, path + ' faqs')
    assert.match(html, /"@type":"FAQPage"/, path)
    assert.match(html, /Frequently asked questions|Preguntas frecuentes/, path)
  }
})
