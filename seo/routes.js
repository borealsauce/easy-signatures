import { GUIDE_PAGES } from './guides-more.js'
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, ORG_LD, APP_LD, faqLd, headTags, renderPage, breadcrumbLd, minifyCss } from './layout.js'
import { PAGES } from './pages.js'
import { MORE_PAGES } from './landing-more.js'
import { POSTS, BLOG_INDEX } from './blog.js'
import { TOOL_PAGE } from './tool-page.js'
import { SIGN_PDF_PAGE } from './sign-pdf-page.js'
import { COMPARE_PAGES } from './compare-more.js'
import { KEYWORD_PAGES } from './keyword-more.js'
import { COMPARE_PAGES_4 } from './compare-2026-12.js'
import { HOWTO_PAGES_4 } from './howto-2026-12.js'
import { RE_PAGES } from './re-agents-2026-12.js'
import { TOOL_PAGES_4, TOOL_PAGES_5 } from './tools-2026-12.js'
import { RE_TEMPLATE_LIST } from './re-template-list.js'
import { HUB_PAGES, CLUSTERS, TEMPLATES_HUB } from './hubs-2026-12.js'
import { INDUSTRY_PAGES_5 } from './industries-2026-12.js'
import { STATE_RE_PAGES } from './state-re-2026-12.js'
import { VS_PAGES } from './vs-2026-12.js'
import { VS_PAGES_2 } from './vs-2-2026-12.js'
import { USECASE_PAGES_6 } from './usecases-2026-12.js'
import { ROUND_I_PAGES, BADGE_PAGE } from './round-i-2026-12.js'
import { EMAIL_HOWTO_PAGES, MORE_HOWTO_PAGES } from './howto-email-2026-12.js'
import { STATE_RE_PAGES_2 } from './state-re-2-2026-12.js'
import { STATE_RE_PAGES_3 } from './state-re-3-2026-12.js'
import { USECASE_PAGES_7 } from './usecases-2-2026-12.js'
import { USECASE_PAGES_8 } from './usecases-3-2026-12.js'
import { USECASE_PAGES_9 } from './usecases-4-2026-12.js'
import { USECASE_PAGES_10 } from './usecases-5-2026-12.js'
import { USECASE_PAGES_11 } from './usecases-6-2026-12.js'
import { ALT_PAGES_3 } from './alt-3-2026-12.js'
import { HOWTO_PAGES_3 } from './howto-3-2026-12.js'
import { VS_PAGES_3 } from './vs-3-2026-12.js'
import { VS_PAGES_4 } from './vs-4-2026-12.js'
import { VS_PAGES_5 } from './vs-5-2026-12.js'
import { VS_PAGES_6 } from './vs-6-2026-12.js'
import { VS_PAGES_7 } from './vs-7-2026-12.js'
import { VS_PAGES_8 } from './vs-8-2026-12.js'
import { VS_PAGES_9 } from './vs-9-2026-12.js'
import { VS_PAGES_10 } from './vs-10-2026-12.js'
import { VS_PAGES_11 } from './vs-11-2026-12.js'
import { VS_PAGES_12 } from './vs-12-2026-12.js'
import { attachTemplateCards } from './tpl-links.js'
import { GEN_TEMPLATE_LIST } from './gen-template-list.js'
import { SIGNATURE_PNG_PAGE } from './signature-png-page.js'
import { PRIVACY, TERMS } from './legal.js'
import { LEGAL_PAGES } from './legal-more.js'
import { DEV_PAGES } from './developers.js'
import { FAQ_PAGES } from './faq-2026-12.js'
import { HEBREW_PAGES } from './hebrew-2026-12.js'
import { LONGTAIL_PAGES } from './longtail-2026-12-30.js'
import { INITIALS_PAGE } from './initials-generator-page.js'
import { FONT_PICKER_PAGE } from './signature-font-picker-page.js'
import { LONGTAIL_BATCH2 } from './longtail-batch2-2026-12-30.js'
import { PHOTO_SIGNATURE_PAGE } from './signature-from-photo-page.js'
import { VS_US_PAGES } from './vs-us-2026-12-30.js'
import { LONGTAIL_BATCH3 } from './longtail-batch3-2026-12-30.js'
import { TEMPLATE_PAGES } from './template-pages-2026-12-30.js'
import { LONGTAIL_BATCH4 } from './longtail-batch4-2026-12-30.js'
import { ADD_TEXT_PAGE } from './add-text-page.js'
import { ES_PAGES as ES_PAGES_BASE } from './es-pages-2026-12-30.js'
import { ES_MORE } from './es-more-2026-12-30.js'
import { ES_INDUSTRY_GLOSSARY } from './es-industry-glossary-2026-12-30.js'
import { ES_GUIDES_WHY } from './es-guides-why-2026-12-30.js'
const ES_PAGES = [...ES_PAGES_BASE, ...ES_MORE, ...ES_INDUSTRY_GLOSSARY, ...ES_GUIDES_WHY]
import { ALTERNATIVES_PAGES } from './alternatives-2026-12-30.js'
import { GLOSSARY_PAGES } from './glossary-2026-12-30.js'
import { INDUSTRY_PAGES_MORE } from './industry-pages-2026-12-30.js'
import { CHANGELOG_PAGE } from './changelog-2026-12-30.js'
import { INDUSTRY_PAGES_BATCH2 } from './industry-pages-batch2-2026-12-30.js'
import { GUIDES_HUB } from './guides-hub-2026-12-30.js'
import { STEP_GUIDE_PAGES } from './step-guides-2026-12-30.js'
import { WHY_EDS_PAGE } from './why-eds-2026-12-30.js'
import { ogImagePath } from './og-slug.js'
import { marketingHtml } from '../marketing.js'
import { HOME_FAQ } from '../shared/home-faq.js'

const here = dirname(fileURLToPath(import.meta.url))
const LASTMOD = '2026-12-16'
const TODAY = '2026-12-30'
export const INDEXNOW_KEY = '9c0f7c0d74dd681b044655de2b7164e1'
// Pages whose public content changed on Dec 30, 2026. Everything else keeps the prior sitemap date.
const UPDATED = new Set(['/', '/e-signature-pricing', '/free-templates', '/free-tools', '/blog', '/sign-pdf-online', '/signature-generator', '/transparent-signature-png', '/fill-pdf-online', '/merge-pdf', '/jpg-to-pdf', '/split-pdf', '/rotate-pdf', '/make-pdf-signable'])
const HTML_CACHE = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
const ASSET_CACHE = 'public, max-age=86400, s-maxage=604800'

export const SEO_PAGES = [...HUB_PAGES, SIGN_PDF_PAGE, SIGNATURE_PNG_PAGE, ...TOOL_PAGES_4, ...RE_PAGES, ...PAGES, ...MORE_PAGES, ...COMPARE_PAGES, ...COMPARE_PAGES_4, ...GUIDE_PAGES, ...KEYWORD_PAGES, ...HOWTO_PAGES_4, TOOL_PAGE, BLOG_INDEX, ...POSTS, PRIVACY, TERMS, ...LEGAL_PAGES, ...INDUSTRY_PAGES_5, ...STATE_RE_PAGES, ...TOOL_PAGES_5, ...VS_PAGES, ...USECASE_PAGES_6, ...ROUND_I_PAGES, BADGE_PAGE, TEMPLATES_HUB, ...EMAIL_HOWTO_PAGES, ...STATE_RE_PAGES_2, ...STATE_RE_PAGES_3, ...USECASE_PAGES_7, ...MORE_HOWTO_PAGES, ...VS_PAGES_2, ...USECASE_PAGES_8, ...USECASE_PAGES_9, ...USECASE_PAGES_10, ...USECASE_PAGES_11, ...ALT_PAGES_3, ...HOWTO_PAGES_3, ...VS_PAGES_3, ...VS_PAGES_4, ...VS_PAGES_5, ...VS_PAGES_6, ...VS_PAGES_7, ...VS_PAGES_8, ...VS_PAGES_9, ...VS_PAGES_10, ...VS_PAGES_11, ...VS_PAGES_12, ...DEV_PAGES, ...FAQ_PAGES, ...HEBREW_PAGES, ...LONGTAIL_PAGES, INITIALS_PAGE, FONT_PICKER_PAGE, ...LONGTAIL_BATCH2, PHOTO_SIGNATURE_PAGE, ...VS_US_PAGES, ...LONGTAIL_BATCH3, ...TEMPLATE_PAGES, ...LONGTAIL_BATCH4, ADD_TEXT_PAGE, ...ES_PAGES, ...ALTERNATIVES_PAGES, ...GLOSSARY_PAGES, ...INDUSTRY_PAGES_MORE, CHANGELOG_PAGE, ...INDUSTRY_PAGES_BATCH2, GUIDES_HUB, ...STEP_GUIDE_PAGES, WHY_EDS_PAGE]
attachTemplateCards(SEO_PAGES)

const HOME = {
  path: '/',
  title: 'Easy Digital Signatures: Free E-Signature Online, Then $1 per Document',
  description: 'Send PDFs for electronic signature. Place fields, email a secure link, and get a signed PDF with an audit certificate. First document free, then $1 or less.'
}

const WEBSITE_LD = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', name: 'Easy Digital Signatures', url: SITE + '/', publisher: { '@id': SITE + '/#organization' } }

// Shell pages that the client app renders. They get real titles and analytics, but no body.
const SHELLS = {
  '/contact': { title: 'Contact Easy Digital Signatures', description: 'Questions about a document or your account? Send us a message and we’ll reply by email.' },
  '/signup': { title: 'Create your free account | Easy Digital Signatures', description: 'Create a free account and send your first document for e-signature at no cost.' },
  '/login': { title: 'Log in | Easy Digital Signatures', description: 'Log in to send documents for signature.', robots: 'noindex,follow' },
  '/app': { title: 'Dashboard | Easy Digital Signatures', description: 'Your documents.', robots: 'noindex,nofollow' }
}

const OG_BY_CLUSTER = { 'Compare': '/og/compare.png', 'Free tools': '/og/tools.png', 'Real estate': '/og/realestate.png', 'How-to guides': '/og/howto.png', 'Use cases': '/og/usecases.png', 'E-signature law': '/og/law.png' }

// Up to 6 same-cluster links per page, rotated so every page in a cluster gets linked.
export function relatedFor(page) {
  const c = CLUSTERS.find(([, test]) => test(page.path))
  if (!c) return null
  const peers = SEO_PAGES.filter(p => !p.robots && CLUSTERS.find(([, t]) => t(p.path)) === c)
  const i = peers.findIndex(p => p.path === page.path)
  const out = []
  for (let k = 1; k < peers.length && out.length < 6; k++) out.push(peers[(i + k) % peers.length])
  return out.length ? { name: c[0], links: out.map(p => [p.path, p.crumb || p.h1]) } : null
}

function lastmodFor(path) {
  if (UPDATED.has(path)) return TODAY
  const page = SEO_PAGES.find(p => p.path === path)
  if (page?.lastmod) return page.lastmod
  if (page?.published) return page.published
  return LASTMOD
}

function templatePdfPaths() {
  return Object.keys(ASSETS).filter(p => p.startsWith('/templates/') && p.endsWith('.pdf'))
}

function sitemapXml() {
  const pages = ['/', ...SEO_PAGES.filter(p => !/noindex/.test(p.robots || '')).map(p => p.path)]
  const urls = [...pages, ...templatePdfPaths()]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${lastmodFor(u)}</lastmod></url>`).join('\n')}
</urlset>
`
}

const ROBOTS = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin
Disallow: /app$
Disallow: /r/
Disallow: /verify/
Disallow: /dev/
Disallow: /auth/
Disallow: /layouts

Sitemap: ${SITE}/sitemap.xml
`

const ASSETS = {
  '/og.png': ['og.png', 'image/png'],
  '/favicon.ico': ['favicon.ico', 'image/x-icon'],
  '/icon.svg': ['icon.svg', 'image/svg+xml'],
  '/icon-192.png': ['icon-192.png', 'image/png'],
  '/icon-512.png': ['icon-512.png', 'image/png'],
  '/apple-touch-icon.png': ['apple-touch-icon.png', 'image/png'],
  '/site.webmanifest': ['site.webmanifest', 'application/manifest+json'],
  '/seo.css': ['../seo.css', 'text/css; charset=utf-8'],
  '/analytics.js': ['../analytics.js', 'text/javascript; charset=utf-8'],
  '/signature-generator.js': ['../signature-generator.js', 'text/javascript; charset=utf-8'],
  '/sign-pdf.js': ['../sign-pdf.js', 'text/javascript; charset=utf-8'],
  '/signature-png.js': ['../signature-png.js', 'text/javascript; charset=utf-8'],
  '/initials-generator.js': ['../initials-generator.js', 'text/javascript; charset=utf-8'],
  '/signature-font-picker.js': ['../signature-font-picker.js', 'text/javascript; charset=utf-8'],
  '/signature-from-photo.js': ['../signature-from-photo.js', 'text/javascript; charset=utf-8'],
  '/pdf-tools.js': ['../pdf-tools.js', 'text/javascript; charset=utf-8'],
  '/cost-calculator.js': ['../cost-calculator.js', 'text/javascript; charset=utf-8'],
  '/pricing-widget.js': ['../pricing-widget.js', 'text/javascript; charset=utf-8'],
  '/table-sort.js': ['../table-sort.js', 'text/javascript; charset=utf-8'],
  '/blog-cta.js': ['../blog-cta.js', 'text/javascript; charset=utf-8'],
  '/site-search.js': ['../site-search.js', 'text/javascript; charset=utf-8'],
  '/badge.svg': ['badge.svg', 'image/svg+xml'],
  ...Object.fromEntries(['compare', 'tools', 'realestate', 'howto', 'usecases', 'law'].map(k => ['/og/' + k + '.png', ['og/' + k + '.png', 'image/png']])),
  '/samples/sample-agreement.pdf': ['samples/sample-agreement.pdf', 'application/pdf'],
  ...Object.fromEntries(GEN_TEMPLATE_LIST.map(t => ['/templates/' + t.file, ['templates/' + t.file, 'application/pdf']])),
  ...Object.fromEntries(['lot-rules-acknowledgment.pdf', 'staffing-assignment-acknowledgment.pdf', 'clinic-intake-acknowledgment.pdf', 'vehicle-delivery-acknowledgment.pdf', 'engagement-letter-acknowledgment.pdf', 'tax-authorization-acknowledgment.pdf', 'event-planning-acknowledgment.pdf', 'landscaping-service-acknowledgment.pdf', 'permission-slip-shell.pdf', 'msp-service-acknowledgment.pdf', 'moving-estimate-acknowledgment.pdf', 'salon-service-acknowledgment.pdf'].map(f => ['/templates/' + f, ['templates/' + f, 'application/pdf']])),
  ...Object.fromEntries(RE_TEMPLATE_LIST.map(t => ['/templates/' + t.file, ['templates/' + t.file, 'application/pdf']])),
  ...Object.fromEntries(['nanny-work-agreement.pdf', 'catering-contract.pdf', 'mutual-nda.pdf', 'roommate-agreement.pdf', 'personal-loan-agreement.pdf', 'child-travel-consent.pdf', 'tutoring-agreement.pdf', 'liability-waiver.pdf', 'equipment-rental-agreement.pdf', 'payment-plan-agreement.pdf', 'photography-contract.pdf', 'babysitting-agreement.pdf', 'volunteer-agreement.pdf', 'pet-sitting-agreement.pdf', 'cleaning-service-agreement.pdf', 'carpool-agreement.pdf', 'house-sitting-agreement.pdf', 'dog-walking-agreement.pdf', 'music-lesson-agreement.pdf', 'residential-rental-agreement.pdf'].map(f => ['/templates/' + f, ['templates/' + f, 'application/pdf']]))
}

// Inject SEO head tags (and optionally the prerendered homepage) into the SPA's index.html.
function shellHtml(indexHtml, { path, title, description, robots, canonical, jsonld = [], body = '', pre = '', image, deferApp = false }, css = {}) {
  let html = indexHtml
    // Inline the app's own stylesheets so first paint doesn't wait on three extra requests.
    .replace(/<link rel="stylesheet" href="\/(app|home|help)\.css">/g, (m, name) => css[name] ? `<style>${css[name]}</style>` : m)
    .replace(/<link rel="(?:icon|apple-touch-icon)"[^>]*>/g, '')
    .replace(/<script src="(https:\/\/[^"]+)"><\/script>/g, '<script defer src="$1"></script>')
    // Google Fonts CSS shouldn't block first paint of the prerendered page (fonts use display=swap).
    .replace(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)" rel="stylesheet" media="print" onload="this\.media='all'">/, '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preload" as="style" href="$1"><link href="$1" rel="stylesheet">')
    .replace('display=swap', 'display=optional')
    .replace(/<title>[^<]*<\/title>/, headTags({ path: canonical || path, title, description, robots, jsonld, hreflang: path === '/' ? [['en', '/'], ['es', '/es/'], ['x-default', '/']] : [], ...(image ? { image } : {}) }))
  if (body) {
    html = html.replace('<body>', '<body class="marketing">').replace('<main id="view"></main>', `<main id="view"${pre !== '' ? ` data-pre="${pre}"` : ''}>${body}</main>`)
  }
  if (deferApp) {
    html = html.replace(/<link rel="modulepreload" href="\/[^"]+">/g, '')
    html = html.replace('<script type="module" src="/app.js"></script>', `<script>
(function(){
  function load(){ if (window.__edsApp) return; window.__edsApp = 1; var s = document.createElement('script'); s.type = 'module'; s.src = '/app.js'; document.head.appendChild(s) }
  if (location.hash) load()
  else {
    addEventListener('hashchange', load)
    addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="/#"], a[href^="#/"]'); if (a) load() }, true)
    addEventListener('pointerdown', function (e) { var a = e.target.closest && e.target.closest('a[href^="/#"], a[href^="#/"]'); if (a) load() }, true)
  }
})()
</script>`)
  }
  return html
}

export function registerSeo(app, { root, config }) {
  const indexHtml = readFileSync(join(root, 'index.html'), 'utf8')
  const smsEnabled = config?.smsMode !== 'off'
  const homeBody = marketingHtml({ loggedIn: false, smsEnabled })
  const homeLd = [ORG_LD, WEBSITE_LD, APP_LD, breadcrumbLd([['Home', '/']]), faqLd(HOME_FAQ)]
  const css = {}
  for (const name of ['app', 'home', 'help']) { try { css[name] = minifyCss(readFileSync(join(root, name + '.css'), 'utf8')).replace(/<\/style/gi, '') } catch {} }
  const homeHtml = shellHtml(indexHtml, { ...HOME, jsonld: homeLd, body: homeBody, pre: smsEnabled ? '1' : '0', image: ogImagePath('/'), deferApp: true }, css)

  const send = (res, html, type = 'text/html; charset=utf-8', cache = HTML_CACHE) => {
    res.setHeader('Content-Type', type)
    res.setHeader('Cache-Control', cache)
    res.send(html)
  }

  app.get('/', (req, res) => send(res, homeHtml))
  // /pricing used to be a copy of the homepage (canonical '/'); the real pricing page is /e-signature-pricing.
  app.get('/pricing', (req, res) => res.redirect(301, '/e-signature-pricing'))
  for (const alias of ['/legal/evidence', '/evidence', '/legal/court-evidence']) app.get(alias, (req, res) => res.redirect(301, '/court-evidence'))
  for (const alias of ['/legal/security', '/trust']) app.get(alias, (req, res) => res.redirect(301, '/security'))
  app.get('/legal/dpa', (req, res) => res.redirect(301, '/dpa'))
  app.get('/aup', (req, res) => res.redirect(301, '/acceptable-use'))
  for (const alias of ['/sign-pdf-free', '/sign-pdf-online-free', '/fill-and-sign-pdf-free', '/free-pdf-signer']) app.get(alias, (req, res) => res.redirect(301, '/sign-pdf-online'))
  for (const [alias, to] of [['/extract-pdf-pages', '/split-pdf'], ['/image-to-pdf', '/jpg-to-pdf'], ['/png-to-pdf', '/jpg-to-pdf'], ['/photo-to-pdf', '/jpg-to-pdf'], ['/rotate-pdf-pages', '/rotate-pdf'], ['/delete-pdf-pages', '/rotate-pdf']]) app.get(alias, (req, res) => res.redirect(301, to))
  for (const alias of ['/combine-pdf', '/merge-pdf-free']) app.get(alias, (req, res) => res.redirect(301, '/merge-pdf'))
  for (const alias of ['/fill-pdf', '/fill-pdf-free']) app.get(alias, (req, res) => res.redirect(301, '/fill-pdf-online'))
  for (const alias of ['/e-signature-cost-calculator', '/docusign-cost-calculator']) app.get(alias, (req, res) => res.redirect(301, '/esignature-cost-calculator'))
  app.get('/realtors', (req, res) => res.redirect(301, '/real-estate-agents'))
  for (const alias of ['/hellosign-alternative', '/hello-sign-alternative']) app.get(alias, (req, res) => res.redirect(301, '/dropbox-sign-alternative'))
  app.get('/hello-sign-alternatives', (req, res) => res.redirect(301, '/hellosign-alternatives'))
  app.get('/merge-pdfs', (req, res) => res.redirect(301, '/merge-pdf'))
  app.get('/rotate-reorder-pdf', (req, res) => res.redirect(301, '/reorder-pdf-pages'))
  for (const alias of ['/signature-png', '/create-signature-png', '/signature-png-maker']) app.get(alias, (req, res) => res.redirect(301, '/transparent-signature-png'))
  for (const alias of ['/initials-maker', '/make-initials', '/initials-png']) app.get(alias, (req, res) => res.redirect(301, '/initials-generator'))
  for (const alias of ['/signature-fonts', '/handwritten-signature-maker', '/cursive-signature-generator']) app.get(alias, (req, res) => res.redirect(301, '/signature-font-picker'))
  for (const alias of ['/clean-signature-photo', '/signature-photo-to-png', '/remove-signature-background']) app.get(alias, (req, res) => res.redirect(301, '/signature-from-photo'))
  for (const [path, s] of Object.entries(SHELLS)) {
    const html = shellHtml(indexHtml, { path, ...s, body: s.prerender ? homeBody : '' }, css)
    app.get(path, (req, res) => send(res, html, undefined, 'public, max-age=0, s-maxage=600'))
  }
  app.get('/es', (req, res, next) => req.path === '/es' ? res.redirect(301, '/es/') : next())
  for (const page of SEO_PAGES) {
    const rel = page.related || relatedFor(page)
    const pair = page.enPath || ES_PAGES.find(item => item.enPath === page.path)?.path
    const html = renderPage({
      ...page,
      related: page.lang === 'es' ? { name: 'Español', links: ES_PAGES.map((item, n, all) => all[(ES_PAGES.indexOf(page) + n + 1) % all.length]).filter(item => item.path !== page.path).slice(0, 6).map(item => [item.path, item.crumb || item.h1]) } : rel,
      image: ogImagePath(page.path),
      ...(pair ? {
        hreflang: page.lang === 'es'
          ? [['es', page.path], ['en', page.enPath], ['x-default', page.enPath]]
          : [['en', page.path], ['es', pair], ['x-default', page.path]],
        langSwitch: page.lang === 'es' ? { href: page.enPath, lang: 'en', label: 'English' } : { href: pair, lang: 'es', label: 'Español' }
      } : {})
    })
    app.get(page.path, (req, res) => send(res, html))
  }
  const sitemap = sitemapXml()
  app.get('/sitemap.xml', (req, res) => send(res, sitemap, 'application/xml; charset=utf-8'))
  // IndexNow ownership key (public by design; Bing/Yandex fetch it to verify URL submissions).
  app.get('/9c0f7c0d74dd681b044655de2b7164e1.txt', (req, res) => send(res, '9c0f7c0d74dd681b044655de2b7164e1', 'text/plain; charset=utf-8'))
  app.get('/robots.txt', (req, res) => send(res, ROBOTS, 'text/plain; charset=utf-8'))
  const searchIndex = SEO_PAGES.filter(p => !p.robots && (p.path === '/blog' || p.path.startsWith('/blog/') || p.path === '/faq')).map(p => ({ path: p.path, title: p.crumb || p.h1 || p.title }))
  app.get('/site-search.json', (req, res) => send(res, JSON.stringify(searchIndex), 'application/json; charset=utf-8'))
  app.get('/guides/:file', (req, res, next) => {
    const file = String(req.params.file || '')
    if (!/^[a-z0-9-]+\.png$/.test(file)) return next()
    const full = join(here, 'assets', 'guides', file)
    if (!existsSync(full)) return next()
    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', ASSET_CACHE)
    res.send(readFileSync(full))
  })
  app.get('/og/p/:file', (req, res, next) => {
    const file = String(req.params.file || '')
    if (!/^[a-z0-9-]+\.png$/.test(file)) return next()
    const full = join(here, 'assets', 'og', 'p', file)
    if (!existsSync(full)) return next()
    res.setHeader('Content-Type', 'image/png')
    res.setHeader('Cache-Control', ASSET_CACHE)
    res.send(readFileSync(full))
  })
  for (const [route, [file, type]] of Object.entries(ASSETS)) {
    const full = join(here, 'assets', file)
    app.get(route, (req, res, next) => {
      if (!existsSync(full)) return next()
      res.setHeader('Content-Type', type)
      res.setHeader('Cache-Control', ASSET_CACHE)
      res.send(readFileSync(full))
    })
  }
}
