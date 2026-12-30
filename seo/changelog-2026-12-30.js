import { APP_LD } from './layout.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const item = (title, text) => `<li><b>${title}.</b> ${text}</li>`

export const CHANGELOG_PAGE = {
  path: '/changelog',
  title: 'What’s New at Easy Digital Signatures',
  description: 'Public changelog of Easy Digital Signatures updates, including free tools, Spanish pages, industry guides, and the signature generator.',
  crumb: 'What’s new',
  eyebrow: 'Changelog',
  h1: 'What’s new',
  lede: 'A public list of product and site updates. The newest changes are first.',
  lastmod: '2026-12-30',
  jsonld: [APP_LD],
  body: [
    card(`<h2>December 30, 2026</h2><ul>
${item('Spanish guides and Why EDS', 'Spanish versions of the five screenshot guides and the Why EDS page. The cost widget uses Spanish labels on those pages. <a href="/es/why-eds">Por qué pagar por documento</a>.')}
${item('Sitemap and link check', 'The sitemap lists today’s English and Spanish pages with the December 30 date, and a crawl of the live site found no broken internal links.')}
${item('Signer completion email', 'Signer completion emails include a line to send your own document free. The line is omitted when the sender uses a custom logo or company name.')}
${item('After a signer finishes', 'The thank-you screen offers “Send your own document free.”')}
${item('Why pay per document', 'A page compares pay per document with a subscription and includes the yearly cost widget. <a href="/why-eds">Why EDS</a>.')}
${item('Screenshot guides', 'Step guides with screenshots for signing a PDF, sending for signature, multiple signers, signing order, and the audit trail. <a href="/guides/sign-a-pdf">Sign a PDF</a>.')}
${item('Spanish industry pages and glossary', 'Spanish versions of the 19 industry pages, plus a Spanish glossary hub and the top 15 terms. <a href="/es/glossary">Glosario</a>.')}
${item('Spanish signup button', 'The Spanish signup button says “Empezar gratis: firmar un PDF.”')}
${item('Email a signed PDF', 'After download, the free signer can email the signed PDF once. The file is uploaded only for that email and is not kept.')}
${item('Guides by topic', 'A hub groups the blog guides by topic. <a href="/guides">Guides by topic</a>.')}
${item('Template picker', 'A logged-in user can start a send from every public template in one click.')}
${item('More industry pages', 'Industry pages for law offices, CPAs, photography studios, event planners, landscapers, cleaning services, gyms, PTA permission slips, volunteer forms, agencies, IT providers, property inspectors, movers, tutors, and salons.')}
${item('Signature generator', 'More handwriting fonts, more ink colors, a size control, and SVG download, alongside the transparent PNG. <a href="/signature-generator">Open the generator</a>.')}
${item('Industry pages', 'Landing pages for <a href="/e-signature-for-mobile-home-parks">mobile home and RV parks</a>, <a href="/e-signature-for-staffing-agencies">staffing agencies</a>, <a href="/e-signature-for-healthcare-intake">clinic intake acknowledgments</a>, and <a href="/e-signature-for-auto-dealers">auto dealers</a>, each with a blank starting template. The healthcare page does not claim HIPAA compliance.')}
${item('How to sign a file from Dropbox', 'A guide that says to download the PDF, then sign it or upload it. <a href="/sign-pdf-from-dropbox">Read the Dropbox guide</a>.')}
${item('More Spanish pages', 'Spanish versions of free tools, six guides, and long-tail pages, with a language switch. Start at <a href="/es/">the Spanish homepage</a>.')}
${item('Free PDF signer schema', 'The free PDF signer pages include application schema and FAQ markup.')}
${item('Signup and first send', 'Clearer signup errors, a short progress indicator, and a sample document you can send to yourself.')}
${item('Glossary', 'An e-signature glossary with a page for each term. <a href="/glossary">Open the glossary</a>.')}
${item('Reorder PDF pages', 'A free tool to change page order in the browser. <a href="/reorder-pdf-pages">Reorder PDF pages</a>.')}
${item('Alternatives pages', 'Roundup pages that compare listed prices, without ratings or reviews. <a href="/docusign-alternatives">DocuSign alternatives</a>.')}
${item('Spanish landing pages', 'Spanish versions of the homepage, pricing, signer, and several landing pages.')}
${item('404 page', 'The missing-page screen includes help and blog search.')}
${item('Security facts', 'The homepage and pricing page list security and record facts.')}
${item('Yearly cost widget', 'Pricing includes a yearly cost comparison for DocuSign and Dropbox Sign.')}
${item('Add text and date', 'A free browser tool for typing text and today’s date onto a PDF. <a href="/add-text-and-date-to-pdf">Add text and date</a>.')}
${item('In-depth guides', 'Six longer guides on cost, sending a PDF, contracts, record keeping, and pay per document.')}
${item('State law and use-case pages', 'State e-signature law pages and guides for common signing jobs.')}
${item('Internal links and blog prompt', 'New pages received more inbound links, and blog posts show a free-send prompt after a reader scrolls.')}
${item('Faster first paint', 'Public pages were adjusted to improve first paint.')}
${item('Templates hub', 'The free templates hub includes send-for-signature pages.')}
${item('Schema and share images', 'Public pages include organization, application, and breadcrumb schema, and each page has its own share image.')}
${item('Comparison pages and free tools', 'Head-to-head comparison pages, a signature-from-photo tool, and more long-tail signing pages.')}
</ul><p>Prices and legal notes on the linked pages are the current public copy. This list is not a promise that every older page is unchanged.</p>`),
    card('<h2>Earlier</h2><p>Before this date, the site added free templates, Hebrew document support, and the core send-for-signature flow. Those changes are already on the live site.</p>')
  ].join('\n'),
  faqs: [
    ['Where can I see the current price?', 'The pricing page lists the free first document and the pay-per-document prices.'],
    ['Does this changelog include every code change?', 'No. It lists the public product and site updates from this date.'],
    ['How do I report a problem?', 'Use the contact address on the privacy page.']
  ]
}
