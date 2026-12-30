
// Builds the in-app template library (server/template-library.js) from the same definitions as the public PDF templates.
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { RE_TEMPLATES } from './build-re-templates.js'
import { GEN_TEMPLATES } from './build-general-templates.js'
import { EXTRA_TEMPLATES } from './library-extra-templates.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const meta = {
  'seller-disclosure-acknowledgment.pdf': ['Real estate', 'Buyer confirms which seller disclosures they received and when.'],
  'listing-agreement-shell.pdf': ['Real estate', 'Blank structure for term, price, compensation, and services.'],
  'offer-addendum-shell.pdf': ['Real estate', 'Numbered changes or extra terms to an existing offer.'],
  'buyer-acknowledgment.pdf': ['Real estate', 'Buyer initials items they were advised about or received.'],
  'lease-renewal-acknowledgment.pdf': ['Real estate', 'Tenants and landlord confirm the new term, rent, and any changes.'],
  'pet-addendum-shell.pdf': ['Real estate', 'Pets allowed, deposit or pet rent, and rules, added to an existing lease.'],
  'change-order-form.pdf': ['Contractors', 'Describe a change, its price, and schedule impact; owner and contractor sign.'],
  'employee-handbook-acknowledgment.pdf': ['HR', 'New hire confirms they received the handbook and will follow it.'],
  'bill-of-sale.pdf': ['Sales', 'Buyer, seller, item or vehicle details, price, and as-is terms.'],
  'photo-release-form.pdf': ['Creative', 'Permission to use photos, with checkboxes for uses and a minor section.'],
  'simple-service-agreement.pdf': ['Services', 'Services, price, payment, and cancellation for small jobs.'],
  'rental-application-acknowledgment.pdf': ['Real estate', 'Applicant confirms the application is true and authorizes verification.'],
  'independent-contractor-agreement-shell.pdf': ['Services', 'Work, payment, independent status, and ownership for a contractor.'],
  'invoice-approval-form.pdf': ['Business', 'Approver accepts the work and approves an invoice for payment.'],
  'home-inspection-agreement-shell.pdf': ['Real estate', 'Scope, fee, report timing, and limits for a home inspection.'],
  'nanny-work-agreement.pdf': ['Household', 'Schedule, pay, duties, time off, and notice for a nanny or caregiver.'],
  'catering-contract.pdf': ['Events', 'Event date, menu, guest count, deposit, and cancellation terms for catering.'],
  'mutual-nda.pdf': ['Business', 'Two parties agree to keep shared confidential information private.'],
  'roommate-agreement.pdf': ['Household', 'Rent split, bills, house rules, and move-out notice between roommates.'],
  'personal-loan-agreement.pdf': ['Personal', 'Amount, interest, repayment schedule, and late payment terms between a lender and borrower.'],
  'child-travel-consent.pdf': ['Family', 'Parent or guardian permission for a child to travel with another adult.'],
  'tutoring-agreement.pdf': ['Education', 'Sessions, rates, payment, and cancellation terms between a tutor and a family.'],
  'liability-waiver.pdf': ['Events', 'Participant accepts the risks of an activity and releases the organizer, with an emergency contact.'],
  'equipment-rental-agreement.pdf': ['Rentals', 'Equipment details, rental dates, rates, deposit, and condition for renting out equipment.'],
  'payment-plan-agreement.pdf': ['Business', 'Balance owed, payment amount and schedule, and what happens if a payment is missed.'],
  'photography-contract.pdf': ['Creative', 'Session details, coverage, delivery, fees, deposit, and cancellation for a photo shoot.'],
  'babysitting-agreement.pdf': ['Household', 'Schedule, pay, care instructions, and emergency contacts for a babysitter.'],
  'volunteer-agreement.pdf': ['Nonprofit', 'Role, schedule, duties, and terms for an unpaid volunteer.'],
  'pet-sitting-agreement.pdf': ['Household', 'Care schedule, feeding and medication, fees, and vet details for a pet sitter.'],
  'cleaning-service-agreement.pdf': ['Services', 'Services, frequency, price, and cancellation for home or office cleaning.'],
  'carpool-agreement.pdf': ['Family', 'Pickup schedule, driving rotation, shared costs, and safety for a carpool.'],
  'house-sitting-agreement.pdf': ['Household', 'Dates, duties, pay, and emergency contacts for a house sitter.'],
  'dog-walking-agreement.pdf': ['Household', 'Schedule, walk length, rates, care notes, and cancellation for a dog walker.'],
  'music-lesson-agreement.pdf': ['Education', 'Lesson times, fees, missed lessons, and recital terms between a teacher and a student.'],
  'residential-rental-agreement.pdf': ['Rentals', 'Rent, deposit, term, occupants, and notice for a residential rental.']
}

async function layout(t) {
  const pdf = await PDFDocument.create()
  const font = await pdf.embedFont(StandardFonts.Helvetica), bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  pdf.addPage([612, 792])
  const M = 54, W = 612 - 2 * M
  let y = 792 - 60
  const wrap = (text, f, size) => {
    const words = text.split(' '), lines = []; let cur = ''
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (f.widthOfTextAtSize(nx, size) > W && cur) { lines.push(cur); cur = w } else cur = nx }
    if (cur) lines.push(cur); return lines
  }
  y -= 18
  y -= 11 * wrap(t.note || 'x', font, 8.5).length
  y -= 12
  const blanks = [], sigs = []
  for (const [kind, val] of t.parts) {
    if (kind === 'h') { y -= 4; y -= 18 }
    else if (kind === 'p') {
      for (const l of wrap(val, font, 10.5)) {
        const re = /_{3,}/g; let m
        while ((m = re.exec(l))) {
          const x0 = M + font.widthOfTextAtSize(l.slice(0, m.index), 10.5)
          const x1 = x0 + font.widthOfTextAtSize(m[0], 10.5)
          const before = l.slice(0, m.index).trim()
          const label = (before.split(/\s{2,}|_{3,}/).pop() || '').replace(/[:.]$/, '').replace(/[:$]\s*$/, '').trim().slice(0, 60)
          blanks.push({ x0, x1, y, label })
        }
        y -= 15
      }
      y -= 6
    } else if (kind === 'sig') {
      y -= 14
      for (const role of val) {
        sigs.push({ role, sigY: y, nameY: y - 26 })
        y -= 26
        y -= 40
      }
    }
  }
  return { blanks, sigs, bottom: y }
}

const r4 = n => Math.round(n * 10000) / 10000
const out = []
for (const t of [...RE_TEMPLATES, ...GEN_TEMPLATES, ...EXTRA_TEMPLATES]) {
  const L = await layout(t)
  const roles = []
  const roleName = {}
  const counts = {}
  for (const s of L.sigs) counts[s.role] = (counts[s.role] || 0) + 1
  const seen = {}
  const fields = []
  L.sigs.forEach((s, i) => {
    seen[s.role] = (seen[s.role] || 0) + 1
    const name = counts[s.role] > 1 ? s.role + ' ' + seen[s.role] : s.role
    roles.push(name)
    // signature sits on its line
    fields.push({ type: 'signature', signer: i, x: r4(54 / 612), y: r4((792 - (s.sigY + 30)) / 792), w: r4(290 / 612), h: r4(30 / 792) })
    fields.push({ type: 'date', signer: i, x: r4(394 / 612), y: r4((792 - (s.sigY + 16)) / 792), w: r4(160 / 612), h: r4(16 / 792) })
    fields.push({ type: 'name', signer: i, x: r4(54 / 612), y: r4((792 - (s.nameY + 16)) / 792), w: r4(290 / 612), h: r4(16 / 792) })
  })
  for (const b of L.blanks) {
    const w = b.x1 - b.x0
    if (w < 24) continue
    fields.push({ type: 'text', signer: 'me', x: r4(b.x0 / 612), y: r4((792 - (b.y + 13)) / 792), w: r4(w / 612), h: r4(13 / 792), label: b.label || 'Text', required: false })
  }
  const m = meta[t.file] || ['General', '']
  out.push({ key: t.file.replace(/\.pdf$/, ''), file: t.file, title: t.title.charAt(0) + t.title.slice(1).toLowerCase().replace(/pdf/, 'PDF'), category: m[0], blurb: m[1], roles, fields, bottom: Math.round(L.bottom) })
}
const extras = [
  ['lot-rules-acknowledgment.pdf', 'Lot or site rules acknowledgment', 'Housing', 'Resident confirms they received the written park or site rules.', 6, 28, 24],
  ['staffing-assignment-acknowledgment.pdf', 'Staffing assignment acknowledgment', 'HR', 'Worker confirms they received the assignment details.', 6, 28, 24],
  ['clinic-intake-acknowledgment.pdf', 'Clinic intake acknowledgment', 'Office', 'Blank acknowledgment with no medical fields.', 5, 28, 24],
  ['vehicle-delivery-acknowledgment.pdf', 'Vehicle delivery acknowledgment', 'Sales', 'Buyer confirms delivery of the vehicle and listed documents.', 6, 28, 24],
  ['engagement-letter-acknowledgment.pdf', 'Engagement letter acknowledgment', 'Professional', 'Client confirms they received the engagement letter.', 5, 26, 20],
  ['tax-authorization-acknowledgment.pdf', 'Tax form receipt acknowledgment', 'Professional', 'Client confirms receipt of tax forms. This is not IRS Form 8879.', 5, 26, 20],
  ['event-planning-acknowledgment.pdf', 'Event planning acknowledgment', 'Events', 'Client confirms they received the event plan.', 5, 26, 20],
  ['landscaping-service-acknowledgment.pdf', 'Landscaping service acknowledgment', 'Services', 'Client confirms the landscaping scope and price.', 5, 26, 20],
  ['permission-slip-shell.pdf', 'Permission slip shell', 'Education', 'Parent or guardian permission for a named activity.', 5, 26, 20],
  ['msp-service-acknowledgment.pdf', 'IT service acknowledgment', 'Services', 'Client confirms the IT service scope. No passwords on the page.', 5, 26, 20],
  ['moving-estimate-acknowledgment.pdf', 'Moving estimate acknowledgment', 'Services', 'Customer confirms they received the written moving estimate.', 5, 26, 20],
  ['salon-service-acknowledgment.pdf', 'Salon service acknowledgment', 'Services', 'Client confirms the salon service and price.', 5, 26, 20]
]
for (const [file, title, category, blurb, lines, titleGap, after] of extras) {
  const sigY = 730 - titleGap - lines * 20 - after
  out.push({
    key: file.replace(/\.pdf$/, ''), file, title, category, blurb, roles: ['Signer'],
    fields: [
      { type: 'signature', signer: 0, x: r4(56 / 612), y: r4((792 - (sigY + 30)) / 792), w: r4(244 / 612), h: r4(30 / 792) },
      { type: 'date', signer: 0, x: r4(340 / 612), y: r4((792 - (sigY + 16)) / 792), w: r4(200 / 612), h: r4(16 / 792) },
      { type: 'name', signer: 0, x: r4(56 / 612), y: r4((792 - (sigY - 8)) / 792), w: r4(244 / 612), h: r4(16 / 792) }
    ],
    bottom: Math.round(sigY - 40)
  })
}
const src = '// Generated by scripts/build-template-library.js from the public PDF template definitions. Do not edit by hand.\nexport const TEMPLATE_LIBRARY = ' + JSON.stringify(out, null, 1) + '\n'
writeFileSync(join(root, 'server', 'template-library.js'), src)
for (const o of out) console.log(o.key, o.roles.join(','), 'fields', o.fields.length, 'sender', o.fields.filter(f => f.signer === 'me').length, 'bottom', o.bottom)
