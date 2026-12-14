import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, LEGAL_NOTE, competitorTable } from './shared-blocks.js'
import { useCase } from './pages.js'

// Round I pages (2026-12-14). DocuSign figures read on ecom.docusign.com/plans-and-pricing/esignature on 2026-12-14.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const wide = inner => '<section class="card">' + inner + '</section>'
const tbl = (head, rows) => '<div class="tbl-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'

export const ROUND_I_PAGES = [
  {
    path: '/docusign-pricing', eyebrow: 'Pricing guide', crumb: 'DocuSign pricing',
    breadcrumbs: [['Home', '/'], ['Compare', '/compare'], ['DocuSign pricing', '/docusign-pricing']],
    title: 'DocuSign Pricing Explained (Dec 2026): Plans, Limits, Real Cost',
    description: 'DocuSign eSignature plans as listed December 14, 2026: Personal $11/mo, Standard $30/user/mo, Business Pro $45/user/mo (annual). Envelope limits and per-document cost.',
    h1: 'How much does DocuSign cost?',
    lede: 'DocuSign’s eSignature plans run $11 to $45 a month per user on annual plans, with envelope limits. Here’s what each plan includes and what it works out to per document.',
    jsonld: [APP_LD],
    body: [
      wide('<h2>DocuSign eSignature plans</h2>' + tbl(['Plan', 'Listed price (annual plan, billed monthly)', 'Annual commitment', 'Envelopes', 'Cost per envelope if you use them all'], [
        ['Personal', '$11/month', '$132', '5 per month (60 a year)', '$2.20'],
        ['Standard', '$30/user/month', '$360 per user', '100 per user per year', '$3.60'],
        ['Business Pro', '$45/user/month', '$540 per user', '100 per user per year', '$5.40'],
        ['Enhanced', 'Quote from sales', '—', 'Custom limit', '—']
      ]) + '<p class="src">Read on DocuSign’s eSignature pricing page on December 14, 2026. Prices before tax. The page lists annual plans billed monthly and says annual billing saves up to 33% versus monthly. Check DocuSign’s page before you buy.</p>'),
      card('<h2>What each plan adds</h2>' + checklist(['<b>Personal:</b> 5 envelopes a month, templates, and integrations. One user.', '<b>Standard:</b> shared team templates, comments, your own branding, delegated signing, plus a one-time bonus of 5 SMS deliveries and 5 ID verifications.', '<b>Business Pro:</b> web forms, payment collection, interactive and validated fields, and bulk send.', '<b>Enhanced:</b> custom envelope limits, SSO, central admin, and 24/7 support through sales.'])),
      card('<h2>The real cost for occasional senders</h2><p>Envelope allowances are use-it-or-lose-it within the plan’s limits. If you send 2 documents a month on Personal, you pay $132 a year for 24 documents: $5.50 each.</p>' + checklist(['24 documents a year with Easy Digital Signatures: <b>$10</b> (first one free, then a 50-pack, with credits left over).', '60 a year: <b>$15</b> vs $132 on DocuSign Personal.', '120 a year: <b>$30</b> vs $360 on DocuSign Standard (Personal caps at 60).']) + '<p>Run your own numbers in the <a href="/esignature-cost-calculator">cost calculator</a>.</p>'),
      wide('<h2>DocuSign vs other plans</h2>' + competitorTable(['docusign', 'dropbox', 'pandadoc']) + '<p>Head to head: <a href="/docusign-vs-dropbox-sign">DocuSign vs Dropbox Sign</a> · <a href="/docusign-vs-adobe-sign">DocuSign vs Adobe Acrobat Sign</a> · <a href="/docusign-vs-pandadoc">DocuSign vs PandaDoc</a> · <a href="/docusign-alternative">DocuSign alternative</a></p>'),
      card('<h2>Our pricing</h2>' + PRICING_BLOCK)
    ].join('\n'),
    faqs: [
      ['How much is DocuSign per month?', 'On annual plans billed monthly, as listed December 14, 2026: Personal $11/month, Standard $30/user/month, Business Pro $45/user/month. Enhanced plans are quoted by sales.'],
      ['How many envelopes do you get?', 'Personal includes 5 envelopes a month. Standard and Business Pro include 100 envelopes per user per year.'],
      ['Is there a free DocuSign plan?', 'DocuSign offers a free trial, but no free plan for sending. Signing documents others send you is free.'],
      ['What’s cheaper for a few documents a month?', 'Paying per document. Easy Digital Signatures is free for your first document, then $1 each, 10 for $5, or 50 for $10.']
    ]
  },
  useCase({
    slug: 'e-signature-for-loan-officers', crumb: 'Loan officers',
    title: 'E-Signatures for Loan Officers and Mortgage Brokers, Pay per Document',
    description: 'Get borrower authorizations, letters of explanation, gift letters, and fee agreements signed from any phone. Audit certificate on every file. From 20¢ a document.',
    h1: 'E-signatures for loan officers and mortgage brokers',
    lede: 'For the paperwork outside your LOS: borrower authorizations, letters of explanation, gift letters, and broker agreements, signed from the borrower’s phone.',
    docs: ['Borrower authorization and consent forms', 'Letters of explanation', 'Gift letters (donor and borrower)', 'Broker and borrower fee agreements', 'Intent to proceed acknowledgments', 'Referral partner and vendor agreements'],
    why: '<p>Your loan origination system handles disclosures and closing packages. Plenty of other documents still need a signature mid-file, and they slow the file down when they arrive as phone photos. Send them as a PDF with signature and date fields and get back a flattened copy with an audit certificate for the file.</p><p>Gift letters need the donor and the borrower: add both as signers, in order. Save your standard letters as templates.</p>',
    caution: '<p>The ESIGN Act lets lenders use electronic records and signatures, but disclosures that the law requires in writing to consumers need the borrower’s prior consent to electronic delivery under ESIGN’s consumer-consent rules. Each signer here checks an on-screen consent to do business electronically before signing. Promissory notes, security instruments, and closing packages usually go through your lender’s or settlement agent’s eClosing system, and investor guidelines decide what they accept. Don’t upload documents your company policy keeps inside the LOS.</p>',
    faqs: [['Can a gift letter be e-signed?', 'Usually yes, but check your investor and lender guidelines. Add the donor and borrower as signers so both signatures carry timestamps on the certificate page.'], ['Is this a replacement for my LOS e-disclosures?', 'No. Use your LOS for regulated disclosures and closings. This is for the side documents.']],
    moreFaqs: [['Is borrower data secure?', 'Files are encrypted in transit and at rest, and signing links are unique to each signer. See our <a href="/security">security page</a> for details.']]
  })
]

export const BADGE_PAGE = {
  path: '/embed-badge', eyebrow: 'For customers', crumb: 'Badge', robots: 'noindex,follow',
  title: 'Add an “E-signatures by Easy Digital Signatures” Badge to Your Site',
  description: 'Copy a small badge for your website or email footer to show clients how you collect signatures.',
  h1: 'Show clients how you collect signatures',
  lede: 'If you send contracts with Easy Digital Signatures, you can add this small badge to your website, booking page, or email footer. It’s optional.',
  jsonld: [],
  body: [
    card('<p><img src="/badge.svg" width="210" height="36" alt="E-signatures by Easy Digital Signatures"></p><h2>Copy this HTML</h2><pre style="white-space:pre-wrap;word-break:break-all;background:#F1F5F9;padding:12px;border-radius:8px;font-size:13px">&lt;a href="https://easydigitalsignatures.com/?utm_source=badge" title="E-signatures by Easy Digital Signatures"&gt;&lt;img src="https://easydigitalsignatures.com/badge.svg" width="210" height="36" alt="E-signatures by Easy Digital Signatures"&gt;&lt;/a&gt;</pre><p>Paste it into your site’s HTML or a custom-code block. In an email signature, use the image and link only.</p>')
  ].join('\n'),
  faqs: []
}
