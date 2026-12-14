import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, FEATURES } from './shared-blocks.js'

// Round T alternatives pages (2026-12-14). Facts re-read from Adobe's Fill & Sign page and iLovePDF's pricing page on 2026-12-14.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const wide = inner => '<section class="card">' + inner + '</section>'
const tbl = (head, rows) => '<div class="tbl-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r, i) => '<tr' + (i === 0 ? ' class="us"' : '') + '>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'
const BASE_FAQS = [
  ['Is Easy Digital Signatures really pay per document?', 'Yes. Your first document is free after you verify your email. After that you buy credits: $1 for one, $5 for 10, or $10 for 50. There’s no subscription and no monthly fee.'],
  ['Do my signers need an account?', 'No. Signers get a secure link by email and sign in their browser on a phone or computer.']
]
const SMALL_VOL = card('<h2>What it costs at small volumes</h2><p>Your first document is free. After that:</p>' + checklist(['1 document now and then: <b>$1</b> each.', '24 documents a year: one 50-pack for <b>$10</b>, with credits left over.', '60 documents a year: one 50-pack plus one 10-pack is <b>$15</b> for the year.']) + '<p>Credits don’t expire on a monthly cycle, so a quiet month costs nothing.</p>')

export const ALT_PAGES_3 = [
  {
    path: '/adobe-fill-and-sign-alternative',
    title: 'Adobe Fill & Sign Alternative: Send Documents for Signature',
    description: 'Adobe Fill & Sign lets you sign your own copy. To collect other people’s signatures with an audit trail, compare it with Easy Digital Signatures: first document free, then $1 or less.',
    eyebrow: 'Fill & Sign alternative', crumb: 'Adobe Fill & Sign alternative',
    h1: 'An Adobe Fill & Sign alternative for when others have to sign too',
    lede: 'Fill & Sign is built for filling in and signing your own copy of a PDF. When you need someone else to sign and a record of who signed when, you need a sending tool.',
    jsonld: [APP_LD],
    body: [
      card('<h2>What Adobe Fill & Sign does</h2><p>Adobe’s Fill & Sign page describes a tool where you upload a PDF, fill in form fields, and add a signature or initials that you type, draw, or upload as an image. Adobe says your file is handled on its servers and deleted unless you sign in to save it, and the page’s steps say you must be signed in to complete a fillable form.</p><p>That is a good fit for signing your own copy of a form. It is a different job from sending a contract to a client or tenant and collecting their signature.</p>'),
      wide('<h2>Which tool for which job</h2>' + tbl(['Job', 'Easy Digital Signatures', 'Adobe Fill & Sign'], [
        ['Sign a PDF someone sent you', 'Yes, with the <a href="/sign-pdf-online">free PDF signer</a> (no account)', 'Yes (sign-in needed to finish a fillable form)'],
        ['Send a PDF to someone else to sign', 'Yes, first document free', 'Adobe lists sending documents for signature with Acrobat plans (Standard is US$14.99/month on an annual plan billed monthly)'],
        ['Several signers on one document', 'Yes, one credit per document', 'Through Acrobat’s send-for-signature features'],
        ['Audit certificate with the signed PDF', 'Yes', 'Not part of the fill-and-sign step']
      ]) + '<p class="src">Adobe details read from Adobe’s Fill & Sign and pricing pages on 2026-12-14. Check them for current terms.</p>'),
      SMALL_VOL,
      card('<h2>What you get with Easy Digital Signatures</h2>' + FEATURES + '<h3>How it works</h3>' + HOW_IT_WORKS),
      card('<h2>When Fill & Sign is the better choice</h2>' + checklist(['You only need to fill in and sign your own copy of a form.', 'Nobody else needs to sign, and you don’t need an audit trail.', 'You already pay for Acrobat and want to stay in it.']) + '<p>If you also need others to sign, see <a href="/send-document-for-signature">how to send a document for signature</a>, or compare <a href="/adobe-sign-alternative">Adobe Acrobat Sign</a>.</p>'),
      card('<h2>Our pricing</h2>' + PRICING_BLOCK)
    ].join('\n'),
    faqs: [
      ['Is Adobe Fill & Sign free?', 'Adobe offers it as a free online tool; its page says you need to sign in to complete a fillable form.'],
      ['Can Fill & Sign collect signatures from other people?', 'It is designed for you to fill and sign your own copy. Sending a document to others for signature is part of Acrobat’s paid plans.'],
      ...BASE_FAQS
    ]
  },
  {
    path: '/ilovepdf-sign-alternative',
    title: 'iLovePDF Sign Alternative: Pay Per Document, No Subscription',
    description: 'iLovePDF bundles signing with a PDF tools plan. If you only need to collect signatures, compare it with Easy Digital Signatures: first document free, then $1 or less.',
    eyebrow: 'iLovePDF alternative', crumb: 'iLovePDF Sign alternative',
    h1: 'An iLovePDF Sign alternative when signing is all you need',
    lede: 'iLovePDF is a toolbox for merging, splitting, and converting PDFs, with signing among its tools. If you only need signatures, you can skip the toolbox plan.',
    jsonld: [APP_LD],
    body: [
      card('<h2>How iLovePDF prices signing</h2><p>iLovePDF’s pricing page lists a free Basic plan with limited tools and limited document processing, and a Premium plan at $5 per month billed annually ($60 a year) or $9 billed monthly, which includes full access to all tools, digital signatures, and workflows. Business is quoted individually.</p><p>That makes sense if you also merge, compress, and convert PDFs every week. If you only want signatures, a Premium plan means paying monthly for a toolbox you may not use.</p>'),
      wide('<h2>Listed prices side by side</h2>' + tbl(['Tool', 'Free', 'Paid', 'Read'], [
        ['Easy Digital Signatures', 'First document free', '$1, 10 for $5, 50 for $10 (no subscription)', '2026-12-14'],
        ['iLovePDF', 'Basic: limited tools and processing', 'Premium $5/mo billed annually ($9 monthly)', '2026-12-14']
      ]) + '<p class="src">From each company’s own pricing page. No discounts or promotions included.</p>'),
      SMALL_VOL,
      card('<h2>What you get with Easy Digital Signatures</h2>' + FEATURES + '<h3>How it works</h3>' + HOW_IT_WORKS + '<p>Need a PDF tool too? We have free ones: <a href="/merge-pdf">merge PDFs</a>, <a href="/split-pdf">split a PDF</a>, and <a href="/fill-pdf-online">fill a PDF</a>.</p>'),
      card('<h2>When iLovePDF may be the better choice</h2>' + checklist(['You need many PDF tools (convert, compress, OCR, edit) and signing is secondary.', 'You want one subscription across web, mobile, and desktop.', 'You qualify for the free student or academic Premium year iLovePDF mentions.']) + '<p>If you mostly send documents to be signed and keep a clean signed copy with an audit trail, a pay-per-document tool can cost less.</p>'),
      card('<h2>Our pricing</h2>' + PRICING_BLOCK)
    ].join('\n'),
    faqs: [
      ['Does iLovePDF have a free plan?', 'Yes. The pricing page lists a free Basic plan with limited tools and limited document processing. Digital signatures are listed under Premium.'],
      ['Do you have free PDF tools too?', 'Yes. Merge, split, and fill PDFs are free in the browser, with no account.'],
      ...BASE_FAQS
    ]
  }
]
