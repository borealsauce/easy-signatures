import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, LEGAL_NOTE } from './shared-blocks.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`

function templatePage({ path, title, description, crumb, h1, lede, file, covers, who, related }) {
  return {
    path, title, description, crumb, eyebrow: 'Free template', h1, lede,
    lastmod: '2026-12-30',
    jsonld: [APP_LD],
    body: [
      card(`<h2>What this template covers</h2>${checklist(covers)}
<p>${who}</p>
<p><a class="s-btn" href="/templates/${file}" download data-cta="template-download">Download the PDF</a>
<a class="s-btn" href="/#/signup" data-cta="template-send">Send for signature</a></p>
<p>Download is free and needs no account. Sending it to someone else uses one document credit. The first document is free.</p>`),
      card(`<h2>How to send it for signature</h2>
<ol class="steps"><li>Download the PDF and fill in the blanks, or upload it and add text fields.</li><li>Place a signature and date for each person who must sign.</li><li>Send. Each signer gets an email link and signs on a phone or computer. Everyone gets the signed PDF and an audit certificate.</li></ol>
${PRICING_BLOCK}`),
      card(`<h2>Related</h2><p>${related}</p>
<p>This is a general template, not legal advice and not a state form. Have a qualified professional review it before you rely on it.</p>${LEGAL_NOTE}`)
    ].join('\n'),
    faqs: [
      ['Is this template free?', 'Yes. You can download the PDF with no account and no watermark.'],
      ['Can I send this template for signature?', 'Yes. Upload the filled PDF, place the signature fields, and send it. The first document is free.'],
      ['Do signers need an account?', 'No. Each signer opens the email link and signs in the browser.']
    ]
  }
}

export const TEMPLATE_PAGES = [
  templatePage({
    path: '/rental-agreement-template',
    title: 'Free Rental Agreement Template (PDF) to Download or E-Sign',
    description: 'Free residential rental agreement template. Download the PDF, fill in rent, deposit, and term, then send it for signature. First document free.',
    crumb: 'Rental agreement', h1: 'Free rental agreement template',
    lede: 'A blank residential rental agreement you can download, fill in, and send to the tenant for signature.',
    file: 'residential-rental-agreement.pdf',
    covers: ['Landlord and tenant names, and the property address', 'Start date, rent, due day, and security deposit', 'Occupants, pets, and utilities', 'Notice to end the tenancy', 'Signature lines for the landlord and the tenant'],
    who: 'Use your state lease form when the law requires one. This shell is a starting point for a simple rental, not a substitute for a required form.',
    related: '<a href="/free-templates">All free templates</a>, <a href="/landlord-e-signature">landlord e-signature</a>, <a href="/leases">leases</a>, and <a href="/free-e-signature-for-landlords">free e-signature for landlords</a>.'
  }),
  templatePage({
    path: '/nda-template',
    title: 'Free NDA Template (PDF) to Download or Send for Signature',
    description: 'Free mutual NDA template. Download the PDF, fill in the parties and the purpose, then send it for signature.',
    crumb: 'NDA template', h1: 'Free NDA template',
    lede: 'A mutual non-disclosure agreement you can download and send before you share confidential information.',
    file: 'mutual-nda.pdf',
    covers: ['Both parties and the effective date', 'The purpose of sharing information', 'What stays confidential', 'Signature lines for both parties'],
    who: 'Use this when both sides will share private information. If only one side is disclosing, have the wording reviewed before you rely on it.',
    related: '<a href="/free-templates">All free templates</a>, <a href="/nda">NDA e-signature</a>, and <a href="/sign-nda-online">sign an NDA online</a>.'
  }),
  templatePage({
    path: '/invoice-template',
    title: 'Free Invoice Approval Template (PDF) to Download or E-Sign',
    description: 'Free invoice approval template. Download the PDF, record that the work was accepted, and send it for signature before payment.',
    crumb: 'Invoice template', h1: 'Free invoice approval template',
    lede: 'A short form for the person who must approve an invoice before it is paid.',
    file: 'invoice-approval-form.pdf',
    covers: ['The invoice, the work, and the amount', 'Whether the work was accepted', 'Any adjustment before payment', 'The approver’s signature and date'],
    who: 'This is an approval form, not a tax invoice. Attach the invoice itself when you send it.',
    related: '<a href="/free-templates">All free templates</a>, <a href="/invoice-e-signature">invoice e-signature</a>, and <a href="/e-signature-for-small-business">small business e-signature</a>.'
  }),
  templatePage({
    path: '/independent-contractor-agreement-template',
    title: 'Free Independent Contractor Agreement Template (PDF)',
    description: 'Free independent contractor agreement template. Download the PDF, fill in the work and payment, and send it for signature.',
    crumb: 'Contractor agreement', h1: 'Free independent contractor agreement template',
    lede: 'A shell for the work, the payment, and the independent status of a contractor.',
    file: 'independent-contractor-agreement-shell.pdf',
    covers: ['The work and the payment', 'Independent contractor status', 'Who owns the work product', 'Signature lines for both parties'],
    who: 'Worker classification depends on the facts and the state. Have the agreement reviewed if the engagement is ongoing or the role looks like employment.',
    related: '<a href="/free-templates">All free templates</a>, <a href="/contractor-agreement-e-signature">contractor agreement e-signature</a>, and <a href="/free-e-signature-for-contractors">free e-signature for contractors</a>.'
  }),
  templatePage({
    path: '/photo-release-template',
    title: 'Free Photo Release Template (PDF) to Download or E-Sign',
    description: 'Free photo and model release template. Download the PDF, mark the allowed uses, and send it for signature before you publish the photos.',
    crumb: 'Photo release', h1: 'Free photo release template',
    lede: 'A photo and model release you can download and send before a session or before you publish.',
    file: 'photo-release-form.pdf',
    covers: ['Permission to use the photos', 'Checkboxes for the allowed uses', 'A section for a minor', 'Signature and date'],
    who: 'Get the release signed before you publish or deliver the photos for a use the subject has not agreed to.',
    related: '<a href="/free-templates">All free templates</a>, <a href="/e-signature-for-photographers">e-signature for photographers</a>, and <a href="/free-e-signature-for-photographers">free e-signature for photographers</a>.'
  }),
  templatePage({
    path: '/bill-of-sale-template',
    title: 'Free Bill of Sale Template (PDF) to Download or E-Sign',
    description: 'Free bill of sale template. Download the PDF, fill in the item, price, and parties, and send it for signature.',
    crumb: 'Bill of sale', h1: 'Free bill of sale template',
    lede: 'A bill of sale for a private sale, including a vehicle or another item sold as-is.',
    file: 'bill-of-sale.pdf',
    covers: ['Buyer and seller', 'The item or vehicle details', 'The price and as-is terms', 'Signature lines for buyer and seller'],
    who: 'A vehicle sale may also need a title transfer and a state form. Use those with this bill of sale when the state requires them.',
    related: '<a href="/free-templates">All free templates</a>, <a href="/bill-of-sale-e-signature">bill of sale e-signature</a>, and <a href="/sign-pdf-online">sign a PDF</a>.'
  })
]
