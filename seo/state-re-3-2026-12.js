import { stateRE } from './state-re-2026-12.js'
import { checklist } from './layout.js'

// State real estate guides, batch 3 (2026-12-14). Section cites checked against official or code-site pages on this date.
const forms = items => '<p>Upload the forms you’re licensed to use, such as your brokerage’s forms or association forms available to you as a member. We don’t provide or resell association forms.</p>' + checklist(items)
const common = ['Purchase contract and counteroffers', 'Seller’s property disclosure', 'Addenda and inspection notices', 'Agency and brokerage disclosures', 'Listing and buyer agency agreements']

export const STATE_RE_PAGES_3 = [
  stateRE({
    slug: 'colorado-real-estate-e-signature', state: 'Colorado',
    title: 'Colorado Real Estate E-Signatures: C.R.S. §24-71.3-107 Explained',
    description: 'E-sign Colorado contracts, disclosures, and addenda under Colorado’s UETA (C.R.S. §24-71.3-107). What to upload, what needs a notary, and pricing from 20¢.',
    lede: 'Colorado’s Uniform Electronic Transactions Act covers contracts, disclosures, and addenda. Deeds that get recorded still need a notarized acknowledgment.',
    law: '<p>Colorado adopted the Uniform Electronic Transactions Act in Article 71.3 of Title 24 of the Colorado Revised Statutes. Section 24-71.3-107 gives electronic records, signatures, and contracts legal recognition: they can’t be denied legal effect solely because they’re electronic. The parties have to agree to transact electronically. The federal ESIGN Act also applies.</p>',
    forms: forms(common),
    deeds: '<p>Deeds and other documents recorded with the county clerk need a notarized acknowledgment. Colorado authorizes notaries to notarize remotely, subject to its notary rules and the platform your notary or title company uses. Your title company handles the closing package and recording.</p>',
    faqs: [['Is an e-signed Colorado contract valid?', 'Yes, under C.R.S. §24-71.3-107 when the parties agree to sign electronically.'], ['Who handles the deed?', 'Your title company or closing agent, with a notarized acknowledgment.']]
  }),
  stateRE({
    slug: 'washington-real-estate-e-signature', state: 'Washington',
    title: 'Washington Real Estate E-Signatures: RCW 1.80.060 Explained',
    description: 'E-sign Washington purchase agreements, disclosures, and addenda under Washington’s UETA (RCW 1.80.060). What to upload, what needs a notary, and pricing from 20¢.',
    lede: 'Washington’s Uniform Electronic Transactions Act covers purchase agreements, disclosures, and addenda. Recorded deeds still need a notarized acknowledgment.',
    law: '<p>Washington’s Uniform Electronic Transactions Act is Chapter 1.80 of the Revised Code of Washington. RCW 1.80.060 says a record or signature may not be denied legal effect solely because it’s electronic, and an electronic signature satisfies a law requiring a signature. The parties have to agree to transact electronically. The federal ESIGN Act also applies.</p>',
    forms: forms(common),
    deeds: '<p>Deeds recorded with the county need a notarized acknowledgment. Washington authorizes electronic and remote notarization by notaries who meet its requirements. Your escrow officer arranges signing and recording.</p>',
    faqs: [['Is an e-signed Washington purchase agreement valid?', 'Yes, under RCW 1.80.060 when the parties agree to sign electronically.'], ['Who arranges the deed signing?', 'Your escrow officer or closing agent.']]
  }),
  stateRE({
    slug: 'nevada-real-estate-e-signature', state: 'Nevada',
    title: 'Nevada Real Estate E-Signatures: NRS 719.240 Explained',
    description: 'E-sign Nevada purchase agreements, disclosures, and addenda under Nevada’s UETA (NRS 719.240). What to upload, what needs a notary, and pricing from 20¢.',
    lede: 'Nevada’s Uniform Electronic Transactions Act covers purchase agreements, disclosures, and addenda. Recorded deeds still need a notarized acknowledgment.',
    law: '<p>Nevada’s electronic transactions law is Chapter 719 of the Nevada Revised Statutes. NRS 719.240 gives electronic records, signatures, and contracts legal recognition: they can’t be denied legal effect solely because they’re electronic. The federal ESIGN Act also applies.</p>',
    forms: forms(common),
    deeds: '<p>Deeds recorded with the county need a notarized acknowledgment. Nevada has authorized electronic notarization for years; the notary and your title or escrow company decide how the signing happens.</p>',
    faqs: [['Is an e-signed Nevada contract valid?', 'Yes, under NRS 719.240 when the parties agree to sign electronically.'], ['Can I e-sign a deed?', 'A deed to be recorded needs a notarized acknowledgment, arranged through your title or escrow company.']]
  }),
  stateRE({
    slug: 'tennessee-real-estate-e-signature', state: 'Tennessee',
    title: 'Tennessee Real Estate E-Signatures: T.C.A. §47-10-107 Explained',
    description: 'E-sign Tennessee purchase agreements, disclosures, and addenda under Tennessee’s UETA (T.C.A. §47-10-107). What needs a notary, and pricing from 20¢.',
    lede: 'Tennessee’s Uniform Electronic Transactions Act covers purchase agreements, disclosures, and addenda. Recorded deeds still need a notarized acknowledgment.',
    law: '<p>Tennessee adopted the Uniform Electronic Transactions Act in Title 47, Chapter 10 of the Tennessee Code. Section 47-10-107 gives electronic records, signatures, and contracts legal recognition: they can’t be denied legal effect solely because they’re electronic. The federal ESIGN Act also applies.</p>',
    forms: forms(common),
    deeds: '<p>Deeds recorded with the register of deeds need a notarized acknowledgment, usually arranged through your title company or closing attorney. Tennessee allows online notarization by authorized notaries, subject to its notary rules.</p>',
    faqs: [['Is an e-signed Tennessee contract valid?', 'Yes, under T.C.A. §47-10-107 when the parties agree to sign electronically.'], ['Who handles the deed?', 'Your title company or closing attorney.']]
  })
]
