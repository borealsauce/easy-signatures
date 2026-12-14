import { useCase } from './pages.js'
import { checklist } from './layout.js'
import { tplLink } from './gen-template-list.js'

// Round S use-case pages (2026-12-14).
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const tplCard = (f, extra) => card('<h2>Free template</h2><p>' + tplLink(f) + '. Download it, fill in the blanks, then upload it here and place signature fields, or print it.</p>' + (extra || ''))

export const USECASE_PAGES_8 = [
  useCase({
    slug: 'home-inspection-agreement-e-signature', crumb: 'Home inspectors',
    title: 'Home Inspection Agreement E-Signature: Clients Sign Before the Inspection',
    description: 'Send home inspection agreements for e-signature so clients sign from their phone before you arrive. Free agreement shell PDF. First document free, then $1 or less.',
    h1: 'Get the inspection agreement signed before you arrive',
    lede: 'Send the agreement when the client books. They sign on their phone, and you start the inspection with the scope, fee, and limits already agreed.',
    docs: ['Home inspection agreements', 'Add-on service agreements (radon, sewer scope, termite)', 'Pre-listing inspection agreements', 'Re-inspection agreements', 'Report delivery and payment acknowledgments', 'Inspector subcontractor agreements'],
    why: '<p>Inspectors often meet the buyer on site, with the agent waiting and the clock running. Sending the agreement at booking moves the signature out of the driveway and gives you a signed copy before you arrive.</p><p>Save your agreement as a template with the client name, property address, fee, and signature fields in place. A 50-pack is $10, so each inspection agreement costs about 20¢.</p>',
    extra: tplCard('home-inspection-agreement-shell.pdf', checklist(['State the scope and the standards you inspect to.', 'State the fee and when it is due.', 'State when the client gets the report.', 'Have your own limits and liability terms reviewed for your state.'])),
    caution: '<p>Home inspection is licensed or regulated in many states, and some require specific contract terms or limit how liability can be capped. E-signatures are generally valid under the ESIGN Act and state UETA laws, but the agreement’s contents must follow your state’s rules. The shell above is a starting point, not legal advice.</p>',
    faqs: [['Can the client sign before the inspection day?', 'Yes. Send the link at booking; they sign in any browser, no app or account.'], ['Can I add both spouses as signers?', 'Yes. Add each as a signer; the document completes when everyone has signed.']]
  }),
  useCase({
    slug: 'moving-company-e-signature', crumb: 'Moving companies',
    title: 'Moving Company Contracts E-Signature: Estimates and Agreements by Phone',
    description: 'Send moving estimates, service agreements, and inventory acknowledgments for e-signature. Customers sign from their phone. First document free, then $1 or less.',
    h1: 'E-signatures for movers: estimates and agreements signed by phone',
    lede: 'Send the estimate and service agreement the day the customer books, and lock the move date with a signature instead of a phone call.',
    docs: ['Moving estimates and service agreements', 'Inventory and condition acknowledgments', 'Valuation or protection election forms', 'Storage agreements', 'Additional-service approvals (stairs, long carry, packing)', 'Delivery and completion acknowledgments'],
    why: '<p>Moving is a busy-season business: lots of one-off customers, short deadlines, and a lot of paper. A signed agreement tied to a date and an estimate gives both sides a clear record of what was agreed.</p><p>Use pay-per-document credits so you aren’t paying for a plan in the off-season. Buy a pack once and use the credits whenever you send.</p>',
    caution: '<p>Household goods movers are regulated. Interstate moves fall under federal rules with required documents and customer disclosures, and many states regulate intrastate movers too. E-signatures are generally valid under the ESIGN Act and state UETA laws, but check which forms you are required to provide and how they must be delivered.</p>',
    faqs: [['Can a customer sign on moving day from their phone?', 'Yes. They open the link and sign in a browser, no app.'], ['Can I send an additional-service approval mid-move?', 'Yes. Send it as a new document, or reuse a saved template.']]
  }),
  useCase({
    slug: 'personal-trainer-e-signature', crumb: 'Personal trainers',
    title: 'Personal Trainer Agreements E-Signature: Waivers and Client Contracts',
    description: 'Send training agreements, liability waivers, and package terms for e-signature. Clients sign from their phone before the first session. First document free.',
    h1: 'Trainer agreements and waivers signed before session one',
    lede: 'Send the training agreement and waiver when a client signs up. They complete it on their phone and arrive ready to train.',
    docs: ['Personal training agreements', 'Liability waivers and assumption-of-risk forms', 'Package and cancellation policy acknowledgments', 'Photo and testimonial releases', 'Health questionnaire acknowledgments', 'Online coaching agreements'],
    why: '<p>Independent trainers and coaches juggle new clients, gym rules, and their own policies. A saved template means every client gets the same agreement, and you can see who still hasn’t signed.</p><p>Use <a href="/free-templates">our free photo release template</a> for testimonials, and see the <a href="/waiver-e-signature">waiver guide</a> for how e-signed waivers work.</p>',
    caution: '<p>Whether a liability waiver is enforceable varies by state, and many courts look closely at how it is worded. E-signatures are generally valid under the ESIGN Act and state UETA laws. Have your waiver reviewed for your state, and collect only the health information you need.</p>',
    faqs: [['Can clients sign the waiver on their phone?', 'Yes. No app or account.'], ['Can minors sign?', 'A parent or guardian generally signs for a minor. Add them as the signer.']]
  }),
  useCase({
    slug: 'landscaping-service-agreement-e-signature', crumb: 'Landscaping and lawn care',
    title: 'Landscaping and Lawn Care Agreements E-Signature: Quotes Signed Fast',
    description: 'Send landscaping quotes, recurring lawn care agreements, and change approvals for e-signature. Free service agreement template. First document free.',
    h1: 'Get landscaping quotes and service agreements signed fast',
    lede: 'Send the quote right after the walkthrough. A signed approval on the customer’s phone gets the job on your schedule before someone else’s.',
    docs: ['Landscaping quotes and project agreements', 'Recurring lawn care service agreements', 'Seasonal cleanup and snow removal contracts', 'Irrigation and installation change approvals', 'Property access and pet acknowledgments', 'Subcontractor agreements'],
    why: '<p>Seasonal service businesses win by responding quickly. Send the agreement from your phone, and the customer signs the same day. For recurring service, one agreement covers the season.</p><p>Start from <a href="/templates/simple-service-agreement.pdf">our free simple service agreement</a> and save yours as a template. Each document is $1 or less, and about 20¢ in a 50-pack.</p>',
    extra: tplCard('simple-service-agreement.pdf'),
    caution: '<p>Contractor licensing for landscaping and irrigation work varies by state, and home improvement contract rules, including cancellation rights, may apply to larger projects. E-signatures are generally valid under the ESIGN Act and state UETA laws. Check your state’s rules for your type of work.</p>',
    faqs: [['Can customers approve a quote on their phone?', 'Yes. They open the emailed link and sign in the browser.'], ['Is there a free agreement template?', 'Yes. The simple service agreement is free to download, no account.']]
  }),
  useCase({
    slug: 'tutoring-agreement-e-signature', crumb: 'Tutors',
    title: 'Tutoring Agreement E-Signature: Parents Sign From Their Phone',
    description: 'Send tutoring agreements, session policies, and parent permissions for e-signature. Parents sign from their phone. First document free, then $1 or less.',
    h1: 'Tutoring agreements signed before the first session',
    lede: 'Send your rates, cancellation policy, and parent consent in one document. Parents sign from their phone, and you start with clear terms.',
    docs: ['Tutoring service agreements', 'Session package and payment terms', 'Cancellation and no-show policies', 'Parent consent for online sessions', 'Photo and recording permissions', 'Tutor contractor agreements for tutoring companies'],
    why: '<p>Independent tutors lose money to late cancellations and unclear packages. A short signed agreement with rates, package terms, and a cancellation window settles most of that before it happens.</p><p>Save it as a template and add the parent as the signer. For a family with two guardians, add both. Each document is $1 or less, about 20¢ in a 50-pack.</p>',
    extra: tplCard('simple-service-agreement.pdf'),
    caution: '<p>When the student is a minor, a parent or guardian should sign. Some schools and districts have their own rules for tutors who work with their students, and recording sessions may need consent from everyone recorded under state law. E-signatures are generally valid under the ESIGN Act and state UETA laws.</p>',
    faqs: [['Can both parents sign?', 'Yes. Add each as a signer; the agreement completes when both have signed.'], ['Can I send the same agreement to every new family?', 'Yes. Save it as a template, or use bulk send with a list of parents.']]
  }),
  useCase({
    slug: 'hoa-e-signature', crumb: 'HOAs',
    title: 'HOA E-Signature: Architectural Requests, Consents, and Board Approvals',
    description: 'Collect HOA architectural requests, board approvals, and owner acknowledgments by e-signature. Owners sign from their phone. First document free, then $1 or less.',
    h1: 'E-signatures for HOAs and community associations',
    lede: 'Architectural requests, board approvals, and owner acknowledgments without chasing paper. Owners and board members sign from their phones.',
    docs: ['Architectural review requests and approvals', 'Board resolutions and written consents', 'Owner rule and policy acknowledgments', 'Pool, clubhouse, and amenity waivers', 'Vendor and management contracts', 'Parking and gate access agreements'],
    why: '<p>Volunteer boards are spread out and busy. Send a resolution to every board member with a signing order, or in parallel, and see who has signed on the dashboard. Automatic reminders do the chasing.</p><p>For notices to all owners, use bulk send so each owner gets their own copy and signed record. You pay per document, so a small HOA isn’t stuck with a monthly plan.</p>',
    caution: '<p>Whether a board can act by written or electronic consent, and whether owners can vote or consent electronically, depends on your state’s community association laws and your governing documents. Check your bylaws and state law before replacing meetings or ballots with e-signatures. E-signatures are generally valid under the ESIGN Act and state UETA laws.</p>',
    faqs: [['Can board members sign a resolution in a set order?', 'Yes. Turn on signing order, or let everyone sign at once.'], ['Can I send an acknowledgment to every owner?', 'Yes. Bulk send from a one-signer template; each owner gets a separate copy.']]
  })
]
