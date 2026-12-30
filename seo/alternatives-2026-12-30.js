import { APP_LD, checklist } from './layout.js'
import { competitorTable, PRICING_BLOCK } from './shared-blocks.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const wide = inner => `<section class="card">${inner}</section>`

function roundup({ path, title, description, crumb, eyebrow, h1, lede, intro, keys, whenThem, whenUs, faqs, extra }) {
  return {
    path, title, description, crumb, eyebrow, h1, lede,
    lastmod: '2026-12-30',
    jsonld: [APP_LD],
    body: [
      card(`<h2>How to read this list</h2>${intro}<p>Prices below are US list prices we read on each vendor’s public pricing page. They are not quotes, discounts, or reviews. We do not publish star ratings or customer counts.</p>`),
      wide(`<h2>Listed prices side by side</h2>${competitorTable(keys)}<p class="src">Confirm the current price on the vendor’s site before you buy. The date under the table is the date we read those list prices.</p>`),
      card(`<h2>When the original product may still be the better fit</h2>${whenThem}`),
      card(`<h2>When paying per document is enough</h2>${whenUs}<p>Easy Digital Signatures is one option on this list, not the only one. Signers do not need an account. The first document is free, then $1 each, 10 for $5, or 50 for $10.</p>${PRICING_BLOCK}`),
      extra ? card(extra) : ''
    ].join('\n'),
    faqs
  }
}

export const ALTERNATIVES_PAGES = [
  roundup({
    path: '/docusign-alternatives',
    title: 'DocuSign Alternatives: Honest Price Comparison for 2026',
    description: 'Compare DocuSign alternatives by listed price, free limits, and when a subscription is still the better fit. Includes Dropbox Sign, Adobe, PandaDoc, and pay-per-document pricing.',
    crumb: 'DocuSign alternatives', eyebrow: 'Alternatives',
    h1: 'DocuSign alternatives, compared by listed price',
    lede: 'DocuSign is a strong fit for teams that send every day. If you send a few documents a month, compare the yearly cost of each alternative before you switch.',
    intro: `<p>People look for DocuSign alternatives when the envelope limit or the annual plan costs more than their real sending volume. The right replacement depends on whether you need DocuSign’s integrations, or only a signed PDF and a record of who signed.</p>
<p>This page compares published prices. It is not a ranking of product quality, and it is not affiliated with DocuSign.</p>`,
    keys: ['docusign', 'dropbox', 'adobe', 'pandadoc', 'signnow', 'signwell', 'zoho'],
    whenThem: checklist([
      'You need Salesforce, Microsoft, or the partner integrations DocuSign lists on its pricing page.',
      'You need SMS delivery, ID checks, single sign-on, or admin controls sold on higher DocuSign plans.',
      'Several people share templates and you want one company-wide DocuSign account.'
    ]),
    whenUs: checklist([
      'You already have the PDF and only need other people to sign it.',
      'Your volume is uneven, so a monthly envelope allowance sits unused.',
      'Signers should open an email link without creating an account.'
    ]),
    extra: `<h2>More detail</h2><p><a href="/docusign-alternative">DocuSign alternative</a> · <a href="/docusign-pricing">DocuSign pricing</a> · <a href="/free-docusign-alternative">Free DocuSign alternatives</a> · <a href="/cheap-docusign-alternative">Cheap DocuSign alternative</a> · <a href="/easy-digital-signatures-vs-docusign">Easy Digital Signatures vs DocuSign</a> · <a href="/compare">All comparisons</a></p>`,
    faqs: [
      ['What is the cheapest DocuSign alternative?', 'It depends on volume. A small free plan can cover a few documents every month. If you send in bursts, paying per document can cost less than a yearly DocuSign plan. Check the table and the vendor’s current price.'],
      ['Is there a free DocuSign plan?', 'DocuSign advertises a free trial. The sending plans we list are paid. Other products on this page publish free plans with monthly caps.'],
      ['Do signers need a DocuSign account on these alternatives?', 'On Easy Digital Signatures, no. Other products set their own signer rules, so check the product you choose.']
    ]
  }),
  roundup({
    path: '/adobe-sign-alternatives',
    title: 'Adobe Sign Alternatives: Compare Acrobat Sign Replacements',
    description: 'Adobe Sign alternatives compared by listed price. See when Acrobat is worth keeping, and when a simpler tool for sending a PDF to sign is enough.',
    crumb: 'Adobe Sign alternatives', eyebrow: 'Alternatives',
    h1: 'Adobe Sign alternatives if you only need a signature',
    lede: 'Acrobat Sign is sold with Adobe Acrobat. If you also edit, convert, or redact PDFs, keep Acrobat. If you only need signatures, compare the listed prices.',
    intro: `<p>Adobe Acrobat Sign is now part of Acrobat Standard and Acrobat Pro. Those plans include PDF editing, not just signature requests. An alternative makes sense when you already have a finished PDF and do not use the rest of the suite.</p>
<p>This comparison uses list prices only. It is not a review of Acrobat’s editing tools.</p>`,
    keys: ['adobe', 'docusign', 'dropbox', 'pandadoc', 'zoho', 'signwell'],
    whenThem: checklist([
      'You need to edit PDF text, convert files, run OCR, or redact information.',
      'Your company already pays for Adobe licenses.',
      'You need Acrobat Sign Solutions or other enterprise options Adobe sells through its sales team.'
    ]),
    whenUs: checklist([
      'The PDF is final and you only need signatures, dates, and a completed copy.',
      'You do not want a PDF-suite subscription to collect a signature.',
      'You send a few documents and would rather buy credits than a monthly Acrobat plan.'
    ]),
    extra: `<h2>More detail</h2><p><a href="/adobe-sign-alternative">Adobe Sign alternative</a> · <a href="/adobe-sign-pricing">Adobe Sign pricing</a> · <a href="/easy-digital-signatures-vs-adobe-sign">Easy Digital Signatures vs Adobe Acrobat Sign</a> · <a href="/adobe-fill-and-sign-alternative">Adobe Fill & Sign alternative</a> · <a href="/compare">All comparisons</a></p>`,
    faqs: [
      ['Is Adobe Sign the same as Acrobat Sign?', 'Adobe now sells e-signature requests as part of Acrobat. Older pages and searches still say Adobe Sign. This comparison uses the Acrobat list prices we checked.'],
      ['Can I open the signed PDF in Acrobat Reader?', 'Yes. A completed Easy Digital Signatures file is a standard PDF. Other tools on this list also return PDFs; confirm that on the product you choose.'],
      ['Should I leave Acrobat if I only sign occasionally?', 'If you use Acrobat to edit PDFs, the suite may still be worth the plan. If you only request signatures, compare a year of Acrobat with pay-per-document credits.']
    ]
  }),
  roundup({
    path: '/pandadoc-alternatives',
    title: 'PandaDoc Alternatives: E-Signature Options Without a Proposal Suite',
    description: 'PandaDoc alternatives compared by listed price. Keep PandaDoc if you build proposals. Compare simpler signing tools if you already have the PDF.',
    crumb: 'PandaDoc alternatives', eyebrow: 'Alternatives',
    h1: 'PandaDoc alternatives for getting a PDF signed',
    lede: 'PandaDoc is built around proposals, quotes, and sales documents. If you already have the file, a signing tool can be simpler and cheaper.',
    intro: `<p>PandaDoc’s free plan, as listed when we checked, covers 5 documents a month. Paid plans are priced per seat and add proposal features. Those features are the reason to stay if your team writes proposals inside PandaDoc.</p>
<p>If the document already exists as a PDF, compare tools that only collect signatures.</p>`,
    keys: ['pandadoc', 'docusign', 'dropbox', 'adobe', 'signnow', 'signwell'],
    whenThem: checklist([
      'You build proposals or quotes with pricing tables and a product catalog.',
      'You need CRM integrations, approval workflows, or document analytics.',
      'Your team works in shared PandaDoc workspaces with per-seat roles.'
    ]),
    whenUs: checklist([
      'You already have the contract, lease, or form as a PDF or Word file.',
      'You do not need a proposal builder.',
      'You want to pay when you send, not per seat each month.'
    ]),
    extra: `<h2>More detail</h2><p><a href="/pandadoc-alternative">PandaDoc alternative</a> · <a href="/pandadoc-pricing">PandaDoc pricing</a> · <a href="/docusign-vs-pandadoc">DocuSign vs PandaDoc</a> · <a href="/compare">All comparisons</a></p>`,
    faqs: [
      ['Does PandaDoc have a free plan?', 'When we checked, PandaDoc listed a free plan with 5 documents a month. Confirm the current limit on PandaDoc’s pricing page.'],
      ['Is PandaDoc only for sales proposals?', 'No. It can collect signatures on other documents too. The paid plans are priced around seats and proposal features, which is why some people look for a narrower signing tool.'],
      ['Can I upload a PDF I made elsewhere?', 'Yes, on Easy Digital Signatures. Upload the PDF, place fields, and send a link. Other alternatives on this page also accept uploaded files; check each product.']
    ]
  }),
  roundup({
    path: '/hellosign-alternatives',
    title: 'HelloSign Alternatives: Dropbox Sign Replacements Compared',
    description: 'HelloSign is now Dropbox Sign. Compare HelloSign alternatives by listed price, including when Dropbox Sign is still the better fit.',
    crumb: 'HelloSign alternatives', eyebrow: 'Alternatives',
    h1: 'HelloSign alternatives, now that HelloSign is Dropbox Sign',
    lede: 'HelloSign was renamed Dropbox Sign. Searches for HelloSign alternatives are usually looking for a replacement for that same product.',
    intro: `<p>If you used HelloSign, the current product name is Dropbox Sign. Its pricing page lists Essentials for one person and Standard for teams. A subscription fits if you send often or already work in Dropbox.</p>
<p>This page compares listed prices for Dropbox Sign and other signing tools. It is not affiliated with Dropbox.</p>`,
    keys: ['dropbox', 'docusign', 'adobe', 'pandadoc', 'signnow', 'signwell', 'zoho'],
    whenThem: checklist([
      'You already store files in Dropbox and want signing attached to that account.',
      'You need team features Dropbox Sign lists, such as an admin console and team roles.',
      'You want a trial of a subscription product before you commit.'
    ]),
    whenUs: checklist([
      'You do not need Dropbox storage as part of signing.',
      'You send a few documents and do not want a monthly Essentials bill.',
      'Signers should use an email link with no account.'
    ]),
    extra: `<h2>More detail</h2><p><a href="/dropbox-sign-alternative">Dropbox Sign alternative</a> · <a href="/dropbox-sign-pricing">Dropbox Sign pricing</a> · <a href="/easy-digital-signatures-vs-dropbox-sign">Easy Digital Signatures vs Dropbox Sign</a> · <a href="/docusign-vs-dropbox-sign">DocuSign vs Dropbox Sign</a> · <a href="/compare">All comparisons</a></p>`,
    faqs: [
      ['Is HelloSign still a separate product?', 'HelloSign was renamed Dropbox Sign. The comparison on this page uses Dropbox Sign’s listed prices.'],
      ['Does Dropbox Sign have a free plan?', 'Its pricing page, when we checked, listed paid plans and a trial rather than an ongoing free sending plan. Confirm the current offer on Dropbox’s site.'],
      ['What should I compare besides price?', 'Check whether signers need an account, whether the plan is per user, and whether a quiet month still costs the subscription price.']
    ]
  }),
  roundup({
    path: '/free-docusign-alternatives',
    title: 'Free DocuSign Alternatives: Free Plans and Their Monthly Limits',
    description: 'Free DocuSign alternatives compared by what each free plan actually allows. DocuSign’s listed sending plans are paid; several other tools cap free sending each month.',
    crumb: 'Free DocuSign alternatives list', eyebrow: 'Free alternatives',
    h1: 'Free DocuSign alternatives and what “free” includes',
    lede: 'DocuSign’s listed sending plans are paid. Several other tools have a free plan, usually with a monthly cap. Here is how those limits compare.',
    intro: `<p>A free plan is useful when your volume stays under the cap every month. A busy month can push you onto a paid plan. Pay-per-document pricing is not free after the first document, but it has no monthly cap and no subscription to cancel.</p>
<p>The <a href="/free-docusign-alternative">free DocuSign alternative</a> page covers the same question with a free-plan table. This page compares the paid and free list prices in the table below.</p>`,
    keys: ['docusign', 'pandadoc', 'zoho', 'signwell', 'jotform'],
    whenThem: checklist([
      'You send a steady one to five documents every month and a free cap covers that.',
      'You can stay inside one sender and the template limit on that free plan.',
      'You are willing to upgrade if a busy month exceeds the cap.'
    ]),
    whenUs: checklist([
      'Your sending comes in bursts, so a monthly cap is the wrong shape.',
      'You want the first document free, then a known price per document.',
      'You do not want a free plan that adds the vendor’s branding, if that plan requires it.'
    ]),
    extra: `<h2>More detail</h2><p><a href="/free-docusign-alternative">Free DocuSign alternative</a> · <a href="/best-free-e-signature-software">Best free e-signature software</a> · <a href="/docusign-alternatives">DocuSign alternatives</a> · <a href="/free-electronic-signature">Free electronic signature</a></p>`,
    faqs: [
      ['Is there a completely free DocuSign alternative with no limits?', 'Not among the hosted plans in this table. Free plans list a monthly cap. Self-hosted open-source tools can avoid a license fee if you run the server yourself.'],
      ['Is Easy Digital Signatures free?', 'The first document is free after you verify your email. After that you buy credits. Signing your own PDF with the free PDF signer does not use a credit.'],
      ['Does a free e-signature count legally?', 'Price does not change the legal effect. In the US, ESIGN and state UETA laws generally treat electronic signatures like handwritten ones for most business documents, with exceptions such as wills. This is not legal advice.']
    ]
  })
]
