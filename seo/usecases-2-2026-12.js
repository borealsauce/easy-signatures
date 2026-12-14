import { useCase } from './pages.js'
import { checklist } from './layout.js'

// Round O use-case pages (2026-12-14).
export const USECASE_PAGES_7 = [
  useCase({
    slug: 'auto-repair-authorization-e-signature', crumb: 'Auto repair',
    title: 'Auto Repair Authorization E-Signature: Estimates Signed by Text',
    description: 'Send repair estimates and work authorizations for e-signature so customers approve from their phone. First document free, then $1 or less. No subscription.',
    h1: 'Get repair estimates and work orders approved by phone',
    lede: 'Send the estimate, get the customer’s signature before you touch the car, and keep a timestamped record of what they approved.',
    docs: ['Repair estimates and work authorizations', 'Approval of additional work found during repair', 'Storage and towing authorizations', 'Customer pickup acknowledgments', 'Warranty and release forms', 'Fleet service agreements'],
    why: '<p>Disputes in auto repair usually start with “I never approved that.” A signed authorization with a timestamp, the customer’s email, and the exact estimate they saw settles most of them.</p><p>Save your authorization as a template with the vehicle, estimate total, and signature fields in place. For added work, send a short supplement and get it approved before you start. A busy shop sending 200 a year pays about $40 in credits, not a monthly plan.</p>',
    caution: '<p>Many states regulate auto repair, including written estimates, authorization for added work, and returning replaced parts. Your state’s repair or consumer affairs agency publishes the required wording. E-signatures are generally valid under the ESIGN Act and state UETA laws, but check whether your state requires specific disclosures on the estimate.</p>',
    faqs: [['Can customers sign from their phone while the car is in the shop?', 'Yes. They get a link by email, open it in any browser, and sign. No app or account.'], ['Can I send an updated estimate?', 'Yes. Send a supplement as a new document, or reuse a template with the new amount.']]
  }),
  useCase({
    slug: 'daycare-enrollment-e-signature', crumb: 'Daycare enrollment',
    title: 'Daycare Enrollment Forms E-Signature: Parents Sign From a Phone',
    description: 'Collect enrollment agreements, pickup authorizations, and parent policies for e-signature. Parents sign from their phone. First document free, then $1 or less.',
    h1: 'Collect daycare enrollment forms without paper',
    lede: 'Send enrollment paperwork before the first day and have both parents sign from their phones. Every family gets a signed copy.',
    docs: ['Enrollment and tuition agreements', 'Parent handbook acknowledgments', 'Authorized pickup lists', 'Photo and field trip permission forms', 'Late pickup and payment policy acknowledgments', 'Emergency contact and medical authorization forms'],
    why: '<p>Enrollment season means dozens of families and the same forms every time. Save each as a template, add both parents as signers, and send. You see who has signed on the dashboard, and reminders go out automatically.</p><p>With 40 families and three forms each, that’s about 120 documents: roughly $24 in 50-packs and 10-packs, not a monthly seat.</p>',
    caution: '<p>Licensing rules for child care vary by state, including which forms you must keep on file and for how long. E-signatures are generally accepted under the ESIGN Act and state UETA laws, but your licensing agency may have its own requirements. Don’t collect more health or personal data than your license requires.</p>',
    faqs: [['Can both parents sign the same form?', 'Yes. Add each parent as a signer; the form completes when both have signed.'], ['Can I reuse the forms each year?', 'Yes. Save them as templates and send again.']]
  }),
  useCase({
    slug: 'cleaning-service-agreement-e-signature', crumb: 'Cleaning services',
    title: 'Cleaning Service Agreement E-Signature for Cleaning Businesses',
    description: 'Send cleaning service agreements, access authorizations, and recurring-service terms for e-signature. Clients sign from their phone. First document free.',
    h1: 'Get cleaning service agreements signed before day one',
    lede: 'Send your service agreement and key or access authorization the moment a client says yes, so the first clean starts on a clear footing.',
    docs: ['Recurring cleaning service agreements', 'Move-in and move-out cleaning quotes', 'Key, alarm code, and access authorizations', 'Pet and property-care acknowledgments', 'Cancellation and rescheduling policy', 'Subcontractor agreements'],
    why: '<p>Small cleaning businesses win on trust and speed. A short agreement with price, frequency, access, and cancellation terms, signed on the client’s phone the same day, avoids most later disagreements.</p><p>Use <a href="/free-templates">our free simple service agreement</a> as a starting point, save yours as a template, and send it with each new booking. A hundred new clients a year costs about $20.</p>',
    caution: '<p>E-signatures are generally valid for service agreements under the ESIGN Act and state UETA laws. Some states and cities have rules for home service contracts, such as cancellation rights. Have your agreement reviewed for where you work, and keep sensitive access codes out of documents when you can.</p>',
    faqs: [['Can clients sign on their phone?', 'Yes. No app or account.'], ['Is there a free agreement I can start from?', 'Yes. Download the simple service agreement on our free templates page.']]
  }),
  useCase({
    slug: 'event-vendor-contract-e-signature', crumb: 'Event vendors',
    title: 'Event Vendor Contracts E-Signature: DJs, Caterers, Planners',
    description: 'Send event contracts, deposit terms, and vendor agreements for e-signature. Couples and clients sign from their phones. First document free, then $1 or less.',
    h1: 'E-signatures for event vendors and planners',
    lede: 'DJs, caterers, florists, venues, and planners: send the contract with the deposit terms and lock the date while the client is still excited.',
    docs: ['Event service contracts', 'Deposit and cancellation terms', 'Vendor and subcontractor agreements', 'Venue use and damage agreements', 'Photo and media releases', 'Day-of timeline and change approvals'],
    why: '<p>Dates get held by contracts, not conversations. Send the agreement as soon as you quote, with each decision-maker as a signer, and you’ll know who has and hasn’t signed.</p><p>Event work is seasonal, so pay per document beats a monthly plan: a 50-pack is $10 and you use the credits whenever you send.</p>',
    caution: '<p>Contracts can generally be signed electronically under the ESIGN Act and state UETA laws. Cancellation, deposit, and liability terms are set by you and limited by your state’s consumer protection rules; have your contract reviewed. Payments are collected separately from signing.</p>',
    faqs: [['Can a couple sign separately?', 'Yes. Add both as signers; each gets their own link.'], ['Can I buy credits ahead of busy season?', 'Buy a pack once and use the credits whenever you send.']]
  })
]
