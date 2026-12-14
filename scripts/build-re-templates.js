// Generates the blank real-estate templates in seo/assets/templates (run: node scripts/build-re-templates.js).
// These are general shells written for this site. They are not state association forms and not legal advice.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'templates')
mkdirSync(out, { recursive: true })

export const RE_TEMPLATES = [
  { file: 'seller-disclosure-acknowledgment.pdf', title: 'Seller Disclosure Acknowledgment', parts: [
    ['p', 'Property address: ______________________________________________________________'],
    ['p', 'Buyer(s): ____________________________________   Seller(s): ____________________________________'],
    ['h', 'Acknowledgment'],
    ['p', 'Buyer acknowledges receiving the seller disclosure document(s) listed below for the property above, on the date shown, and having had the opportunity to review them.'],
    ['p', 'Disclosure document(s) received: ________________________________________________'],
    ['p', '_________________________________________________________________________________'],
    ['p', 'Date received: ____________________'],
    ['p', 'Buyer understands that a disclosure is not a warranty and is not a substitute for inspections. Buyer may wish to obtain professional inspections.'],
    ['p', 'Additional notes: _________________________________________________________________'],
    ['sig', ['Buyer', 'Buyer', 'Seller', 'Seller']]
  ] },
  { file: 'listing-agreement-shell.pdf', title: 'Listing Agreement (Shell)', parts: [
    ['p', 'Seller(s): ____________________________________________________________________'],
    ['p', 'Brokerage: _________________________________   Agent: ____________________   License #: _________'],
    ['p', 'Property address: ______________________________________________________________'],
    ['h', '1. Listing term'], ['p', 'Start date: ______________   End date: ______________'],
    ['h', '2. List price'], ['p', 'List price: $____________________'],
    ['h', '3. Compensation'], ['p', 'Compensation to brokerage: ______________________________________________ (negotiable)'],
    ['p', 'Compensation offered to cooperating brokers, if any: ___________________________________'],
    ['h', '4. Services and marketing'], ['p', '_________________________________________________________________________________'],
    ['p', '_________________________________________________________________________________'],
    ['h', '5. Other terms'], ['p', '_________________________________________________________________________________'],
    ['p', '_________________________________________________________________________________'],
    ['sig', ['Seller', 'Seller', 'Agent / Broker']]
  ] },
  { file: 'offer-addendum-shell.pdf', title: 'Addendum to Purchase Offer (Shell)', parts: [
    ['p', 'Addendum No. ______   to the offer / agreement dated ______________'],
    ['p', 'Property address: ______________________________________________________________'],
    ['p', 'Buyer(s): ____________________________________   Seller(s): ____________________________________'],
    ['h', 'The parties agree to the following changes or additional terms:'],
    ['p', '1. _______________________________________________________________________________'],
    ['p', '2. _______________________________________________________________________________'],
    ['p', '3. _______________________________________________________________________________'],
    ['p', '4. _______________________________________________________________________________'],
    ['p', 'All other terms of the offer / agreement stay the same. If this addendum conflicts with the offer / agreement, this addendum controls.'],
    ['sig', ['Buyer', 'Buyer', 'Seller', 'Seller']]
  ] },
  { file: 'buyer-acknowledgment.pdf', title: 'Buyer Acknowledgment', parts: [
    ['p', 'Buyer(s): ____________________________________________________________________'],
    ['p', 'Property address (if any): _______________________________________________________'],
    ['p', 'Agent: ____________________________________   Brokerage: ____________________________'],
    ['h', 'Buyer acknowledges the following (initial each that applies):'],
    ['p', '_____  I received the document(s) or information described here: ____________________________'],
    ['p', '_____  I was advised to obtain inspections, and to verify square footage, schools, and boundaries.'],
    ['p', '_____  I was advised to consult an attorney, tax advisor, or other professional as needed.'],
    ['p', '_____  Other: ______________________________________________________________________'],
    ['sig', ['Buyer', 'Buyer', 'Agent']]
  ] },
  { file: 'lease-renewal-acknowledgment.pdf', title: 'Lease Renewal Acknowledgment', parts: [
    ['p', 'Property address: ______________________________________________________________'],
    ['p', 'Landlord / manager: __________________________   Tenant(s): __________________________'],
    ['p', 'Original lease dated: ______________   Current term ends: ______________'],
    ['h', 'Renewal terms'],
    ['p', 'New term: from ______________ to ______________'],
    ['p', 'Monthly rent for the new term: $____________   Due on day ____ of each month'],
    ['p', 'Other changes (if none, write NONE): ______________________________________________'],
    ['p', '_________________________________________________________________________________'],
    ['p', 'All other terms of the original lease and its addenda stay the same. Rent changes and notice periods must follow the law where the property is located.'],
    ['sig', ['Tenant', 'Tenant', 'Landlord / manager']]
  ] },
  { file: 'pet-addendum-shell.pdf', title: 'Pet Addendum (Shell)', parts: [
    ['p', 'Property address: ______________________________________________________________'],
    ['p', 'Landlord / manager: __________________________   Tenant(s): __________________________'],
    ['p', 'This addendum is part of the lease dated ______________ for the property above.'],
    ['h', 'Pet(s) allowed'],
    ['p', 'Type / breed: ____________________   Name: ____________   Weight: ______   Age: ______'],
    ['p', 'Type / breed: ____________________   Name: ____________   Weight: ______   Age: ______'],
    ['h', 'Charges and rules'],
    ['p', 'Pet deposit: $____________   Monthly pet rent: $____________ (check local limits; many places cap or ban these, and assistance animals are generally exempt)'],
    ['p', 'Rules (leash, waste, noise, areas, vaccinations): ______________________________________'],
    ['p', '_________________________________________________________________________________'],
    ['p', 'Tenant is responsible for damage and nuisance caused by the pet(s) listed above. No other animals without written consent.'],
    ['sig', ['Tenant', 'Tenant', 'Landlord / manager']]
  ] }
]

const NOTE = 'General template from easydigitalsignatures.com. Not legal advice and not a state or association form. Check your state rules and your brokerage requirements, and have a qualified professional review before use.'

export async function build(t) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(t.title); pdf.setAuthor('Easy Digital Signatures'); pdf.setSubject('General template, not legal advice')
  const font = await pdf.embedFont(StandardFonts.Helvetica), bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  const page = pdf.addPage([612, 792])
  const M = 54, W = 612 - 2 * M
  let y = 792 - 60
  const wrap = (text, f, size) => {
    const words = text.split(' '), lines = []; let cur = ''
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (f.widthOfTextAtSize(nx, size) > W && cur) { lines.push(cur); cur = w } else cur = nx }
    if (cur) lines.push(cur); return lines
  }
  page.drawText(t.title, { x: M, y, size: 18, font: bold, color: rgb(0.06, 0.09, 0.16) }); y -= 18
  for (const l of wrap(t.note || NOTE, font, 8.5)) { page.drawText(l, { x: M, y, size: 8.5, font, color: rgb(0.4, 0.45, 0.52) }); y -= 11 }
  y -= 12
  for (const [kind, val] of t.parts) {
    if (kind === 'h') { y -= 4; page.drawText(val, { x: M, y, size: 11.5, font: bold }); y -= 18 }
    else if (kind === 'p') { for (const l of wrap(val, font, 10.5)) { page.drawText(l, { x: M, y, size: 10.5, font }); y -= 15 } y -= 6 }
    else if (kind === 'sig') {
      y -= 14
      for (const role of val) {
        page.drawLine({ start: { x: M, y }, end: { x: M + 300, y }, thickness: 0.8 })
        page.drawLine({ start: { x: M + 340, y }, end: { x: M + W, y }, thickness: 0.8 })
        page.drawText(role + ' signature', { x: M, y: y - 12, size: 8.5, font })
        page.drawText('Date', { x: M + 340, y: y - 12, size: 8.5, font })
        y -= 26
        page.drawLine({ start: { x: M, y }, end: { x: M + 300, y }, thickness: 0.5 })
        page.drawText('Printed name', { x: M, y: y - 12, size: 8.5, font })
        y -= 40
      }
    }
  }
  page.drawText('Send this for e-signature at easydigitalsignatures.com: first document free, then $1.', { x: M, y: 36, size: 8, font, color: rgb(0.4, 0.45, 0.52) })
  return pdf.save()
}

if (process.argv[1] && process.argv[1].endsWith('build-re-templates.js')) {
  for (const t of RE_TEMPLATES) writeFileSync(join(out, t.file), await build(t))
  console.log('wrote', RE_TEMPLATES.length, 'templates to', out)
}
