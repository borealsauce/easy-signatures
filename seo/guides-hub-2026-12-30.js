import { APP_LD } from './layout.js'
import { POSTS } from './blog.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const bySlug = slug => POSTS.find(p => p.slug === slug)
const link = slug => {
  const p = bySlug(slug)
  return p ? `<li><a href="${p.path}">${p.h1}</a> — ${p.summary}</li>` : ''
}
const group = (title, slugs, cta) => card(`<h2>${title}</h2><ul>${slugs.map(link).join('')}</ul><p>${cta}</p>`)

export const GUIDES_HUB = {
  path: '/guides',
  title: 'E-Signature Guides by Topic',
  description: 'Browse e-signature guides by topic: signing a PDF, leases, cost, devices, and sending a document for signature. Free PDF signing and pay-per-document sending.',
  crumb: 'Guides',
  eyebrow: 'Guides',
  h1: 'E-signature guides by topic',
  lede: 'Pick a topic, open the guide, and use the free signer or send the document when someone else must sign.',
  lastmod: '2026-12-30',
  jsonld: [APP_LD],
  body: [
    group('Signing a PDF', ['how-to-sign-a-pdf', 'how-to-sign-a-pdf-without-an-account', 'how-to-electronically-sign-a-document', 'how-to-sign-a-word-document', 'how-to-sign-a-google-doc'], '<a class="s-btn" href="/sign-pdf-online" data-cta="guides-sign">Sign a PDF free</a>'),
    group('Law and records', ['are-electronic-signatures-legal', 'electronic-signature-vs-digital-signature', 'electronic-signature-record-keeping'], '<a href="/electronic-signature-laws-by-state">E-signature laws by state</a> · <a href="/glossary">Glossary</a>'),
    group('Cost and alternatives', ['e-signature-cost-comparison', 'pay-per-document-vs-subscription', 'cheap-docusign-alternatives', 'docusign-alternatives-for-small-business', 'how-much-does-e-signature-software-cost', 'when-to-use-pay-per-document-e-signature'], '<a class="s-btn" href="/e-signature-pricing" data-cta="guides-pricing">See pricing</a>'),
    group('Phones and computers', ['how-to-sign-a-pdf-on-iphone-or-android', 'how-to-sign-a-lease-on-an-iphone', 'how-to-sign-a-contract-on-a-mac', 'how-to-sign-an-nda-on-windows', 'how-to-sign-an-offer-letter-on-an-iphone'], '<a href="/sign-pdf-on-iphone">Sign on iPhone</a> · <a href="/sign-pdf-on-android">Sign on Android</a> · <a href="/sign-pdf-from-dropbox">Sign a PDF from Dropbox</a>'),
    group('Leases, contracts, and sending', ['how-to-sign-a-lease-online', 'how-to-get-a-contractor-agreement-signed', 'how-to-send-a-pdf-for-signature-for-free', 'how-to-get-a-contract-signed-online'], '<a class="s-btn" href="/#/signup" data-cta="guides-send">Send a document for signature</a>'),
    card('<h2>Screenshot guides</h2><p><a href="/guides/sign-a-pdf">Sign a PDF</a> · <a href="/guides/send-for-signature">Send for signature</a> · <a href="/guides/multiple-signers">Multiple signers</a> · <a href="/guides/signing-order">Signing order</a> · <a href="/guides/download-audit-trail">Download the audit trail</a></p>'),
    card('<h2>More how-to pages</h2><p><a href="/how-to-add-a-signature-to-a-pdf">Add a signature to a PDF</a> · <a href="/how-to-sign-a-pdf-without-printing">Sign a PDF without printing</a> · <a href="/how-to-create-an-electronic-signature">Create an electronic signature</a> · <a href="/how-to-sign-a-contract-online">Sign a contract online</a> · <a href="/blog">All blog guides</a></p>')
  ].join('\n'),
  faqs: [
    ['Can I sign a PDF without an account?', 'Yes. The free PDF signer runs in your browser and does not ask for an account.'],
    ['When should I send a document instead?', 'Send it when someone else must sign, or when you want a record of who signed and when.'],
    ['Where is the full blog list?', 'The blog page lists every guide in date order. This page groups the same guides by topic.']
  ]
}
