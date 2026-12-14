import { useCase } from './pages.js'
import { checklist } from './layout.js'
import { tplLink } from './gen-template-list.js'

// Industry pages (2026-12-14). Costs use list prices on /e-signature-pricing.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'

export const INDUSTRY_PAGES_5 = [
  useCase({
    slug: 'e-signature-for-property-managers', crumb: 'Property managers',
    title: 'E-Signatures for Property Managers: Leases, Renewals, Owner Agreements',
    description: 'Send leases, renewals, addenda, owner agreements, and vendor contracts for e-signature. Bulk send, templates, and team accounts. About 20¢ a document in a 50-pack.',
    h1: 'E-signatures for property managers',
    lede: 'Leases, renewals, move-in paperwork, owner agreements, and vendor contracts, signed from any phone. Pay per document instead of a seat per leasing agent.',
    docs: ['Residential and commercial leases', 'Lease renewals and rent-change acknowledgments', 'Pet, parking, storage, and utility addenda', 'Move-in and move-out inspection checklists', 'Property management agreements with owners', 'Vendor and contractor service agreements'],
    why: '<p>A small portfolio can produce hundreds of signatures a year, and most e-signature plans charge per user per month. Here one credit covers one document, however many tenants, co-signers, and owners sign it, and a team shares the same credit balance.</p><p>Save each lease and addendum as a template with fields already placed by role. Renewal season? <a href="/bulk-send-documents-for-signature">Bulk send</a> sends a one-signer template, like a renewal or rent-change acknowledgment, to every tenant on a CSV, each getting their own copy.</p>',
    extra: card('<h2>What a year costs</h2>' + checklist(['100 units, one renewal each plus 30 new leases: 130 documents, about <b>$30</b> with packs.', '250 documents a year (leases, addenda, owner and vendor agreements): five 50-packs, <b>$50</b>.', 'No seats: add your leasing staff to the team at no extra charge.']) + '<p>Compare with subscription plans in the <a href="/esignature-cost-calculator">cost calculator</a>.</p>'),
    caution: '<p>Leases can generally be signed electronically under the federal ESIGN Act and state UETA laws. The ESIGN Act excludes some notices, such as notices of default, foreclosure, or eviction for a primary residence, from electronic delivery, and state landlord-tenant laws set their own disclosure and notice rules. Some disclosures, like the federal lead-based paint disclosure for pre-1978 housing, have their own content requirements.</p>',
    faqs: [['Can every tenant on a lease sign separately?', 'Yes. Each tenant and co-signer gets their own link, and the lease completes when everyone has signed.'], ['Can my leasing team share credits?', 'Yes. Invite them to your team; everyone sends from the same credit balance.'], ['Can I send one renewal to many tenants at once?', 'Yes. For one-signer templates, bulk send takes a CSV of names and emails and sends each person their own copy. Each copy uses one credit. Multi-tenant leases go out one at a time.']],
    moreFaqs: [['Do tenants need an account?', 'No. They sign in any browser on a phone or computer.']]
  }),
  useCase({
    slug: 'e-signature-for-insurance-agents', crumb: 'Insurance agents',
    title: 'E-Signatures for Insurance Agents: Forms and Acknowledgments',
    description: 'Send agency forms, coverage acknowledgments, broker-of-record letters, and agency agreements for e-signature. First document free, then $1 or less. No subscription.',
    h1: 'E-signatures for independent insurance agents',
    lede: 'Get agency forms and acknowledgments signed from your client’s phone, with an audit certificate for your file. No monthly plan to carry between busy seasons.',
    docs: ['Coverage selection and rejection acknowledgments', 'Broker-of-record and agent-of-record letters', 'Agency service agreements and fee disclosures', 'Client authorization and information-release forms', 'Signed quotes and proposal acceptances', 'Producer and sub-agent agreements'],
    why: '<p>Independent agents often sign a burst of documents at renewal time, then very few. Pay per document fits that: no seat sitting idle in a slow month. Clients sign from a text-message-friendly link with no app, and you get one flattened PDF with a certificate page showing who signed and when.</p><p>Save the forms you send often as templates, set reminders so a signature doesn’t hold up a bind, and add the client’s spouse or business partner as a second signer.</p>',
    caution: '<p>E-signatures are generally valid for insurance transactions under the ESIGN Act and state UETA laws, and many state insurance codes address electronic delivery and signatures directly. Carriers can require their own forms or their own e-signature process for applications and policy changes, so follow each carrier’s rules. Some notices, such as cancellation or nonrenewal of health or life insurance, are excluded from the ESIGN Act’s electronic-delivery rules.</p>',
    faqs: [['Can I use carrier application forms?', 'You can upload any PDF you’re allowed to use. If a carrier requires its own e-signature system for an application, use theirs for that form.'], ['Is there a proof-of-signature record?', 'Yes. Each completed document includes a certificate page with each signer’s email, timestamps, IP address, and a SHA-256 fingerprint you can check on our verify page.']],
    moreFaqs: [['Is this HIPAA-compliant for health insurance forms?', 'We don’t sign Business Associate Agreements, so don’t use it for forms containing protected health information.']]
  }),
  useCase({
    slug: 'e-signature-for-photographers', crumb: 'Photographers',
    title: 'E-Signatures for Photographers: Contracts and Model Releases',
    description: 'Send photography contracts, model releases, and second-shooter agreements for e-signature. Clients sign on their phone. First document free, then $1 or less.',
    h1: 'E-signatures for photographers and videographers',
    lede: 'Wedding and session contracts, model releases, and second-shooter agreements, signed from your client’s phone before the deposit is due.',
    docs: ['Wedding and event photography contracts', 'Portrait and session agreements', 'Model releases (adult)', 'Minor model releases signed by a parent or guardian', 'Second-shooter and assistant agreements', 'Image licensing agreements'],
    why: '<p>Booking season is busy and the rest of the year is quiet, so a monthly e-signature plan often costs more than the contracts are worth. Here you pay per document: a 50-pack is $10, which is 20¢ a contract.</p><p>Save your contract as a template with the client’s name, date, and package fields in place. For a minor’s release, add the parent or guardian as the signer. Both couples on a wedding contract can sign from their own phones.</p>',
    extra: card('<h2>Typical year</h2>' + checklist(['25 weddings plus 35 sessions: 60 documents, <b>$15</b> (your free first document, a 50-pack, and a 10-pack).', 'Add a release for every model shoot without thinking about envelope limits.', 'Signing a release a client sent you? Use the free <a href="/sign-pdf-online">PDF signer</a>.']) + '<p>Free blank templates: ' + tplLink('photo-release-form.pdf') + ' and ' + tplLink('simple-service-agreement.pdf') + '.</p>'),
    caution: '<p>Contracts and releases can generally be signed electronically under the ESIGN Act and state UETA laws. Rules on minors, publicity rights, and image use vary by state, so have your contract and release wording reviewed for where you work.</p>',
    faqs: [['Can a parent sign a release for a minor?', 'Yes. Add the parent or guardian as the signer, with fields for the minor’s name.'], ['Can I collect a deposit with the contract?', 'Not inside the signing flow. Send your invoice or payment link separately, or include it in the email message.']],
    moreFaqs: [['Do clients need an account?', 'No. They sign in any browser, no app.']]
  })
]
