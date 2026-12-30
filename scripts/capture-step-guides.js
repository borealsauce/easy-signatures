// Captures annotated screenshots from the local app. Uses only @example.com accounts.
import { mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const base = process.env.EDS_URL || 'http://127.0.0.1:4207'
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'guides')
mkdirSync(out, { recursive: true })

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu'] })
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 860 })

async function shot(name, caption) {
  await page.evaluate(text => {
    document.getElementById('eds-shot-cap')?.remove()
    const bar = document.createElement('div')
    bar.id = 'eds-shot-cap'
    bar.textContent = text
    bar.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;background:#0f766e;color:#fff;padding:12px 16px;border-radius:10px;font:600 16px Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(15,23,42,.25)'
    document.body.appendChild(bar)
  }, caption)
  await page.screenshot({ path: join(out, name) })
  await page.evaluate(() => document.getElementById('eds-shot-cap')?.remove())
  console.log('shot', name)
}

async function mailbox() {
  return (await fetch(base + '/api/dev/mailbox')).json()
}

// 1. Sign a PDF
await page.goto(base + '/sign-pdf-online', { waitUntil: 'networkidle0' })
await page.click('#sp-sample')
await page.waitForSelector('#sp-editor:not([hidden])', { timeout: 20000 })
await page.click('#sp-add-sig')
await page.waitForSelector('#sp-dlg:not([hidden])')
await page.evaluate(() => { const b = [...document.querySelectorAll('#sp-dlg button')].find(x => /type/i.test(x.textContent)); if (b) b.click() })
await page.waitForSelector('#sp-name', { visible: true })
await page.type('#sp-name', 'Jordan Hale')
await page.click('#sp-sig-use')
await page.waitForSelector('.sp-item')
await shot('sign-pdf.png', '1. Add a signature, then download the signed PDF. The file stays in the browser.')

// Account
const email = 'guides-owner-' + Date.now() + '@example.com'
const password = 'correct-horse'
await page.goto(base + '/#/signup', { waitUntil: 'networkidle0' })
await page.waitForSelector('#em')
await page.type('#nm', 'Guide Owner')
await page.type('#em', email)
await page.type('#pw', password)
await page.click('#tos')
await page.click('#go')
await new Promise(r => setTimeout(r, 800))
const confirm = [...await mailbox()].reverse().find(m => m.to === email && String(m.subject || '').includes('Confirm'))
if (!confirm?.url) throw new Error('no confirm email')
const token = new URL(confirm.url).searchParams.get('token')
await page.goto(base + '/auth/verify?token=' + token, { waitUntil: 'networkidle0' })
await page.goto(base + '/#/login', { waitUntil: 'networkidle0' })
await page.waitForSelector('#em')
await page.type('#em', email)
await page.type('#pw', password)
await page.click('#go')
await new Promise(r => setTimeout(r, 800))
if (!(await page.$('#ph'))) {
  await page.goto(base + '/#/phone', { waitUntil: 'networkidle0' })
  await page.waitForSelector('#ph', { timeout: 8000 })
}
if (await page.$('#ph')) {
  await page.type('#ph', '+1555' + String(Date.now()).slice(-7))
  await page.click('#send')
  await page.waitForSelector('#code', { timeout: 8000 })
  const sms = [...await mailbox()].reverse().find(m => m.type === 'sms')
  if (!sms?.code) throw new Error('no sms code')
  await page.type('#code', String(sms.code))
  await page.click('#check')
  await new Promise(r => setTimeout(r, 800))
}

await page.goto(base + '/#/new', { waitUntil: 'networkidle0' })
await page.waitForSelector('#sample2', { timeout: 10000 })
await page.click('#sample2')
await page.waitForFunction(() => location.hash.startsWith('#/edit/'), { timeout: 15000 })
await page.waitForSelector('#sg', { timeout: 10000 })
await page.waitForFunction(() => !document.body.innerText.includes('Loading document'), { timeout: 15000 })
await shot('send-document.png', '2. Upload the PDF, add the signer, place fields, and click Send.')

await page.click('button[onclick="addSigner()"]')
await new Promise(r => setTimeout(r, 400))
const inputs = await page.$$('#sg input[data-k="name"]')
if (inputs[0]) { await inputs[0].click({ clickCount: 3 }); await inputs[0].type('Alex Signer') }
if (inputs[1]) { await inputs[1].click({ clickCount: 3 }); await inputs[1].type('Blair Signer') }
const emails = await page.$$('#sg input[data-k="email"]')
if (emails[0]) { await emails[0].click({ clickCount: 3 }); await emails[0].type('guides-alex@example.com') }
if (emails[1]) { await emails[1].click({ clickCount: 3 }); await emails[1].type('guides-blair@example.com') }
await shot('multiple-signers.png', '3. Add each signer with a name and email. Each person gets their own link.')

const ordered = await page.$eval('#ord', el => el.checked)
if (!ordered) await page.click('#ord')
await new Promise(r => setTimeout(r, 300))
await shot('signing-order.png', '4. Turn on Sign in order so the second person waits until the first has signed.')

// Place a signature field if the sample has none, then send.
const fieldButtons = await page.$$('button, .fld')
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button, .fld, [data-type]')].find(el => /signature/i.test(el.textContent || '') && el.offsetParent)
  if (b) b.click()
})
await new Promise(r => setTimeout(r, 200))
const canvas = await page.$('canvas, .pg, #pg')
if (canvas) {
  const box = await canvas.boundingBox()
  if (box) await page.mouse.click(box.x + box.width * 0.4, box.y + box.height * 0.7)
}
await page.click('#send')
await new Promise(r => setTimeout(r, 1500))
const body = await page.$eval('body', el => el.innerText)
console.log('after send', body.slice(0, 240).replace(/\s+/g, ' '))

await page.evaluate(() => {
  const sig = [...document.querySelectorAll('button')].find(el => (el.textContent || '').trim() === 'Signature')
  if (sig) sig.click()
})
const docPage = await page.$('.pg, canvas')
if (docPage) {
  const box = await docPage.boundingBox()
  if (box) {
    await page.mouse.click(box.x + 90, box.y + box.height - 70)
    await page.evaluate(() => {
      const signer = [...document.querySelectorAll('#sg .signer, [data-s]')].at(1)
      if (signer) signer.click()
      const sig = [...document.querySelectorAll('button')].find(el => (el.textContent || '').trim() === 'Signature')
      if (sig) sig.click()
    })
    await page.mouse.click(box.x + 90, box.y + box.height - 130)
  }
}
await page.click('#send')
await new Promise(r => setTimeout(r, 2000))
console.log('after send', (await page.$eval('body', el => el.innerText)).slice(0, 160).replace(/\s+/g, ' '))

async function finishSigner(to) {
  const mail = [...await mailbox()].reverse().find(m => m.to === to && m.url && m.url.includes('#/sign/'))
  if (!mail) throw new Error('no signing mail for ' + to)
  const hash = mail.url.slice(mail.url.indexOf('#'))
  await page.goto(base + '/' + hash, { waitUntil: 'networkidle0' })
  await page.waitForSelector('#ok', { timeout: 10000 })
  await page.click('#ok')
  const fields = await page.$$('.fld')
  for (const field of fields) {
    await field.click()
    await new Promise(r => setTimeout(r, 250))
    if (await page.$('#ad')) await page.click('#ad')
    await new Promise(r => setTimeout(r, 250))
  }
  await page.click('#fin')
  await new Promise(r => setTimeout(r, 1200))
}

await finishSigner('guides-alex@example.com')
await finishSigner('guides-blair@example.com')
await page.goto(base + '/#/login', { waitUntil: 'networkidle0' })
if (await page.$('#em')) {
  await page.type('#em', email)
  await page.type('#pw', password)
  await page.click('#go')
  await new Promise(r => setTimeout(r, 800))
}
await page.goto(base + '/#/app', { waitUntil: 'networkidle0' })
const cert = await page.$('a[href^="#/cert/"]')
if (!cert) throw new Error('no completed document')
await cert.click()
await page.waitForFunction(() => location.hash.startsWith('#/cert/'), { timeout: 8000 })
await new Promise(r => setTimeout(r, 600))
await shot('audit-trail.png', '5. Open the completed document and download the certificate or audit trail.')
await browser.close()
