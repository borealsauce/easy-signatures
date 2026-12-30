import { APP_LD, checklist, howToLd } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const send = cta => `<p><a class="s-btn" href="/#/signup" data-cta="${cta}">Send your first document free</a></p>`

function page(p) {
  return {
    ...p,
    lastmod: '2026-12-30',
    jsonld: p.howTo ? [howToLd(p.howTo), APP_LD] : [APP_LD],
    body: p.body.join('\n')
  }
}

const STATES = [
  {
    slug: 'california', name: 'California',
    law: 'California’s Uniform Electronic Transactions Act, Civil Code section 1633.1 and following',
    cite: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1633.1',
    citeName: 'California Legislative Information',
    note: 'California adopted UETA. A record or signature is not denied legal effect only because it is electronic, when the parties have agreed to do business electronically. The federal ESIGN Act also applies to transactions in or affecting interstate commerce.',
    local: 'A deed or another document that must be notarized or recorded still follows California notary and county recorder rules. An ordinary business contract, lease, or NDA usually does not need a notary.'
  },
  {
    slug: 'texas', name: 'Texas',
    law: 'Texas’s Uniform Electronic Transactions Act, Business and Commerce Code chapter 322',
    cite: 'https://statutes.capitol.texas.gov/Docs/BC/htm/BC.322.htm',
    citeName: 'Texas Statutes',
    note: 'Texas adopted UETA. Electronic records and signatures can satisfy a writing or signature requirement when the parties agree to transact electronically. ESIGN applies as well when the transaction affects interstate commerce.',
    local: 'Some Texas real estate documents that will be recorded still need a notary. A service agreement, change order, or lease renewal is usually signed without one, unless the form itself requires it.'
  },
  {
    slug: 'florida', name: 'Florida',
    law: 'Florida’s Uniform Electronic Transactions Act, Florida Statutes section 668.50',
    cite: 'https://www.flsenate.gov/Laws/Statutes/2024/668.50',
    citeName: 'Florida Senate',
    note: 'Florida adopted UETA. An electronic signature is not unenforceable only because it is electronic. The parties still have to agree to use electronic records, and other contract law still applies.',
    local: 'Florida deeds and some powers of attorney have their own signing and witnessing rules. Check the document type before you rely on an e-signature alone.'
  },
  {
    slug: 'new-york', name: 'New York',
    law: 'New York’s Electronic Signatures and Records Act, State Technology Law sections 301 through 309',
    cite: 'https://www.nycbar.org/issues-policy/advocacy-campaigns/ueta-esra-new-york-electronic-transactions-law/',
    citeName: 'New York City Bar',
    note: 'New York did not adopt UETA. It uses the Electronic Signatures and Records Act, which gives electronic signatures the same validity and effect as handwritten signatures. The federal ESIGN Act also applies to interstate transactions.',
    local: 'New York still excludes some records, and a document that must be notarized or filed with a court follows those separate rules. For a normal commercial agreement, an electronic signature can be enough.'
  },
  {
    slug: 'illinois', name: 'Illinois',
    law: 'Illinois’s Uniform Electronic Transactions Act, 815 ILCS 333',
    cite: 'https://ilga.gov/legislation/ilcs/ilcs3.asp?ActID=4165&ChapterID=67',
    citeName: 'Illinois General Assembly',
    note: 'Illinois adopted UETA in 2021, replacing its older Electronic Commerce Security Act. An electronic signature can satisfy a signature requirement when the parties agree to conduct the transaction electronically.',
    local: 'Wills and some notices are outside UETA. A business contract or HR form is generally within it, unless another law requires a wet signature or a notary.'
  },
  {
    slug: 'pennsylvania', name: 'Pennsylvania',
    law: 'Pennsylvania’s Electronic Transactions Act, 73 P.S. section 2260.101 and following',
    cite: 'https://www.legis.state.pa.us/WU01/LI/LI/US/HTM/1999/0/0069..HTM',
    citeName: 'Pennsylvania General Assembly',
    note: 'Pennsylvania’s Electronic Transactions Act covers electronic records and signatures in a transaction. It does not require anyone to use electronic means, and it applies when the parties agree to do so.',
    local: 'The act has exceptions, including laws that govern wills. A purchase agreement or contractor agreement is usually a transaction the act can cover.'
  },
  {
    slug: 'ohio', name: 'Ohio',
    law: 'Ohio’s Uniform Electronic Transactions Act, Revised Code chapter 1306',
    cite: 'https://codes.ohio.gov/ohio-revised-code/chapter-1306',
    citeName: 'Ohio Laws',
    note: 'Ohio’s UETA applies to electronic records and signatures relating to a transaction, with listed exceptions such as wills and most of the Uniform Commercial Code. The parties must agree to use electronic means.',
    local: 'If a lease, waiver, or vendor agreement is an ordinary contract, an electronic signature can satisfy a signature requirement. A document that must be notarized still needs a notary.'
  },
  {
    slug: 'georgia', name: 'Georgia',
    law: 'Georgia’s Uniform Electronic Transactions Act, O.C.G.A. section 10-12-1 and following',
    cite: 'https://georgiacommons.org/state/legislative/code/title/10/chapter/12',
    citeName: 'Georgia Code',
    note: 'Georgia’s UETA says a record or signature may not be denied legal effect only because it is electronic. The chapter applies to electronic records created on or after July 1, 2009.',
    local: 'Georgia still has separate rules for notarization and for documents that will be recorded. An everyday business form usually does not need those extra steps.'
  },
  {
    slug: 'north-carolina', name: 'North Carolina',
    law: 'North Carolina’s Uniform Electronic Transactions Act, General Statutes chapter 66, article 40',
    cite: 'https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_66/Article_40.html',
    citeName: 'North Carolina General Assembly',
    note: 'North Carolina’s UETA says a record, signature, or contract may not be denied legal effect only because it is electronic. The article lists notices it does not cover, including certain default, foreclosure, and eviction notices.',
    local: 'A landlord notice about a primary residence can have delivery rules that an ordinary contract does not. Use the notice method the lease and state law require.'
  },
  {
    slug: 'michigan', name: 'Michigan',
    law: 'Michigan’s Uniform Electronic Transactions Act, MCL 450.831 and following',
    cite: 'https://legislature.mi.gov/Laws/MCL?objectName=mcl-450-831',
    citeName: 'Michigan Legislature',
    note: 'Michigan’s UETA applies to electronic records and signatures relating to a transaction, with exceptions for wills and most of the Uniform Commercial Code. Agreement to use electronic means can be shown by the parties’ conduct.',
    local: 'A client engagement letter or vendor agreement is usually a transaction the act can cover. A recorded deed still follows Michigan recording and notary rules.'
  },
  {
    slug: 'new-jersey', name: 'New Jersey',
    law: 'New Jersey’s Uniform Electronic Transactions Act, N.J.S.A. 12A:12-1 and following',
    cite: 'https://pub.njleg.state.nj.us/Bills/2000/PL01/116_.HTM',
    citeName: 'New Jersey Legislature',
    note: 'New Jersey adopted UETA in 2001. The act applies to electronic records and signatures in a transaction, and it excludes wills, most of the Uniform Commercial Code, family-law matters, and court documents.',
    local: 'A commercial contract or permission form is generally outside those exclusions. A court filing follows the court’s own electronic filing rules.'
  },
  {
    slug: 'virginia', name: 'Virginia',
    law: 'Virginia’s Uniform Electronic Transactions Act, Code of Virginia section 59.1-479 and following',
    cite: 'https://law.lis.virginia.gov/vacodefull/title59.1/chapter42.1/',
    citeName: 'Virginia Law',
    note: 'Virginia’s UETA says a record or signature may not be denied legal effect only because it is electronic. An agreement to transact electronically that sits in a standard form has to be conspicuous and separately consented to.',
    local: 'If you send a Virginia contract for e-signature, the signer’s consent to do business electronically should be clear. Easy Digital Signatures asks each signer to consent before they sign.'
  },
  {
    slug: 'washington', name: 'Washington',
    law: 'Washington’s Uniform Electronic Transactions Act, RCW chapter 1.80',
    cite: 'https://app.leg.wa.gov/rcw/default.aspx?cite=1.80',
    citeName: 'Washington State Legislature',
    note: 'Washington adopted UETA in 2020 for records on or after June 11, 2020. Electronic records and signatures can satisfy writing and signature requirements when the parties agree to use them.',
    local: 'Washington also has separate rules for some recorded documents and for remote notarization. An ordinary agreement usually needs only the parties’ signatures.'
  },
  {
    slug: 'arizona', name: 'Arizona',
    law: 'the Arizona Electronic Transactions Act, A.R.S. section 44-7001 and following',
    cite: 'https://www.azleg.gov/ars/44/07001.htm',
    citeName: 'Arizona Legislature',
    note: 'Arizona’s electronic transactions act is the state’s version of the rules that give electronic records and signatures legal effect. The federal ESIGN Act applies as well when the transaction affects interstate commerce.',
    local: 'A recorded deed or a notarized affidavit still follows Arizona notary rules. A lease, waiver, or service agreement usually does not.'
  }
]

function statePage(s) {
  const path = '/is-an-electronic-signature-legal-in-' + s.slug
  return page({
    path,
    title: 'Is an Electronic Signature Legal in ' + s.name + '? ESIGN and State Law',
    description: 'Is an electronic signature legal in ' + s.name + '? A plain-English look at ' + s.law + ', the federal ESIGN Act, and the documents that are usually excluded. Not legal advice.',
    crumb: s.name, eyebrow: 'E-signature law',
    h1: 'Is an electronic signature legal in ' + s.name + '?',
    lede: 'For most everyday agreements, yes. ' + s.name + ' recognizes electronic signatures under ' + s.law + ', and the federal ESIGN Act applies to interstate commerce. This page is general information, not legal advice.',
    body: [
      card(`<h2>The state law</h2><p>${s.note}</p><p>Read the statute: <a href="${s.cite}" rel="nofollow noopener" target="_blank">${s.citeName}</a>. State legislatures amend these laws, so check the current text before you rely on it.</p>`),
      card(`<h2>The federal ESIGN Act</h2><p>The Electronic Signatures in Global and National Commerce Act, 15 U.S.C. section 7001 and following, says a signature, contract, or record relating to a transaction in or affecting interstate or foreign commerce may not be denied legal effect solely because it is electronic. ESIGN and the state law work together. Neither one forces a person to sign electronically.</p>
${checklist(['The signer has to intend to sign.', 'The parties have to agree to do business electronically.', 'The signed record has to be kept in a form that can be accurately reproduced.', 'Other contract rules, such as capacity and fraud, still apply.'])}`),
      card(`<h2>What is usually excluded</h2><p>ESIGN and most state electronic-transaction laws do not cover every document. Common exclusions include wills and testamentary trusts, some family-law matters, court orders, and certain notices about a primary residence, utilities, or insurance. ${s.local}</p><p>See <a href="/electronic-signature-laws-by-state">e-signature laws by state</a> and <a href="/notarization-vs-e-signature">notarization vs e-signature</a>.</p>`),
      card(`<h2>Signing a ${s.name} document online</h2><p>Upload the PDF, place the signature fields, and send a link. Each signer consents to sign electronically and signs in the browser. The finished PDF includes an audit certificate with timestamps and file fingerprints.</p>${send('legal-' + s.slug)}${PRICING_BLOCK}${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Is an electronic signature legal in ' + s.name + '?', 'For most business and personal agreements, yes. ' + s.name + ' has a statute that recognizes electronic signatures, and the federal ESIGN Act applies to interstate commerce. Some documents are excluded. This is not legal advice.'],
      ['Does ' + s.name + ' require special e-signature software?', 'No. The laws are technology-neutral. What matters is intent to sign, agreement to use electronic records, and a record that can be kept.'],
      ['Can every ' + s.name + ' document be e-signed?', 'No. Wills, some notices, and documents that must be notarized or recorded follow separate rules. Ask the person or office that will receive the document.']
    ]
  })
}

function usePage({ path, title, description, crumb, h1, lede, docs, extra, related, faqs, cta, steps }) {
  return page({
    path, title, description, crumb, eyebrow: 'Use case', h1, lede,
    howTo: { name: h1, path, steps },
    body: [
      card(`<h2>What to include</h2>${checklist(docs)}<p>${extra}</p>`),
      card(`<h2>How to e-sign it</h2><ol class="steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol>${HOW_IT_WORKS}${send(cta)}`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}<p>${related}</p>${LEGAL_NOTE}`)
    ],
    faqs
  })
}

export const LONGTAIL_BATCH4 = [
  ...STATES.map(statePage),
  usePage({
    path: '/e-sign-a-w-9',
    title: 'E-Sign a W-9: Send the IRS Form for Electronic Signature',
    description: 'E-sign a W-9 online. Send the IRS form, collect the signature, and keep the signed PDF with an audit certificate. First document free.',
    crumb: 'E-sign a W-9', h1: 'E-sign a W-9',
    lede: 'A vendor or contractor can sign a W-9 from a phone. Send the PDF, collect the signature, and keep the signed copy with the vendor file.',
    docs: ['The legal name and business name', 'The federal tax classification', 'The address', 'The taxpayer identification number, entered by the signer', 'The signature and date'],
    extra: 'The IRS form is the form to use. Do not recreate a W-9 from memory. The signer should type the tax ID themselves rather than sending it in an email.',
    related: 'Step-by-step signing notes: <a href="/sign-w-9-online">sign a W-9 online</a>.',
    cta: 'esign-w9',
    steps: ['Download the current W-9 from the IRS and upload the PDF.', 'Place a text field for the tax ID and a signature and date for the vendor.', 'Send the link. The vendor signs in the browser.', 'Save the signed PDF and the audit certificate with the vendor record.'],
    faqs: [
      ['Can a W-9 be signed electronically?', 'Yes. A W-9 can be signed electronically when the signer intends to sign and the signed form is kept. Follow the current IRS form instructions.'],
      ['Should the tax ID be in the email?', 'No. Let the signer enter it in a field on the form.'],
      ['Do I need an account to send a W-9?', 'Yes, the sender needs an account. The person signing does not.']
    ]
  }),
  usePage({
    path: '/e-sign-a-lease-renewal',
    title: 'E-Sign a Lease Renewal: Tenants Sign the New Term Online',
    description: 'E-sign a lease renewal. Send the renewal, collect every tenant signature, and keep the signed PDF. First document free.',
    crumb: 'E-sign a lease renewal', h1: 'E-sign a lease renewal',
    lede: 'A renewal is unfinished until every tenant signs. Send the PDF and let each tenant sign from a phone.',
    docs: ['The property address and the tenants’ names', 'The new start and end dates, or month-to-month terms', 'The new rent and the date it starts', 'Any change to the deposit or rules', 'Signature lines for the landlord and each tenant'],
    extra: 'Use your state renewal form when one is required. A renewal is not the place to hide a new lease term the tenant has not read.',
    related: 'Lease signing: <a href="/leases">leases</a> and <a href="/sign-lease-on-iphone">sign a lease on an iPhone</a>. Template: <a href="/rental-agreement-template">rental agreement</a>.',
    cta: 'esign-renewal',
    steps: ['Prepare the renewal PDF with the new term and rent.', 'Add each tenant and the landlord as signers.', 'Send the links before the current term ends.', 'Keep the signed renewal with the lease file.'],
    faqs: [
      ['Can tenants e-sign a lease renewal?', 'Yes. Each tenant can sign from the email link. Add every tenant who must sign the renewal.'],
      ['Does each tenant cost extra?', 'No. One document credit covers the renewal, however many people sign it.'],
      ['What if a tenant does not sign?', 'Send a reminder. Do not treat the renewal as signed until every required signature is on the PDF.']
    ]
  }),
  usePage({
    path: '/e-sign-a-permission-slip',
    title: 'E-Sign a Permission Slip: Parents Sign Without Printing',
    description: 'E-sign a permission slip. Send the slip, collect a parent signature on a phone, and keep the signed PDF. First document free.',
    crumb: 'E-sign a permission slip', h1: 'E-sign a permission slip',
    lede: 'A permission slip that stays in a backpack is not a signature. Send the PDF and the parent signs from a phone.',
    docs: ['The child’s name and the activity', 'The date, place, and who is supervising', 'Any medical or emergency note the form asks for', 'The parent or guardian signature and date'],
    extra: 'Follow your school or organization’s rules for student records. Send only the form the family needs to sign.',
    related: 'More detail: <a href="/sign-permission-slip">sign a permission slip</a> and <a href="/free-e-signature-for-schools">free e-signature for schools</a>.',
    cta: 'esign-permission',
    steps: ['Upload the permission slip PDF.', 'Place a signature and date for the parent or guardian.', 'Send the link to the parent’s email.', 'Save the signed slip before the activity.'],
    faqs: [
      ['Can a parent e-sign a permission slip?', 'Yes. The parent opens the link and signs on a phone. No account is required for the parent.'],
      ['Can both parents sign?', 'Yes. Add each parent as a signer if both signatures are required.'],
      ['Is the first slip free?', 'Yes. The first document is free after email verification.']
    ]
  }),
  usePage({
    path: '/e-sign-a-waiver',
    title: 'E-Sign a Waiver: Collect Signed Releases Online',
    description: 'E-sign a waiver or release. Send the form, collect the signature, and keep the signed PDF with an audit certificate.',
    crumb: 'E-sign a waiver', h1: 'E-sign a waiver',
    lede: 'A waiver helps only if the participant actually signed it. Send the PDF before the activity and keep the signed copy.',
    docs: ['The activity and the date', 'The risks the participant accepts', 'The release language your organization approved', 'An emergency contact if the form asks for one', 'The participant’s signature and date'],
    extra: 'Waiver enforceability depends on the state and the wording. Use the form your organization already approved.',
    related: 'Waiver workflow: <a href="/waiver-e-signature">waiver e-signature</a>.',
    cta: 'esign-waiver',
    steps: ['Upload the waiver PDF.', 'Place signature, date, and any fields the participant must complete.', 'Send the link before the activity starts.', 'Keep the signed waiver with the event file.'],
    faqs: [
      ['Can a participant e-sign a waiver on a phone?', 'Yes. The participant opens the link and signs in the browser.'],
      ['Should a minor’s waiver be signed by a parent?', 'Usually a parent or guardian signs for a minor. Follow your form and your state’s rules.'],
      ['What do I keep after signing?', 'Keep the signed PDF and the audit certificate.']
    ]
  }),
  usePage({
    path: '/e-sign-a-purchase-agreement',
    title: 'E-Sign a Purchase Agreement: Buyer and Seller Sign Online',
    description: 'E-sign a purchase agreement. Send the agreement, collect both signatures, and keep the signed PDF with an audit certificate.',
    crumb: 'E-sign a purchase agreement', h1: 'E-sign a purchase agreement',
    lede: 'A purchase agreement is ready when both sides have signed the same PDF. Send it and collect the signatures without mailing paper.',
    docs: ['The buyer and the seller', 'The item, property, or goods being sold', 'The price, deposit, and payment timing', 'The closing or delivery date', 'Signature lines for each party'],
    extra: 'A real estate purchase often uses a state or association form. A vehicle sale may also need a title transfer. Use those forms when they are required. A deed that will be recorded usually still needs a notary.',
    related: 'Related: <a href="/real-estate">real estate e-signatures</a> and <a href="/bill-of-sale-template">bill of sale template</a>.',
    cta: 'esign-purchase',
    steps: ['Upload the purchase agreement PDF.', 'Add the buyer and the seller as signers.', 'Place signature and date fields, and initials where the form asks for them.', 'Send the links and keep the signed PDF with the deal file.'],
    faqs: [
      ['Can a purchase agreement be e-signed?', 'Generally yes for the contract itself. A deed or title document that must be notarized or recorded follows those separate rules.'],
      ['Can the buyer sign on a phone?', 'Yes. The buyer opens the email link and signs in the browser.'],
      ['Should I use a state form?', 'Yes, when your state, brokerage, or the type of sale requires one.']
    ]
  }),
  usePage({
    path: '/e-sign-a-change-order',
    title: 'E-Sign a Change Order Before the Extra Work Starts',
    description: 'E-sign a change order. Send the price and scope change, collect the customer signature, and keep the signed PDF with the job file.',
    crumb: 'E-sign a change order', h1: 'E-sign a change order',
    lede: 'A change order that is only discussed on site is hard to prove later. Send the PDF and get the signature before the extra work starts.',
    docs: ['The original job and the change', 'The added or reduced price', 'Any schedule change', 'Signature lines for the customer and the contractor'],
    extra: 'Do not edit a signed change order. If the scope changes again, send a new change order.',
    related: 'More detail: <a href="/change-order-e-signature">change order e-signature</a> and <a href="/free-templates">the change order template</a>.',
    cta: 'esign-change-order',
    steps: ['Write the change, the price, and the schedule on the PDF.', 'Add the customer and the contractor as signers.', 'Send the link and wait for the signature before starting the extra work.', 'Keep the signed change order with the job file.'],
    faqs: [
      ['Can a customer e-sign a change order on site?', 'Yes. Send the change order and the customer can sign on a phone.'],
      ['Should the change order be signed before the work?', 'Yes. The signature records the price and scope both sides agreed to.'],
      ['What if the price changes again?', 'Send a new change order for a new signature.']
    ]
  })
]
