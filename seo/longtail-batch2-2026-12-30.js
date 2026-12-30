import { APP_LD, checklist, howToLd } from './layout.js'
import { competitorTable, PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

// Second Dec 30 batch. Keywords here are different from seo/longtail-2026-12-30.js.
const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const wide = inner => `<section class="card">${inner}</section>`

function page({ path, title, description, crumb, eyebrow, h1, lede, body, faqs, howTo }) {
  return {
    path, title, description, crumb, eyebrow, h1, lede,
    lastmod: '2026-12-30',
    jsonld: howTo ? [howToLd(howTo), APP_LD] : [APP_LD],
    body: body.join('\n'),
    faqs
  }
}

const send = (cta, label = 'Send your first document free') =>
  `<p><a class="s-btn" href="/#/signup" data-cta="${cta}">${label}</a></p>`

export const LONGTAIL_BATCH2 = [
  page({
    path: '/statement-of-work-e-signature',
    title: 'Statement of Work E-Signature: Scope, Price, and Sign-Off',
    description: 'Send a statement of work for e-signature. The client signs the scope, price, and timeline on a phone, and both sides keep the signed PDF with an audit certificate.',
    crumb: 'Statements of work', eyebrow: 'Use case',
    h1: 'Get the statement of work signed before the project starts',
    lede: 'A statement of work is useful only after the client agrees to the scope. Send the PDF, collect the signature, and start from a signed copy instead of an email thread.',
    body: [
      card(`<h2>What belongs in the statement of work</h2>
${checklist(['The deliverables, and what is out of scope', 'The timeline, milestones, and who provides access or materials', 'The price, deposit, and when later payments are due', 'How change requests are handled', 'Signature and date lines for both parties'])}
<p>A statement of work often sits under a master agreement. If the master agreement is not signed yet, send that first, or combine both into one PDF so the client signs once.</p>`),
      card(`<h2>How to send it</h2>${HOW_IT_WORKS}
<p>Use signing order if you want the client to sign before you countersign. Set a reminder if the start date depends on the signature. When both parties have signed, everyone gets the same PDF and an audit certificate.</p>`),
      card(`<h2>When the scope changes</h2>
<p>Do not edit a signed statement of work. Send a change order or a revised statement for a new signature. See <a href="/change-order-e-signature">change orders</a> and <a href="/consulting-agreement-e-signature">consulting agreements</a>.</p>
${send('sow-send', 'Send a statement of work free')}
${PRICING_BLOCK}`),
      card(`<h2>If you only need to sign a statement you received</h2>
<p>Open the PDF in the <a href="/sign-pdf-online">free PDF signer</a>, add your signature and the date, and return the file. Use a signing request when you need the other party’s signature on record.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can the client sign on a phone?', 'Yes. The signing link opens in a mobile browser, with no account.'],
      ['Should the statement of work and the master agreement be one file?', 'They can be. One PDF is one document, and one credit covers every signer on it.'],
      ['What if the client asks for changes?', 'Update the unsigned draft and send it again, or send a change order after the original is signed.']
    ]
  }),

  page({
    path: '/vendor-agreement-e-signature',
    title: 'Vendor Agreement E-Signature: Suppliers Sign Online',
    description: 'Send a vendor or supplier agreement for e-signature. Both companies sign on any device, and you keep the signed PDF with an audit certificate.',
    crumb: 'Vendor agreements', eyebrow: 'Use case',
    h1: 'Get vendor agreements signed without mailing paper',
    lede: 'A supplier should not start work, or ship goods, on an unsigned agreement. Send the PDF and collect both signatures before the first order.',
    body: [
      card(`<h2>Documents purchasing teams send</h2>
${checklist(['Vendor and supplier agreements', 'Statements of work and order forms', 'Confidentiality agreements with a new supplier', 'Insurance and compliance acknowledgments', 'Purchase orders that need vendor acceptance'])}
<p>Use your own agreement. Upload a PDF or a Word file. Related pages: <a href="/sign-purchase-order">purchase orders</a> and <a href="/sign-nda-online">NDAs</a>.</p>`),
      card(`<h2>Who should sign</h2>
<p>Add the person who can bind each company. A vendor contact who cannot sign for the company should not be the only signer. If your side needs an internal approval first, set signing order so the vendor is invited after your approver signs.</p>
<p>Each signer gets a separate link. They sign in a browser. When the last person signs, both companies receive the finished PDF.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('vendor-send', 'Send a vendor agreement free')}
${PRICING_BLOCK}`),
      card(`<h2>Keep the signed copy with the vendor file</h2>
<p>Download the signed PDF and the certificate. The certificate shows who was sent the agreement, when they signed, and fingerprints of the file. That is the copy to keep with the purchase records.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can two people at the vendor sign?', 'Yes. Add each person as a signer. One credit covers the document, however many people sign.'],
      ['Can I require our manager to sign first?', 'Yes. Turn on signing order and put the internal signer first.'],
      ['Do vendors need an account?', 'No. They open the email link and sign in the browser.']
    ]
  }),

  page({
    path: '/employment-contract-e-signature',
    title: 'Employment Contract E-Signature: New Hires Sign Online',
    description: 'Send an employment contract or offer packet for e-signature. New hires sign on a phone, and you keep the signed PDF with an audit certificate.',
    crumb: 'Employment contracts', eyebrow: 'Use case',
    h1: 'Get the employment contract signed before the start date',
    lede: 'A new hire can sign the contract from the email, on a phone, without printing it. You see whether it is signed, and both sides keep the same PDF.',
    body: [
      card(`<h2>What employers usually send</h2>
${checklist(['Employment contracts and offer letters', 'Handbook acknowledgments', 'Confidentiality and invention agreements', 'Policy acknowledgments', 'Contractor agreements, when the person is not an employee'])}
<p>Offer letters have their own page: <a href="/offer-letter-e-signature">offer letter e-signature</a>. Onboarding packets: <a href="/hr-onboarding">HR onboarding</a>.</p>`),
      card(`<h2>Send the contract the day it is ready</h2>
<p>Upload the PDF, add the new hire and the company signer, and place signature and date fields. Set the link to expire if the offer has a deadline. Reminders go out if the contract is still waiting.</p>
<p>Some government forms have their own electronic rules. Form I-9 and Form W-4 are examples. Use the method those agencies require. A general signing link is for the employment contract and the company’s own acknowledgments.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('employment-send', 'Send an employment contract free')}
${PRICING_BLOCK}`),
      card(`<h2>After the hire signs</h2>
<p>Download the signed contract and store it with the personnel file. The new hire also receives the completed PDF. If a term changes before the start date, send a revised contract rather than editing the signed file.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Does the new hire need an account?', 'No. They sign from the email link in a browser.'],
      ['Can I countersign after the employee?', 'Yes. Set signing order and put the company signer last.'],
      ['Can I send the handbook with the contract?', 'Yes. Combine them into one PDF, or send the handbook acknowledgment as its own document.']
    ]
  }),

  page({
    path: '/volunteer-agreement-e-signature',
    title: 'Volunteer Agreement E-Signature: Nonprofits and Schools',
    description: 'Send a volunteer agreement or waiver for e-signature. Volunteers sign on a phone before the shift. Free template PDF. First document free, then $1.',
    crumb: 'Volunteer agreements', eyebrow: 'Use case',
    h1: 'Get volunteer agreements signed before the first shift',
    lede: 'Volunteers often arrive without a printed form. Send the agreement ahead of time, and each person signs on a phone before they start.',
    body: [
      card(`<h2>Forms volunteer programs send</h2>
${checklist(['Volunteer agreements', 'Liability waivers, where your program uses them', 'Photo releases', 'Confidentiality acknowledgments', 'Youth volunteer forms that need a parent signature'])}
<p>Download the free <a href="/templates/volunteer-agreement.pdf">volunteer agreement PDF</a>, fill in the program details, and send it. The template is a starting point, not legal advice. Waivers: <a href="/waiver-e-signature">waiver e-signature</a>. Nonprofits: <a href="/e-signature-for-nonprofits">e-signature for nonprofits</a>.</p>`),
      card(`<h2>A parent signature for a minor</h2>
<p>If the volunteer is a minor, add the parent or guardian as a signer. Do not ask the minor to sign a parent’s line. Each adult gets their own link.</p>
<p>For the same form sent to a whole group, see <a href="/bulk-send-documents-for-signature">bulk send</a>. Each copy is one document.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('volunteer-send', 'Send a volunteer agreement free')}
${PRICING_BLOCK}`),
      card(`<h2>Before you rely on a waiver</h2>
<p>Whether a volunteer waiver is enforceable depends on the state, the activity, and the wording. Have the form reviewed for your program. An e-signature records that the person signed; it does not rewrite the waiver.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Is the volunteer template free?', 'Yes. Download the PDF with no account.'],
      ['Can a volunteer sign on a phone?', 'Yes. The link opens in a mobile browser.'],
      ['Can a parent and a volunteer both sign?', 'Yes. Add each person as a signer on the same document.']
    ]
  }),

  page({
    path: '/babysitting-agreement-e-signature',
    title: 'Babysitting Agreement E-Signature: Parents and Sitters Sign',
    description: 'Send a babysitting agreement for e-signature. Parents and the sitter sign on a phone. Free template PDF. First document free, then $1 or less.',
    crumb: 'Babysitting agreements', eyebrow: 'Use case',
    h1: 'Get the babysitting agreement signed before the first night',
    lede: 'Hours, pay, bedtime, and emergency contacts are easier when they are written down. Send the agreement, and the parent and the sitter can both sign on a phone.',
    body: [
      card(`<h2>What the agreement usually covers</h2>
${checklist(['Dates, start time, and expected end time', 'Hourly or flat pay, and when it is paid', 'Children’s names, routines, and allergies the sitter needs', 'Emergency contacts and who may pick up the children', 'House rules, driving, and what happens if plans change'])}
<p>Download the free <a href="/templates/babysitting-agreement.pdf">babysitting agreement PDF</a>. It is a starting point, not legal advice. Ongoing nanny work is different; see <a href="/nanny-contract-e-signature">nanny contracts</a>.</p>`),
      card(`<h2>Both sides should sign</h2>
<p>Add each parent who is agreeing to the terms, and the sitter. If two parents share the decision, both can sign the same document. Everyone gets the finished PDF when the last person signs.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('babysitting-send', 'Send a babysitting agreement free')}
${PRICING_BLOCK}`),
      card(`<h2>Keep a copy</h2>
<p>The signed PDF is the record of what was agreed. If the schedule changes, send a short updated agreement rather than relying on a text message alone.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Is the template free?', 'Yes. Download it with no account.'],
      ['Can the sitter sign on a phone?', 'Yes. No app and no account are required.'],
      ['Is this the same as a nanny contract?', 'No. A babysitting agreement is usually for occasional care. A nanny contract covers ongoing work, pay, and time off.']
    ]
  }),

  page({
    path: '/house-sitting-agreement-e-signature',
    title: 'House Sitting Agreement E-Signature: Dates, Duties, and Pay',
    description: 'Send a house sitting agreement for e-signature. The homeowner and the sitter sign on a phone. Free template PDF. First document free, then $1.',
    crumb: 'House sitting', eyebrow: 'Use case',
    h1: 'Get the house sitting agreement signed before you leave',
    lede: 'Dates, keys, plants, mail, and what the sitter may use should be agreed before the trip. Send the PDF and collect both signatures from a phone.',
    body: [
      card(`<h2>What to write down</h2>
${checklist(['Arrival and departure dates', 'Duties: mail, plants, trash, and security checks', 'Which rooms and appliances the sitter may use', 'Emergency contacts and who to call for repairs', 'Pay, if any, and when it is due'])}
<p>Download the free <a href="/templates/house-sitting-agreement.pdf">house sitting agreement PDF</a>. Pet care can be part of the same agreement, or see <a href="/pet-sitting-agreement-e-signature">pet sitting agreements</a>.</p>`),
      card(`<h2>Why sign it electronically</h2>
<p>The homeowner is often already traveling, or about to. A signing link lets both people finish the agreement without meeting to print it. The signed PDF and audit certificate show who signed and when.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('housesit-send', 'Send a house sitting agreement free')}
${PRICING_BLOCK}`),
      card(`<h2>Keys and access</h2>
<p>The agreement can say how keys or codes are handed over. Do not put alarm codes in an email that other people can forward. Share access separately from the signed PDF if you can.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Is the template free?', 'Yes. Download the PDF with no account.'],
      ['Can both the homeowner and the sitter sign?', 'Yes. Add both as signers on the same document.'],
      ['Does this cover pet sitting too?', 'It can, if the duties are written in. A separate pet sitting agreement is clearer when pet care is the main job.']
    ]
  }),

  page({
    path: '/dog-walking-agreement-e-signature',
    title: 'Dog Walking Agreement E-Signature: Owners and Walkers Sign',
    description: 'Send a dog walking agreement for e-signature. The owner and the walker sign on a phone. Free template PDF. First document free, then $1 or less.',
    crumb: 'Dog walking', eyebrow: 'Use case',
    h1: 'Get the dog walking agreement signed before the first walk',
    lede: 'Schedule, leash rules, vet contacts, and pay should be agreed before the walker has the dog. Send the PDF and collect both signatures.',
    body: [
      card(`<h2>What the agreement usually covers</h2>
${checklist(['Walk days, length, and pickup instructions', 'Leash, park, and off-leash rules', 'Feeding, medication, and vet contact', 'What happens if the dog is ill or the walk is canceled', 'Pay and when it is due'])}
<p>Download the free <a href="/templates/dog-walking-agreement.pdf">dog walking agreement PDF</a>. It is a starting point, not legal advice.</p>`),
      card(`<h2>Sign before handing over the keys</h2>
<p>Send the agreement when you book the walker. Both people sign on a phone. If a second owner must agree, add that person as a signer too.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('dogwalk-send', 'Send a dog walking agreement free')}
${PRICING_BLOCK}`),
      card(`<h2>Changes to the schedule</h2>
<p>A one-time extra walk can be confirmed by message. A lasting change to days, price, or duties should be a short signed update, so both people have the same terms.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Is the template free?', 'Yes. Download it with no account.'],
      ['Can the walker sign on a phone?', 'Yes. The link opens in a mobile browser.'],
      ['Can two owners sign?', 'Yes. Add each owner and the walker as signers.']
    ]
  }),

  page({
    path: '/e-signature-for-dental-offices',
    title: 'E-Signature for Dental Offices: Consent and Intake Forms',
    description: 'Dental offices can send consent forms, financial agreements, and intake acknowledgments for e-signature. Patients sign on a phone or in the office.',
    crumb: 'Dental offices', eyebrow: 'Use case',
    h1: 'E-signature for dental offices',
    lede: 'Patients can sign consent and financial forms before the appointment, or on a tablet at the desk. The signed PDF stays with the visit record.',
    body: [
      card(`<h2>Forms a dental office may send</h2>
${checklist(['Treatment consent forms your office already uses', 'Financial agreements and payment plans', 'New-patient intake acknowledgments', 'HIPAA acknowledgment forms your counsel approved', 'Records-release authorizations'])}
<p>Upload your own forms. We do not provide clinical consent language.</p>`),
      card(`<h2>Before the visit, or at the desk</h2>
<p>Send the form the day before, and the patient signs on a phone. If the patient is in the office, use in-person signing and hand them a tablet. See <a href="/in-person-e-signature">in-person e-signature</a>.</p>
<p>A parent or guardian should sign for a minor. Add that adult as the signer.</p>`),
      card(`<h2>Privacy</h2>
<p>Patient forms can include health information. Send them only to the patient or guardian, and store the signed PDF in the record system your office already uses. This page is not HIPAA advice. Your compliance officer decides which forms may be signed this way.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('dental-send', 'Send a patient form free')}
${PRICING_BLOCK}
${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can a patient sign on a phone?', 'Yes. The link opens in a mobile browser, with no account.'],
      ['Can the front desk collect the signature in person?', 'Yes. In-person signing lets the patient sign on your device.'],
      ['Do you provide dental consent forms?', 'No. Upload the forms your office already uses.']
    ]
  }),

  page({
    path: '/e-signature-for-therapists',
    title: 'E-Signature for Therapists: Consent and Practice Policies',
    description: 'Therapists and counselors can send informed consent, practice policies, and telehealth acknowledgments for e-signature. Clients sign on a phone.',
    crumb: 'Therapists', eyebrow: 'Use case',
    h1: 'E-signature for therapists and counselors',
    lede: 'A client can sign consent and practice policies before the first session. You keep the signed PDF with the client file, without chasing a scan.',
    body: [
      card(`<h2>Documents practices often send</h2>
${checklist(['Informed consent for treatment', 'Practice policies, fees, and cancellation terms', 'Telehealth acknowledgments', 'Release of information forms your practice uses', 'Superbills or financial agreements, when a signature is required'])}
<p>Upload the forms your practice and your licensing rules already require. We do not provide clinical forms.</p>`),
      card(`<h2>Send it before the first session</h2>
<p>Email the signing link when the appointment is booked. The client signs on a phone. If a parent must consent for a minor, add the parent as the signer.</p>
<p>Reminders help when the form is still unsigned the day before the session.</p>`),
      card(`<h2>Keep health information limited</h2>
<p>Consent forms can include sensitive information. Send them only to the client, and file the signed PDF where you keep clinical records. Follow your profession’s privacy rules. This is not legal or clinical advice.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('therapist-send', 'Send a consent form free')}
${PRICING_BLOCK}
${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can a client sign on a phone?', 'Yes. No account is required.'],
      ['Can both parents sign a minor’s consent?', 'Yes. Add each parent or guardian as a signer.'],
      ['Do you store the clinical record?', 'The signed PDF is available to download. Keep it in the record system your practice uses.']
    ]
  }),

  page({
    path: '/e-signature-for-law-firms',
    title: 'E-Signature for Law Firms: Engagement Letters and Retainers',
    description: 'Law firms can send engagement letters, fee agreements, and client acknowledgments for e-signature. Clients sign on a phone. First document free, then $1.',
    crumb: 'Law firms', eyebrow: 'Use case',
    h1: 'E-signature for law firm engagement letters',
    lede: 'A client can sign the engagement letter from the email, on a phone. The firm keeps the signed PDF and an audit certificate with the matter file.',
    body: [
      card(`<h2>Documents firms send for signature</h2>
${checklist(['Engagement letters and fee agreements', 'Retainer acknowledgments', 'Conflict waivers, when your firm uses them', 'Closing or settlement acknowledgments that may be signed electronically', 'Vendor and co-counsel agreements'])}
<p>Upload the letter your firm drafted. Some filings, deeds, and court documents have their own signature and notarization rules. Use e-signature for the agreements that may be signed electronically.</p>`),
      card(`<h2>Client signs, then the firm countersigns</h2>
<p>Add the client and the responsible attorney. Signing order lets the client sign first. If two clients must both sign, add both. Each person gets a separate link and does not need an account.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}
${send('lawfirm-send', 'Send an engagement letter free')}
${PRICING_BLOCK}`),
      card(`<h2>What the certificate is for</h2>
<p>The certificate records who was sent the letter, when they opened and signed it, and fingerprints of the file. Keep it with the signed PDF in the matter file. See <a href="/e-signature-audit-trail">what an audit trail should show</a>.</p>
<p>Whether a particular document may be signed electronically is a question for the firm. See <a href="/blog/are-electronic-signatures-legal">e-signature law</a> and <a href="/notarization-vs-e-signature">notarization vs e-signature</a>.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can a client sign on a phone?', 'Yes. The link opens in a mobile browser.'],
      ['Can two clients sign the same engagement letter?', 'Yes. Add each client as a signer.'],
      ['Does this replace a notarized signature?', 'No. Documents that must be notarized follow notary rules.']
    ]
  }),

  page({
    path: '/sign-lease-on-iphone',
    title: 'Sign a Lease on an iPhone: Tenants and Landlords',
    description: 'Sign a lease on an iPhone. A tenant can sign a PDF in Safari, or open a signing link from the landlord and sign without an app or an account.',
    crumb: 'Lease on iPhone', eyebrow: 'How-to',
    h1: 'Sign a lease on an iPhone',
    lede: 'A lease can be signed on an iPhone in Safari. If you only need to sign your own copy, use the free PDF signer. If the landlord sent a signing link, open that link and sign there.',
    howTo: { name: 'Sign a lease on an iPhone', path: '/sign-lease-on-iphone', steps: ['Open the signing link in Safari, or save the lease PDF to the iPhone.', 'Read every page, including addenda.', 'Add your signature, initials, and the date.', 'Finish, or download the signed PDF and return it.'] },
    body: [
      card(`<h2>If the landlord sent a signing link</h2>
<ol class="steps">
<li>Open the email on the iPhone and tap the signing link.</li>
<li>Read the lease in the browser. You do not need an app or an account.</li>
<li>Tap each field, add your signature, initials, and the date, and finish.</li>
<li>When everyone has signed, the completed PDF is emailed to you.</li>
</ol>
<p>If the link expired, ask the landlord to resend it. Do not sign a different copy and assume it replaces the request.</p>`),
      card(`<h2>If you have the lease as a PDF and only you need to sign</h2>
<ol class="steps">
<li>Save the PDF to the iPhone, from Mail or Files.</li>
<li>Open <a href="/sign-pdf-online">Sign PDF online</a> in Safari.</li>
<li>Choose the PDF, tap Signature, and sign with your finger.</li>
<li>Add initials and the date, then download the signed PDF and return it the way the landlord asked.</li>
</ol>
<p>The free signer keeps the file on the phone. More on phones: <a href="/sign-pdf-on-iphone">sign a PDF on iPhone</a>.</p>`),
      card(`<h2>If you are the landlord</h2>
<p>Upload the lease, add every tenant, and send the links. Tenants can sign on an iPhone. You countersign from your own phone or computer. See <a href="/landlord-e-signature">e-signature for landlords</a> and <a href="/blog/how-to-sign-a-lease-online">how to sign a lease online</a>.</p>
${send('lease-iphone', 'Send a lease for signature')}
${PRICING_BLOCK}`),
      card(`<h2>Read the lease before you sign</h2>
<p>A small screen makes it easy to skip pages. Scroll the whole lease, including addenda, before you finish. Ask the landlord about any clause you do not understand before you sign.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Do I need an app to sign a lease on an iPhone?', 'No. A signing link opens in Safari. The free PDF signer also runs in Safari.'],
      ['Can I initial each page on an iPhone?', 'Yes. Add initials and drag them onto each page, or tap the initials fields if the landlord placed them.'],
      ['Does the other tenant need to be with me?', 'No. Each tenant can sign from their own phone.']
    ]
  }),

  page({
    path: '/sign-contract-on-mac',
    title: 'Sign a Contract on a Mac: Preview, PDF, or a Signing Link',
    description: 'Sign a contract on a Mac. Use Preview for your own signature, the free browser signer, or a signing link when the other party also needs to sign.',
    crumb: 'Contract on Mac', eyebrow: 'How-to',
    h1: 'Sign a contract on a Mac',
    lede: 'On a Mac you can sign a contract in Preview, in the browser, or from a signing link. Which one to use depends on whether anyone else still has to sign.',
    howTo: { name: 'Sign a contract on a Mac', path: '/sign-contract-on-mac', steps: ['Open the contract PDF in Preview or in the free browser signer.', 'Create a signature and place it on the signature line.', 'Save or download the signed PDF.', 'If someone else must sign, send the contract for signature instead of emailing a signed copy.'], tools: ['Preview', 'Web browser'] },
    body: [
      card(`<h2>Sign your own copy in Preview</h2>
<ol class="steps">
<li>Open the PDF in Preview.</li>
<li>Click the markup button, then the signature button.</li>
<li>Create a signature with the trackpad or the camera, and place it on the signature line.</li>
<li>Save the PDF and send it back.</li>
</ol>
<p>Preview is enough when you are the only remaining signer and the other side accepts a signed PDF.</p>`),
      card(`<h2>Sign in the browser instead</h2>
<p>If Preview’s signature tool is awkward, open the contract in the <a href="/sign-pdf-online">free PDF signer</a>. Draw, type, or upload a signature, add the date, and download the file. It runs in Safari or Chrome, and the PDF stays on the Mac.</p>
<p>More Mac steps: <a href="/sign-pdf-on-mac">sign a PDF on a Mac</a>.</p>`),
      card(`<h2>When the other party also has to sign</h2>
<p>A signature you add in Preview does not collect the other party’s signature. Upload the contract, add each signer, and send a link. They can sign on a Mac, a phone, or a PC. You get one finished PDF with an audit certificate.</p>
${send('contract-mac', 'Send a contract for signature')}
${PRICING_BLOCK}`),
      card(`<h2>Word contracts</h2>
<p>If the contract is a Word file, save it as a PDF before you sign, or upload the .docx and let it convert. A signed PDF is harder to edit by accident than a Word file. See <a href="/sign-word-document-online">sign a Word document online</a>.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can I sign a contract on a Mac without Adobe?', 'Yes. Preview and the free browser signer both work without Adobe Acrobat.'],
      ['Is a Preview signature enough?', 'It can be enough for your own signature. It does not create an audit trail for the other party’s signature.'],
      ['Can the other party sign on a Mac too?', 'Yes. A signing link works in a Mac browser.']
    ]
  }),

  page({
    path: '/sign-nda-on-windows',
    title: 'Sign an NDA on Windows: Browser, PDF, or a Signing Link',
    description: 'Sign an NDA on Windows. Sign your own copy in the browser, or open a signing link and sign without installing an app. First document free when you send one.',
    crumb: 'NDA on Windows', eyebrow: 'How-to',
    h1: 'Sign an NDA on Windows',
    lede: 'You can sign an NDA on a Windows PC without printing it. Use the free browser signer for your own copy, or open the signing link if the other party sent one.',
    howTo: { name: 'Sign an NDA on Windows', path: '/sign-nda-on-windows', steps: ['Open the signing link, or save the NDA as a PDF.', 'Read the NDA before you sign.', 'Add your signature and the date.', 'Finish, or download the signed PDF and return it.'] },
    body: [
      card(`<h2>If you received a signing link</h2>
<ol class="steps">
<li>Open the email and click the signing link. It opens in Edge, Chrome, or another browser.</li>
<li>Read the NDA. Check whether it is mutual or one-way, and who the parties are.</li>
<li>Add your signature, name, and date where the fields are.</li>
<li>Finish. The completed PDF is sent when every party has signed.</li>
</ol>`),
      card(`<h2>If you only need to sign your copy</h2>
<ol class="steps">
<li>Save the NDA as a PDF.</li>
<li>Open <a href="/sign-pdf-online">Sign PDF online</a> in your browser.</li>
<li>Add your signature and the date, then download the signed PDF.</li>
<li>Return it the way the sender asked.</li>
</ol>
<p>Windows steps for any PDF: <a href="/sign-pdf-on-windows">sign a PDF on Windows</a>. Sending an NDA: <a href="/sign-nda-online">sign an NDA online</a>.</p>`),
      card(`<h2>If you are the one collecting the signature</h2>
<p>Upload the NDA, add the other party, and send a link. They can sign on Windows or on a phone. You do not need them to install software.</p>
${send('nda-windows', 'Send an NDA for signature')}
${PRICING_BLOCK}`),
      card(`<h2>Check the NDA before you sign</h2>
<p>Look at the definition of confidential information, how long the duty lasts, and which state’s law applies. Ask for a change before you sign if a clause is wrong. This is not legal advice.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Do I need Adobe to sign an NDA on Windows?', 'No. A signing link and the free browser signer both work without Adobe.'],
      ['Can I sign in Microsoft Edge?', 'Yes. Use a current version of Edge, Chrome, or another modern browser.'],
      ['Should both parties sign?', 'If the NDA has a signature line for each party, each party should sign.']
    ]
  }),

  page({
    path: '/sign-offer-letter-on-iphone',
    title: 'Sign an Offer Letter on an iPhone: Candidates and Employers',
    description: 'Sign an offer letter on an iPhone. Candidates can sign from the email link in Safari, or sign a PDF themselves and return it. No app required.',
    crumb: 'Offer letter on iPhone', eyebrow: 'How-to',
    h1: 'Sign an offer letter on an iPhone',
    lede: 'An offer letter can be signed on an iPhone before the deadline. Open the signing link in Safari, or sign the PDF yourself if that is what the employer asked for.',
    howTo: { name: 'Sign an offer letter on an iPhone', path: '/sign-offer-letter-on-iphone', steps: ['Open the signing link in Safari, or save the offer letter PDF.', 'Read the pay, start date, and deadline.', 'Add your signature and the date.', 'Finish and keep the completed PDF.'] },
    body: [
      card(`<h2>If the employer sent a signing link</h2>
<ol class="steps">
<li>Open the email on the iPhone and tap the link.</li>
<li>Read the offer: title, pay, start date, and any conditions.</li>
<li>Add your signature and the date, then finish.</li>
<li>Save the completed PDF when it arrives.</li>
</ol>
<p>You do not need an account. If the offer expires, the link may stop working. Ask the employer to resend it if you still intend to accept.</p>`),
      card(`<h2>If you were sent a PDF to sign and return</h2>
<ol class="steps">
<li>Save the PDF to the iPhone.</li>
<li>Open <a href="/sign-pdf-online">Sign PDF online</a> in Safari.</li>
<li>Sign with your finger, add the date, and download the signed PDF.</li>
<li>Reply with the signed file.</li>
</ol>`),
      card(`<h2>If you are the employer</h2>
<p>Upload the offer letter, add the candidate, and send the link. They can sign on an iPhone. Set the link to expire when the offer expires. See <a href="/offer-letter-e-signature">offer letter e-signature</a>.</p>
${send('offer-iphone', 'Send an offer letter free')}
${PRICING_BLOCK}`),
      card(`<h2>Read the offer before you sign</h2>
<p>Check pay, start date, at-will language, and any deadline. Ask questions before you sign. Signing is how you accept the written offer.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Do I need an app to sign an offer letter on an iPhone?', 'No. The signing link opens in Safari.'],
      ['Can I sign after the offer deadline?', 'Only if the employer still accepts it. An expired link will not open.'],
      ['Will I get a copy?', 'Yes. When the document is complete, the signed PDF is emailed to the signers.']
    ]
  }),

  page({
    path: '/pandadoc-pricing',
    title: 'PandaDoc Pricing: Free Plan, Paid Seats, vs Pay per Document',
    description: 'PandaDoc pricing from the public plans, including the free monthly limit, compared with paying per document when you only send a few agreements.',
    crumb: 'PandaDoc pricing', eyebrow: 'Pricing',
    h1: 'PandaDoc pricing, and when a seat costs more than the documents',
    lede: 'PandaDoc has a free plan with a monthly document limit, and paid seats for teams that send more. If you send a few documents, compare a year of that plan with paying per document.',
    body: [
      wide(`<h2>Listed PandaDoc prices</h2>
<p>These are the US list prices on our comparison pages, read from PandaDoc’s public pricing. PandaDoc changes plans, so confirm the live price before you buy.</p>
${competitorTable(['pandadoc'])}`),
      card(`<h2>What the free plan is for</h2>
<p>The free plan in the table allows 5 documents a month. That can be enough if your volume stays under the limit and the free plan’s features cover the send. Paid Starter and Business seats add unlimited uploads and proposal features, at a monthly price per seat.</p>
<p>If you need PandaDoc’s proposal builder, content library, or CRM workflow, the seat can be the right buy. If you need a signed PDF and an audit certificate, price the year against document credits.</p>`),
      card(`<h2>The same year, paid per document</h2>
${PRICING_BLOCK}
<p>Twelve documents after the free first one can cost a few dollars. Sixty documents is $15 with a 50-pack and a 10-pack. A month with no sends costs nothing. Compare your volume in the <a href="/esignature-cost-calculator">cost calculator</a>.</p>
<p>Product comparison: <a href="/pandadoc-alternative">PandaDoc alternative</a>.</p>`),
      card(`<h2>When PandaDoc is the better fit</h2>
<p>Choose PandaDoc if you build proposals there and the seat price matches how often the team sends. Choose pay per document if sending is occasional and you do not need the proposal suite.</p>
${send('pandadoc-pricing')}`)
    ],
    faqs: [
      ['Does PandaDoc have a free plan?', 'The list prices we recorded include a free plan with 5 documents a month. Confirm the current limit on PandaDoc’s pricing page.'],
      ['Is PandaDoc cheaper than paying per document?', 'It can be, if the free plan covers your volume. A paid seat is usually more expensive than credits when you send only a few documents a year.'],
      ['Do signers pay?', 'No. On Easy Digital Signatures, the sender pays per document. Signers do not need an account.']
    ]
  }),

  page({
    path: '/signnow-pricing',
    title: 'SignNow Pricing: Business Plans vs Paying per Document',
    description: 'SignNow pricing from the public Business plans, compared with paying per document when you send agreements only now and then.',
    crumb: 'SignNow pricing', eyebrow: 'Pricing',
    h1: 'SignNow pricing, compared with paying per document',
    lede: 'SignNow’s listed plans are monthly or yearly, with an invite allowance. If you send a handful of documents, compare that bill with paying only when a document goes out.',
    body: [
      wide(`<h2>Listed SignNow prices</h2>
<p>These are the US list prices on our comparison pages. SignNow’s site is the place to confirm the current plan, invite limit, and billing period.</p>
${competitorTable(['signnow'])}`),
      card(`<h2>What the listed Business plan covers</h2>
<p>The Business plan in the table is listed at $8 a month billed annually, or $20 month to month, with 100 invites a year and unlimited users. Business Premium and Enterprise add features such as bulk send, branding, and SMS, at higher monthly prices.</p>
<p>A yearly invite allowance can be a good deal if you send every week. It is a high yearly cost if you send a lease, an NDA, or a contractor agreement a few times.</p>`),
      card(`<h2>Paying only for documents you send</h2>
${PRICING_BLOCK}
<p>There is no invite allowance to watch, and no monthly bill in a quiet month. One credit is one document, however many people sign it. Product comparison: <a href="/signnow-alternative">SignNow alternative</a>.</p>`),
      card(`<h2>When SignNow is the better fit</h2>
<p>Choose SignNow if the invite allowance and the plan features match a team that sends often. Choose pay per document if volume is low or uneven and you mainly need the signed PDF with an audit certificate.</p>
${send('signnow-pricing')}`)
    ],
    faqs: [
      ['Is SignNow billed monthly?', 'The list prices we recorded include both annual billing and a higher month-to-month price. Check SignNow’s pricing page for the current offer.'],
      ['What does a year of occasional sending cost here?', 'After the free first document, 10 documents are $5 and 50 are $10. A month with no sends costs nothing.'],
      ['Do signers need a SignNow account to sign here?', 'No. Signers open an email link and sign in the browser.']
    ]
  })
]
