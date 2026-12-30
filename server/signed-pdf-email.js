// "Email me this signed PDF" for the free signer. The PDF is sent once and is not stored.
// Consent is required. Rate limits keep the form from mailing other people.
import { createHash } from 'node:crypto'
import { htmlEmail } from './providers.js'
import { allow } from './ratelimit.js'
import { postalAddress } from './mailing.js'

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const MAX_BYTES = 5 * 1024 * 1024

export async function signedPdfEmailRequest(ctx, req) {
  const b = req.body || {}
  if (b.company) return { status: 200, body: { ok: true } }
  if (b.consent !== true) return { status: 400, body: { error: 'consent', message: 'Please tick the box to get this by email.' } }
  const email = String(b.email || '').trim().toLowerCase()
  if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email) || email.length > 254) return { status: 400, body: { error: 'email', message: 'Enter a valid email address.' } }
  const raw = String(b.pdf || '')
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(raw) || raw.length > Math.ceil(MAX_BYTES * 4 / 3) + 8) return { status: 400, body: { error: 'pdf', message: 'The signed PDF is missing or too large to email. Download it instead.' } }
  let bytes
  try { bytes = Buffer.from(raw, 'base64') } catch { return { status: 400, body: { error: 'pdf', message: 'The signed PDF could not be read.' } } }
  if (bytes.length < 5 || bytes.length > MAX_BYTES || bytes.subarray(0, 4).toString() !== '%PDF') return { status: 400, body: { error: 'pdf', message: 'The signed PDF is missing or too large to email. Download it instead.' } }
  const ip = req.device?.ip || 'unknown'
  if (!await allow(ctx.db, 'signed-pdf-ip:' + ip, { limit: 5, windowMs: 60 * 60 * 1000 })) return { status: 429, body: { error: 'rate_limit', message: 'Too many requests. Try again in an hour.' } }
  const h = createHash('sha256').update(email).digest('hex').slice(0, 20)
  if (!await allow(ctx.db, 'signed-pdf-email:' + h, { limit: 3, windowMs: 24 * 60 * 60 * 1000 })) return { status: 429, body: { error: 'rate_limit', message: 'We already sent this to that address today.' } }
  const filename = 'signed.pdf'
  await ctx.email.send({
    to: email,
    subject: 'Your signed PDF',
    text: 'Attached is the signed PDF you asked us to email. We did not keep a copy, and we did not add you to a list.\n\n' + postalAddress(),
    html: htmlEmail({
      title: 'Your signed PDF',
      intro: 'The signed PDF you asked for is attached. We did not keep a copy, and we did not add you to a mailing list.',
      note: 'One-time email you asked for.<br>' + esc(postalAddress()),
      brand: { company: 'Easy Digital Signatures', color: '#0f766e' },
      preheader: 'Your signed PDF is attached.'
    }),
    attachments: [{ filename, content: bytes.toString('base64') }]
  })
  return { status: 200, body: { ok: true } }
}
