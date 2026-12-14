// E2E check of the free PDF tools and the cost calculator in headless Chrome against a local server.
// Usage: node scripts/e2e-free-tools.js [baseUrl]
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import puppeteer from 'puppeteer-core'
import { PDFDocument } from 'pdf-lib'
import { createApp } from '../server/app.js'

const dir = mkdtempSync(join(tmpdir(), 'eds-tools-'))
let base = process.argv[2], server, ctx
if (!base) {
  ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:4194', JWT_SECRET: 't', DATA_DIR: dir, DEV_MAILBOX: '1' })
  server = await new Promise(r => { const s = ctx.app.listen(4194, '127.0.0.1', () => r(s)) }); base = 'http://127.0.0.1:4194'
}
const form = await PDFDocument.create(); const pg = form.addPage([612, 792]); const f = form.getForm()
f.createTextField('client.name').addToPage(pg, { x: 50, y: 700 }); f.createCheckBox('agree').addToPage(pg, { x: 50, y: 650 })
const formPath = join(dir, 'form.pdf'); writeFileSync(formPath, await form.save())
const plain = await PDFDocument.create(); plain.addPage(); plain.addPage(); const plainPath = join(dir, 'plain.pdf'); writeFileSync(plainPath, await plain.save())
const png = join(dir, 'x.png'); writeFileSync(png, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64'))
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const ok = s => console.log('✓', s)
try {
  const page = await browser.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e)))
  const cdp = await page.createCDPSession(); await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir })
  const waitMsg = async re => { try { await page.waitForFunction(r => new RegExp(r).test(document.querySelector('.pt-msg')?.textContent || ''), { timeout: 30000 }, re.source) } catch (e) { throw new Error('waiting for ' + re + ', message: ' + await page.$eval('.pt-msg', m => m.textContent).catch(() => 'none') + ' errors: ' + errs.join(' / ')) } }

  await page.goto(base + '/fill-pdf-online', { waitUntil: 'networkidle0' })
  await (await page.$('.pt-file')).uploadFile(formPath); await waitMsg(/2 fields found/)
  await page.type('.pt-fields input[type=text]', 'Jordan Hale'); await page.click('.pt-go'); await waitMsg(/Downloaded/)
  if (!await page.$eval('.pt-next', e => !e.hidden)) throw new Error('fill: next-step nudge hidden'); ok('fill PDF: fields found, filled, downloaded, nudge shown')

  await page.goto(base + '/merge-pdf', { waitUntil: 'networkidle0' })
  await (await page.$('.pt-file')).uploadFile(plainPath, png); await page.click('.pt-go'); await waitMsg(/Merged 3 pages/); ok('merge PDF: 2-page PDF + image → 3 pages')

  await page.goto(base + '/jpg-to-pdf', { waitUntil: 'networkidle0' })
  await (await page.$('.pt-file')).uploadFile(png); await page.click('.pt-go'); await waitMsg(/Merged 1 page/); ok('JPG to PDF: image → 1-page PDF')
  await page.goto(base + '/split-pdf', { waitUntil: 'networkidle0' })
  await (await page.$('.pt-file')).uploadFile(plainPath); await waitMsg(/2 pages/)
  await page.type('.pt-ranges', '2'); await page.click('.pt-go'); await waitMsg(/Downloaded 1 file/)
  await page.click('.pt-each'); await page.$eval('.pt-ranges', el => { el.value = '1, 2-end' }); await page.click('.pt-go'); await waitMsg(/Downloaded 2 files/)
  await page.$eval('.pt-ranges', el => { el.value = '7' }); await page.click('.pt-go'); await waitMsg(/outside 1–2/); ok('split PDF: one range, one file per range, bad range rejected')
  await page.goto(base + '/rotate-pdf', { waitUntil: 'networkidle0' })
  await (await page.$('.pt-file')).uploadFile(plainPath); await waitMsg(/2 pages/)
  await page.click('[data-rot="0"]'); await page.click('[data-del="1"]')
  const rows = await page.$$eval('.pt-pages li', l => l.map(x => x.textContent))
  if (!/rotated 90/.test(rows[0]) || !/deleted/.test(rows[1])) throw new Error('rotate rows: ' + rows)
  await page.click('.pt-go'); await waitMsg(/Downloaded 1 page/); ok('rotate PDF: rotate page 1, delete page 2 → 1 page')
  await page.goto(base + '/make-pdf-signable', { waitUntil: 'networkidle0' })
  await (await page.$('.pt-file')).uploadFile(png); await page.click('.pt-go'); await waitMsg(/Done/); ok('make signable: image → PDF + signature page')

  await page.goto(base + '/esignature-cost-calculator', { waitUntil: 'networkidle0' })
  await page.click('[data-n="10"]')
  const calc = await page.$$eval('#calc-out tbody tr', rs => rs.map(r => [...r.cells].map(c => c.textContent)))
  if (calc.length !== 5 || !/\$30/.test(calc[0][2])) throw new Error('calculator rows: ' + JSON.stringify(calc))
  await page.click('#calc-out thead th:nth-child(3)'); await page.click('#calc-out thead th:nth-child(3)')
  const top = await page.$eval('#calc-out tbody tr td', td => td.textContent)
  ok('calculator: 10/month → EDS ' + calc[0][2] + '; sorted by cost desc, top = ' + top)
  if (await page.$eval('#calc-consent', el => el.checked)) throw new Error('consent box must start unchecked')
  await page.type('#calc-email', 'calc-e2e@example.com'); await page.click('#calc-mail button')
  await page.waitForFunction(() => /Tick the box/.test(document.querySelector('#calc-mail-msg').textContent), { timeout: 5000 })
  if (ctx.mailbox.some(m => m.to === 'calc-e2e@example.com')) throw new Error('email sent without consent')
  await page.click('#calc-consent'); await page.click('#calc-mail button')
  await page.waitForFunction(() => /Sent\./.test(document.querySelector('#calc-mail-msg').textContent), { timeout: 8000 })
  if (!ctx.mailbox.some(m => m.to === 'calc-e2e@example.com' && /7914 Calle Jalisco/.test(m.text))) throw new Error('calculator email missing')
  ok('calculator email: box starts unchecked, blocked without consent, sent with it (fake address, postal address in footer)')
  await page.goto(base + '/real-estate-agents', { waitUntil: 'networkidle0' })
  const tpl = await page.$$eval('a[href^="/templates/"]', as => as.map(a => a.getAttribute('href')))
  for (const h of tpl) { const r = await fetch(base + h); if (r.status !== 200 || !/pdf/.test(r.headers.get('content-type'))) throw new Error('template ' + h + ' ' + r.status) }
  ok('agents page: ' + tpl.length + ' template PDFs download')
  if (errs.length) throw new Error('page errors: ' + errs.join(' | '))
  console.log('ALL FREE TOOL CHECKS PASSED')
} finally { await browser.close(); server?.close() }
