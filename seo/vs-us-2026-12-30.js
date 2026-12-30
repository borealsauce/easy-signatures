import { APP_LD, checklist } from './layout.js'
import { competitorTable, PRICING_BLOCK } from './shared-blocks.js'

// Head-to-head pages: Easy Digital Signatures against one vendor.
// These are separate from the existing "alternative" pages and from competitor-vs-competitor pairs.
const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const wide = inner => `<section class="card">${inner}</section>`

function vs({ path, title, description, crumb, h1, lede, key, name, theirs, ours, pickThem, faqs }) {
  return {
    path, title, description, crumb, eyebrow: 'Compare', h1, lede,
    lastmod: '2026-12-30',
    jsonld: [APP_LD],
    body: [
      wide(`<h2>Listed prices</h2><p>Competitor prices are the US list prices on our comparison pages. Confirm the live price on the vendor’s site before you buy.</p>${competitorTable([key])}`),
      card(`<h2>Where ${name} is the stronger fit</h2>${theirs}`),
      card(`<h2>Where Easy Digital Signatures is the stronger fit</h2>${ours}`),
      card(`<h2>How to choose</h2>${pickThem}<p>If you send a few documents and want a signed PDF with an audit certificate, start with the free first document and compare the result with the plan you use now.</p><p><a class="s-btn" href="/#/signup" data-cta="vs-us">Send your first document free</a></p>${PRICING_BLOCK}`),
      card(`<h2>What both should give you</h2>${checklist(['A signature the other person can add without printing', 'A finished PDF both sides can keep', 'A record of who signed and when'])}<p>Signers on Easy Digital Signatures do not need an account. They open an email link and sign in the browser.</p>`)
    ].join('\n'),
    faqs
  }
}

export const VS_US_PAGES = [
  vs({
    path: '/easy-digital-signatures-vs-docusign',
    title: 'Easy Digital Signatures vs DocuSign: Price and Fit',
    description: 'Compare Easy Digital Signatures with DocuSign: pay per document versus DocuSign’s listed monthly plans, and when each one fits.',
    crumb: 'Vs DocuSign',
    h1: 'Easy Digital Signatures vs DocuSign',
    lede: 'DocuSign is built for teams that send often and need its integrations. Easy Digital Signatures charges per document, with no monthly plan.',
    key: 'docusign', name: 'DocuSign',
    theirs: `<p>Choose DocuSign if your company already standardized on it, if you need the integrations and admin controls DocuSign sells, or if envelope volume is high enough that a seat is cheaper than buying credits. DocuSign Personal is listed at $11 a month on an annual plan, with 5 envelopes a month.</p>`,
    ours: `<p>Choose Easy Digital Signatures if you send a lease, NDA, or contractor agreement now and then. The first document is free. After that it is $1, 10 for $5, or 50 for $10. A month with no sends costs nothing. Signers do not need a DocuSign account or an Easy Digital Signatures account.</p>`,
    pickThem: `<p>Count the documents you sent last year. If that number is small, price the year with document credits and compare it with 12 months of the DocuSign plan that covers your volume. The <a href="/docusign-pricing">DocuSign pricing</a> page and the <a href="/docusign-alternative">DocuSign alternative</a> page go deeper.</p>`,
    faqs: [
      ['Is Easy Digital Signatures a full DocuSign replacement?', 'It covers sending a PDF, collecting signatures, and keeping a signed copy with an audit certificate. It does not claim DocuSign’s full integration catalog.'],
      ['Do signers need an account?', 'No. Each signer gets an email link and signs in the browser.'],
      ['What does a year of occasional sending cost?', 'After the free first document, 10 documents are $5 and 50 are $10.']
    ]
  }),
  vs({
    path: '/easy-digital-signatures-vs-dropbox-sign',
    title: 'Easy Digital Signatures vs Dropbox Sign and HelloSign',
    description: 'Compare Easy Digital Signatures with Dropbox Sign, formerly HelloSign: pay per document versus Dropbox Sign’s listed monthly plans.',
    crumb: 'Vs Dropbox Sign',
    h1: 'Easy Digital Signatures vs Dropbox Sign',
    lede: 'Dropbox Sign, formerly HelloSign, sells monthly and yearly plans. Easy Digital Signatures charges only when you send a document.',
    key: 'dropbox', name: 'Dropbox Sign',
    theirs: `<p>Choose Dropbox Sign if you already work in Dropbox and want signing inside that account, or if you send often enough to use a monthly plan. Essentials is listed at $15 a month on monthly billing, or $10.05 a month billed yearly.</p>`,
    ours: `<p>Choose Easy Digital Signatures if sending is occasional and you do not want a subscription. Upload a PDF, place the fields, and email a link. The first document is free, then $1 or less in a pack.</p>`,
    pickThem: `<p>HelloSign and Dropbox Sign are the same product under the old and current names. See <a href="/dropbox-sign-pricing">Dropbox Sign pricing</a> and the <a href="/dropbox-sign-alternative">Dropbox Sign alternative</a> page.</p>`,
    faqs: [
      ['Is HelloSign the same as Dropbox Sign?', 'Yes. HelloSign was renamed Dropbox Sign.'],
      ['Can a signer use Dropbox Sign or this without an account?', 'On Easy Digital Signatures, signers open an email link and do not create an account.'],
      ['Is there a monthly fee?', 'No. You buy document credits when you need them.']
    ]
  }),
  vs({
    path: '/easy-digital-signatures-vs-adobe-sign',
    title: 'Easy Digital Signatures vs Adobe Acrobat Sign',
    description: 'Compare Easy Digital Signatures with Adobe Acrobat Sign. Acrobat includes a PDF editor and a subscription. Pay per document if you only need signatures.',
    crumb: 'Vs Adobe Sign',
    h1: 'Easy Digital Signatures vs Adobe Acrobat Sign',
    lede: 'Adobe sells e-signatures inside Acrobat plans, which also include PDF editing. Easy Digital Signatures is for sending a PDF and getting it signed.',
    key: 'adobe', name: 'Adobe Acrobat Sign',
    theirs: `<p>Choose Acrobat if you also need to edit PDF text, run OCR, redact, or convert files, or if your company already pays for Acrobat. Acrobat Standard is listed at US$14.99 a month on an annual plan and includes requesting e-signatures.</p>`,
    ours: `<p>Choose Easy Digital Signatures if you already have the PDF and only need signatures. You do not need an Acrobat subscription to send a document. The signed file is a standard PDF the other person can open in Acrobat Reader.</p>`,
    pickThem: `<p>If the PDF suite is the reason you pay Adobe, keep Acrobat. If the suite is unused, compare a year of Acrobat with document credits. See <a href="/adobe-sign-pricing">Adobe Sign pricing</a> and the <a href="/adobe-sign-alternative">Adobe Sign alternative</a> page.</p>`,
    faqs: [
      ['Do I need Acrobat to send a document here?', 'No. Upload a PDF, and signers use a browser link.'],
      ['Can the signed PDF be opened in Acrobat?', 'Yes. The finished file is a standard PDF.'],
      ['Does Acrobat Standard include e-signatures?', 'Adobe’s plan description we cite says Acrobat Standard includes requesting e-signatures. Confirm the current plan on Adobe’s site.']
    ]
  }),
  vs({
    path: '/easy-digital-signatures-vs-pandadoc',
    title: 'Easy Digital Signatures vs PandaDoc: Signatures or Proposals',
    description: 'Compare Easy Digital Signatures with PandaDoc. PandaDoc adds proposals and a free monthly limit. Pay per document if you only need a signed PDF.',
    crumb: 'Vs PandaDoc',
    h1: 'Easy Digital Signatures vs PandaDoc',
    lede: 'PandaDoc is a proposal and document tool with e-signatures. Easy Digital Signatures is for getting a PDF signed, priced per document.',
    key: 'pandadoc', name: 'PandaDoc',
    theirs: `<p>Choose PandaDoc if you build proposals there and use the content library or CRM workflow. The free plan we recorded allows 5 documents a month. Paid seats are listed from $19 a month billed annually.</p>`,
    ours: `<p>Choose Easy Digital Signatures if the job is a lease, NDA, or agreement that already exists as a PDF. You pay for documents you send, not for a proposal suite. The first document is free.</p>`,
    pickThem: `<p>If PandaDoc’s free plan covers your volume and you like the editor, it can cost less. If you would pay for a seat only to collect signatures, compare that seat with document credits. See <a href="/pandadoc-pricing">PandaDoc pricing</a>.</p>`,
    faqs: [
      ['Does PandaDoc have a free plan?', 'The list prices we recorded include a free plan with 5 documents a month. Confirm the current limit on PandaDoc’s site.'],
      ['Can I upload my own PDF here?', 'Yes. You can also start from a blank page or a saved template.'],
      ['Do signers pay?', 'No. The sender pays per document.']
    ]
  }),
  vs({
    path: '/easy-digital-signatures-vs-signnow',
    title: 'Easy Digital Signatures vs SignNow: Plans vs Pay per Document',
    description: 'Compare Easy Digital Signatures with SignNow. SignNow’s listed Business plan includes a yearly invite allowance. Pay per document if you send only now and then.',
    crumb: 'Vs SignNow',
    h1: 'Easy Digital Signatures vs SignNow',
    lede: 'SignNow sells monthly and yearly plans with an invite allowance. Easy Digital Signatures charges for each document you send.',
    key: 'signnow', name: 'SignNow',
    theirs: `<p>Choose SignNow if the Business plan’s invite allowance and features match a team that sends every week. That plan is listed at $8 a month billed annually, or $20 month to month, with 100 invites a year.</p>`,
    ours: `<p>Choose Easy Digital Signatures if you send a handful of documents a year. There is no invite allowance to watch, and a quiet month costs nothing. Signers open an email link and do not need an account.</p>`,
    pickThem: `<p>Price a year of your real volume both ways. See <a href="/signnow-pricing">SignNow pricing</a> and the <a href="/signnow-alternative">SignNow alternative</a> page.</p>`,
    faqs: [
      ['Is SignNow cheaper if I send every week?', 'It can be, if the invite allowance covers the volume and you use the plan. Compare the yearly price with document credits.'],
      ['Do signers need a SignNow account to sign here?', 'No. They sign from the email link in a browser.'],
      ['What does the first document cost?', 'The first document is free after you verify your email.']
    ]
  })
]
