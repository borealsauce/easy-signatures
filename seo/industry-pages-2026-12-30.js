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
      card(`<h2>How teams use it</h2>${why}`),
      card(`<h2>Free template</h2><p><a href="/templates/${template.file}" download data-cta="industry-template">${template.title} (PDF)</a>. ${template.note} Download it, fill in the blanks, then upload it and place signature fields.</p>`),
      card(`<h2>How sending works</h2>${HOW_IT_WORKS}`),
      card(`<h2>Know the rules</h2>${caution}${LEGAL_NOTE}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}`)
    ].join('\n'),
    faqs
  }
}

export const INDUSTRY_PAGES_MORE = [
  industry({
    path: '/e-signature-for-mobile-home-parks',
    title: 'E-Signatures for Mobile Home and RV Parks',
    description: 'Send lot rules, site acknowledgments, and park paperwork for signature. Residents sign on a phone. First document free. Not a substitute for required notices.',
    crumb: 'Mobile home and RV parks',
    h1: 'E-signatures for mobile home parks and RV parks',
    lede: 'Send lot rules and site acknowledgments for signature. Use your own lease and any notice your state requires.',
    docs: ['Lot or site rules acknowledgments', 'RV site agreements you already use', 'Move-in checklists', 'Pet or vehicle addenda', 'Vendor agreements for park services'],
    why: '<p>Park offices often need a signed acknowledgment, not a long contract rewrite. Upload the PDF you already use, or start from the blank rules acknowledgment. Each resident gets a link and signs on a phone.</p><p>Some notices for a primary residence have delivery rules that an ordinary signing link does not satisfy. Check those rules before you rely on email.</p>',
    caution: '<p>Leases and many acknowledgments can generally be signed electronically. Eviction, default, and some housing notices are treated differently under the ESIGN Act and state law. This is not legal advice.</p>',
    template: { file: 'lot-rules-acknowledgment.pdf', title: 'Lot or site rules acknowledgment', note: 'A blank page for confirming that someone received the written rules.' },
    faqs: [
      ['Can a resident sign on a phone?', 'Yes. The signing link opens in a mobile browser. The resident does not need an account.'],
      ['Does this replace a park lease?', 'No. Use the lease and notices your state or your attorney requires. The template only acknowledges receipt of rules.'],
      ['What does it cost?', 'The first document is free after you verify your email. After that, $1 each, 10 for $5, or 50 for $10.']
    ]
  }),
  industry({
    path: '/e-signature-for-staffing-agencies',
    title: 'E-Signatures for Staffing Agencies and HR',
    description: 'Send assignment acknowledgments, offer letters, and policy sign-offs. Workers sign on a phone. First document free. Check agency rules for I-9 and W-4.',
    crumb: 'Staffing and HR',
    h1: 'E-signatures for staffing agencies',
    lede: 'Send the assignment details and policy acknowledgments the same day you place someone. The worker signs from a phone.',
    docs: ['Assignment acknowledgments', 'Offer letters', 'Handbook acknowledgments', 'Confidentiality agreements', 'Timesheet or policy sign-offs'],
    why: '<p>A placement should not wait on a printer. Upload your assignment sheet, place signature and date fields, and send the link. Save the sheet as a template for the next placement.</p><p>HR onboarding has its own page: <a href="/hr-onboarding">HR onboarding</a>.</p>',
    caution: '<p>Many employment documents can be signed electronically. Form I-9 and Form W-4 have their own agency rules. Check that guidance before using a general e-signature tool for those forms. This is not legal advice.</p>',
    template: { file: 'staffing-assignment-acknowledgment.pdf', title: 'Staffing assignment acknowledgment', note: 'A blank page for confirming that a worker received the assignment details.' },
    faqs: [
      ['Does the worker need an account?', 'No. They open the email link and sign in the browser.'],
      ['Can I use this for Form I-9?', 'Do not assume a general signing tool meets I-9 rules. Check the current agency requirements first.'],
      ['What does it cost?', 'The first document is free. After that you pay per document, with no monthly plan.']
    ]
  }),
  industry({
    path: '/e-signature-for-healthcare-intake',
    title: 'E-Signatures for Clinic Intake Acknowledgments',
    description: 'Collect a signature on a blank intake acknowledgment. Do not upload protected health information. We do not claim HIPAA compliance and do not sign BAAs.',
    crumb: 'Healthcare intake',
    h1: 'Intake acknowledgments, without a HIPAA claim',
    lede: 'Use this for a blank policy acknowledgment only. Do not upload forms that contain protected health information.',
    docs: ['Office policy acknowledgments with no medical details', 'Visitor or appointment policy sign-offs with no health information', 'Vendor agreements that contain no patient data'],
    why: '<p>An office may want a signature that someone received a policy. That is different from storing a medical record. Keep health details in the system your practice already uses for records.</p><p>Easy Digital Signatures does not sign Business Associate Agreements. Do not upload intake packets, charts, lab results, or any form that includes protected health information.</p>',
    caution: '<p>This page is not a HIPAA compliance statement. We do not claim that the service is HIPAA compliant. If a form includes health information, use a system that is set up for that data. This is not legal advice.</p>',
    template: { file: 'clinic-intake-acknowledgment.pdf', title: 'Clinic intake acknowledgment', note: 'A blank acknowledgment with no medical fields. Do not add health details to it.' },
    faqs: [
      ['Is Easy Digital Signatures HIPAA compliant?', 'We do not claim HIPAA compliance, and we do not sign Business Associate Agreements. Do not upload protected health information.'],
      ['What can I send?', 'A blank acknowledgment that someone received office policies, with no medical details on the page.'],
      ['Can a patient sign on a phone?', 'Yes, if the page you send contains no protected health information. They sign from the email link.']
    ]
  }),
  industry({
    path: '/e-signature-for-auto-dealers',
    title: 'E-Signatures for Auto Dealers',
    description: 'Send delivery acknowledgments and bills of sale for signature. Buyers sign on a phone. First document free. Use your required purchase forms.',
    crumb: 'Auto dealers',
    h1: 'E-signatures for auto dealers',
    lede: 'Get a delivery acknowledgment or bill of sale signed before the buyer leaves. Use the purchase forms your state and lender require.',
    docs: ['Vehicle delivery acknowledgments', 'Bills of sale', 'We-owe or accessory acknowledgments', 'Service agreements'],
    why: '<p>Upload the dealer form you are required to use, or start from the blank delivery acknowledgment. The buyer signs on a phone. You keep the signed PDF and the audit certificate.</p><p>Financing, title, and odometer forms can have their own rules. Follow those rules even when other pages are signed electronically.</p>',
    caution: '<p>Many sale documents can be signed electronically. Title, odometer, and financing documents may require specific forms or wet signatures. Check your state and lender requirements. This is not legal advice.</p>',
    template: { file: 'vehicle-delivery-acknowledgment.pdf', title: 'Vehicle delivery acknowledgment', note: 'A blank page for confirming delivery. It does not replace the purchase contract.' },
    faqs: [
      ['Does this replace the purchase contract?', 'No. Use the contract and disclosures your state and lender require. The template only acknowledges delivery.'],
      ['Can the buyer sign on a phone?', 'Yes. The link opens in a mobile browser, with no account.'],
      ['What does it cost?', 'The first document is free. After that, one credit covers one document, however many people sign it.']
    ]
  })
]
