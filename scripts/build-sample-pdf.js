// Generates seo/assets/samples/sample-agreement.pdf, a practice document for new accounts (run: node scripts/build-sample-pdf.js).
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'samples')
mkdirSync(out, { recursive: true })
const doc = await PDFDocument.create()
doc.setTitle('Sample Agreement (practice document)'); doc.setCreator('Easy Digital Signatures')
const page = doc.addPage([612, 792])
const f = await doc.embedFont(StandardFonts.Helvetica), b = await doc.embedFont(StandardFonts.HelveticaBold)
let y = 730
const line = (t, font = f, size = 11, gap = 18) => { page.drawText(t, { x: 64, y, size, font, color: rgb(0.1, 0.12, 0.16) }); y -= gap }
line('Sample Agreement', b, 22, 30)
line('A practice document from Easy Digital Signatures. It is not a real contract.', f, 10.5, 28)
line('Parties', b, 13, 20)
line('Sender: ____________________________________________')
line('Signer: ____________________________________________', f, 11, 28)
line('Try it', b, 13, 20)
for (const t of ['1. Add yourself (or a second email you own) as the signer.', '2. Drag a signature field and a date field onto the lines below.', '3. Send it, then open the signing link from your inbox, the way a client would.', '4. Sign. You will get the finished PDF with its audit certificate by email.']) line(t)
y -= 10
line('Terms', b, 13, 20)
line('The signer agrees that this sample shows how electronic signing works and creates no')
line('obligations for anyone.', f, 11, 60)
for (const who of ['Sender', 'Signer']) {
  page.drawLine({ start: { x: 64, y }, end: { x: 300, y }, thickness: 0.8, color: rgb(0.3, 0.3, 0.3) })
  page.drawLine({ start: { x: 360, y }, end: { x: 530, y }, thickness: 0.8, color: rgb(0.3, 0.3, 0.3) })
  page.drawText(who + ' signature', { x: 64, y: y - 14, size: 9.5, font: f, color: rgb(0.35, 0.38, 0.42) })
  page.drawText('Date', { x: 360, y: y - 14, size: 9.5, font: f, color: rgb(0.35, 0.38, 0.42) })
  y -= 70
}
page.drawText('easydigitalsignatures.com', { x: 64, y: 40, size: 9, font: f, color: rgb(0.45, 0.48, 0.52) })
writeFileSync(join(out, 'sample-agreement.pdf'), await doc.save())
console.log('ok')
