import { APP_LD, checklist, howToLd } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const send = (cta, label = 'Send your first document free') =>
  `<p><a class="s-btn" href="/#/signup" data-cta="${cta}">${label}</a></p>`

function page({ path, title, description, crumb, eyebrow, h1, lede, body, faqs, howTo }) {
  return {
    path, title, description, crumb, eyebrow, h1, lede,
    lastmod: '2026-12-30',
    jsonld: howTo ? [howToLd(howTo), APP_LD] : [APP_LD],
    body: body.join('\n'),
    faqs
  }
}

function audience({ path, who, title, description, crumb, h1, lede, docs, extra, related, faqs, cta }) {
  return page({
    path, title, description, crumb, eyebrow: 'Use case', h1, lede,
    body: [
      card(`<h2>Documents ${who} send most often</h2>
${checklist(docs)}
<p>${extra}</p>`),
      card(`<h2>How to send one for signature</h2>${HOW_IT_WORKS}
<p>The other person opens the email link and signs on a phone or computer. They do not need an account. When everyone has signed, each person gets the same PDF and an audit certificate.</p>
${send(cta)}`),
      card(`<h2>What the first document costs</h2>
${PRICING_BLOCK}
<p>One credit sends one document, however many people sign it. A month with no sends costs nothing.</p>`),
      card(`<h2>Related pages</h2><p>${related}</p>${LEGAL_NOTE}`)
    ],
    faqs
  })
}

function howto({ path, title, description, crumb, h1, lede, steps, detail, related, faqs, cta }) {
  return page({
    path, title, description, crumb, eyebrow: 'How to', h1, lede,
    howTo: { name: h1, path, steps },
    body: [
      card(`<h2>Steps</h2><ol class="steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol>`),
      card(`<h2>What to watch for</h2><p>${detail}</p>
<p>If you only need your own signature on a PDF, the <a href="/sign-pdf-online">free PDF signer</a> works in the browser with no account. If someone else must sign, send the file and they sign from the email link.</p>
${send(cta)}`),
      card(`<h2>Related guides</h2><p>${related}</p>${LEGAL_NOTE}`)
    ],
    faqs
  })
}

export const LONGTAIL_BATCH3 = [
  audience({
    path: '/free-e-signature-for-realtors', who: 'realtors',
    title: 'Free E-Signature for Realtors: Offers, Disclosures, and Addenda',
    description: 'Free e-signature for realtors. Send an offer, disclosure, or addendum from a phone, and keep the signed PDF with an audit certificate. First document free.',
    crumb: 'Realtors', h1: 'Free e-signature for realtors',
    lede: 'A buyer or seller should be able to sign from the car, not only from a printer. Send the PDF, collect the signature, and keep one signed copy for the file.',
    docs: ['Purchase offers and counteroffers', 'Seller disclosures and lead-based paint acknowledgments', 'Listing agreements and buyer-broker agreements', 'Inspection responses and repair addenda', 'Lease listings when you also handle rentals'],
    extra: 'Association and state forms still control the wording. Use the form your brokerage requires, then send that PDF for signature. See <a href="/real-estate-agents">e-signature for real estate agents</a> and <a href="/docusign-alternative-for-realtors">a DocuSign alternative for realtors</a>.',
    related: '<a href="/real-estate">Real estate e-signature</a>, <a href="/sign-pdf-on-iphone">sign a PDF on an iPhone</a>, and <a href="/free-templates">free templates</a>.',
    cta: 'realtors-free',
    faqs: [
      ['Can a client sign an offer on a phone?', 'Yes. The signer opens the email link, draws or types a signature, and submits. The signed PDF comes back with an audit certificate.'],
      ['Is the first document free for a realtor?', 'Yes. After you verify your email, the first document is free. Later documents are $1, 10 for $5, or 50 for $10.'],
      ['Do buyers need an account?', 'No. Buyers and sellers sign from the link. Only the person sending the document needs an account.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-landlords', who: 'landlords',
    title: 'Free E-Signature for Landlords: Leases, Renewals, and Notices',
    description: 'Free e-signature for landlords. Send a lease, renewal, or pet addendum and get it signed without printing. First document free, then pay per document.',
    crumb: 'Landlords', h1: 'Free e-signature for landlords',
    lede: 'A lease is not done until the tenant signs. Send the PDF, let the tenant sign on a phone, and keep the signed copy with the audit certificate.',
    docs: ['Residential leases and lease renewals', 'Pet addenda and roommate agreements', 'Move-in checklists and key receipts', 'Notices that need a tenant acknowledgment', 'Repair authorizations'],
    extra: 'Use your state lease form when one is required. A general template is a starting point, not a substitute for the required form. See <a href="/landlord-e-signature">landlord e-signature</a> and <a href="/leases">leases</a>.',
    related: '<a href="/sign-lease-on-iphone">sign a lease on an iPhone</a>, <a href="/roommate-agreement-e-signature">roommate agreements</a>, and <a href="/free-templates">free templates</a>.',
    cta: 'landlords-free',
    faqs: [
      ['Can a tenant sign a lease without printing it?', 'Yes. Send the lease PDF and the tenant signs from the email link on a phone or computer.'],
      ['Can more than one tenant sign the same lease?', 'Yes. Add each tenant as a signer. One document credit covers the lease, however many people sign it.'],
      ['Is the first lease free?', 'Yes. The first document you send is free after email verification.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-contractors', who: 'contractors',
    title: 'Free E-Signature for Contractors: Estimates, Change Orders, and Jobs',
    description: 'Free e-signature for contractors. Send an estimate, change order, or completion sign-off and get the customer signature before work continues.',
    crumb: 'Contractors', h1: 'Free e-signature for contractors',
    lede: 'A change order that is only discussed on site is hard to prove later. Send the PDF, get the customer signature, and keep the signed copy with the job file.',
    docs: ['Estimates and proposals', 'Change orders and extra-work authorizations', 'Subcontractor agreements', 'Completion and punch-list sign-offs', 'Lien waivers where your state uses them'],
    extra: 'Put the price, the scope change, and the date on the PDF before you send it. See <a href="/contractors">e-signature for contractors</a> and <a href="/change-order-e-signature">change orders</a>.',
    related: '<a href="/contractor-agreement-e-signature">contractor agreements</a>, <a href="/statement-of-work-e-signature">statements of work</a>, and <a href="/free-templates">the change order template</a>.',
    cta: 'contractors-free',
    faqs: [
      ['Can a customer sign a change order on site?', 'Yes. Send the change order and the customer can sign on a phone before the extra work starts.'],
      ['Does each signer cost extra?', 'No. One document credit covers the document, however many people sign it.'],
      ['Can I sign the estimate myself first?', 'Yes. You can sign, then send it, or set the order so the customer signs first.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-freelancers', who: 'freelancers',
    title: 'Free E-Signature for Freelancers: Proposals, SOWs, and NDAs',
    description: 'Free e-signature for freelancers. Send a proposal, statement of work, or NDA and get the client signature before you start. First document free.',
    crumb: 'Freelancers', h1: 'Free e-signature for freelancers',
    lede: 'Start the project from a signed scope, not from a verbal yes. Send the PDF and the client signs from the email link.',
    docs: ['Proposals and statements of work', 'Independent contractor agreements', 'NDAs before you see client files', 'Invoice approvals', 'Change requests when the scope grows'],
    extra: 'If the client sends their own contract, sign that PDF and return it, or ask them to send it through a signing link. See <a href="/e-signature-for-freelancers">e-signature for freelancers</a>.',
    related: '<a href="/statement-of-work-e-signature">statements of work</a>, <a href="/nda">NDAs</a>, and <a href="/invoice-e-signature">invoice approvals</a>.',
    cta: 'freelancers-free',
    faqs: [
      ['Should I get the statement of work signed before I start?', 'Yes. A signed statement of work records the scope, price, and timeline both sides agreed to.'],
      ['Can a client sign without creating an account?', 'Yes. The client opens the email link and signs in the browser.'],
      ['What does a freelancer pay after the free document?', 'One document is $1, 10 are $5, and 50 are $10. There is no monthly subscription.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-small-business', who: 'small businesses',
    title: 'Free E-Signature for Small Business: Contracts Without a Subscription',
    description: 'Free e-signature for a small business. Send vendor agreements, NDAs, and customer contracts and pay per document instead of a monthly plan.',
    crumb: 'Small business', h1: 'Free e-signature for small business',
    lede: 'Most small businesses do not send contracts every day. Pay when a document goes out, and skip a monthly seat you only use some weeks.',
    docs: ['Customer service agreements', 'Vendor and supplier agreements', 'NDAs', 'Offer letters and handbook acknowledgments', 'Purchase orders'],
    extra: 'Keep the signed PDF and the audit certificate with the invoice or the customer file. See <a href="/e-signature-for-small-business">e-signature for small business</a> and <a href="/pay-per-document-e-signature">pay-per-document pricing</a>.',
    related: '<a href="/vendor-agreement-e-signature">vendor agreements</a>, <a href="/sign-purchase-order">purchase orders</a>, and <a href="/e-signature-pricing">pricing</a>.',
    cta: 'smb-free',
    faqs: [
      ['Is there a monthly fee?', 'No. After the free first document, you buy document credits. A month with no sends costs nothing.'],
      ['Can several people sign one contract?', 'Yes. Add each signer. One credit covers that document.'],
      ['Do customers need an account?', 'No. They sign from the email link.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-nonprofits', who: 'nonprofits',
    title: 'Free E-Signature for Nonprofits: Volunteer Forms and Board Approvals',
    description: 'Free e-signature for nonprofits. Send volunteer agreements, board approvals, and grant forms without a monthly e-signature subscription.',
    crumb: 'Nonprofits', h1: 'Free e-signature for nonprofits',
    lede: 'Volunteers and board members should be able to sign from home. Send the PDF and keep the signed copy with the program file.',
    docs: ['Volunteer agreements and waivers', 'Board resolutions and meeting approvals', 'Grant and fiscal-sponsor forms', 'Photo releases for events', 'Vendor agreements for events'],
    extra: 'A waiver or a grant form may need your counsel’s wording. Send the form you already use. See <a href="/e-signature-for-nonprofits">e-signature for nonprofits</a> and <a href="/volunteer-agreement-e-signature">volunteer agreements</a>.',
    related: '<a href="/waiver-e-signature">waivers</a>, <a href="/free-templates">free templates</a>, and <a href="/e-signature-pricing">pricing</a>.',
    cta: 'nonprofits-free',
    faqs: [
      ['Can volunteers sign a waiver on a phone?', 'Yes. Send the waiver and each volunteer signs from the email link.'],
      ['Is there a nonprofit discount code?', 'Pricing is the same for every account: the first document is free, then $1, 10 for $5, or 50 for $10.'],
      ['Can the board sign one resolution?', 'Yes. Add each board member as a signer on the same document.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-hr', who: 'HR teams',
    title: 'Free E-Signature for HR: Offer Letters, Policies, and Onboarding',
    description: 'Free e-signature for HR. Send an offer letter, handbook acknowledgment, or onboarding form and keep the signed PDF with an audit certificate.',
    crumb: 'HR', h1: 'Free e-signature for HR',
    lede: 'A new hire should be able to sign the offer before the start date, from a phone. Send the PDF and file the signed copy with the onboarding packet.',
    docs: ['Offer letters', 'Employee handbook acknowledgments', 'Confidentiality and invention agreements', 'Policy updates that need a signature', 'Contractor onboarding forms'],
    extra: 'Send each form as its own document if you need a separate signed record. See <a href="/hr-onboarding">HR onboarding</a> and <a href="/offer-letter-e-signature">offer letters</a>.',
    related: '<a href="/employee-handbook-acknowledgment">handbook acknowledgments</a>, <a href="/employment-contract-e-signature">employment contracts</a>, and <a href="/sign-offer-letter-on-iphone">sign an offer letter on an iPhone</a>.',
    cta: 'hr-free',
    faqs: [
      ['Can a candidate sign an offer letter on a phone?', 'Yes. The candidate opens the email link and signs. You get the signed PDF and an audit certificate.'],
      ['Can I send the handbook acknowledgment to several employees?', 'Yes. Send one document per employee so each person has their own signed copy.'],
      ['Do employees need an account?', 'No. They sign from the link.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-schools', who: 'schools',
    title: 'Free E-Signature for Schools: Permission Slips and Enrollment Forms',
    description: 'Free e-signature for schools. Send a permission slip, enrollment form, or volunteer agreement and get a parent signature without printing.',
    crumb: 'Schools', h1: 'Free e-signature for schools',
    lede: 'A permission slip that stays in a backpack does not help on the morning of the trip. Send the PDF and the parent signs from a phone.',
    docs: ['Field-trip permission slips', 'Enrollment and emergency-contact forms', 'Photo and media releases', 'Volunteer agreements', 'Technology-use acknowledgments'],
    extra: 'Follow your district’s rules for student records. Send only the form the family needs to sign. See <a href="/sign-permission-slip">permission slips</a> and <a href="/daycare-enrollment-e-signature">enrollment forms</a>.',
    related: '<a href="/free-templates">free templates</a>, <a href="/waiver-e-signature">waivers</a>, and <a href="/sign-pdf-online">the free PDF signer</a>.',
    cta: 'schools-free',
    faqs: [
      ['Can a parent sign a permission slip without printing it?', 'Yes. Send the slip and the parent signs from the email link on a phone.'],
      ['Can both parents sign the same form?', 'Yes. Add each parent as a signer if both signatures are required.'],
      ['Is the first form free?', 'Yes. The first document is free after you verify your email.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-churches', who: 'churches',
    title: 'Free E-Signature for Churches: Volunteer Forms, Rentals, and Releases',
    description: 'Free e-signature for churches. Send a volunteer form, facility rental agreement, or photo release and keep the signed PDF.',
    crumb: 'Churches', h1: 'Free e-signature for churches',
    lede: 'Volunteers and renters should be able to sign without coming to the office for a pen. Send the PDF and file the signed copy.',
    docs: ['Volunteer and background-check acknowledgments', 'Facility rental agreements', 'Photo and video releases', 'Youth-trip permission forms', 'Vendor agreements for events'],
    extra: 'Use the form your church already approved. A general template is only a starting point. See <a href="/volunteer-agreement-e-signature">volunteer agreements</a> and <a href="/waiver-e-signature">waivers</a>.',
    related: '<a href="/free-e-signature-for-nonprofits">free e-signature for nonprofits</a>, <a href="/free-templates">free templates</a>, and <a href="/e-signature-pricing">pricing</a>.',
    cta: 'churches-free',
    faqs: [
      ['Can a renter sign a facility agreement from home?', 'Yes. Send the agreement and the renter signs from the email link.'],
      ['Can parents sign a youth-trip form on a phone?', 'Yes. The parent opens the link and signs. You keep the signed PDF.'],
      ['Do signers need an account?', 'No. Only the person sending the document needs an account.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-photographers', who: 'photographers',
    title: 'Free E-Signature for Photographers: Contracts, Releases, and Invoices',
    description: 'Free e-signature for photographers. Send a session contract, photo release, or invoice approval and get the client signature before the shoot.',
    crumb: 'Photographers', h1: 'Free e-signature for photographers',
    lede: 'Get the session contract and the photo release signed before the shoot, not after the gallery is delivered.',
    docs: ['Photography contracts and session agreements', 'Model and photo releases', 'Print and usage licenses', 'Invoice approvals', 'Second-shooter agreements'],
    extra: 'Put the date, location, deliverables, and usage rights on the PDF before you send it. See <a href="/e-signature-for-photographers">e-signature for photographers</a>.',
    related: '<a href="/free-templates">the photo release template</a>, <a href="/invoice-e-signature">invoice approvals</a>, and <a href="/nda">NDAs</a>.',
    cta: 'photographers-free',
    faqs: [
      ['Should the photo release be signed before the session?', 'Yes. Send the release with the contract so usage rights are signed before you deliver the photos.'],
      ['Can a client sign on a phone the day before the shoot?', 'Yes. The client opens the email link and signs from a phone.'],
      ['What does it cost after the free document?', 'One document is $1, 10 are $5, and 50 are $10.']
    ]
  }),
  howto({
    path: '/how-to-add-a-signature-to-a-pdf',
    title: 'How to Add a Signature to a PDF Without Printing It',
    description: 'How to add a signature to a PDF in the browser. Draw, type, or upload a signature, place it on the page, and download the signed PDF.',
    crumb: 'Add a signature to a PDF', h1: 'How to add a signature to a PDF',
    lede: 'You can add a signature to a PDF in the browser. You do not need to print the file, sign it, and scan it back.',
    steps: ['Open the PDF in the free PDF signer.', 'Draw, type, or upload your signature.', 'Place the signature, and the date if the form asks for one.', 'Download the signed PDF and send it back, or send the original for someone else to sign.'],
    detail: 'A signature image pasted into a PDF is enough for many everyday forms. If the other party needs a record of who signed and when, send the PDF for signature so the finished file includes an audit certificate.',
    related: '<a href="/sign-pdf-online">Sign a PDF online</a>, <a href="/blog/how-to-sign-a-pdf">how to sign a PDF</a>, and <a href="/signature-generator">signature generator</a>.',
    cta: 'howto-pdf-signature',
    faqs: [
      ['Do I need Adobe to add a signature to a PDF?', 'No. The free PDF signer runs in the browser and does not require Adobe Acrobat.'],
      ['Can I add a signature on a phone?', 'Yes. Open the PDF signer on the phone, add the signature, and download the file.'],
      ['Is adding a signature free?', 'Yes. Signing a PDF yourself is free and does not require an account.']
    ]
  }),
  howto({
    path: '/how-to-add-a-signature-to-a-word-document',
    title: 'How to Add a Signature to a Word Document',
    description: 'How to add a signature to a Word document. Save the file as a PDF, add the signature in the browser, and send the signed copy back.',
    crumb: 'Add a signature to Word', h1: 'How to add a signature to a Word document',
    lede: 'Word can hold a signature image, but a PDF is easier for the other person to open and harder to edit by accident. Save the document as a PDF, then sign that file.',
    steps: ['Finish the Word document and save it as a PDF.', 'Open the PDF in the free PDF signer, or upload it to send for signature.', 'Place the signature and the date on the signature line.', 'Download the signed PDF, or wait for the other signer to finish.'],
    detail: 'If you paste a signature picture into Word, the other person can still edit the document. A signed PDF keeps the signature on the page that was agreed.',
    related: '<a href="/sign-word-document-online">sign a Word document online</a>, <a href="/blog/how-to-sign-a-word-document">the Word signing guide</a>, and <a href="/sign-pdf-online">sign a PDF</a>.',
    cta: 'howto-word-signature',
    faqs: [
      ['Can I sign a Word file without converting it?', 'Save it as a PDF first. The signer and the sending flow both use PDF, which keeps the layout fixed.'],
      ['Will the signature stay in place?', 'Yes. The signature is placed on the PDF page, and the downloaded file is flattened.'],
      ['Can the other person sign the Word document too?', 'Send the PDF for signature. They sign from the email link and both of you get the signed PDF.']
    ]
  }),
  howto({
    path: '/how-to-add-a-signature-to-google-docs',
    title: 'How to Add a Signature to a Google Doc',
    description: 'How to add a signature to a Google Doc. Download the doc as a PDF, add the signature, and share the signed PDF.',
    crumb: 'Add a signature to Google Docs', h1: 'How to add a signature to a Google Doc',
    lede: 'Google Docs does not need a special signature add-on for a simple sign-off. Download the doc as a PDF, then add the signature to that PDF.',
    steps: ['In Google Docs, choose File, then Download, then PDF.', 'Open the PDF in the free PDF signer.', 'Add your signature and the date.', 'Download the signed PDF and share that file, or send it for the other person to sign.'],
    detail: 'A drawing inside the Google Doc can be moved or deleted later. The signed PDF is the copy to keep.',
    related: '<a href="/sign-google-doc">sign a Google Doc</a>, <a href="/blog/how-to-sign-a-google-doc">the Google Doc guide</a>, and <a href="/sign-pdf-from-google-drive">sign a PDF from Google Drive</a>.',
    cta: 'howto-gdocs-signature',
    faqs: [
      ['Do I need a Google Docs add-on to sign?', 'No. Download the doc as a PDF and add the signature to the PDF.'],
      ['Can I sign a Google Doc on a phone?', 'Yes. Download the PDF, open the PDF signer, and add the signature.'],
      ['Should I share the Google Doc or the signed PDF?', 'Share the signed PDF. The doc can still be edited after you sign it.']
    ]
  }),
  howto({
    path: '/how-to-sign-a-pdf-without-printing',
    title: 'How to Sign a PDF Without Printing or Scanning',
    description: 'How to sign a PDF without printing. Add your signature in the browser, download the signed PDF, and skip the printer and scanner.',
    crumb: 'Sign a PDF without printing', h1: 'How to sign a PDF without printing',
    lede: 'Printing a PDF just to sign it adds a scan, a crooked page, and a file that is harder to read. Sign the PDF on the screen instead.',
    steps: ['Open the PDF in the free PDF signer.', 'Add your signature where the form asks for it.', 'Add initials or the date if the form needs them.', 'Download the signed PDF and email it back.'],
    detail: 'If several people must sign, do not pass a printed copy around. Send the PDF once and each person signs from their own link.',
    related: '<a href="/sign-pdf-without-printing">sign a PDF without printing</a>, <a href="/sign-pdf-without-an-account">sign without an account</a>, and <a href="/multiple-signatures-on-pdf">multiple signatures</a>.',
    cta: 'howto-no-print',
    faqs: [
      ['Is a signature added on screen valid?', 'For most everyday agreements, an electronic signature is valid. Some documents still need a notary or a wet signature. Check the form’s instructions.'],
      ['Do I need a scanner?', 'No. The signature is added to the PDF in the browser.'],
      ['Can I do this on a phone?', 'Yes. The PDF signer works in a phone browser.']
    ]
  }),
  howto({
    path: '/how-to-create-an-electronic-signature',
    title: 'How to Create an Electronic Signature You Can Reuse',
    description: 'How to create an electronic signature. Draw, type, or upload a signature, download a transparent PNG, and use it on a PDF.',
    crumb: 'Create an electronic signature', h1: 'How to create an electronic signature',
    lede: 'An electronic signature can be a drawn mark, a typed name, or a photo of a signature on paper. Create it once, then place it on the PDF.',
    steps: ['Open the signature generator, or the PDF signer if you are signing a file now.', 'Draw the signature, type your name, or upload a photo of a signature on paper.', 'Download the transparent PNG if you want to keep the image.', 'Place the signature on the PDF and download the signed file.'],
    detail: 'Keep the signature image private. Anyone who has the image can paste it onto a document, so use a signing request when you need a record of the person who signed.',
    related: '<a href="/signature-generator">signature generator</a>, <a href="/signature-from-photo">signature from a photo</a>, and <a href="/transparent-signature-png">transparent signature PNG</a>.',
    cta: 'howto-create-signature',
    faqs: [
      ['What is the easiest way to create an electronic signature?', 'Draw it with a finger or mouse, or type your name and pick a signature style.'],
      ['Can I turn a photo of my signature into a PNG?', 'Yes. The signature-from-photo tool removes the paper background and downloads a transparent PNG.'],
      ['Is creating a signature free?', 'Yes. The signature tools are free and do not require an account.']
    ]
  }),
  howto({
    path: '/how-to-sign-a-contract-online',
    title: 'How to Sign a Contract Online and Keep the Signed PDF',
    description: 'How to sign a contract online. Review the PDF, add your signature, and keep the signed copy. Send it to the other party when they also need to sign.',
    crumb: 'Sign a contract online', h1: 'How to sign a contract online',
    lede: 'Read the contract, sign the PDF, and keep the signed copy. If the other party must sign too, send the same PDF and wait for both signatures.',
    steps: ['Read the contract and confirm the names, dates, and price.', 'If only you need to sign, open the PDF in the free PDF signer and add your signature.', 'If the other party must sign, upload the PDF, add both signers, and send it.', 'Save the signed PDF and the audit certificate with the contract file.'],
    detail: 'Do not sign a contract you have not read. An electronic signature is still your agreement to the terms on the page.',
    related: '<a href="/sign-contract-online">sign a contract online</a>, <a href="/blog/how-to-electronically-sign-a-document">how to electronically sign a document</a>, and <a href="/send-document-for-signature">send a document for signature</a>.',
    cta: 'howto-contract',
    faqs: [
      ['Can both parties sign the same contract online?', 'Yes. Add both people as signers. Each person signs from their own email link.'],
      ['What should I keep after signing?', 'Keep the signed PDF and the audit certificate. They show who signed and when.'],
      ['Can I sign a contract on a phone?', 'Yes. The signing link opens in a phone browser.']
    ]
  }),
  howto({
    path: '/how-to-get-a-client-to-sign-a-document',
    title: 'How to Get a Client to Sign a Document by Email',
    description: 'How to get a client to sign a document. Send a signing link by email, let the client sign on a phone, and receive the signed PDF.',
    crumb: 'Get a client to sign', h1: 'How to get a client to sign a document',
    lede: 'A client is more likely to sign if the link opens on a phone and does not ask them to create an account. Send the PDF and follow up if it is still unsigned.',
    steps: ['Upload the PDF and add the client as a signer.', 'Place the signature, date, and any fields the client must fill.', 'Send the signing link and tell the client what the document is.', 'When they sign, download the signed PDF and the audit certificate.'],
    detail: 'Put the deadline in the email if the signature is holding up a start date. A reminder helps when the first email was missed.',
    related: '<a href="/get-document-signed-by-email">get a document signed by email</a>, <a href="/send-document-for-signature">send a document for signature</a>, and <a href="/e-signature-audit-trail">audit trail</a>.',
    cta: 'howto-client-sign',
    faqs: [
      ['Does the client need an account?', 'No. The client opens the email link and signs in the browser.'],
      ['What if the client does not sign?', 'Send a reminder from the document. The signing link stays available until the document is completed or voided.'],
      ['What do I receive after the client signs?', 'You receive the signed PDF and an audit certificate showing the signing events.']
    ]
  }),
  audience({
    path: '/free-e-signature-for-consultants', who: 'consultants',
    title: 'Free E-Signature for Consultants: Proposals, NDAs, and SOWs',
    description: 'Free e-signature for consultants. Send a proposal, NDA, or statement of work and get the client signature before the engagement starts.',
    crumb: 'Consultants', h1: 'Free e-signature for consultants',
    lede: 'An engagement should start from a signed statement of work. Send the PDF and the client signs before the kickoff.',
    docs: ['Consulting proposals', 'Statements of work', 'NDAs', 'Change requests', 'Invoice approvals'],
    extra: 'If the client has a master agreement, send that first or include it in the same PDF. See <a href="/consulting-agreement-e-signature">consulting agreements</a>.',
    related: '<a href="/statement-of-work-e-signature">statements of work</a>, <a href="/free-e-signature-for-freelancers">free e-signature for freelancers</a>, and <a href="/nda">NDAs</a>.',
    cta: 'consultants-free',
    faqs: [
      ['Should a consultant get the statement of work signed first?', 'Yes. The signed statement of work records the scope and the fee before the work starts.'],
      ['Can the client sign without an account?', 'Yes. The client signs from the email link.'],
      ['Is the first document free?', 'Yes. After email verification, the first document is free.']
    ]
  })
]
