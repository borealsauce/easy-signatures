// Blank industry starting points. Not official forms and not legal advice.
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
  page.drawText(title, { x: 56, y, size: 16, font: bold, color: rgb(0.08, 0.12, 0.16) })
  y -= 26
  for (const line of lines) {
    page.drawText(line, { x: 56, y, size: 11, font, color: rgb(0.12, 0.14, 0.18) })
    y -= 20
  }
  y -= 20
  page.drawLine({ start: { x: 56, y }, end: { x: 300, y }, thickness: 0.8, color: rgb(0.3, 0.3, 0.3) })
  page.drawLine({ start: { x: 340, y }, end: { x: 540, y }, thickness: 0.8, color: rgb(0.3, 0.3, 0.3) })
  page.drawText('Signature', { x: 56, y: y - 16, size: 10, font, color: rgb(0.3, 0.3, 0.3) })
  page.drawText('Date', { x: 340, y: y - 16, size: 10, font, color: rgb(0.3, 0.3, 0.3) })
  writeFileSync(join(dir, file), await doc.save())
}

await make('engagement-letter-acknowledgment.pdf', 'Engagement letter acknowledgment', [
  'Blank starting point. Use the letter your firm drafted.',
  'Client name: ___________________________________________',
  'Matter or service: _____________________________________',
  'I received the engagement letter and had a chance to read it.',
  'Fee terms stay on the engagement letter itself.'
])
await make('tax-authorization-acknowledgment.pdf', 'Tax form receipt acknowledgment', [
  'This is not IRS Form 8879 and it is not a tax return.',
  'Use the official IRS form and the IRS e-file signature rules.',
  'Client name: ___________________________________________',
  'I received the tax forms listed by the preparer.',
  'Do not write Social Security numbers on this blank page.'
])
await make('event-planning-acknowledgment.pdf', 'Event planning acknowledgment', [
  'Blank starting point, not a venue contract.',
  'Client name: ___________________________________________',
  'Event date: ____________________________________________',
  'I received the event plan and the listed services.',
  'Price and cancellation terms stay on the planning agreement.'
])
await make('landscaping-service-acknowledgment.pdf', 'Landscaping service acknowledgment', [
  'Blank starting point for a yard or grounds job.',
  'Client name: ___________________________________________',
  'Property address: ______________________________________',
  'I received the scope and the listed price.',
  'Change the scope with a new signed note before extra work.'
])
await make('permission-slip-shell.pdf', 'Permission slip shell', [
  'Blank starting point. Follow your school or PTA form if one is required.',
  'Student name: __________________________________________',
  'Parent or guardian name: _______________________________',
  'Activity and date: _____________________________________',
  'I give permission for the activity named above.'
])
await make('msp-service-acknowledgment.pdf', 'IT service acknowledgment', [
  'Blank starting point, not a security or compliance certificate.',
  'Client name: ___________________________________________',
  'Service start date: ____________________________________',
  'I received the service description and the listed scope.',
  'Do not put passwords or secret keys on this page.'
])
await make('moving-estimate-acknowledgment.pdf', 'Moving estimate acknowledgment', [
  'Blank starting point. Use the estimate your mover issued.',
  'Customer name: _________________________________________',
  'Move date: _____________________________________________',
  'I received the written estimate and had a chance to read it.',
  'Binding terms stay on the mover’s estimate and bill of lading.'
])
await make('salon-service-acknowledgment.pdf', 'Salon service acknowledgment', [
  'Blank starting point for a salon or barber visit.',
  'Client name: ___________________________________________',
  'Service: _______________________________________________',
  'I received the service description and the listed price.',
  'This page is not a medical consent form.'
])
console.log('wrote industry templates 2')
