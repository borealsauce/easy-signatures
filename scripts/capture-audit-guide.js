import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const base = process.env.EDS_URL || 'http://127.0.0.1:4207'
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'guides', 'audit-trail.png')
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu'] })
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 860 })
const email = process.env.EDS_EMAIL || ('guides-audit-' + Date.now() + '@example.com')
const password = 'correct-horse'
const mailbox = async () => (await fetch(base + '/api/dev/mailbox')).json()

if (!process.env.EDS_EMAIL) {
  await page.goto(base + '/#/signup', { waitUntil: 'networkidle0' })
  await page.type('#nm', 'Guide Owner')
  await page.type('#em', email)
  await page.type('#pw', password)
  await page.click('#tos')
  await page.click('#go')
  await new Promise(r => setTimeout(r, 700))
  let confirm
  for (let i = 0; i < 10 && !confirm; i++) {
    confirm = [...await mailbox()].reverse().find(m => m.to === email && String(m.subject || '').includes('Confirm'))
    if (!confirm) await new Promise(r => setTimeout(r, 300))
  }
  if (!confirm?.url) throw new Error('no confirm email')
  const token = new URL(confirm.url).searchParams.get('token')
  await page.goto(base + '/auth/verify?token=' + token, { waitUntil: 'networkidle0' })
}
await page.goto(base + '/#/login', { waitUntil: 'networkidle0' })
await page.type('#em', email)
await page.type('#pw', password)
await page.click('#go')
await new Promise(r => setTimeout(r, 700))
await page.goto(base + '/#/phone', { waitUntil: 'networkidle0' })
if (await page.$('#ph')) {
await page.type('#ph', '+1555' + String(Date.now()).slice(-7))
await page.click('#send')
await page.waitForSelector('#code')
const sms = [...await mailbox()].reverse().find(m => m.type === 'sms')
await page.type('#code', String(sms.code))
await page.click('#check')
await new Promise(r => setTimeout(r, 700))
}

await page.goto(base + '/#/new', { waitUntil: 'networkidle0' })
await page.waitForSelector('[data-libuse="mutual-nda"]')
await page.click('[data-libuse="mutual-nda"]')
await page.waitForFunction(() => location.hash.startsWith('#/edit/'))
await page.waitForSelector('#sg')
const names = await page.$$('#sg input[data-k="name"]')
const emails = await page.$$('#sg input[data-k="email"]')
await names[0].click({ clickCount: 3 }); await names[0].type('Alex Signer')
await names[1].click({ clickCount: 3 }); await names[1].type('Blair Signer')
await emails[0].click({ clickCount: 3 }); await emails[0].type('audit-alex@example.com')
await emails[1].click({ clickCount: 3 }); await emails[1].type('audit-blair@example.com')
await page.click('#send')
await new Promise(r => setTimeout(r, 1500))
console.log((await page.$eval('body', el => el.innerText)).slice(0, 500).replace(/\s+/g, ' '))
if (!(await page.$eval('body', el => el.innerText)).includes('Sent')) throw new Error('send did not complete')

async function finish(to) {
  const mail = [...await mailbox()].reverse().find(m => m.to === to && String(m.url || '').includes('#/sign/'))
  if (!mail) throw new Error('no mail ' + to)
  await page.goto(base + '/' + mail.url.slice(mail.url.indexOf('#')), { waitUntil: 'networkidle0' })
  await page.waitForSelector('#ok')
  await page.click('#ok')
  for (const field of await page.$$('.fld')) {
    await field.click()
    await new Promise(r => setTimeout(r, 200))
    if (await page.$('#ad')) await page.click('#ad')
    const input = await page.$('.fld input')
    if (input) { await input.type('Alex'); await page.keyboard.press('Tab') }
  }
  await page.click('#fin')
  await new Promise(r => setTimeout(r, 1000))
}
await finish('audit-alex@example.com')
await finish('audit-blair@example.com')
await page.goto(base + '/#/login', { waitUntil: 'networkidle0' })
if (await page.$('#em')) {
  await page.type('#em', email)
  await page.type('#pw', password)
  await page.click('#go')
  await new Promise(r => setTimeout(r, 700))
}
await page.goto(base + '/#/app', { waitUntil: 'networkidle0' })
await page.waitForSelector('a[href^="#/cert/"]', { timeout: 8000 })
await page.click('a[href^="#/cert/"]')
await page.waitForFunction(() => location.hash.startsWith('#/cert/'))
await new Promise(r => setTimeout(r, 500))
await page.evaluate(() => {
  const bar = document.createElement('div')
  bar.textContent = '5. Open the completed document and download the certificate or audit trail.'
  bar.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;background:#0f766e;color:#fff;padding:12px 16px;border-radius:10px;font:600 16px Inter,system-ui,sans-serif'
  document.body.appendChild(bar)
})
await page.screenshot({ path: out })
console.log('shot audit-trail.png')
await browser.close()
