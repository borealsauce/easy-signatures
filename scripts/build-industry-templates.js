// Blank industry acknowledgments. General starting points, not official forms.
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'templates')

async function make(file, title, lines) {
  const doc = await PDFDocument.create()
  doc.setTitle(title)
  const page = doc.addPage([612, 792])
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  let y = 730
  page.drawText(title, { x: 56, y, size: 18, font: bold, color: rgb(0.08, 0.12, 0.16) })
  y -= 28
  for (const line of lines) {
    page.drawText(line, { x: 56, y, size: 11, font, color: rgb(0.12, 0.14, 0.18) })
    y -= 20
  }
  y -= 24
  page.drawLine({ start: { x: 56, y }, end: { x: 300, y }, thickness: 0.8, color: rgb(0.3, 0.3, 0.3) })
  page.drawLine({ start: { x: 340, y }, end: { x: 540, y }, thickness: 0.8, color: rgb(0.3, 0.3, 0.3) })
  page.drawText('Signature', { x: 56, y: y - 16, size: 10, font, color: rgb(0.3, 0.3, 0.3) })
  page.drawText('Date', { x: 340, y: y - 16, size: 10, font, color: rgb(0.3, 0.3, 0.3) })
  writeFileSync(join(dir, file), await doc.save())
}

await make('lot-rules-acknowledgment.pdf', 'Lot or site rules acknowledgment', [
  'This is a blank starting point, not a lease and not legal advice.',
  'Community or park name: ________________________________',
  'Resident or guest name: ________________________________',
  'Site or lot number: ____________________________________',
  'I received the written rules and had a chance to read them.',
  'Questions about a required notice should go to the park office.'
])
await make('staffing-assignment-acknowledgment.pdf', 'Staffing assignment acknowledgment', [
  'This is a blank starting point, not an employment contract.',
  'Worker name: ___________________________________________',
  'Client or worksite: ____________________________________',
  'Assignment start date: _________________________________',
  'I received the assignment details and the worksite rules.',
  'Pay, classification, and required notices follow the agreement.'
])
await make('clinic-intake-acknowledgment.pdf', 'Clinic intake acknowledgment', [
  'Blank acknowledgment only. Do not write medical details on this form.',
  'Do not use this page for protected health information.',
  'Patient or visitor name: _______________________________',
  'I received the office policies and had a chance to read them.',
  'I understand this signed page is only an acknowledgment.'
])
await make('vehicle-delivery-acknowledgment.pdf', 'Vehicle delivery acknowledgment', [
  'This is a blank starting point, not a purchase contract.',
  'Buyer name: ____________________________________________',
  'Vehicle year, make, and model: _________________________',
  'VIN: ___________________________________________________',
  'I received the vehicle and the documents listed by the dealer.',
  'Price, financing, and warranty terms stay on the dealer forms.'
])
console.log('wrote industry templates')
