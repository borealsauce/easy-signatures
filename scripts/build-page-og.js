// Builds one 1200x630 Open Graph image per public page, titled with that page's title.
// Run: node scripts/build-page-og.js
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEO_PAGES } from '../seo/routes.js'
import { ogSlug } from '../seo/og-slug.js'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'og', 'p')
mkdirSync(out, { recursive: true })

const pages = [
  { path: '/', title: 'Send it. Get it signed.', h1: 'Easy Digital Signatures' },
  ...SEO_PAGES.filter(p => !/noindex/.test(p.robots || '')).map(p => ({ path: p.path, title: p.h1 || p.title, h1: p.title }))
]

const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage()
await page.setViewport({ width: 1200, height: 630 })
for (const item of pages) {
  const title = esc(String(item.title).replace(/<[^>]+>/g, ''))
  const sub = esc(String(item.h1).replace(/<[^>]+>/g, '').slice(0, 90))
  await page.setContent(`<html><body style="margin:0;width:1200px;height:630px;background:#06141E;color:#F8FAFC;font-family:Arial,Helvetica,sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box">
    <div style="color:#5EEAD4;font-size:26px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Easy Digital Signatures</div>
    <div style="font-size:${title.length > 48 ? 52 : 64}px;font-weight:800;line-height:1.08;margin-top:22px;max-width:1040px">${title}</div>
    <div style="font-size:26px;color:#CBD5E1;margin-top:22px;max-width:980px">${sub}</div>
    <div style="margin-top:28px;color:#99F6E4;font-size:22px">First document free · then $1 or less · no subscription</div>
  </body></html>`)
  await page.screenshot({ path: join(out, ogSlug(item.path) + '.png') })
}
await browser.close()
console.log('wrote', pages.length)
