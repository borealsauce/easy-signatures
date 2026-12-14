// "Email me this result" for the cost calculator. One email per request, only with an explicit consent checkbox.
// Nothing is stored: no list, no follow-ups. Rate limits keep it from being used to mail other people.
import { createHash } from 'node:crypto'
import { htmlEmail } from './providers.js'
import { allow } from './ratelimit.js'
import { postalAddress } from './mailing.js'

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const money = v => '$' + (Math.round(v * 100) / 100).toFixed(v % 1 ? 2 : 0)

// Same pricing logic as seo/cost-calculator.js (list prices read Dec 14, 2026).
export function edsCost(docs) {
  const n = Math.max(0, docs - 1); let best = n
  for (let a = 0; a <= Math.ceil(n / 50); a++) for (let b = 0; b <= 5; b++) { const c = 10 * a + 5 * b + Math.max(0, n - 50 * a - 10 * b); if (c < best) best = c }
  return best
}
export function calcRows(perMonth) {
  const y = perMonth * 12
  const users = Math.max(1, Math.ceil(y / 100))
  return [
    ['Easy Digital Signatures', 'Pay per document (first free)', edsCost(y)],
    perMonth <= 5 ? ['DocuSign', 'Personal, annual ($11/mo)', 132] : ['DocuSign', 'Standard, annual ($30/user/mo) × ' + users + ' user' + (users > 1 ? 's' : ''), 360 * users],
    ['Dropbox Sign', 'Essentials, billed yearly ($10.05/mo)', 120.6],
    ['Adobe Acrobat Sign', 'Acrobat Standard, annual (US$14.99/mo)', 179.88],
    perMonth <= 5 ? ['PandaDoc', 'Free (5 documents/mo)', 0] : ['PandaDoc', 'Starter, annual ($19/seat/mo)', 228]
  ]
}

export function calcEmail(ctx, to, perMonth) {
  const rows = calcRows(perMonth), us = rows[0][2]
  const app = ctx.config.appUrl
  const lines = rows.map(r => r[0] + ' – ' + r[1] + ': ' + money(r[2]) + ' a year')
  const table = '<table style="border-collapse:collapse;width:100%;font-size:14px">' + rows.map((r, i) => '<tr style="' + (i ? '' : 'font-weight:700;color:#0f766e;') + '"><td style="padding:6px 0;border-bottom:1px solid #e2e8f0">' + esc(r[0]) + '<br><span style="font-weight:400;color:#64748b;font-size:12px">' + esc(r[1]) + '</span></td><td style="padding:6px 0;border-bottom:1px solid #e2e8f0;text-align:right">' + money(r[2]) + '</td></tr>').join('') + '</table>'
  const foot = 'You asked for this one-time email on our cost calculator. We haven’t added you to any list and won’t email you again unless you create an account.<br>' + esc(postalAddress())
  return {
    to, subject: 'Your e-signature cost: ' + money(us) + ' a year at ' + perMonth * 12 + ' documents',
    text: 'At ' + perMonth + ' documents a month (' + perMonth * 12 + ' a year), a year of e-signatures costs:\n\n' + lines.join('\n') + '\n\nList prices read on each vendor’s pricing page on December 14, 2026. Your first document with us is free: ' + app + '/#/signup\n\nCalculator: ' + app + '/esignature-cost-calculator\n\n' + 'One-time email you asked for; no list. ' + postalAddress(),
    html: htmlEmail({ title: 'Your yearly e-signature cost', intro: 'At <b>' + perMonth + ' documents a month</b> (' + perMonth * 12 + ' a year), here’s what a year costs:<br><br>' + table + '<br><span style="font-size:12px;color:#64748b">List prices read on each vendor’s pricing page on December 14, 2026. Plans and prices change; check each vendor before you decide.</span>', button: 'Send your first document free', href: app + '/#/signup', note: foot, brand: { company: 'Easy Digital Signatures', color: '#0f766e' }, preheader: 'Pay per document starts at $1; first document free.' })
  }
}

export async function calcEmailRequest(ctx, req) {
  const b = req.body || {}
  if (b.company) return { status: 200, body: { ok: true } } // honeypot: pretend success
  if (b.consent !== true) return { status: 400, body: { error: 'consent', message: 'Please tick the box to get this by email.' } }
  const email = String(b.email || '').trim().toLowerCase()
  if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email) || email.length > 254) return { status: 400, body: { error: 'email', message: 'Enter a valid email address.' } }
  const perMonth = Math.min(500, Math.max(0, Math.round(Number(b.perMonth))))
  if (!Number.isFinite(perMonth)) return { status: 400, body: { error: 'amount', message: 'Enter how many documents you send per month.' } }
  const ip = req.device?.ip || 'unknown'
  if (!await allow(ctx.db, 'calc-ip:' + ip, { limit: 5, windowMs: 60 * 60 * 1000 })) return { status: 429, body: { error: 'rate_limit', message: 'Too many requests. Try again in an hour.' } }
  const h = createHash('sha256').update(email).digest('hex').slice(0, 20)
  if (!await allow(ctx.db, 'calc-email:' + h, { limit: 2, windowMs: 24 * 60 * 60 * 1000 })) return { status: 429, body: { error: 'rate_limit', message: 'We already sent this to that address today.' } }
  await ctx.email.send(calcEmail(ctx, email, perMonth))
  return { status: 200, body: { ok: true } }
}
