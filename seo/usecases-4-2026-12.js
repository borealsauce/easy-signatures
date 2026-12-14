import { useCase } from './pages.js'
import { checklist } from './layout.js'
import { tplLink } from './gen-template-list.js'

// Round AZ use-case pages (2026-12-14).
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const tplCard = (f, extra) => card('<h2>Free template</h2><p>' + tplLink(f) + '. Download it, fill in the blanks, then upload it here and place signature fields, or print it.</p>' + (extra || ''))

export const USECASE_PAGES_9 = [
  useCase({
    slug: 'pet-sitting-agreement-e-signature', crumb: 'Pet sitters and dog walkers',
    title: 'Pet Sitting Agreement E-Signature: Owners Sign Before the First Visit',
    description: 'Send pet sitting and dog walking agreements for e-signature. Pet owners sign from their phone before the first visit. Free service agreement PDF. First document free, then $1 or less.',
    h1: 'Get the pet sitting agreement signed before the first visit',
    lede: 'Send your agreement when a client books. They sign on their phone, and you start with care instructions, fees, and emergency permissions already agreed.',
    docs: ['Pet sitting and house sitting agreements', 'Dog walking service agreements', 'Boarding and daycare agreements', 'Feeding, medication, and care instructions', 'Emergency veterinary authorization', 'Key, alarm, and access acknowledgments', 'Holiday and cancellation policies'],
    why: '<p>Pet sitters and dog walkers often meet a new client at the door, hand over keys, and start right away. Sending the agreement when the booking is made moves the signature earlier, so the care details and permissions are settled before you arrive.</p><p>Save your agreement as a template with fields for the owner’s name, pet names, dates, and signature. Each repeat client takes a few clicks. A 50-pack is $10, so each agreement costs about 20¢.</p>',
    extra: tplCard('simple-service-agreement.pdf', checklist(['List each pet, its care routine, and any medication.', 'Name the vet and say what you may approve in an emergency.', 'State your rates, holiday rates, and cancellation terms.', 'Say how keys, alarm codes, and home access are handled and returned.'])),
    caution: '<p>Some cities and states license pet care businesses, and boarding facilities can have their own rules. An emergency veterinary authorization may need specific wording for your vet to accept it, so ask your vet what they require. E-signatures are generally valid under the ESIGN Act and state UETA laws. The template above is a starting point, not legal advice.</p>',
    faqs: [['Can the owner sign before we meet?', 'Yes. Send the link when they book; they sign in any browser, with no app or account.'], ['Can both owners sign?', 'Yes. Add each owner as a signer, in order or all at once.'], ['Can I reuse the agreement for regular clients?', 'Yes. Save it as a template, or duplicate a past document and change the dates.']]
  }),
  useCase({
    slug: 'equipment-rental-agreement-e-signature', crumb: 'Equipment rental',
    title: 'Equipment Rental Agreement E-Signature: Renters Sign Before Pickup',
    description: 'Send equipment and tool rental agreements for e-signature. Renters sign from their phone before pickup or delivery. Free template PDF. First document free, then $1 or less.',
    h1: 'Get the rental agreement signed before pickup',
    lede: 'Send the agreement when the rental is booked. The renter signs on their phone, and pickup or delivery starts with the terms, dates, and responsibility for damage already agreed.',
    docs: ['Tool and equipment rental agreements', 'Party and event equipment rental agreements', 'Trailer and utility equipment rentals', 'Delivery and pickup acknowledgments', 'Damage, loss, and late-return terms', 'Rental extensions and return confirmations'],
    why: '<p>Rental counters and delivery crews lose time while customers read and sign on paper. Sending the agreement ahead means the renter signs at home, and your staff checks a signed copy instead of waiting for a signature.</p><p>Save your rental agreement as a template with fields for the renter, equipment list, rental period, and signature. Duplicate a past rental for a repeat customer. A 50-pack is $10, so each agreement costs about 20¢.</p>',
    extra: tplCard('simple-service-agreement.pdf', checklist(['List each item, its condition at pickup, and any accessories.', 'State the rental period, rates, deposits, and late fees.', 'State who is responsible for damage, loss, or theft.', 'Include safe-use instructions and any age or license requirements.'])),
    caution: '<p>Rental terms that limit liability or shift responsibility for injury can be restricted by state law, and some equipment needs safety disclosures or operator requirements. Have your rental terms reviewed for your state. E-signatures are generally valid under the ESIGN Act and state UETA laws. The template above is a starting point, not legal advice.</p>',
    faqs: [['Can the renter sign before pickup?', 'Yes. Send the link when the rental is booked; they sign in any browser, with no app or account.'], ['Can I collect a signature at delivery?', 'Yes. Use in-person signing and hand the renter the device.'], ['Does the renter get a copy?', 'Yes. When everyone has signed, each recipient is emailed the signed PDF.']]
  })
]
