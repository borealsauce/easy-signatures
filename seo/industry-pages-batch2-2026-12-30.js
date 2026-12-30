import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`

function industry({ path, title, description, crumb, h1, lede, docs, why, caution, template, faqs }) {
  return {
    path, title, description, crumb, h1, lede,
    eyebrow: 'Industry',
    lastmod: '2026-12-30',
    jsonld: [APP_LD],
    body: [
      card(`<h2>Documents this page is for</h2>${checklist(docs)}<p class="src">Upload your own documents. The template below is a blank starting point, not an official form.</p>`),
      card(`<h2>How this work gets signed</h2>${why}`),
      card(`<h2>Free template</h2><p><a href="/templates/${template.file}" download data-cta="industry-template">${template.title} (PDF)</a>. ${template.note} Download it, fill in the blanks, then upload it and place signature fields.</p>`),
      card(`<h2>How sending works</h2>${HOW_IT_WORKS}`),
      card(`<h2>Know the rules</h2>${caution}${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ].join('\n'),
    faqs
  }
}

const priceFaq = ['What does it cost?', 'The first document is free after you verify your email. After that, $1 each, 10 for $5, or 50 for $10.']
const phoneFaq = ['Can the other person sign on a phone?', 'Yes. They open the email link and sign in the browser. They do not need an account.']

export const INDUSTRY_PAGES_BATCH2 = [
  industry({
    path: '/e-signature-for-law-offices',
    title: 'E-Signatures for Law Offices: Engagement Letters',
    description: 'Send an engagement letter for signature. The client signs on a phone. First document free. Court filings and notarized documents follow their own rules.',
    crumb: 'Law offices', h1: 'E-signatures for law office engagement letters',
    lede: 'Send the engagement letter your office drafted. The client signs from the email, and you keep the signed PDF with the matter file.',
    docs: ['Engagement letters', 'Fee acknowledgments', 'Conflict waivers your office already uses', 'Client intake acknowledgments with no court filing'],
    why: '<p>Upload the letter, add the client and the responsible attorney, and send. Signing order can put the client first. See also <a href="/e-signature-for-law-firms">law firm engagement letters</a>.</p>',
    caution: '<p>Engagement letters can generally be signed electronically. Court filings, deeds, and documents that must be notarized follow separate rules. This is not legal advice.</p>',
    template: { file: 'engagement-letter-acknowledgment.pdf', title: 'Engagement letter acknowledgment', note: 'A blank receipt page. It does not replace the engagement letter.' },
    faqs: [phoneFaq, ['Does this replace the engagement letter?', 'No. Upload the letter your office drafted. The template only confirms receipt.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-cpas',
    title: 'E-Signatures for CPAs: Engagement Letters and Tax Forms',
    description: 'CPAs can send engagement letters for signature. Use official IRS forms, including Form 8879, and follow IRS e-file signature rules. First document free.',
    crumb: 'CPAs', h1: 'E-signatures for CPA engagement letters',
    lede: 'Send the engagement letter and keep the signed PDF. Tax authorizations stay on the official form and the method your firm requires.',
    docs: ['Engagement letters', 'Organizer acknowledgments', 'Bookkeeping service agreements', 'Receipt of tax forms, separate from the IRS form itself'],
    why: '<p>A client can sign the engagement letter from a phone during tax season. Save the letter as a template for the next client. Accountants also have <a href="/esignature-for-accountants">a page for engagement letters and client forms</a>.</p>',
    caution: '<p>Form 8879 is an IRS form with its own e-file signature rules. Use the official form and follow current IRS guidance. Do not treat a general acknowledgment as Form 8879. This is not tax advice.</p>',
    template: { file: 'tax-authorization-acknowledgment.pdf', title: 'Tax form receipt acknowledgment', note: 'This blank page is not Form 8879. Use the official IRS form for the e-file authorization.' },
    faqs: [['Is the template Form 8879?', 'No. Form 8879 is an IRS form. Use the official form and the IRS signature rules.'], phoneFaq, priceFaq]
  }),
  industry({
    path: '/e-signature-for-photography-studios',
    title: 'E-Signatures for Photography Studios',
    description: 'Send a photography contract or model release for signature. Clients sign on a phone. First document free. A parent signs a minor’s release.',
    crumb: 'Photography studios', h1: 'E-signatures for photography studios',
    lede: 'Send the session contract or release before the shoot. The client signs from a phone.',
    docs: ['Session and wedding contracts', 'Adult model releases', 'Minor releases signed by a parent or guardian', 'Second-shooter agreements'],
    why: '<p>Save the contract as a template. For a minor, add the parent or guardian as the signer. Photographers also have <a href="/e-signature-for-photographers">a photographers page</a>.</p>',
    caution: '<p>Contracts and releases can generally be signed electronically. Rules for minors and image use vary by state. Have your wording reviewed. This is not legal advice.</p>',
    template: { file: 'photography-contract.pdf', title: 'Photography contract', note: 'A general starting point. Review it before you use it for a paid shoot.' },
    faqs: [['Can a parent sign for a minor?', 'Yes. Add the parent or guardian as the signer.'], phoneFaq, priceFaq]
  }),
  industry({
    path: '/e-signature-for-event-planners',
    title: 'E-Signatures for Event Planners',
    description: 'Send an event planning agreement for signature. Clients sign on a phone. First document free. Venue contracts stay on the venue’s form.',
    crumb: 'Event planners', h1: 'E-signatures for event planners',
    lede: 'Send the planning agreement and the event details. The client signs before the date is held.',
    docs: ['Planning agreements', 'Vendor acknowledgments', 'Timeline and service confirmations', 'Photo releases for the event'],
    why: '<p>Upload your agreement, or start from the blank acknowledgment and attach your own terms. The client signs from the email link.</p>',
    caution: '<p>Planning agreements can generally be signed electronically. A venue, caterer, or insurer may require its own form. This is not legal advice.</p>',
    template: { file: 'event-planning-acknowledgment.pdf', title: 'Event planning acknowledgment', note: 'A blank receipt page for the event plan. It is not a venue contract.' },
    faqs: [phoneFaq, ['Can I use the venue contract?', 'Yes. Upload the PDF you are allowed to use and place signature fields on it.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-landscapers',
    title: 'E-Signatures for Landscapers',
    description: 'Send a landscaping estimate or service agreement for signature. Clients sign on a phone. First document free, then pay per document.',
    crumb: 'Landscapers', h1: 'E-signatures for landscapers',
    lede: 'Get the estimate signed before the crew starts. If the scope changes, send a new note for signature.',
    docs: ['Estimates', 'Seasonal service agreements', 'Change notes', 'Completion acknowledgments'],
    why: '<p>Upload the estimate, place a signature and date, and send it. The client can sign from the yard on a phone.</p>',
    caution: '<p>Service agreements can generally be signed electronically. Some home-improvement jobs have required notices. Use the form your state requires. This is not legal advice.</p>',
    template: { file: 'landscaping-service-acknowledgment.pdf', title: 'Landscaping service acknowledgment', note: 'A blank page for confirming the scope and price.' },
    faqs: [phoneFaq, ['What if the job changes?', 'Send a new signed note. Do not edit the PDF that was already signed.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-cleaning-services',
    title: 'E-Signatures for Cleaning Services',
    description: 'Send a cleaning service agreement for signature. Clients sign on a phone. First document free. A free cleaning agreement PDF is included.',
    crumb: 'Cleaning services', h1: 'E-signatures for cleaning services',
    lede: 'Send the service agreement before the first visit. The client signs from a phone.',
    docs: ['Cleaning service agreements', 'Scope and price acknowledgments', 'Key or access acknowledgments', 'Invoice approvals'],
    why: '<p>Start from the cleaning agreement, fill in the visit details, and send it. Save it as a template for the next client.</p>',
    caution: '<p>Service agreements can generally be signed electronically. Access to a home or office should be described in the agreement you actually use. This is not legal advice.</p>',
    template: { file: 'cleaning-service-agreement.pdf', title: 'Cleaning service agreement', note: 'A general starting point for visits, price, and cancellation.' },
    faqs: [phoneFaq, ['Can I reuse the agreement?', 'Yes. Save it as a template and send it to the next client.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-gyms',
    title: 'E-Signatures for Gyms and Fitness Waivers',
    description: 'Send a gym membership form or fitness waiver for signature. Members sign on a phone. First document free. Use the waiver your insurer requires.',
    crumb: 'Gyms and fitness', h1: 'E-signatures for gym and fitness waivers',
    lede: 'Send the waiver or membership form before the first session. The member signs from a phone.',
    docs: ['Liability waivers', 'Membership agreements', 'Personal training agreements', 'Photo releases'],
    why: '<p>Upload the waiver your insurer or attorney approved. A general waiver is only a starting point. For a class roster, each person signs their own copy.</p>',
    caution: '<p>Waivers can often be signed electronically, but enforceability depends on the wording and the state. Use the waiver your business is required to use. This is not legal advice.</p>',
    template: { file: 'liability-waiver.pdf', title: 'Liability waiver', note: 'A general starting point. Have the waiver reviewed before members sign it.' },
    faqs: [['Can a parent sign for a minor?', 'If your form requires it, add the parent or guardian as the signer.'], phoneFaq, priceFaq]
  }),
  industry({
    path: '/e-signature-for-pta',
    title: 'E-Signatures for PTA Permission Slips',
    description: 'Send a PTA or school permission slip for a parent signature. Parents sign on a phone. First document free. Follow the school’s required form.',
    crumb: 'PTA permission slips', h1: 'E-signatures for PTA permission slips',
    lede: 'Send the slip and the parent signs from a phone. Use the form the school requires.',
    docs: ['Field-trip permission slips', 'Volunteer acknowledgments', 'Photo releases', 'Event waivers the school approved'],
    why: '<p>Upload the school form, add the parent as the signer, and send it. Schools also have <a href="/free-e-signature-for-schools">a schools page</a> and <a href="/e-sign-a-permission-slip">a permission slip guide</a>.</p>',
    caution: '<p>Follow district rules for student records. Send only the form the family needs to sign. This is not legal advice.</p>',
    template: { file: 'permission-slip-shell.pdf', title: 'Permission slip shell', note: 'A blank starting point. Use the school form when one is required.' },
    faqs: [['Can both parents sign?', 'Yes. Add each parent if both signatures are required.'], phoneFaq, priceFaq]
  }),
  industry({
    path: '/e-signature-for-volunteer-forms',
    title: 'E-Signatures for Church and Nonprofit Volunteer Forms',
    description: 'Send a volunteer form for signature. Volunteers sign on a phone. First document free. A free volunteer agreement PDF is included.',
    crumb: 'Volunteer forms', h1: 'E-signatures for volunteer forms',
    lede: 'Send the volunteer form and keep the signed PDF. Churches and nonprofits can use the form they already approved.',
    docs: ['Volunteer agreements', 'Background-check acknowledgments', 'Youth-trip permission forms', 'Facility use acknowledgments'],
    why: '<p>Start from the volunteer agreement or upload your own form. See <a href="/free-e-signature-for-churches">churches</a> and <a href="/e-signature-for-nonprofits">nonprofits</a>.</p>',
    caution: '<p>Volunteer forms can generally be signed electronically. A background check or youth activity may have its own consent rules. This is not legal advice.</p>',
    template: { file: 'volunteer-agreement.pdf', title: 'Volunteer agreement', note: 'A general starting point for duties, schedule, and acknowledgment.' },
    faqs: [phoneFaq, ['Can I send the same form to every volunteer?', 'Yes. Send each volunteer their own copy so each person has a signed record.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-agencies',
    title: 'E-Signatures for Freelancers and Agency SOWs',
    description: 'Send a statement of work or freelance agreement for signature. Clients sign on a phone. First document free, then pay per document.',
    crumb: 'Agencies and freelancers', h1: 'E-signatures for statements of work',
    lede: 'Send the statement of work before the project starts. The client signs from a phone.',
    docs: ['Statements of work', 'Freelance service agreements', 'Change requests', 'Invoice approvals'],
    why: '<p>Upload the SOW, place signature fields, and send it. See <a href="/statement-of-work-e-signature">statement of work e-signature</a> and <a href="/e-signature-for-freelancers">freelancers</a>.</p>',
    caution: '<p>Statements of work can generally be signed electronically. If the scope changes, send a new signed change. This is not legal advice.</p>',
    template: { file: 'simple-service-agreement.pdf', title: 'Simple service agreement', note: 'A general starting point for services, price, and cancellation.' },
    faqs: [phoneFaq, ['What if the scope changes?', 'Send a change for signature. Do not edit the signed SOW.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-it-providers',
    title: 'E-Signatures for IT and MSP Contracts',
    description: 'Send an IT or MSP service agreement for signature. Clients sign on a phone. First document free. Do not put passwords on the form.',
    crumb: 'IT and MSP', h1: 'E-signatures for IT and MSP contracts',
    lede: 'Send the service agreement and keep the signed PDF. Leave passwords and secret keys out of the document.',
    docs: ['Managed service agreements', 'Statements of work', 'Acceptable-use acknowledgments', 'Change requests'],
    why: '<p>Upload the agreement your company uses. The client signs from the email link. Save the agreement as a template for the next client.</p>',
    caution: '<p>Service agreements can generally be signed electronically. A contract is not a security certification. This is not legal advice.</p>',
    template: { file: 'msp-service-acknowledgment.pdf', title: 'IT service acknowledgment', note: 'A blank receipt page. Do not write passwords on it.' },
    faqs: [phoneFaq, ['Should the contract include passwords?', 'No. Keep credentials out of the signed PDF.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-property-inspectors',
    title: 'E-Signatures for Property Inspectors',
    description: 'Send a home inspection agreement for signature. Clients sign on a phone. First document free. A free inspection agreement shell is included.',
    crumb: 'Property inspectors', h1: 'E-signatures for property inspectors',
    lede: 'Send the inspection agreement before the visit. The client signs from a phone.',
    docs: ['Inspection agreements', 'Scope and fee acknowledgments', 'Report delivery acknowledgments'],
    why: '<p>Start from the inspection agreement shell, fill in the property and fee, and send it. The signed PDF stays with the inspection file.</p>',
    caution: '<p>Inspection agreements can generally be signed electronically. Some states require specific inspection contract wording. Use that wording. This is not legal advice.</p>',
    template: { file: 'home-inspection-agreement-shell.pdf', title: 'Home inspection agreement shell', note: 'A starting point for scope, fee, and report timing.' },
    faqs: [phoneFaq, ['Can the buyer sign before the inspection?', 'Yes. Send the agreement and wait for the signature before the visit if that is your process.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-movers',
    title: 'E-Signatures for Movers',
    description: 'Send a moving estimate acknowledgment for signature. Customers sign on a phone. First document free. Use the estimate and bill of lading your rules require.',
    crumb: 'Movers', h1: 'E-signatures for moving estimates',
    lede: 'Send the written estimate and keep the signed copy. Use the forms your moving rules require.',
    docs: ['Estimate acknowledgments', 'Inventory lists', 'Delivery acknowledgments', 'Storage agreements'],
    why: '<p>Upload the estimate you issued. The customer signs from a phone. Interstate moves can have required documents beyond a general acknowledgment.</p>',
    caution: '<p>Household-goods moves can require specific estimates, orders, and bills of lading. Use those forms. This is not legal advice.</p>',
    template: { file: 'moving-estimate-acknowledgment.pdf', title: 'Moving estimate acknowledgment', note: 'A blank receipt page. It does not replace a required bill of lading.' },
    faqs: [phoneFaq, ['Does this replace the bill of lading?', 'No. Use the documents your move requires.'], priceFaq]
  }),
  industry({
    path: '/e-signature-for-tutors',
    title: 'E-Signatures for Tutors',
    description: 'Send a tutoring agreement for signature. Parents sign on a phone. First document free. A free tutoring agreement PDF is included.',
    crumb: 'Tutors', h1: 'E-signatures for tutoring agreements',
    lede: 'Send the tutoring agreement before the first session. A parent signs when the student is a minor.',
    docs: ['Tutoring agreements', 'Schedule and fee acknowledgments', 'Cancellation terms'],
    why: '<p>Start from the tutoring agreement, fill in the schedule and fee, and send it to the parent.</p>',
    caution: '<p>Tutoring agreements can generally be signed electronically. A parent or guardian should sign for a minor. This is not legal advice.</p>',
    template: { file: 'tutoring-agreement.pdf', title: 'Tutoring agreement', note: 'A general starting point for schedule, fee, and cancellation.' },
    faqs: [['Who signs if the student is a minor?', 'Add the parent or guardian as the signer.'], phoneFaq, priceFaq]
  }),
  industry({
    path: '/e-signature-for-salons',
    title: 'E-Signatures for Salons',
    description: 'Send a salon service acknowledgment for signature. Clients sign on a phone. First document free. This is not a medical consent form.',
    crumb: 'Salons', h1: 'E-signatures for salon service forms',
    lede: 'Send the service description and price. The client signs from a phone before the appointment.',
    docs: ['Service acknowledgments', 'Price confirmations', 'Photo releases', 'Cancellation acknowledgments'],
    why: '<p>Upload your salon form, or start from the blank acknowledgment. Do not use this page as a medical consent.</p>',
    caution: '<p>A service acknowledgment can generally be signed electronically. Chemical services may need the consent form your insurer or board requires. This is not legal advice.</p>',
    template: { file: 'salon-service-acknowledgment.pdf', title: 'Salon service acknowledgment', note: 'A blank page for the service and price. It is not a medical consent form.' },
    faqs: [phoneFaq, ['Is this a medical consent?', 'No. Use the consent form your salon is required to use.'], priceFaq]
  })
]
