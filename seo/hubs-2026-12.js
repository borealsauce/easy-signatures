import { APP_LD, SITE, checklist } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'
import { GEN_TEMPLATE_LIST } from './gen-template-list.js'
import { RE_TEMPLATE_LIST } from './re-template-list.js'
import { LIBRARY_TEMPLATE_LIST } from './library-template-list.js'

// Hubs (2026-12-14): /compare lists every alternative page; /free-tools lists every free tool.
// Vendor facts below were read on each vendor's public pricing page on the date in the "Checked" column.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const wide = inner => '<section class="card">' + inner + '</section>'
const tbl = (head, rows) => '<div class="tbl-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r, i) => '<tr' + (i === 0 ? ' class="us"' : '') + '>' + r.map((c, j) => '<td>' + (i === 0 && j === 0 ? '<b>' + c + '</b>' : c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'
const a = (h, t) => '<a href="' + h + '">' + t + '</a>'

export const VENDORS = [
  ['DocuSign', 'No free sending plan', 'Personal $11/mo on an annual plan (5 envelopes a month)', '2026-12-14', '/docusign-alternative'],
  ['Dropbox Sign (HelloSign)', 'Limited free tier', 'Essentials $10.05/mo billed yearly', '2026-12-14', '/dropbox-sign-alternative'],
  ['Adobe Acrobat Sign', 'Free trial', 'Acrobat Standard US$14.99/mo on an annual plan', '2026-12-14', '/adobe-sign-alternative'],
  ['PandaDoc', '5 documents a month', 'Starter $19/seat/mo billed annually', '2026-12-14', '/pandadoc-alternative'],
  ['Jotform Sign', '10 signed documents a month', 'Bronze $34/mo billed annually', '2026-11-30', '/jotform-sign-alternative'],
  ['Zoho Sign', '5 envelopes a month', 'Standard $10/user/mo billed annually', '2026-11-30', '/zoho-sign-alternative'],
  ['SignNow', 'Free trial', 'Business $8/mo billed annually (100 invites a year)', '2026-12-14', '/signnow-alternative'],
  ['Smallpdf (Sign.com)', '2 documents a month', 'Sign.com Premium USD 7/mo billed yearly', '2026-11-16', '/smallpdf-sign-alternative'],
  ['SignWell', '3 documents a month', 'Light $10/mo billed yearly', '2026-12-14', '/signwell-alternative'],
  ['DocuSeal', '10 request emails a month (cloud)', 'Pro $20/user/mo', '2026-12-14', '/docuseal-alternative'],
  ['BoldSign', '25 envelopes a month (5 for personal emails until verified)', 'Growth $5/user/mo billed yearly', '2026-12-14', '/boldsign-alternative'],
  ['Yousign', '2 signature requests a month', 'One €108/year (yearly billing, excl. VAT)', '2026-12-14', '/yousign-alternative'],
  ['Signeasy', '14-day trial', 'Personal $7/mo billed yearly', '2026-12-14', '/signeasy-alternative'],
  ['iLovePDF Sign', 'Basic: limited tools and processing', 'Premium $5/mo billed annually ($9 monthly)', '2026-12-14', '/ilovepdf-sign-alternative'],
  ['Adobe Fill & Sign', 'Free to fill and sign your own copy', 'Sending for signature: Acrobat Standard US$14.99/mo on an annual plan', '2026-12-14', '/adobe-fill-and-sign-alternative'],
  ['FormSwift', 'Closed in September 2026', '—', '2026-11-16', '/formswift-alternative']
]

export const TOOLS = [
  ['/sign-pdf-online', 'Sign PDF online', 'Draw, type, or upload a signature; add text, dates, and check marks.'],
  ['/add-text-and-date-to-pdf', 'Add text and date to a PDF', 'Type into a PDF, add today’s date, and download. The file stays in your browser.'],
  ['/fill-pdf-online', 'Fill PDF forms', 'Type into a PDF’s form fields and download, optionally flattened.'],
  ['/merge-pdf', 'Merge PDFs', 'Combine PDFs and JPG/PNG images into one file, in any order.'],
  ['/jpg-to-pdf', 'JPG to PDF', 'Turn photos into one PDF, in the order you choose.'],
  ['/split-pdf', 'Split PDF', 'Extract pages or ranges into one or several PDFs.'],
  ['/rotate-pdf', 'Rotate PDF', 'Rotate pages, change their order, or delete pages you don’t need.'],
  ['/reorder-pdf-pages', 'Reorder PDF pages', 'Move pages up or down and download the PDF in the new order.'],
  ['/make-pdf-signable', 'Make a PDF signable', 'Turn a PDF or photos into a document with a signature page.'],
  ['/signature-generator', 'Signature generator', 'Type your name and pick a handwriting style.'],
  ['/transparent-signature-png', 'Transparent signature PNG', 'Draw or type, download a cropped PNG with no background.'],
  ['/initials-generator', 'Initials generator', 'Turn a name into initials and download a transparent PNG.'],
  ['/signature-font-picker', 'Signature font picker', 'Compare handwriting styles side by side and download the one you pick.'],
  ['/signature-from-photo', 'Signature from photo', 'Remove the paper from a signature photo and download a transparent PNG.'],
  ['/esignature-cost-calculator', 'E-signature cost calculator', 'Compare a year of DocuSign, Dropbox Sign, Adobe, and PandaDoc with pay per document.'],
  ['/real-estate-templates', 'Real estate templates', 'Blank disclosure acknowledgment, listing shell, addendum, and buyer acknowledgment PDFs.']
]

export const HUB_PAGES = [
  {
    path: '/compare',
    title: 'Compare E-Signature Tools: 14 DocuSign Alternatives, Priced',
    description: 'Every e-signature tool we’ve compared in one sortable table: free option, starting price, and the date we checked. Plus pay-per-document pricing from $1.',
    eyebrow: 'Compare', crumb: 'Compare e-signature tools',
    h1: 'Compare e-signature tools',
    lede: 'Free plans, starting prices, and the date we read each vendor’s pricing page. Click a column to sort, and open any row for the full comparison.',
    jsonld: [APP_LD, { '@context': 'https://schema.org', '@type': 'ItemList', name: 'E-signature tool comparisons', itemListElement: VENDORS.map((v, i) => ({ '@type': 'ListItem', position: i + 1, name: v[0] + ' alternative', url: SITE + v[4] })) }],
    body: [
      wide('<h2>All comparisons</h2>' + tbl(['Service', 'Free option', 'Paid plans from', 'Checked', 'Comparison'], [['Easy Digital Signatures', 'First document free', '$1 per document, or 20¢ each in a 50-pack; no subscription', '—', a('/e-signature-pricing', 'Our pricing')], ...VENDORS.map(v => [v[0], v[1], v[2], v[3], a(v[4], v[0] + ' alternative')])]) + '<p class="src">Prices are US list prices before tax, as shown on each vendor’s public pricing page on the date listed. Plans change often; check the vendor’s page before you decide. Trademarks belong to their owners; we’re not affiliated.</p>'),
      card('<h2>Easy Digital Signatures vs other tools</h2><p>' + a('/easy-digital-signatures-vs-docusign', 'vs DocuSign') + ' · ' + a('/easy-digital-signatures-vs-dropbox-sign', 'vs Dropbox Sign') + ' · ' + a('/easy-digital-signatures-vs-adobe-sign', 'vs Adobe Acrobat Sign') + ' · ' + a('/easy-digital-signatures-vs-pandadoc', 'vs PandaDoc') + ' · ' + a('/easy-digital-signatures-vs-signnow', 'vs SignNow') + '</p>'),
      card('<h2>Head to head</h2><p>' + a('/docusign-vs-dropbox-sign', 'DocuSign vs Dropbox Sign') + ' · ' + a('/docusign-vs-signnow', 'DocuSign vs SignNow') + ' · ' + a('/signnow-vs-signwell', 'SignNow vs SignWell') + ' · ' + a('/docusign-vs-adobe-sign', 'DocuSign vs Adobe Acrobat Sign') + ' · ' + a('/docusign-vs-pandadoc', 'DocuSign vs PandaDoc') + ' · ' + a('/docusign-pricing', 'DocuSign pricing explained') + ' · ' + a('/dropbox-sign-vs-pandadoc', 'Dropbox Sign vs PandaDoc') + ' · ' + a('/adobe-sign-vs-dropbox-sign', 'Adobe vs Dropbox Sign') + ' · ' + a('/docusign-vs-zoho-sign', 'DocuSign vs Zoho Sign') + ' · ' + a('/docusign-vs-jotform-sign', 'DocuSign vs Jotform Sign') + ' · ' + a('/dropbox-sign-vs-signnow', 'Dropbox Sign vs SignNow') + ' · ' + a('/zoho-sign-vs-signwell', 'Zoho Sign vs SignWell') + ' · ' + a('/dropbox-sign-vs-zoho-sign', 'Dropbox Sign vs Zoho Sign') + ' · ' + a('/pandadoc-vs-signnow', 'PandaDoc vs SignNow') + ' · ' + a('/docusign-vs-signwell', 'DocuSign vs SignWell') + ' · ' + a('/signnow-vs-zoho-sign', 'SignNow vs Zoho Sign') + ' · ' + a('/adobe-sign-vs-zoho-sign', 'Adobe Acrobat Sign vs Zoho Sign') + ' · ' + a('/dropbox-sign-vs-signwell', 'Dropbox Sign vs SignWell') + ' · ' + a('/adobe-sign-vs-signnow', 'Adobe Acrobat Sign vs SignNow') + ' · ' + a('/pandadoc-vs-zoho-sign', 'PandaDoc vs Zoho Sign') + ' · ' + a('/dropbox-sign-vs-jotform-sign', 'Dropbox Sign vs Jotform Sign') + ' · ' + a('/pandadoc-vs-signwell', 'PandaDoc vs SignWell') + ' · ' + a('/adobe-sign-vs-signwell', 'Adobe Acrobat Sign vs SignWell') + ' · ' + a('/signnow-vs-jotform-sign', 'SignNow vs Jotform Sign') + ' · ' + a('/adobe-sign-vs-pandadoc', 'Adobe Acrobat Sign vs PandaDoc') + ' · ' + a('/zoho-sign-vs-jotform-sign', 'Zoho Sign vs Jotform Sign') + ' · ' + a('/adobe-sign-vs-jotform-sign', 'Adobe Acrobat Sign vs Jotform Sign') + ' · ' + a('/pandadoc-vs-jotform-sign', 'PandaDoc vs Jotform Sign') + ' · ' + a('/signwell-vs-jotform-sign', 'SignWell vs Jotform Sign') + '</p>'),
      card('<h2>Not sure which fits?</h2>' + checklist(['Send a few documents a month: pay per document is usually cheapest. Try the ' + a('/esignature-cost-calculator', 'cost calculator') + '.', 'Send hundreds a month with a team: a flat plan from a larger provider may cost less.', 'Need it free: see ' + a('/best-free-e-signature-software', 'best free e-signature software') + ' and ' + a('/free-docusign-alternatives', 'free DocuSign alternatives') + '.', 'Real estate agent: see ' + a('/docusign-alternative-for-realtors', 'DocuSign alternative for realtors') + '.']) + '<p>Roundups: ' + a('/docusign-alternatives', 'DocuSign alternatives') + ' · ' + a('/adobe-sign-alternatives', 'Adobe Sign alternatives') + ' · ' + a('/pandadoc-alternatives', 'PandaDoc alternatives') + ' · ' + a('/hellosign-alternatives', 'HelloSign alternatives') + '.</p><p>Just signing your own PDF? The ' + a('/sign-pdf-online', 'free PDF signer') + ' needs no account.</p>'),
      card('<h2>Our pricing</h2>' + PRICING_BLOCK)
    ].join('\n'),
    faqs: [
      ['What is the cheapest DocuSign alternative?', 'For occasional senders, pay per document is usually cheapest: Easy Digital Signatures is free for your first document, then $1 each, 10 for $5, or 50 for $10. Several tools also have small free plans, listed in the table.'],
      ['How often are these prices checked?', 'Each row shows the date we read the vendor’s pricing page. We re-check before editing a comparison.'],
      ['Which tools have a free plan?', 'Free tiers we found include PandaDoc, Jotform Sign, Zoho Sign, SignWell, DocuSeal, BoldSign, Yousign, and Smallpdf’s Sign.com, each with monthly limits. See the Free option column.'],
      ['Do signers need an account?', 'Not with Easy Digital Signatures. Each signer gets a secure link and signs in any browser.']
    ]
  },
  {
    path: '/free-tools',
    title: 'Free PDF & Signature Tools: Sign, Fill, Merge, No Sign-Up',
    description: 'Free in-browser tools: sign a PDF, fill PDF forms, merge PDFs, make a PDF signable, signature generator, transparent PNG, and an e-signature cost calculator.',
    eyebrow: 'Free tools', crumb: 'Free tools',
    h1: 'Free PDF and signature tools',
    lede: 'No account, no watermark, and your files stay on your device. When someone else needs to sign, send it for e-signature: your first document is free.',
    jsonld: [APP_LD, { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Free PDF and signature tools', itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t[1], url: SITE + t[0] })) }],
    body: [
      wide('<h2>Tools</h2>' + tbl(['Tool', 'What it does', 'Account needed'], [['Send for e-signature', 'Upload a PDF, place fields, email each signer a secure link. First document free, then $1.', '<a href="/#/signup" data-cta="tools-hub-signup">Free account</a>'], ...TOOLS.map(t => [a(t[0], t[1]), t[2], 'No'])])),
      wide('<h2>Free templates</h2>' + tbl(['Template', 'What it covers', 'Download'], [['All templates', 'Every free template in one sortable list', a('/free-templates', 'See all')], ['Real estate and rental templates', 'Disclosure acknowledgment, listing and addendum shells, lease renewal, pet addendum', a('/real-estate-templates', 'See all')], ['Rental agreement', 'Rent, deposit, term, and notice', a('/rental-agreement-template', 'Open')], ['NDA', 'Mutual confidentiality agreement', a('/nda-template', 'Open')], ['Invoice approval', 'Approve an invoice before payment', a('/invoice-template', 'Open')], ['Independent contractor agreement', 'Work, payment, and independent status', a('/independent-contractor-agreement-template', 'Open')], ['Photo release', 'Permission to use photos', a('/photo-release-template', 'Open')], ['Bill of sale', 'Buyer, seller, item, and price', a('/bill-of-sale-template', 'Open')], ...GEN_TEMPLATE_LIST.map(t => [t.title, t.blurb, '<a href="/templates/' + t.file + '" download data-cta="gen-template">PDF</a>'])])),
      card('<h2>Why these are free</h2><p>They run in your browser with open-source PDF libraries, so they cost us almost nothing to offer. We charge only when you ask other people to sign: that needs secure links, email delivery, and an audit certificate.</p>' + checklist(['Nothing is uploaded to our servers.', 'No watermark on downloads.', 'Works on phones, tablets, Macs, PCs, and Chromebooks.'])),
      card('<h2>When others need to sign</h2>' + PRICING_BLOCK)
    ].join('\n'),
    faqs: [
      ['Are the tools really free?', 'Yes, with no account and no watermark. Paid credits are only for sending documents to other people for signature.'],
      ['Are my files uploaded?', 'No. The tools work entirely in your browser.'],
      ['Can I use them on my phone?', 'Yes. They work in mobile Safari and Chrome.'],
      ['Which tool should I use to sign a PDF?', 'Use Sign PDF online to sign it yourself. To collect someone else’s signature, send it for e-signature.']
    ]
  }
]

export const TEMPLATES_HUB = {
  path: '/free-templates', eyebrow: 'Free templates', crumb: 'Free templates',
  title: 'Free Contract and Form Templates to E-Sign (PDF, No Sign-Up)',
  description: 'Free blank PDF templates: change order, bill of sale, photo release, service agreement, handbook acknowledgment, lease renewal, pet addendum, and real estate shells.',
  h1: 'Free templates you can download or e-sign',
  lede: 'Blank, plain-English starting points. Download the PDF with no account, fill in the blanks, then sign it yourself or send it for signature.',
  jsonld: [APP_LD, { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Free document templates', itemListElement: [...GEN_TEMPLATE_LIST, ...RE_TEMPLATE_LIST, ...LIBRARY_TEMPLATE_LIST].map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.title, url: SITE + '/templates/' + t.file })) }],
  body: [
    card('<h2>Start with these templates</h2><ul>' + [
      ['/rental-agreement-template', 'Rental agreement', 'residential-rental-agreement.pdf'],
      ['/nda-template', 'NDA', 'mutual-nda.pdf'],
      ['/invoice-template', 'Invoice approval', 'invoice-approval-form.pdf'],
      ['/independent-contractor-agreement-template', 'Independent contractor agreement', 'independent-contractor-agreement-shell.pdf'],
      ['/photo-release-template', 'Photo release', 'photo-release-form.pdf'],
      ['/bill-of-sale-template', 'Bill of sale', 'bill-of-sale.pdf']
    ].map(([href, name, file]) => '<li><a href="' + href + '">' + name + '</a>: <a href="/templates/' + file + '" download>Download PDF</a> · <a href="/#/signup" data-cta="template-hub-send">Send for signature</a></li>').join('') + '</ul>'),
    wide('<h2>All templates</h2><label class="f" for="tplq">Search templates</label><input id="tplq" type="search" placeholder="Search by name, category, or what it covers" aria-label="Search templates" style="width:min(420px,100%);margin:0 0 12px;padding:8px 10px;border:1px solid #E2E8F0;border-radius:8px;font:inherit"><p id="tpln" class="note" aria-live="polite"></p><div id="tpl-table">' + tbl(['Template', 'Category', 'What it covers', 'Download'], [['Your own document', 'Any', 'Upload any PDF or Word file and place fields', '<a href="/#/signup" data-cta="templates-hub-signup">Send for signature</a>'], ...GEN_TEMPLATE_LIST.map(t => [t.title, ({ 'change-order-form.pdf': 'Contractors', 'employee-handbook-acknowledgment.pdf': 'HR', 'bill-of-sale.pdf': 'Sales', 'photo-release-form.pdf': 'Photography', 'simple-service-agreement.pdf': 'Small business', 'rental-application-acknowledgment.pdf': 'Rentals', 'independent-contractor-agreement-shell.pdf': 'Contractors', 'invoice-approval-form.pdf': 'Contractors', 'home-inspection-agreement-shell.pdf': 'Real estate' })[t.file] || 'General', t.blurb, '<a href="/templates/' + t.file + '" download data-cta="gen-template">PDF</a>']), ...RE_TEMPLATE_LIST.map(t => [t.title, /lease|pet/.test(t.file) ? 'Rentals' : 'Real estate', t.blurb, '<a href="/templates/' + t.file + '" download data-cta="re-template">PDF</a>']), ...LIBRARY_TEMPLATE_LIST.map(t => [t.title, t.category, t.blurb, '<a href="/templates/' + t.file + '" download data-cta="library-template">PDF</a>'])]) + '</div>'),
    card('<h2>How to use a template</h2><ol class="steps"><li>Download the PDF and fill in the blanks, or upload it to Easy Digital Signatures and add text fields for the other party.</li><li>Place signature, initials, and date fields for each signer.</li><li>Send. Each signer gets a secure link and signs on any device; everyone gets the sealed PDF with an audit certificate.</li></ol><p>Signing it yourself only? Use the free <a href="/sign-pdf-online">PDF signer</a>. Need a fillable version? Try <a href="/fill-pdf-online">fill PDF online</a>.</p>'),
    card('<h2>Before you rely on one</h2><p>These are general templates, not legal advice and not state or association forms. Rules vary by state and situation, so have a qualified professional review a template before you use it for something important.</p>'),
    card('<h2>When others need to sign</h2>' + PRICING_BLOCK)
  ].join('\n'),
  faqs: [
    ['Are the templates free?', 'Yes. Download any PDF with no account and no watermark.'],
    ['Can I edit the templates?', 'Fill in the blanks by hand, with the free PDF signer, or by adding text fields when you send it for signature.'],
    ['Are these state-approved forms?', 'No. They are general starting points. Some situations, like vehicle sales or real estate purchases, may require official state or association forms.'],
    ['How much does it cost to send one for signature?', 'Your first document is free, then $1 each, 10 for $5, or 50 for $10.']
  ],
  scripts: `<script>
(function () {
  var q = document.getElementById('tplq')
  var table = document.getElementById('tpl-table')
  var note = document.getElementById('tpln')
  if (!q || !table) return
  var rows = table.querySelectorAll('tbody tr')
  q.addEventListener('input', function () {
    var words = q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean)
    var shown = 0
    rows.forEach(function (tr) {
      var ok = !words.length || words.every(function (w) { return tr.textContent.toLowerCase().indexOf(w) !== -1 })
      tr.hidden = !ok
      if (ok) shown++
    })
    if (note) note.textContent = words.length ? (shown + ' template' + (shown === 1 ? '' : 's')) : ''
  })
})()
</script>`
}

// Related-pages clusters. Each page shows up to 6 others from its cluster.
export const CLUSTERS = [
  ['Compare', p => /alternative|best-free|^\/compare$|easy-digital-signatures-vs-|(docusign|dropbox-sign|adobe-sign|signnow|zoho-sign|signwell|pandadoc|jotform-sign)-vs-|docusign-pricing|adobe-sign-pricing|dropbox-sign-pricing|pandadoc-pricing|signnow-pricing|subscription-free|e-signature-pricing|pay-per-document|cost-comparison|free-electronic-signature|sign-document-online-free/.test(p)],
  ['E-signature law', p => /laws-by-state|are-electronic-signatures-legal|is-an-electronic-signature-legal|notarization-vs|vs-digital-signature/.test(p)],
  ['Free tools', p => /^\/(free-templates|rental-agreement-template|nda-template|invoice-template|independent-contractor-agreement-template|photo-release-template|bill-of-sale-template|sign-pdf-online|add-text-and-date-to-pdf|fill-pdf-online|merge-pdf|make-pdf-signable|signature-generator|transparent-signature-png|initials-generator|signature-font-picker|signature-from-photo|esignature-cost-calculator|free-tools|split-pdf|rotate-pdf|reorder-pdf-pages|jpg-to-pdf)$/.test(p)],
  ['Real estate', p => !/equipment-rental|storage-unit-rental/.test(p) && /real-estate|realtor|leases|rental|landlord/.test(p)],
  ['How-to guides', p => /^\/(blog|faq|how-to-|sign-pdf-on-|sign-pdf-from-|sign-hebrew|sign-scanned|sign-nda|sign-w-9|sign-permission|sign-purchase|sign-lease-on-|sign-contract-on-|sign-offer-letter-on-|in-person-e-signature|e-signature-audit|sign-contract-online|add-initials|multiple-signatures|sign-google-doc|sign-word|sign-pdf-without|get-document-signed|fill-and-sign|send-document)/.test(p)],
  ['Use cases', p => /e-signature-for-|esignature-for-|free-e-signature-for-|e-sign-a-|-e-signature$|-enrollment-e-signature$|employee-handbook|^\/(contractors|hr-onboarding|nda|landlord-e-signature|developers|bulk-send-documents-for-signature|e-signature-templates)$/.test(p)]
]
