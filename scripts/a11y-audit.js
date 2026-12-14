// Accessibility audit (WCAG 2.1 A/AA rules from axe-core) of key pages, including the signer's page.
// Usage: node scripts/a11y-audit.js [--strict]   (--strict exits 1 on serious/critical violations)
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createRequire } from 'node:module'
import puppeteer from 'puppeteer-core'
import { createApp } from '../server/app.js'

const require = createRequire(import.meta.url)
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
const PORT = 4197, base = 'http://127.0.0.1:' + PORT
const strict = process.argv.includes('--strict')
const ctx = await createApp({ NODE_ENV: 'test', APP_URL: base, JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-a11y-')), DEV_MAILBOX: '1' })
ctx.config.smsMode = 'off'
const server = await new Promise(r => { const s = ctx.app.listen(PORT, '127.0.0.1', () => r(s)) })
const H = (tok) => ({ 'content-type': 'application/json', 'x-device-local': 'a11y-device-aaaa', cookie: 'eds_did=a11y-cookie', ...(tok ? { authorization: 'Bearer ' + tok } : {}) })
const call = async (path, method = 'GET', body, tok) => { const r = await fetch(base + path, { method, headers: H(tok), body: body ? JSON.stringify(body) : undefined }); return { status: r.status, json: await r.json().catch(() => null) } }

const email = 'a11y-owner@example.com', password = 'correct-horse-9'
await call('/api/auth/signup', 'POST', { name: 'Ada Owner', email, password, acceptTerms: true })
const conf = ctx.mailbox.find(m => m.to === email && /Confirm/.test(m.subject || ''))
await fetch(conf.url)
const tok = (await call('/api/auth/login', 'POST', { email, password })).json.token
const d = (await call('/api/documents/blank', 'POST', { name: 'Accessibility test', pages: 1 }, tok)).json
const sg = { ...d.signers[0], name: 'Sam Signer', email: 'sam-a11y@example.com', role: 'signer' }
const fields = [['signature', 0.1, 0.7], ['text', 0.1, 0.5], ['date', 0.5, 0.5], ['checkbox', 0.1, 0.3], ['attachment', 0.5, 0.3]].map(([type, x, y], i) => ({ type, signer: sg.id, page: 0, x, y, w: type === 'checkbox' ? 0.04 : 0.3, h: 0.05, required: true, label: type === 'text' ? 'Company name' : type === 'attachment' ? 'Proof of insurance' : type[0].toUpperCase() + type.slice(1) }))
await call('/api/documents/' + d.id, 'PUT', { name: 'Accessibility test', ordered: false, expiresDays: 30, remindDays: 0, message: 'Please sign', idv: false, signers: [sg], fields }, tok)
const sent = await call('/api/documents/' + d.id + '/send', 'POST', {}, tok)
if (sent.status !== 200) throw new Error('send failed ' + JSON.stringify(sent.json))
const signHash = '#/sign/' + sent.json.links[0].url.split('/sign/')[1]

const PAGES = [
  ['home', '/'], ['pricing section', '/#pricing'], ['free PDF signer', '/sign-pdf-online'], ['compare', '/compare'], ['developer docs', '/developers'],
  ['login', '/#/login'], ['signup', '/#/signup'], ['signing page', '/' + signHash], ['dashboard', '/#/app', true], ['bulk send', '/#/bulk', true]
]
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
let serious = 0
try {
  for (const mobile of [true, false]) {
    for (const [label, path, authed] of PAGES) {
      const page = await browser.newPage()
      await page.setViewport(mobile ? { width: 390, height: 844, isMobile: true, hasTouch: true } : { width: 1280, height: 900 })
      if (authed) await page.evaluateOnNewDocument(t => { localStorage.setItem('eds_token', t); localStorage.setItem('eds_device', 'a11y-device-aaaa') }, tok)
      await page.goto(base + path, { waitUntil: 'networkidle0' })
      await new Promise(r => setTimeout(r, path.includes('/sign/') ? 2500 : 600))
      await page.evaluate(AXE)
      const res = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, n: v.nodes.length, sample: v.nodes.slice(0, 3).map(x => x.target.join(' ') + ' :: ' + (x.failureSummary || '').split('\n')[1]?.trim()) })))
      const bad = res.filter(v => v.impact === 'serious' || v.impact === 'critical')
      serious += bad.length
      console.log((mobile ? '[mobile] ' : '[desktop] ') + label + ': ' + (res.length ? res.map(v => v.impact + ' ' + v.id + ' x' + v.n).join(', ') : 'no violations'))
      for (const v of res) for (const s of v.sample) console.log('    ' + v.id + ' -> ' + s)
      await page.close()
    }
  }
  // Keyboard-only signing checks.
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })
  await page.goto(base + '/' + signHash, { waitUntil: 'networkidle0' })
  await page.waitForSelector('.fld.fill[role=button]', { timeout: 15000 })
  const kb = []
  const cb = await page.$('.fld.fill[role=checkbox]')
  await cb.focus(); await page.keyboard.press('Space')
  kb.push(['Space toggles a checkbox field', await page.$eval('.fld.fill[role=checkbox]', e => e.getAttribute('aria-checked')) === 'true'])
  kb.push(['focus stays on the field after it redraws', await page.evaluate(() => document.activeElement?.getAttribute('role') === 'checkbox')])
  const sig = await page.$('.fld.fill[role=button][aria-label*="Signature"]')
  await sig.focus(); await page.keyboard.press('Enter')
  await page.waitForFunction(() => !document.querySelector('#modal').classList.contains('hidden'))
  kb.push(['Enter opens the signature dialog', true])
  kb.push(['focus moves into the dialog', await page.evaluate(() => document.querySelector('#mbox').contains(document.activeElement))])
  kb.push(['dialog is labelled', await page.evaluate(() => !!document.querySelector('#mbox').getAttribute('aria-labelledby'))])
  await page.keyboard.press('Escape')
  kb.push(['Escape closes the dialog', await page.evaluate(() => document.querySelector('#modal').classList.contains('hidden'))])
  kb.push(['focus returns to the signature field', await page.evaluate(() => /Signature/.test(document.activeElement?.getAttribute('aria-label') || ''))])
  const txt = await page.$('.fld.fill input[aria-label^="Company name"]')
  await txt.focus(); await page.keyboard.type('Acme'); await page.keyboard.press('Tab')
  kb.push(['Tab out of a text field moves to the next control (not lost to the page)', await page.evaluate(() => document.activeElement && document.activeElement !== document.body)])
  const pdfPath = join(tmpdir(), 'a11y-proof.pdf'); writeFileSync(pdfPath, '%PDF-1.4\n% proof\n%%EOF\n')
  const attEl = await page.$('.fld.fill[aria-label*="Proof of insurance"]')
  const [chooser] = await Promise.all([page.waitForFileChooser(), attEl.click()])
  await chooser.accept([pdfPath])
  await page.waitForFunction(() => /filled/.test(document.querySelector('.fld.fill[aria-label*="Proof of insurance"]')?.getAttribute('aria-label') || ''), { timeout: 10000 })
  kb.push(['signer attaches a real file (uploaded, field shows filled)', !!(await page.$eval('.fld.fill[aria-label*="Proof of insurance"]', e => /a11y-proof\.pdf/.test(e.textContent)))])
  for (const [label, ok] of kb) { console.log((ok ? '  ✓ ' : '  ✗ ') + label); if (!ok) serious++ }
  await page.close()
} finally {
  await browser.close(); server.close(); await ctx.close()
}
console.log(serious ? 'SERIOUS/CRITICAL VIOLATIONS: ' + serious : 'A11Y AUDIT CLEAN (serious/critical)')
if (strict && serious) process.exit(1)
