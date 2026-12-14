import { useCase } from './pages.js'
import { checklist } from './layout.js'
import { tplLink } from './gen-template-list.js'

// Round BE use-case pages (2026-12-14).
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const tplCard = (f, extra) => card('<h2>Free template</h2><p>' + tplLink(f) + '. Download it, fill in the blanks, then upload it here and place signature fields, or print it.</p>' + (extra || ''))

export const USECASE_PAGES_10 = [
  useCase({
    slug: 'music-lesson-agreement-e-signature', crumb: 'Music teachers',
    title: 'Music Lesson Agreement E-Signature: Students and Parents Sign Online',
    description: 'Send music lesson agreements, studio policies, and recital permissions for e-signature. Students and parents sign from their phone. Free template PDF. First document free, then $1 or less.',
    h1: 'Get music lesson agreements signed before the first lesson',
    lede: 'Send your studio policy when a student signs up. They or their parent sign on their phone, and the first lesson starts with fees, cancellations, and recital plans agreed.',
    docs: ['Music lesson and studio agreements', 'Lesson package and tuition terms', 'Cancellation, makeup, and no-show policies', 'Recital and performance permissions', 'Instrument loan agreements', 'Photo and video permissions for recitals'],
    why: '<p>Music teachers often hand a policy sheet to students at the first lesson, and it comes back late or not at all. Sending the agreement when the student signs up gets it signed before lessons begin, and the signed copy is stored with an audit certificate.</p><p>Save your studio policy as a template with fields for the student, parent, instrument, and signature. When a new student joins, fill in their details and send. A 50-pack is $10, so each agreement costs about 20¢.</p>',
    extra: tplCard('simple-service-agreement.pdf', checklist(['State lesson length, tuition, and when payment is due.', 'State your cancellation, makeup, and no-show rules.', 'Say who signs when the student is a minor.', 'Add recital fees, dates, and any photo or video permission.'])) + card('<h2>Photo and video permission</h2><p>If you record recitals or post student performances, send a separate permission. Our free <a href="/free-templates">photo and model release</a> template has checkboxes for how photos may be used.</p>'),
    caution: '<p>When a student is a minor, a parent or guardian signs for them. Rules about contracts with minors vary by state. E-signatures are generally valid under the ESIGN Act and state UETA laws. The template above is a starting point, not legal advice.</p>',
    faqs: [['Can a parent sign for a child?', 'Yes. Add the parent or guardian as the signer, and put the student’s name in the document.'], ['Can I send the same policy to a whole studio?', 'Yes. Save it as a template, or use bulk send to send it to many students at once from a list.'], ['Do students need an account?', 'No. They open the link from the email and sign in any browser.']]
  }),
  useCase({
    slug: 'storage-unit-rental-agreement-e-signature', crumb: 'Storage facilities',
    title: 'Storage Unit Rental Agreement E-Signature: Tenants Sign Before Move-In',
    description: 'Send storage unit rental agreements for e-signature. Tenants sign from their phone before move-in. Free template PDF. First document free, then $1 or less.',
    h1: 'Get the storage rental agreement signed before move-in',
    lede: 'Send the rental agreement when a tenant reserves a unit. They sign on their phone, and move-in starts with the rate, access rules, and terms already agreed.',
    docs: ['Storage unit rental agreements', 'Month-to-month rental terms', 'Gate access and access code acknowledgments', 'Autopay and payment authorizations', 'Insurance or protection plan elections', 'Move-out notices and account closure forms'],
    why: '<p>Storage tenants often reserve online and arrive to move in, and paperwork at the counter slows everyone down. Sending the agreement at reservation lets them sign ahead, and you have a signed copy before they get access.</p><p>Save your rental agreement as a template with fields for the tenant, unit number, rate, and signature. Duplicate it for the next tenant. A 50-pack is $10, so each agreement costs about 20¢.</p>',
    extra: tplCard('simple-service-agreement.pdf', checklist(['State the unit, monthly rate, billing date, and late fees.', 'List what may not be stored and any access hours.', 'State the notice needed to move out.', 'Include any lien or default terms required in your state.'])),
    caution: '<p>Self-storage lien and notice rules are set by state law, and some states require specific language in the rental agreement. Have your agreement reviewed for your state. E-signatures are generally valid under the ESIGN Act and state UETA laws. The template above is a starting point, not legal advice.</p>',
    faqs: [['Can tenants sign before they arrive?', 'Yes. Send the link when they reserve; they sign in any browser, with no app or account.'], ['Can I add a second tenant or authorized user?', 'Yes. Add each person as a signer, in order or all at once.'], ['Does the tenant get a signed copy?', 'Yes. When everyone has signed, each recipient is emailed the signed PDF.']]
  })
]
