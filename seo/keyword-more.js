import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

const card = (inner, cls = '') => `<section class="card ${cls}"><div class="prose">${inner}</div></section>`

function keywordPage({ path, title, description, crumb, eyebrow = 'Guide', h1, lede, body, faqs }) {
  return {
    path, title, description, crumb, eyebrow, h1, lede,
    jsonld: [APP_LD],
    body: body.join('\n'),
    faqs: [
      ...faqs,
      ['Do signers need an account?', 'No. Each person gets a secure link by email and signs in a browser on a phone, tablet, or computer.'],
      ['Is there a free option?', 'Yes. Your first document is free after you verify your email. After that you pay per document: $1 each, 10 for $5, or 50 for $10.']
    ]
  }
}

export const KEYWORD_PAGES = [
  keywordPage({
    path: '/sign-google-doc',
    title: 'Sign a Google Doc: Add a Signature or Send for E-Sign',
    description: 'Sign a Google Doc by exporting a PDF or inserting a transparent signature PNG. To get someone else to sign, send the file for e-signature. First document free.',
    crumb: 'Sign a Google Doc',
    h1: 'How to sign a Google Doc',
    lede: 'Google Docs doesn’t include a full e-signature workflow. You can add your own signature as an image, or export a PDF and send it for a proper electronic signature with an audit trail.',
    body: [
      card(`<h2>Three ways to sign a Google Doc</h2>
<p>Pick the path that matches what you need. Pasting an image is fine for informal paperwork you sign yourself. When someone else has to sign, or you want a record of who signed and when, export a PDF and send it for e-signature.</p>
${checklist([
  '<b>Sign it yourself in the browser.</b> Download the Doc as a PDF, then use our <a href="/sign-pdf-online">free Sign PDF tool</a>. Your file stays on your device. No account.',
  '<b>Insert a signature image into the Doc.</b> Make a transparent PNG with our <a href="/transparent-signature-png">signature PNG maker</a>, then use Insert → Image in Google Docs. This is convenient, but a pasted image is weak proof of who added it.',
  '<b>Get someone else to sign.</b> Download the Doc as a PDF (File → Download → PDF document), upload it to <a href="/#/signup" data-cta="gdoc-signup">Easy Digital Signatures</a>, place signature fields, and email a secure link. Your first document is free.'
])}`),
      card(`<h2>Export a Google Doc as a PDF</h2>
<ol class="steps">
<li>Open the document in Google Docs.</li>
<li>Choose <b>File → Download → PDF document</b>.</li>
<li>To sign it yourself, open the PDF in the <a href="/sign-pdf-online">free PDF signer</a> and add your signature, initials, or date.</li>
<li>To send it to a client, tenant, or colleague, upload the PDF, place fields for each signer, and send the link. They sign in any browser, with no account.</li>
</ol>
<p>A longer walkthrough lives in our <a href="/blog/how-to-sign-a-google-doc">guide to signing a Google Doc</a>. If the file started in Word, see <a href="/sign-word-document-online">how to sign a Word document online</a>.</p>`),
      card(`<h2>When a signature image isn’t enough</h2>
<p>An image dropped into a Google Doc can be copied, moved, or placed by anyone with edit access. An e-signature request emails a unique link, records consent, and returns a flattened PDF plus a certificate with timestamps, IP addresses, and SHA-256 fingerprints.</p>
<p>Related: <a href="/send-document-for-signature">send a document for signature</a> · <a href="/get-document-signed-by-email">get a document signed by email</a> · <a href="/signature-generator">signature generator</a>.</p>`),
      card(`<h2>Pricing when you send for signature</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can I collect a legally binding signature inside Google Docs?', 'US law generally treats electronic signatures like handwritten ones when the signer intends to sign, with some exceptions. A typed name or pasted image in a Doc may count, but it gives little evidence of who added it. A dedicated e-signature service with an audit trail is stronger evidence. This isn’t legal advice.'],
      ['Do I need a Google Workspace add-on?', 'No. Export the Doc as a PDF and sign or send it with the tools on this site. Nothing has to be installed in Google Docs.'],
      ['Will the signed file still be a Google Doc?', 'No. The finished copy is a flattened PDF, which everyone can open in a browser, Preview, or Acrobat Reader. Keep the original Doc if you still need to edit it.']
    ]
  }),
  keywordPage({
    path: '/e-signature-for-freelancers',
    title: 'E-Signatures for Freelancers: Pay Per Document',
    description: 'Send freelance contracts, invoices, and NDAs for e-signature without a monthly plan. First document free, then $1, or 20¢ each in a 50-pack.',
    crumb: 'Freelancers',
    eyebrow: 'Use case',
    h1: 'E-signatures for freelancers, without a monthly plan',
    lede: 'Get contracts, estimates, and NDAs signed when the work comes in. Pay per document, and skip the subscription in quiet months.',
    body: [
      card(`<h2>Documents freelancers often send</h2>
${checklist(['Statements of work and engagement letters', 'Freelance or independent contractor agreements', 'Estimates, quotes, and invoices that need a signature', 'NDAs before a kickoff or portfolio review', 'Change orders and project addenda', 'Completion or handover sign-offs'])}
<p class="src">Upload your own documents. We don’t provide legal forms.</p>`),
      card(`<h2>Why pay-per-document fits freelance work</h2>
<p>Many months you might send one or two agreements. A busy month might bring a handful. A subscription billed every month charges you for the quiet ones too. With Easy Digital Signatures you buy credits when you actually send: your first document is free, then $1 each, or 20¢ each in a 50-pack.</p>
<p>Your client signs on a phone in the browser. They don’t create an account, and you both get the same flattened PDF plus an audit certificate.</p>
${HOW_IT_WORKS}`),
      card(`<h2>Related guides</h2>
<p><a href="/consulting-agreement-e-signature">Consulting agreements</a> · <a href="/contractor-agreement-e-signature">contractor agreements</a> · <a href="/invoice-e-signature">sign an invoice</a> · <a href="/nda">NDAs</a> · <a href="/e-signature-for-small-business">small business e-signatures</a>.</p>`),
      card(`<h2>Know the rules</h2>
<p>Freelance and contractor agreements are usually good candidates for e-signature in the US, but the right form still depends on the work, the state, and tax status. This isn’t legal advice, and we don’t provide templates.</p>${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can my client countersign after I do?', 'Yes. Turn on signing order and put yourself last, or send it to them first and sign when it comes back.'],
      ['What if I only send a few contracts a year?', 'Buy credits only when you need them. A 10-pack is $5 and doesn’t expire on a monthly reset. There’s no subscription to cancel.']
    ]
  }),
  keywordPage({
    path: '/e-signature-for-small-business',
    title: 'E-Signatures for Small Business: No Subscription',
    description: 'Get contracts, estimates, and vendor agreements signed without a seat-based e-signature plan. First document free, then pay per document.',
    crumb: 'Small business',
    eyebrow: 'Use case',
    h1: 'E-signatures for small businesses that don’t want a seat plan',
    lede: 'Send the PDFs you already use — estimates, vendor agreements, new-hire forms — and pay only when you send. First document free, then $1 or less.',
    body: [
      card(`<h2>Everyday documents</h2>
${checklist(['Estimates, quotes, and sales contracts', 'Vendor, supplier, and service agreements', 'NDAs and confidentiality forms', 'New-hire and contractor paperwork', 'Work orders, change orders, and completions', 'Permission slips, waivers, and intake forms'])}
<p class="src">Upload your own PDFs or Word files. We don’t provide legal forms.</p>`),
      card(`<h2>Why small teams outgrow “free” subscription caps</h2>
<p>A free plan that allows a few envelopes a month can work until a busy week blows through the cap. Seat-based plans then charge every user, every month, whether you send or not. Easy Digital Signatures is built for uneven volume: one credit covers one document, however many people sign it, and unused pack credits wait until you need them.</p>
${HOW_IT_WORKS}`),
      card(`<h2>When a larger platform may fit better</h2>
<p>If you need Salesforce or HubSpot integrations, single sign-on, SMS delivery, or ID verification, a suite such as <a href="/docusign-alternative">DocuSign</a>, <a href="/adobe-sign-alternative">Adobe Acrobat Sign</a>, or <a href="/zoho-sign-alternative">Zoho Sign</a> may be the better choice. If you mostly need signed PDFs and a clean audit trail, pay-per-document is usually enough.</p>
<p>Also see <a href="/e-signature-for-freelancers">e-signatures for freelancers</a>, <a href="/hr-onboarding">HR onboarding</a>, and <a href="/e-signature-pricing">pricing</a>.</p>`),
      card(`<h2>Know the rules</h2>
<p>In the US, the ESIGN Act and state UETA laws generally give electronic signatures the same legal effect as handwritten ones, with exceptions such as wills and certain court and family-law documents. Some industries have extra rules. This isn’t legal advice.</p>${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can several people in my company send documents?', 'Each sender uses their own account. Credits are bought on that account. If you need shared seats, admin roles, and a company-wide template library, a team plan from a larger provider may fit better.'],
      ['Do you integrate with QuickBooks or a CRM?', 'No. Upload a PDF and email the signing link. If you need signing inside your CRM or accounting tool, compare that in our <a href="/docusign-alternative">DocuSign</a> and <a href="/pandadoc-alternative">PandaDoc</a> alternative pages.']
    ]
  }),
  keywordPage({
    path: '/invoice-e-signature',
    title: 'Sign an Invoice Electronically | Easy Digital Signatures',
    description: 'Send invoice or estimate PDFs for e-signature. Clients sign in any browser, no account needed. First document free, then $1 or less. No subscription.',
    crumb: 'Invoices',
    eyebrow: 'Use case',
    h1: 'Get an invoice or estimate signed electronically',
    lede: 'Upload the invoice or quote you already created, place a signature field, and email a link. Your client signs on their phone. You get the signed PDF back.',
    body: [
      card(`<h2>What this is for</h2>
<p>Some clients want a signed estimate before you start, or a signed invoice as an acknowledgment. Easy Digital Signatures doesn’t create invoices, collect card payments, or connect to accounting software. It gets a signature on the PDF you already have.</p>
${checklist(['Signed estimates and quotes before work begins', 'Invoice acknowledgments and payment-term confirmations', 'Change orders that adjust a previous quote', 'Statements of work attached to a price'])}
<p class="src">Export your invoice from whatever you already use (Word, Google Docs, QuickBooks, a spreadsheet), then upload the PDF. We don’t provide invoice templates.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
<p>One credit covers the document, even if you and the client both sign. For a signature image you can drop into an invoice template, use the <a href="/transparent-signature-png">transparent signature PNG maker</a> — that’s for your own paperwork, not a substitute for a client’s e-signature.</p>`),
      card(`<h2>Related</h2>
<p><a href="/e-signature-for-freelancers">Freelancers</a> · <a href="/consulting-agreement-e-signature">consulting agreements</a> · <a href="/e-signature-for-small-business">small business</a> · <a href="/sign-word-document-online">sign a Word file</a>.</p>`),
      card(`<h2>Know the rules</h2>
<p>A signed invoice is not the same thing as getting paid, and invoice rules vary by place and industry. This isn’t legal or tax advice.</p>${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can clients pay the invoice through Easy Digital Signatures?', 'No. We don’t process invoice payments. They sign the document, and you collect payment the way you already do.'],
      ['Can I reuse the same invoice layout?', 'Yes. Save a template with the signature field already placed, then swap in each new PDF or use the same layout for estimates.']
    ]
  }),
  keywordPage({
    path: '/rental-application-e-signature',
    title: 'E-Sign Rental Applications and Tenant Forms',
    description: 'Send rental applications, lease addenda, and move-in forms for e-signature. Pay per document, no subscription. First document free.',
    crumb: 'Rental applications',
    eyebrow: 'Use case',
    h1: 'E-sign rental applications and tenant forms',
    lede: 'Email a rental application, addendum, or move-in form and let applicants sign on their phone. Pay per document, with no monthly e-signature plan.',
    body: [
      card(`<h2>Documents landlords and property managers send</h2>
${checklist(['Rental and lease applications', 'Lease addenda and pet, parking, or roommate riders', 'Move-in and move-out condition reports', 'Lead-paint, smoke-alarm, and other disclosure acknowledgments', 'Tenant notices that can be signed electronically where the law allows'])}
<p>For the lease itself, see <a href="/leases">e-signatures for leases and rentals</a> and our <a href="/real-estate">real estate</a> page. Upload your own forms; we don’t provide them.</p>`),
      card(`<h2>How applicants sign</h2>
${HOW_IT_WORKS}
<p>You can set a signing order if more than one applicant, a guarantor, or you as the landlord also need to sign. Automatic reminders follow up if someone stalls.</p>`),
      card(`<h2>Know the rules</h2>
<p>Housing, fair-housing, and landlord-tenant rules differ by state and city, and some notices still have to be delivered in a specific way. E-signature laws also have exceptions. Check local requirements, and don’t treat this page as legal advice.</p>${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can I send the same application to many applicants?', 'Yes. Use <a href="/bulk-send-documents-for-signature">bulk send</a> for the same form, or save it as a <a href="/e-signature-templates">template</a> and send it one at a time. Each copy uses one credit.'],
      ['Do applicants have to create an account?', 'No. They open the link and sign in the browser.']
    ]
  }),
  keywordPage({
    path: '/offer-letter-e-signature',
    title: 'E-Sign Job Offer Letters and New-Hire Paperwork',
    description: 'Send offer letters and new-hire documents for e-signature. Candidates sign on any phone, no account needed. First document free, then pay per document.',
    crumb: 'Offer letters',
    eyebrow: 'Use case',
    h1: 'E-sign job offer letters and new-hire paperwork',
    lede: 'Send the offer letter as a PDF, place a signature field, and email a secure link. The candidate signs on their phone. Your first document is free.',
    body: [
      card(`<h2>What teams usually send</h2>
${checklist(['Offer letters and compensation confirmations', 'New-hire packets and policy acknowledgments', 'Confidentiality and invention-assignment agreements', 'Employee handbooks that require a signed receipt', 'Contractor offer letters (for a contractor agreement, see <a href="/contractor-agreement-e-signature">contractor agreements</a>)'])}
<p>For a broader onboarding set, see <a href="/hr-onboarding">e-signatures for HR onboarding</a>. Upload your own letters; we don’t provide employment forms.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
<p>If both the candidate and a hiring manager need to sign, add both as signers and choose a signing order. Everyone receives the finished PDF and the audit certificate.</p>`),
      card(`<h2>Know the rules</h2>
<p>Employment, wage, and offer-letter rules vary by state and country. Some documents may have extra requirements. This isn’t legal advice, and an e-signature doesn’t replace a lawyer’s review of your offer letter.</p>${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can I send several offer letters from one template?', 'Yes. Save the field layout as a template, then send a copy to each candidate. Each send uses one credit.'],
      ['Is this an HR information system?', 'No. It’s only for getting documents signed. You keep your own records, payroll, and ATS.']
    ]
  }),
  keywordPage({
    path: '/e-signature-for-nonprofits',
    title: 'E-Signatures for Nonprofits: Pay Only When You Send',
    description: 'Get volunteer waivers, grant paperwork, and board documents signed without a monthly e-signature plan. First document free, then pay per document.',
    crumb: 'Nonprofits',
    eyebrow: 'Use case',
    h1: 'E-signatures for nonprofits, without a monthly plan',
    lede: 'Volunteer season and grant deadlines come in bursts. Buy document credits when you need them, and skip a year-round e-signature subscription.',
    body: [
      card(`<h2>Documents nonprofits often need signed</h2>
${checklist(['Volunteer waivers and photo-release forms', 'Board consents, minutes acknowledgments, and conflict-of-interest forms', 'Grant agreements and partner MOUs', 'Donor or sponsorship agreements', 'Contractor and vendor agreements', 'Event permission slips and liability waivers'])}
<p>See also <a href="/waiver-e-signature">waivers and consent forms</a>. Upload your own documents; we don’t provide legal or grant forms.</p>`),
      card(`<h2>Why credits can fit nonprofit calendars</h2>
<p>A gala, a volunteer day, or a grant cycle can mean many signatures in one week and few the rest of the year. A monthly plan charges through the quiet stretches. Easy Digital Signatures lets you buy a 10-pack or 50-pack and use the credits when events pick up. One credit covers one document, no matter how many signers it has.</p>
${HOW_IT_WORKS}`),
      card(`<h2>What we don’t offer</h2>
<p>We don’t have a dedicated nonprofit discount program, and we don’t claim special charity certifications. Some larger vendors advertise nonprofit pricing; if you send high volume all year and need those programs, compare their official pages. For occasional sending, list prices on our <a href="/e-signature-pricing">pricing page</a> are often lower than a subscription.</p>`),
      card(`<h2>Know the rules</h2>
<p>Nonprofit, fundraising, and waiver rules differ by state. Some organizations also have board or funder requirements for how documents are signed and stored. This isn’t legal advice.</p>${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Do you offer a nonprofit discount?', 'No. Pricing is the same for every account: first document free, then $1, 10 for $5, or 50 for $10. There is no monthly fee.'],
      ['Can volunteers sign on a shared tablet at an event?', 'Yes. Use in-person signing on your device, or email each volunteer a link in advance.']
    ]
  }),
  keywordPage({
    path: '/consulting-agreement-e-signature',
    title: 'E-Sign Consulting Agreements | Pay Per Document',
    description: 'Send consulting or advisory agreements for e-signature. Clients sign in any browser, no account needed. First document free, then $1 or less.',
    crumb: 'Consulting agreements',
    eyebrow: 'Use case',
    h1: 'E-sign consulting agreements',
    lede: 'Upload your consulting agreement or statement of work, place the fields, and email a signing link. Your client signs in the browser. First document free.',
    body: [
      card(`<h2>What people send</h2>
${checklist(['Consulting and advisory agreements', 'Statements of work and project exhibits', 'Retainers and engagement letters', 'Confidentiality addenda', 'Change orders and renewal amendments'])}
<p>Independent contractor agreements have their own page: <a href="/contractor-agreement-e-signature">e-sign contractor agreements</a>. Freelancers may also want <a href="/e-signature-for-freelancers">e-signatures for freelancers</a>. Upload your own contract; we don’t provide templates.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
<p>Set a signing order if the client signs first and you countersign, or the other way around. When everyone has signed, each party gets the flattened PDF and the audit certificate.</p>`),
      card(`<h2>Know the rules</h2>
<p>Consulting agreements can raise tax, employment-classification, and professional-licensing issues depending on the work and the state. This isn’t legal advice.</p>${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can I attach a statement of work to the main agreement?', 'Upload one combined PDF, or send the SOW as a second document. Each document you send uses one credit.'],
      ['Can the client sign on a phone?', 'Yes. The signing link opens in a mobile browser. No app and no account.']
    ]
  })
]
