import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

// State real estate e-signature pages (2026-12-14). Statute cites checked against the state code sites on this date.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'

function stateRE({ slug, state, title, description, lede, law, forms, deeds, faqs }) {
  return {
    path: '/' + slug, title, description, eyebrow: 'Real estate · ' + state, crumb: state + ' real estate e-signatures',
    breadcrumbs: [['Home', '/'], ['Real estate agents', '/real-estate-agents'], [state, '/' + slug]],
    h1: 'E-signatures for ' + state + ' real estate',
    lede,
    jsonld: [APP_LD],
    body: [
      card('<h2>Is an e-signature valid in ' + state + '?</h2>' + law),
      card('<h2>Which forms to upload</h2>' + forms),
      card('<h2>What still needs ink or a notary</h2>' + deeds),
      card('<h2>How it works</h2>' + HOW_IT_WORKS + checklist(['Each buyer and seller signs from their own phone; no app or account.', 'Set signing order so the seller signs after the buyer, and an expiration date that matches the offer deadline.', 'Everyone gets the same flattened PDF with a certificate page for your transaction file.'])),
      card('<h2>Pricing for agents</h2><p>Built by a working California real estate broker who didn’t want another monthly plan. One credit covers one document with every party on it.</p>' + PRICING_BLOCK + '<p>More for agents: <a href="/real-estate-agents">e-signatures for agents</a>, <a href="/docusign-alternative-for-realtors">DocuSign alternative for realtors</a>, and free <a href="/real-estate-templates">real estate templates</a>.</p>'),
      card('<h2>Not legal advice</h2>' + LEGAL_NOTE)
    ].join('\n'),
    faqs: [...faqs, ['Do buyers and sellers need an account?', 'No. Each gets a secure link and signs in any browser.'], ['What does it cost?', 'Your first document is free, then $1 each, 10 for $5, or 50 for $10. No subscription.']]
  }
}

export const STATE_RE_PAGES = [
  stateRE({
    slug: 'california-real-estate-e-signature', state: 'California',
    title: 'California Real Estate E-Signatures: Civil Code §1633.7, Pay per Document',
    description: 'Are e-signatures valid for California real estate? Yes, under California’s UETA (Civil Code §1633.7). What to upload, what still needs a notary, and pricing from 20¢.',
    lede: 'California’s Uniform Electronic Transactions Act lets buyers, sellers, and agents sign purchase agreements, disclosures, and addenda electronically. Deeds are a different story.',
    law: '<p>California adopted the Uniform Electronic Transactions Act at Civil Code §1633.1 and following. Section 1633.7 says a signature or contract may not be denied legal effect solely because it is electronic, and an electronic signature satisfies a law that requires a signature. The parties have to agree to do business electronically, which can be inferred from their conduct (§1633.5).</p><p>The federal ESIGN Act says the same for transactions in interstate commerce. Section 1633.3 lists what UETA doesn’t cover, such as wills and codicils.</p>',
    forms: '<p>Upload the PDF you’re licensed to use: your brokerage’s forms, or association forms you can access as a member. We don’t provide or resell association forms. Common documents agents send:</p>' + checklist(['Residential purchase agreement and counteroffers', 'Agency disclosure and buyer representation agreement', 'Transfer Disclosure Statement and other seller disclosures', 'Addenda, contingency removals, and requests for repair', 'Listing agreements']),
    deeds: '<p>Grant deeds and other documents recorded with the county need a notarized acknowledgment. As of 2026, California notaries can’t notarize remotely: the signer must appear in person. California’s Online Notarization Act (SB 696) takes effect when the Secretary of State’s system is ready, by January 1, 2030 at the latest. Your escrow or title company handles recording.</p>',
    faqs: [['Can a California purchase agreement be signed electronically?', 'Yes. California’s UETA (Civil Code §1633.7) gives electronic signatures the same effect as handwritten ones when the parties agree to sign electronically.'], ['Can I e-sign a grant deed in California?', 'A deed to be recorded needs a notarized acknowledgment, and California notaries currently require the signer to appear in person.']]
  }),
  stateRE({
    slug: 'texas-real-estate-e-signature', state: 'Texas',
    title: 'Texas Real Estate E-Signatures: TREC Forms, UETA, Pay per Document',
    description: 'E-sign TREC promulgated contracts and addenda in Texas under the Texas UETA (Bus. & Com. Code ch. 322). What to upload, what needs a notary, and pricing from 20¢.',
    lede: 'Texas lets buyers and sellers sign TREC contracts, addenda, and notices electronically. Upload the current TREC form, place fields, and send.',
    law: '<p>Texas adopted the Uniform Electronic Transactions Act in Chapter 322 of the Business and Commerce Code. Section 322.007 gives electronic records and signatures the same legal effect as paper ones, when the parties agree to transact electronically. The federal ESIGN Act also applies.</p>',
    forms: '<p>Texas license holders generally must use the contract and addendum forms TREC has promulgated for the transaction (22 TAC §537.11), with limited exceptions. TREC publishes every current form free on <a href="https://www.trec.texas.gov" rel="noopener">trec.texas.gov</a>: download the current version, upload it here, and place the signature and initial fields. Fill in blanks; don’t change the form’s text.</p>' + checklist(['One to Four Family Residential Contract (Resale) and addenda', 'Seller’s Disclosure Notice', 'Third Party Financing Addendum', 'Amendment to contract', 'Notice of Buyer’s Termination of Contract', 'Information About Brokerage Services (IABS)']),
    deeds: '<p>Deeds filed with the county clerk need a notarized acknowledgment. Texas has allowed online notarization by commissioned online notaries since 2018 (Government Code ch. 406, subchapter C), and county clerks accept electronic recording. Your title company usually handles closing documents.</p>',
    faqs: [['Can I e-sign TREC forms?', 'Yes. Upload the current TREC form from trec.texas.gov and send it. Texas UETA gives the electronic signatures legal effect.'], ['Do you provide TREC forms?', 'No. TREC publishes them free; download the current version from trec.texas.gov.']]
  }),
  stateRE({
    slug: 'florida-real-estate-e-signature', state: 'Florida',
    title: 'Florida Real Estate E-Signatures: Fla. Stat. §668.50, Pay per Document',
    description: 'E-sign Florida purchase contracts, addenda, and disclosures under Florida’s UETA (Fla. Stat. §668.50). What to upload, what needs witnesses or a notary, from 20¢.',
    lede: 'Florida’s Uniform Electronic Transaction Act covers purchase contracts, addenda, and disclosures. Deeds need witnesses and a notary, which Florida also allows online.',
    law: '<p>Florida’s Uniform Electronic Transaction Act is Fla. Stat. §668.50. It says a record or signature may not be denied legal effect solely because it is electronic, and that an electronic signature satisfies a law requiring a signature, when the parties agree to transact electronically. The federal ESIGN Act also applies.</p>',
    forms: '<p>Upload the contract forms you’re licensed to use, such as your brokerage’s forms or association forms available to you as a member. We don’t provide or resell association forms.</p>' + checklist(['Residential purchase contracts and counteroffers', 'Addenda and riders (inspection, financing, HOA/condo)', 'Seller’s property disclosure', 'Brokerage relationship disclosures', 'Exclusive listing and buyer brokerage agreements']),
    deeds: '<p>A Florida deed needs two subscribing witnesses and a notarized acknowledgment to be recorded. Florida has authorized remote online notarization since January 1, 2020 (Fla. Stat. ch. 117, part II), including remote witnessing. Your title agent or closing attorney handles the deed and closing package.</p>',
    faqs: [['Is an e-signed Florida purchase contract valid?', 'Yes, under Fla. Stat. §668.50 when the parties agree to sign electronically.'], ['Can I e-sign a Florida deed?', 'Deeds need two witnesses and a notary. Florida allows that through a registered online notary, not a plain e-signature tool.']]
  })
]
