import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'
import { RE_TEMPLATE_LIST } from './re-template-list.js'

// Real estate agent niche (2026-12-14). DocuSign prices read on ecom.docusign.com/plans-and-pricing/esignature on RE_CHECKED.
const RE_CHECKED = 'December 14, 2026'
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const wide = inner => '<section class="card">' + inner + '</section>'
const tbl = (head, rows) => '<div class="tbl-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r, i) => '<tr' + (i === 0 ? ' class="us"' : '') + '>' + r.map((c, j) => '<td>' + (i === 0 && j === 0 ? '<b>' + c + '</b>' : c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'
const DS_SRC = '<p class="src">DocuSign prices read on <a href="https://ecom.docusign.com/plans-and-pricing/esignature" rel="nofollow noopener" target="_blank">DocuSign’s eSignature pricing page</a> on ' + RE_CHECKED + ' (annual plans, billed monthly). DocuSign also sells real-estate editions; check its site for those. Trademarks belong to their owners; we’re not affiliated.</p>'
const BROKER = card('<h2>Built by a broker</h2><p>Easy Digital Signatures was built by a licensed real estate broker who got tired of paying a monthly e-signature bill in slow months. It does the parts agents actually use: upload the form your brokerage gives you, drop signature, initials, and date fields, and text or email each client a link they can sign on their phone.</p>')
const TEMPLATES = card('<h2>Free blank templates for agents</h2><p>General shells you can download, fill in, and send for signature. They are <b>not</b> state or association forms (use your board’s official forms for those) and they are not legal advice. Check your state rules and your brokerage, and have a professional review before use.</p><ul>' + RE_TEMPLATE_LIST.map(t => '<li><a href="/templates/' + t.file + '" download data-cta="re-template">' + t.title + ' (PDF)</a>: ' + t.blurb + '</li>').join('') + '</ul><p>State guides: <a href="/california-real-estate-e-signature">California</a>, <a href="/texas-real-estate-e-signature">Texas</a>, <a href="/florida-real-estate-e-signature">Florida</a>, <a href="/arizona-real-estate-e-signature">Arizona</a>, <a href="/georgia-real-estate-e-signature">Georgia</a>, <a href="/north-carolina-real-estate-e-signature">North Carolina</a>, <a href="/colorado-real-estate-e-signature">Colorado</a>, <a href="/washington-real-estate-e-signature">Washington</a>, <a href="/nevada-real-estate-e-signature">Nevada</a>, <a href="/tennessee-real-estate-e-signature">Tennessee</a>.</p><p><a href="/real-estate-templates">See all real estate templates →</a></p>')
const COST = wide('<h2>A year of e-signatures: DocuSign vs. pay per document</h2>' + tbl(['Plan', 'Price', 'Sending limit'], [
  ['Easy Digital Signatures', 'First document free, then $1 each, 10 for $5, or 50 for $10', 'No cap, no seats, no monthly reset'],
  ['DocuSign Personal', '$11/month on an annual plan ($132/year)', '5 envelopes a month'],
  ['DocuSign Standard', '$30/user/month on an annual plan ($360/year)', '100 envelopes per user per year'],
  ['DocuSign Business Pro', '$45/user/month on an annual plan ($540/year)', '100 envelopes per user per year']
]) + '<p>An agent sending 100 documents a year pays $20 with two 50-packs, or less after the free first document. Try your own numbers in the <a href="/esignature-cost-calculator">e-signature cost calculator</a>.</p>' + DS_SRC)
const RE_FAQ = [
  ['Can I use my state association or board forms?', 'Yes, if your membership allows it: upload the PDF you’re licensed to use and add fields. We don’t provide or copy association forms.'],
  ['Do clients need an account or an app?', 'No. Each client gets a secure link and signs in the browser on a phone, tablet, or computer.'],
  ['Is an e-signature valid on real estate documents?', 'US federal ESIGN and state UETA laws generally allow e-signatures on real estate contracts, but some documents (for example certain recorded or notarized documents) have extra rules. Check your state and brokerage. This isn’t legal advice.'],
  ['What does it cost?', 'Your first document is free after you verify your email. Then $1 each, 10 for $5, or 50 for $10. One document uses one credit no matter how many people sign it.']
]

export const RE_PAGES = [
  {
    path: '/real-estate-agents',
    title: 'E-Signatures for Real Estate Agents: $1 per Document, No Plan',
    description: 'E-sign listing agreements, offers, addenda, and disclosures for $1, or 20¢ each in a 50-pack. No monthly plan. Built by a licensed broker. First document free.',
    eyebrow: 'For real estate agents', crumb: 'Real estate agents',
    h1: 'E-signatures for real estate agents, without the monthly bill',
    lede: 'Get listing agreements, offers, addenda, and disclosures signed from your phone. Pay per document: $1, or 20¢ each in a 50-pack. Your first one is free.',
    jsonld: [APP_LD],
    body: [
      card('<h2>What agents send for signature</h2>' + checklist(['Listing agreements and extensions', 'Purchase offers, counteroffers, and addenda', 'Seller disclosures and buyer acknowledgments', 'Buyer representation agreements', 'Lease agreements and rental applications', 'Commission and referral agreements']) + '<p>Upload the PDF your brokerage or board provides. Signing order puts buyers first and sellers second, or you can send to everyone at once.</p>'),
      BROKER,
      COST,
      TEMPLATES,
      card('<h2>How it works</h2>' + HOW_IT_WORKS + '<p>Need to sign something yourself right now? Use the <a href="/sign-pdf-online">free PDF signer</a>; no account, and the file never leaves your phone.</p>'),
      card('<h2>Pricing</h2>' + PRICING_BLOCK + '<p>Related: <a href="/docusign-alternative-for-realtors">DocuSign alternative for realtors</a> · <a href="/real-estate">real estate e-signatures</a> · <a href="/leases">leases</a> · <a href="/multiple-signatures-on-pdf">multiple signers</a>.</p>' + LEGAL_NOTE)
    ].join('\n'),
    faqs: RE_FAQ
  },
  {
    path: '/docusign-alternative-for-realtors',
    title: 'DocuSign Alternative for Realtors: Pay $1 per Document',
    description: 'A DocuSign alternative for realtors who don’t want a monthly plan. E-sign offers and disclosures for $1, or 20¢ each in a 50-pack. First document free.',
    eyebrow: 'DocuSign alternative for realtors', crumb: 'DocuSign alternative for realtors',
    h1: 'A DocuSign alternative for realtors',
    lede: 'Most agents send in bursts: three offers one week, nothing the next month. Paying per document fits that better than an annual plan with an envelope allowance.',
    jsonld: [APP_LD],
    body: [
      COST,
      card('<h2>When DocuSign is the better fit</h2>' + checklist(['Your brokerage already pays for DocuSign or a transaction-management suite that includes it.', 'You need integrations with a specific transaction platform or MLS forms library.', 'You need notary, ID verification, or payment collection inside the signing flow.']) + '<h3>When pay-per-document fits better</h3>' + checklist(['You pay for your own tools and want to stop paying in slow months.', 'You want clients to sign on their phone with no account.', 'You want a sealed PDF plus an audit certificate (timestamps, IP addresses, SHA-256 fingerprints) for your transaction file.'])),
      BROKER,
      TEMPLATES,
      card('<h2>Pricing</h2>' + PRICING_BLOCK + '<p>Compare more: <a href="/docusign-alternative">DocuSign alternative</a> · <a href="/free-docusign-alternative">free DocuSign alternatives</a> · <a href="/real-estate-agents">e-signatures for agents</a>.</p>')
    ].join('\n'),
    faqs: [['How much is DocuSign for a single agent?', 'DocuSign’s Personal plan was listed at $11/month on an annual plan ($132/year) with 5 envelopes a month when we checked on December 14, 2026. Standard was $30/user/month on an annual plan with 100 envelopes per user per year.'], ...RE_FAQ]
  },
  {
    path: '/real-estate-templates',
    title: 'Free Real Estate Templates to E-Sign: Disclosures, Addenda',
    description: 'Free blank real estate and rental templates: disclosure acknowledgment, listing shell, offer addendum, lease renewal, pet addendum. Download or send to e-sign.',
    eyebrow: 'Free templates', crumb: 'Real estate templates',
    h1: 'Free real estate templates you can e-sign',
    lede: 'General, blank shells for everyday agent paperwork. Download the PDF, fill it in, and send it for signature. These are not state association forms and not legal advice.',
    jsonld: [APP_LD],
    body: [
      wide('<h2>Templates</h2>' + tbl(['Template', 'What it’s for', 'Download'], [['Use any of these', 'Upload the PDF, add fields, and send. First document free.', '<a href="/#/signup" data-cta="re-tpl-signup">Create a free account</a>'], ...RE_TEMPLATE_LIST.map(t => [t.title, t.blurb, '<a href="/templates/' + t.file + '" download data-cta="re-template">PDF</a>'])])),
      card('<h2>How to send a template for signature</h2><ol class="steps"><li>Download the template and fill in the blanks, or leave them for the signer.</li><li>Upload it to Easy Digital Signatures.</li><li>Drop signature, initials, and date fields for each party.</li><li>Send. Clients sign on their phone; you get a sealed PDF and an audit certificate.</li></ol><p>Just need to fill or sign it yourself? Use the <a href="/fill-pdf-online">free PDF filler</a> or the <a href="/sign-pdf-online">free PDF signer</a>.</p>'),
      card('<h2>Important</h2><p>These templates are general shells written for this site. They are not copies of any state Realtor association or board form, and they don’t replace the forms your state or brokerage requires. Laws and required disclosures differ by state. Have your broker or an attorney review before use.</p>' + LEGAL_NOTE),
      card('<h2>Pricing</h2>' + PRICING_BLOCK)
    ].join('\n'),
    faqs: [['Are these official state forms?', 'No. They are general templates and are not copied from any association or board. Use your state’s official forms where required.'], ['Can I edit them?', 'Yes. Fill in the blanks in any PDF tool, our free PDF filler, or write in the details before you send.'], ...RE_FAQ.slice(1)]
  }
]
