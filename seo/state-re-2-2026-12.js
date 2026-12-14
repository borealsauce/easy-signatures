import { stateRE } from './state-re-2026-12.js'
import { checklist } from './layout.js'

// More state real estate guides (2026-12-14). Cites checked against azleg.gov, ncleg.gov, the Arizona Secretary of State, and Georgia code sources on this date.
export const STATE_RE_PAGES_2 = [
  stateRE({
    slug: 'arizona-real-estate-e-signature', state: 'Arizona',
    title: 'Arizona Real Estate E-Signatures: A.R.S. §44-7007 Explained',
    description: 'Are e-signatures valid for Arizona real estate? Yes, under Arizona’s UETA (A.R.S. §44-7007). What to upload, what still needs a notary, and pricing from 20¢.',
    lede: 'Arizona’s Electronic Transactions Act covers purchase contracts, disclosures, and addenda. Deeds still need a notary, and Arizona notaries can notarize online.',
    law: '<p>Arizona adopted the Uniform Electronic Transactions Act at A.R.S. Title 44, Chapter 26. Section 44-7007 says a record or signature can’t be denied legal effect solely because it’s electronic, and an electronic signature satisfies a law requiring a signature. The federal ESIGN Act also applies.</p>',
    forms: '<p>Upload the forms you’re licensed to use, such as your brokerage’s forms or association forms available to you as a member. We don’t provide or resell association forms.</p>' + checklist(['Residential purchase contract and counteroffers', 'Seller’s property disclosure statement', 'Buyer advisory acknowledgments', 'Addenda and inspection notices', 'Listing and buyer broker agreements']),
    deeds: '<p>Deeds need a notarized acknowledgment to be recorded. Arizona notaries with the right authorization can perform remote online notarizations (A.R.S. §41-263). Under SB 1479, effective September 12, 2026, Arizona notaries must also record the signer’s right thumbprint in their journal when notarizing deeds, per the Arizona Secretary of State. Your title and escrow company handles the closing package.</p>',
    faqs: [['Is an e-signed Arizona purchase contract valid?', 'Yes, under A.R.S. §44-7007 when the parties agree to sign electronically.'], ['Can an Arizona deed be notarized online?', 'Yes, by an Arizona notary authorized for remote online notarization, through the notary’s platform, not a plain e-signature tool.']]
  }),
  stateRE({
    slug: 'georgia-real-estate-e-signature', state: 'Georgia',
    title: 'Georgia Real Estate E-Signatures: O.C.G.A. §10-12-7 Explained',
    description: 'E-sign Georgia purchase agreements and disclosures under Georgia’s UETA (O.C.G.A. §10-12-7). What still needs a witness and notary, and pricing from 20¢.',
    lede: 'Georgia’s Uniform Electronic Transactions Act covers purchase agreements and disclosures. Deeds are different: Georgia has no remote online notarization for its notaries, and closings are attorney-run.',
    law: '<p>Georgia’s Uniform Electronic Transactions Act is O.C.G.A. §10-12-1 and following. Section 10-12-7 gives electronic records and signatures legal effect, and an electronic signature satisfies a law requiring a signature, when the parties agree to transact electronically. The federal ESIGN Act also applies.</p>',
    forms: '<p>Upload the forms you’re licensed to use, such as your brokerage’s forms or association forms available to you as a member. We don’t provide or resell association forms.</p>' + checklist(['Purchase and sale agreement and counteroffers', 'Seller’s property disclosure statement', 'Brokerage engagement agreements', 'Amendments and inspection notices', 'Exclusive listing agreements']),
    deeds: '<p>A Georgia deed is signed in front of an unofficial witness and a notary. As of 2026, Georgia hasn’t authorized remote online notarization for Georgia notaries: the 2026 bill carrying it (SB 8) failed in the Senate. Closings in Georgia are conducted by an attorney, who handles the deed and closing documents.</p>',
    faqs: [['Can a Georgia purchase agreement be signed electronically?', 'Yes, under O.C.G.A. §10-12-7 when the parties agree to do business electronically.'], ['Can I e-sign a deed in Georgia?', 'No. A deed needs a witness and a notary, and Georgia notaries currently require the signer to appear in person.']]
  }),
  stateRE({
    slug: 'north-carolina-real-estate-e-signature', state: 'North Carolina',
    title: 'North Carolina Real Estate E-Signatures: G.S. §66-317 Explained',
    description: 'E-sign North Carolina offers, disclosures, and addenda under the NC UETA (G.S. §66-317). What still needs a notary or attorney, and pricing from 20¢ a document.',
    lede: 'North Carolina’s Uniform Electronic Transactions Act covers offers, disclosures, and addenda. Deeds and closings run through a closing attorney.',
    law: '<p>North Carolina adopted the Uniform Electronic Transactions Act in Article 40 of Chapter 66 of the General Statutes. G.S. §66-317 gives electronic records, signatures, and contracts the same legal recognition as paper ones when the parties agree to transact electronically. The federal ESIGN Act also applies.</p>',
    forms: '<p>Upload the standard forms you’re licensed to use. We don’t provide or resell association forms. Common documents:</p>' + checklist(['Offer to purchase and contract, and counteroffers', 'Residential Property and Owners’ Association Disclosure Statement (required by G.S. Chapter 47E for most sales)', 'Mineral and oil and gas rights disclosure', 'Due diligence and repair addenda', 'Buyer agency and listing agreements']),
    deeds: '<p>Deeds need a notarized acknowledgment to be recorded, and North Carolina closings are handled by a closing attorney. North Carolina’s notary law (G.S. Chapter 10B) has its own rules for electronic and remote notarization; your closing attorney will tell you what they accept.</p>',
    faqs: [['Is an e-signed North Carolina offer valid?', 'Yes, under G.S. §66-317 when the parties agree to sign electronically.'], ['Who handles the deed?', 'Your closing attorney prepares and records it with a notarized acknowledgment.']]
  })
]
