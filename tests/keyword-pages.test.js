import test from 'node:test'
import assert from 'node:assert/strict'
import { renderPage } from '../seo/layout.js'
import { KEYWORD_PAGES } from '../seo/keyword-more.js'
import { PAGES } from '../seo/pages.js'

const NEW_ALTS = ['/jotform-sign-alternative', '/zoho-sign-alternative']

test('new keyword and alternative pages have unique meta, FAQ schema, and dated sources', () => {
  const paths = KEYWORD_PAGES.map(p => p.path)
  for (const p of [
    '/sign-google-doc',
    '/e-signature-for-freelancers',
    '/e-signature-for-small-business',
    '/invoice-e-signature',
    '/rental-application-e-signature',
    '/offer-letter-e-signature',
    '/e-signature-for-nonprofits',
    '/consulting-agreement-e-signature'
  ]) assert.ok(paths.includes(p), p)

  for (const page of KEYWORD_PAGES) {
    const html = renderPage(page)
    assert.match(html, /"@type":"FAQPage"/, page.path)
    assert.match(html, /href="\/#\/signup"/, page.path)
    assert.ok(page.faqs.length >= 4, page.path)
    assert.ok(page.title.length <= 70, page.path + ' title length ' + page.title.length)
    assert.ok(page.description.length <= 170, page.path + ' description length ' + page.description.length)
    assert.doesNotMatch(html, /VIP10|VIP50|VIP100/)
  }

  const alts = PAGES.filter(p => NEW_ALTS.includes(p.path))
  assert.equal(alts.length, 2)
  for (const page of alts) {
    const html = renderPage(page)
    assert.match(html, /November 30, 2026/, page.path)
    assert.match(html, /"@type":"FAQPage"/, page.path)
    assert.doesNotMatch(html, /VIP10|VIP50|VIP100/)
    if (page.path === '/jotform-sign-alternative') {
      assert.match(html, /jotform\.com\/products\/sign\/pricing/)
      assert.match(html, /10 signed documents/)
    }
    if (page.path === '/zoho-sign-alternative') {
      assert.match(html, /zoho\.com\/sign\/pricing/)
      assert.match(html, /\$10\/user\/month billed annually/)
    }
  }
})
