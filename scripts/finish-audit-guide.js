import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const base = 'http://127.0.0.1:4207'
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'guides', 'audit-trail.png')
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu'] })
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 860 })
const mailbox = async () => (await fetch(base + '/api/dev/mailbox')).json()

async function finish(to) {
  let mail
  for (let i = 0; i < 12 && !mail; i++) {
    mail = [...await mailbox()].reverse().find(m => m.to === to && String(m.url || '').includes('#/sign/'))
    if (!mail) await new Promise(r => setTimeout(r, 300))
  }
  if (!mail) throw new Error('no mail ' + to)
  await page.goto(base + '/' + mail.url.slice(mail.url.indexOf('#')), { waitUntil: 'networkidle0' })
  await page.waitForSelector('#ok')
  if (!(await page.$eval('#ok', el => el.checked))) await page.click('#ok')
  await page.$eval('#nx', el => el.click())
  await new Promise(r => setTimeout(r, 400))
  if (await page.$('#ad')) await page.$eval('#ad', el => el.click())
  await page.$$eval('.fld input[type=date]', els => els.forEach(el => { el.value = '2026-12-30'; el.dispatchEvent(new Event('change', { bubbles: true })) }))
  await page.$$eval('.fld input[type=text]', els => els.forEach(el => { if (!el.value) { el.value = 'Alex Signer'; el.dispatchEvent(new Event('change', { bubbles: true })) } }))
  await new Promise(r => setTimeout(r, 400))
  console.log(to, await page.$eval('#prog', el => el.textContent))
  await page.$eval('#fin', el => el.click())
  await new Promise(r => setTimeout(r, 1200))
  console.log((await page.$eval('body', el => el.innerText)).slice(0, 180).replace(/\s+/g, ' '))
}

await finish('audit-alex@example.com')
await finish('audit-blair@example.com')
await page.goto(base + '/#/login', { waitUntil: 'networkidle0' })
await page.type('#em', 'guides-audit-1798671116345@example.com')
await page.type('#pw', 'correct-horse')
await page.click('#go')
await new Promise(r => setTimeout(r, 800))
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
