import { useCase } from './pages.js'
import { checklist } from './layout.js'
import { tplLink } from './gen-template-list.js'

// Round BO use-case pages (2026-12-14).
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const tplCard = (f, extra) => card('<h2>Free template</h2><p>' + tplLink(f) + '. Download it, fill in the blanks, then upload it here and place signature fields, or start from the <a href="/#/new">template library</a> in the app, where the signature fields are already placed.</p>' + (extra || ''))

export const USECASE_PAGES_11 = [
  useCase({
    slug: 'nanny-contract-e-signature', crumb: 'Nannies and families',
    title: 'Nanny Contract E-Signature: Families and Nannies Sign Online',
    description: 'Send a nanny or babysitter contract for e-signature. Families and caregivers sign from their phone before the first day. Free template PDF. First document free, then $1 or less.',
    h1: 'Get the nanny contract signed before the first day',
    lede: 'Send the work agreement once you agree on hours and pay. The family and the nanny sign on their phones, and everyone starts with the schedule, pay, and duties written down.',
    docs: ['Nanny employment or work agreements', 'Babysitter and sitter agreements', 'Schedule, hours, and overtime terms', 'Paid time off and holiday terms', 'Household rules and confidentiality', 'Emergency contact and medical authorization forms'],
    why: '<p>Families and nannies often agree on terms by text, and details like overtime, sick days, or notice to end the job get forgotten. A signed contract keeps the terms in one place, and the signed copy comes with an audit certificate showing who signed and when.</p><p>Save your contract as a template with fields for names, hours, and signatures. For each new caregiver, fill in the details and send. A 50-pack is $10, so each contract costs about 20¢.</p>',
    extra: tplCard('independent-contractor-agreement-shell.pdf', checklist(['State the schedule, hourly or weekly pay, and when pay is due.', 'State overtime, paid time off, sick days, and holidays.', 'List duties, household rules, and any driving or travel.', 'State how much notice either side gives to end the job.'])) + card('<h2>Related agreements</h2><p>If you also use pet care or tutoring help, see <a href="/pet-sitting-agreement-e-signature">pet sitting agreements</a> and <a href="/tutoring-agreement-e-signature">tutoring agreements</a>.</p>'),
    caution: '<p>Household employers may have tax, minimum wage, and overtime duties that depend on federal and state law. Whether a nanny is an employee or a contractor also depends on the facts. Check the rules for your state, and have an agreement reviewed if you are unsure. E-signatures are generally valid under the ESIGN Act and state UETA laws. The template above is a starting point, not legal advice.</p>',
    faqs: [['Can both parents sign?', 'Yes. Add each parent and the nanny as signers, and choose whether they sign in order or at the same time.'], ['Can the nanny sign on a phone?', 'Yes. They open the link from the email and sign in any browser, with no app or account.'], ['Do we both get a copy?', 'Yes. When everyone has signed, each signer gets the completed PDF with the audit certificate.']]
  }),
  useCase({
    slug: 'catering-contract-e-signature', crumb: 'Caterers',
    title: 'Catering Contract E-Signature: Clients Sign and Confirm the Event',
    description: 'Send catering contracts, event menus, and deposit terms for e-signature. Clients sign from their phone to confirm the date. Free template PDF. First document free, then $1 or less.',
    h1: 'Get catering contracts signed to lock in the date',
    lede: 'Send the catering contract with the menu, headcount, and deposit terms. The client signs on their phone, and the date is confirmed without printing or scanning.',
    docs: ['Catering contracts and event agreements', 'Menu and service proposals', 'Deposit and payment schedules', 'Final headcount confirmations', 'Change orders for added guests or menu changes', 'Cancellation and refund terms'],
    why: '<p>Caterers often hold a date while a contract goes back and forth by email, and unsigned contracts can mean a lost booking. Sending the contract for e-signature lets the client sign right away, and automatic reminders follow up if they have not signed.</p><p>Save your contract as a template with fields for the event date, guest count, and signatures. For each event, fill in the details and send. A 50-pack is $10, so each contract costs about 20¢.</p>',
    extra: tplCard('simple-service-agreement.pdf', checklist(['State the event date, venue, service times, and guest count.', 'List the menu, staffing, rentals, and what the price includes.', 'State the deposit, payment schedule, and final headcount deadline.', 'State cancellation, refund, and change terms.'])) + card('<h2>Changes after signing</h2><p>If the guest count or menu changes, send a change order for signature. See the free <a href="/change-order-e-signature">change order</a> page, or <a href="/event-vendor-contract-e-signature">event vendor contracts</a> for other event businesses.</p>'),
    caution: '<p>Food service permits, alcohol service, and cancellation terms can be regulated by state or local rules. Have your contract reviewed for your area. E-signatures are generally valid under the ESIGN Act and state UETA laws. The template above is a starting point, not legal advice.</p>',
    faqs: [['Can clients sign on their phone?', 'Yes. They open the link from the email and sign in any browser, with no app or account.'], ['Can I send a proposal and a contract together?', 'Yes. Combine them into one PDF, or use the proposal builder to make a pricing PDF and send it for signature.'], ['Will the client get reminders?', 'Yes. You can set automatic reminders, and resend the link from the dashboard if needed.']]
  })
]
