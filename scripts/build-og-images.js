// Builds per-section Open Graph images (1200x630) into seo/assets/og (run: node scripts/build-og-images.js).
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'og')
mkdirSync(out, { recursive: true })
const OG = {
  compare: ['Compare e-signature tools', 'Prices checked on each vendor’s page · pay per document from $1'],
  tools: ['Free PDF &amp; signature tools', 'Sign, fill, merge, split · no upload, no watermark'],
  realestate: ['E-signatures for real estate', 'Built by a broker · no monthly plan · first document free'],
  howto: ['How to sign it, step by step', 'Any device · signers need no account'],
  usecases: ['Get it signed online', 'First document free · then $1, or 20¢ each in a 50-pack'],
  law: ['Is an e-signature legal?', 'ESIGN, UETA, and state rules in plain English']
}
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage(); await page.setViewport({ width: 1200, height: 630 })
for (const [k, [h, sub]] of Object.entries(OG)) {
  await page.setContent('<html><body style="margin:0;width:1200px;height:630px;background:linear-gradient(135deg,#06141E 0%,#0B2A3A 60%,#0F766E 140%);font-family:Inter,Arial,sans-serif;color:#F8FAFC;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box"><div style="font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#5EEAD4;font-weight:700">Easy Digital Signatures</div><div style="font-size:76px;font-weight:800;line-height:1.05;margin:26px 0 24px;max-width:1000px">' + h + '</div><div style="font-size:34px;color:#CBD5E1">' + sub + '</div><svg width="220" height="60" viewBox="0 0 220 60" style="position:absolute;right:80px;bottom:60px"><path d="M10 40c10-20 18-30 26-30 10 0-6 34 4 34 8 0 10-14 18-14 4 0 4 10 10 10" fill="none" stroke="#5EEAD4" stroke-width="5" stroke-linecap="round"/></svg></body></html>')
  await page.screenshot({ path: join(out, k + '.png') })
}
await browser.close()
console.log('wrote', Object.keys(OG).length)
