import { welcomeCron } from './welcome.js'
import crypto from 'node:crypto'
import { FIELD_TYPES, ROLES, visible, validate, ME_ID, isSensitive, looksMasked, normalizeSensitive, INPUT_TYPES, US_STATES } from '../shared/fields.js'
import { encryptValue, decryptValue, isEncrypted, storeSensitive, revealFields, decryptAllFields } from './sensitive.js'
import { CONSENT_TEXT, CONSENT_VERSION } from '../shared/consent.js'
import { TERMS_VERSION } from '../shared/terms.js'
import { PACKS } from './config.js'
import {
  canonicalEmail, clientIp, hashPassword, hashSecret, normalizePhone, randomToken,
  readCookie, readJwt, seal, sha256, signJwt, unseal, verifyPassword
} from './crypto.js'
import { num } from './db.js'
import { FREE_MESSAGES, assertSignupAllowed, evaluateFree, noteCardFingerprint, recordFreeClaim } from './abuse.js'
import { assertReadablePdf, blankPdf, imageToPdf, sealPdf, extractCertificate } from './pdf.js'
import { htmlEmail, isVoipLine } from './providers.js'
import { fileStem } from '../shared/filename.js'
import { appConfirmUrl } from './confirm-link.js'
import { DISABLED_MESSAGE } from './admin.js'
import { checkCode, consumePromo, normalizeCode, promoUsage, redeemCode } from './promo.js'
import { bulkTemplateInfo, mergeTargets } from '../shared/bulk.js'
import { fireWebhooks, retryDueWebhooks, pruneDeliveries } from './webhooks.js'
import { appendAudit, retainAuditRecord, loadChain, verifyChain } from './evidence.js'
import { checkTotp, newTotpSecret, otpauthUrl, qrSvg, newRecoveryCodes, currentStep } from './totp.js'
import { allow } from './ratelimit.js'
import { membershipFor, consumeTeamCredit, canUseTemplate, sharedTemplates } from './teams.js'

export const REMIND_OPTIONS = [0, 2, 3, 7]
export const MAX_AUTO_REMINDERS = 5
export const REMIND_GAP_MS = 24 * 60 * 60 * 1000
function cadence(v, fallback = 3) { const n = Number(v); return REMIND_OPTIONS.includes(n) ? n : fallback }
const COLORS = ['#2563eb', '#db2777', '#16a34a', '#ea580c', '#7c3aed', '#0891b2']

export function fail(status, error, message) {
  const err = new Error(message)
  err.status = status
  err.code = error
  err.publicMessage = message
  return err
}

function iso(v) {
  if (!v) return null
  if (v instanceof Date) return v.toISOString()
  return String(v)
}

function asJson(v, fallback) {
  if (v == null) return fallback
  if (typeof v === 'string') {
    try { return JSON.parse(v) } catch { return fallback }
  }
  return v
}

function emailOk(v) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v || '')
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
}
function bdi(s) {
  return '<bdi>' + esc(s) + '</bdi>'
}

function constraintReason(err) {
  const c = `${err.constraint || ''} ${err.detail || ''} ${err.message || ''}`
  if (!String(err.code || '').includes('23505') && !/duplicate key|unique/i.test(c)) return null
  if (c.includes('free_phone')) return 'phone_reuse'
  if (c.includes('free_email')) return 'email_reuse'
  if (c.includes('free_device')) return 'device_reuse'
  return null
}

export function deviceFrom(req, res, config) {
  let cookieId = readCookie(req, 'eds_did')
  let fresh = false
  if (!cookieId || !/^[A-Za-z0-9_-]{16,80}$/.test(cookieId)) {
    cookieId = randomToken(18)
    fresh = true
  }
  const rawLocal = String(req.headers['x-device-local'] || '')
  const localId = /^[A-Za-z0-9_-]{8,80}$/.test(rawLocal) ? rawLocal : ''
  if (fresh) {
    const secure = config.appUrl.startsWith('https') ? '; Secure' : ''
    res.append('Set-Cookie', `eds_did=${cookieId}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure}`)
  }
  return {
    // A cookie minted on this same request is not stable yet. Ignoring it stops
    // a client that throws cookies away from looking like a new device forever.
    cookieId: fresh ? '' : cookieId,
    localId,
    ip: clientIp(req, config),
    ua: String(req.headers['user-agent'] || '').slice(0, 400)
  }
}

async function supabaseAdmin(config) {
  const { createClient } = await import('@supabase/supabase-js')
  return createClient(config.supabaseUrl, config.supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  })
}

function mapSigner(row, secret, reveal) {
  return {
    id: row.id,
    name: row.full_name,
    email: row.email,
    role: row.role,
    color: row.color,
    done: !!row.signed_at,
    doneAt: iso(row.signed_at),
    viewed: !!row.viewed_at,
    declined: !!row.declined_at,
    declineReason: row.decline_reason || null,
    privateMessage: reveal ? (row.private_message || '') : undefined,
    token: reveal && row.token ? unseal(row.token, secret) : undefined,
    signIp: row.sign_ip || null,
    signUa: row.sign_ua || null,
    viewIp: row.view_ip || null,
    consentAt: iso(row.consent_at),
    consentIp: row.consent_ip || null
  }
}


function presentDocFields(row, secret, revealSigner) {
  const raw = asJson(row.fields, [])
  const draft = row.status === 'draft' || row.is_template
  const signerId = typeof revealSigner === 'string' && revealSigner.length > 8 ? revealSigner : null
  return revealFields(raw, secret, {
    revealMe: draft,
    revealSignerId: signerId,
    maskOthers: true
  })
}

function mapDoc(row, signers, events, secret, reveal) {
  return {
    id: row.id,
    name: row.name,
    status: row.status,
    folder: row.folder,
    tags: Array.isArray(asJson(row.tags, [])) ? asJson(row.tags, []) : [],
    created: iso(row.created_at),
    ordered: row.ordered_sign,
    expiresDays: row.expires_days,
    remindDays: row.remind_days,
    lastReminded: iso(row.last_reminded_at),
    scheduledAt: iso(row.scheduled_at),
    redirectUrl: row.redirect_url || null,
    emailSubject: row.email_subject || '',
    autoReminders: num(row.auto_reminders),
    message: row.message,
    idv: row.idv,
    tpl: row.is_template,
    hashOrig: row.original_sha256,
    hashContent: row.content_sha256,
    hashFinal: row.final_sha256,
    auditSealHash: row.audit_seal_hash || null,
    contentDeleted: !!row.content_deleted_at,
    sent: iso(row.sent_at),
    expiresAt: row.sent_at ? new Date(new Date(row.sent_at).getTime() + Number(row.expires_days) * 864e5).toISOString() : null,
    completed: iso(row.completed_at),
    billingSource: row.billing_source,
    ownerId: row.owner_id,
    teamId: row.team_id || null,
    shared: !!row.team_id,
    fields: presentDocFields(row, secret, reveal),
    comments: asJson(row.comments, []),
    signers: signers.map(s => mapSigner(s, secret, reveal)),
    events: (events || []).map(e => ({
      t: e.event_type,
      ts: iso(e.created_at),
      who: e.actor,
      ip: e.ip,
      ua: e.user_agent,
      email: e.email
    }))
  }
}

async function audit(q, docId, { type, actor, email, ip, ua, signerId, meta }) {
  return appendAudit(q, docId, { type, actor, email, ip, ua, signerId, meta })
}

export function cleanSigners(list) {
  if (!Array.isArray(list) || list.length < 1 || list.length > 20) return null
  return list.map((s, i) => ({
    id: /^[0-9a-f-]{36}$/i.test(s.id || '') ? s.id : crypto.randomUUID(),
    name: String(s.name || s.full_name || '').slice(0, 120),
    email: String(s.email || '').trim().toLowerCase().slice(0, 200),
    role: ROLES.includes(s.role) ? s.role : 'signer',
    color: /^#[0-9a-fA-F]{6}$/.test(s.color || '') ? s.color : COLORS[i % COLORS.length],
    privateMessage: String(s.privateMessage || '').replace(/\r/g, '').trim().slice(0, 1000)
  }))
}

function cleanFields(list, signerIds, { previous = [], secret } = {}) {
  if (!Array.isArray(list) || list.length > 300) return null
  const fallback = [...signerIds][0]
  const prevById = new Map((previous || []).map(f => [f.id, f]))
  return list.map(f => {
    const type = FIELD_TYPES.includes(f.type) ? f.type : 'text'
    const clamp = (v, d) => {
      const n = Number(v)
      if (!Number.isFinite(n)) return d
      return Math.min(1, Math.max(0, n))
    }
    const signer = f.signer === ME_ID || signerIds.has(f.signer) ? f.signer : fallback
    const prev = prevById.get(f.id)
    let value = null
    if (signer === ME_ID) {
      value = cleanIncomingValue({ type, options: f.options }, f.value)
      if (isSensitive(type)) value = storeSensitive(type, value, prev?.value ?? null, secret)
    }
    const opts = (Array.isArray(f.options) ? f.options : type === 'radio' ? ['Yes', 'No'] : ['Option A', 'Option B']).map(o => String(o).slice(0, 80)).filter(Boolean).slice(0, 30)
    return {
      id: /^[0-9a-f-]{36}$/i.test(f.id || '') ? f.id : crypto.randomUUID(),
      page: Math.max(0, Math.min(40, Number(f.page) || 0)),
      type,
      signer,
      x: clamp(f.x, 0.1),
      y: clamp(f.y, 0.1),
      w: Math.max(0.02, clamp(f.w, 0.2)),
      h: Math.max(0.015, clamp(f.h, 0.04)),
      required: type === 'checkbox' || type === 'radio' ? !!f.required : f.required !== false,
      label: String(f.label || type).slice(0, 80),
      value,
      ...(f.placeholder ? { placeholder: String(f.placeholder).slice(0, 80) } : {}),
      ...((type === 'dropdown' || type === 'radio') ? { options: opts.length ? opts : ['Option A', 'Option B'] } : {}),
      ...(type === 'formula' ? { formula: String(f.formula || '').slice(0, 200) } : {}),
      ...(type === 'payment' ? { amount: Math.max(0, Math.min(1000000, Number(f.amount) || 0)) } : {}),
      ...(type === 'currency' ? { currency: /^[A-Z]{3}$/.test(f.currency || '') ? f.currency : 'USD' } : {}),
      ...(type === 'datetime' ? { format: f.format === 'date' ? 'date' : 'datetime' } : {}),
      ...(f.cond ? { cond: String(f.cond).slice(0, 40) } : {}),
      ...(['none', 'email', 'number', 'zip', 'phone'].includes(f.valid) ? { valid: f.valid } : {})
    }
  })
}

async function insertSigners(q, documentId, signers) {
  await q(`delete from signers where document_id=$1`, [documentId])
  for (let i = 0; i < signers.length; i++) {
    const s = signers[i]
    await q(
      `insert into signers (id, document_id, full_name, email, role, color, sort_index, private_message)
       values ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [s.id, documentId, s.name, s.email, s.role, s.color, i, s.privateMessage || null]
    )
  }
}

export async function createProfile(ctx, { id, email, name, passwordHash, ip }) {
  const canon = canonicalEmail(email)
  await ctx.db.query(
    `insert into profiles (id, email, canonical_email, full_name, password_hash, created_ip, welcome_enrolled_at)
     values ($1,$2,$3,$4,$5,$6, now())`,
    [id, email, canon, name, passwordHash, ip || null]
  )
  await ctx.db.query(`insert into entitlements (user_id) values ($1)`, [id])
}

export async function signup(ctx, { name, email, password, ip, promo, acceptTerms }) {
  const cleanEmail = String(email || '').trim().toLowerCase()
  const cleanName = String(name || '').trim().slice(0, 120)
  if (!cleanName) throw fail(400, 'name', 'Enter your name.')
  if (!emailOk(cleanEmail)) throw fail(400, 'email', 'Enter a valid email address.')
  if (String(password || '').length < 8) throw fail(400, 'password', 'Use at least 8 characters.')
  if (!acceptTerms) throw fail(400, 'terms', 'Please agree to the Terms and Privacy Policy to create your account.')
  const promoCode = normalizeCode(promo)
  if (promoCode) await checkCode(ctx.db.query.bind(ctx.db), promoCode)

  const gate = await ctx.db.tx(q => assertSignupAllowed(q, {
    ip,
    email: cleanEmail,
    limits: { signupPerHour: ctx.config.signupPerHour, signupPerDay: ctx.config.signupPerDay }
  }))
  if (!gate.ok) throw fail(gate.status, gate.error, gate.message)

  const existing = await ctx.db.query(`select id, email_verified_at, full_name from profiles where email=$1`, [cleanEmail])
  if (existing.rows[0]) {
    if (!existing.rows[0].email_verified_at) {
      const resent = await safeResend(ctx, existing.rows[0].id)
      throw fail(409, 'exists_unverified', resent
        ? 'An account with that email is waiting for confirmation. We sent the confirmation link again. Open it, then log in with the password you chose.'
        : 'An account with that email is waiting for confirmation. Log in with the password you chose, or use “Resend confirmation” on the login page.')
    }
    throw fail(409, 'exists', 'An account with that email already exists. Log in instead.')
  }

  if (ctx.config.authMode === 'supabase') {
    const admin = await supabaseAdmin(ctx.config)
    const makeLink = () => admin.auth.admin.generateLink({
      type: 'signup',
      email: cleanEmail,
      password,
      options: { data: { full_name: cleanName }, redirectTo: `${ctx.config.appUrl}/auth/confirmed` }
    })
    let { data, error } = await makeLink()
    if (error && /registered|already/i.test(error.message || '')) {
      // Auth user exists but we have no profile: a leftover from a failed signup. Remove it and start clean.
      const orphan = await findAuthUserByEmail(admin, cleanEmail)
      if (orphan && !orphan.email_confirmed_at) {
        await admin.auth.admin.deleteUser(orphan.id)
        ;({ data, error } = await makeLink())
      }
    }
    if (error) {
      if (/registered|already/i.test(error.message || '')) throw fail(409, 'exists', 'An account with that email already exists. Log in instead, or use “Forgot password” on the login page.')
      throw fail(400, 'signup', error.message)
    }
    try {
      await createProfile(ctx, { id: data.user.id, email: cleanEmail, name: cleanName, passwordHash: null, ip })
    } catch (err) {
      await admin.auth.admin.deleteUser(data.user.id).catch(() => {})
      if (constraintReason(err) || /duplicate|unique/i.test(err.message || '')) throw fail(409, 'exists', 'An account with that email already exists. Log in instead.')
      throw err
    }
    await recordTermsAcceptance(ctx, data.user.id, ip)
    const promoResult = await signupPromo(ctx, data.user.id, promoCode)
    const emailSent = await trySend(() => sendVerifyEmail(ctx, cleanEmail, cleanName, appConfirmUrl(ctx.config.appUrl, data.properties, 'signup')), ctx)
    return { id: data.user.id, email: cleanEmail, emailSent, promo: promoResult }
  }

  const id = crypto.randomUUID()
  const token = randomToken(32)
  await createProfile(ctx, { id, email: cleanEmail, name: cleanName, passwordHash: hashPassword(password), ip })
  await ctx.db.query(`update profiles set email_verify_token=$2 where id=$1`, [id, hashSecret(token, ctx.config.jwtSecret)])
  await recordTermsAcceptance(ctx, id, ip)
  const promoResult = await signupPromo(ctx, id, promoCode)
  const emailSent = await trySend(() => sendVerifyEmail(ctx, cleanEmail, cleanName, `${ctx.config.appUrl}/auth/verify?token=${token}`), ctx)
  return { id, email: cleanEmail, emailSent, promo: promoResult }
}

// Clickwrap evidence: when, from where, and which Terms version the account accepted.
async function recordTermsAcceptance(ctx, id, ip) {
  await ctx.db.query(`update profiles set terms_accepted_at=now(), terms_version=$2, terms_accepted_ip=$3 where id=$1`, [id, TERMS_VERSION, ip || null])
}

async function findAuthUserByEmail(admin, email) {
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 })
    if (error) return null
    const hit = data.users.find(u => String(u.email || '').toLowerCase() === email)
    if (hit) return hit
    if (data.users.length < 1000) return null
  }
  return null
}

async function trySend(fn, ctx) {
  try { await fn(); return true } catch (err) {
    console.error('verification email failed:', String(err?.message || err).slice(0, 300))
    await ctx?.logError?.('email.verify', String(err?.message || err))
    return false
  }
}

async function signupPromo(ctx, userId, code) {
  if (!code) return null
  try { return await redeemCode(ctx.db, userId, code) } catch (err) {
    return { ok: false, code, message: err.publicMessage || 'That promo code could not be applied.' }
  }
}

async function safeResend(ctx, userId) {
  const row = (await ctx.db.query(`select * from profiles where id=$1`, [userId])).rows[0]
  if (!row || row.email_verified_at) return false
  try { await resendVerification(ctx, row); return true } catch (err) {
    console.error('resend verification failed:', String(err?.message || err).slice(0, 300))
    return false
  }
}

// ---------- password reset ----------
function resetFingerprint(user) { return sha256(String(user.password_hash || 'none') + ':' + user.id).slice(0, 16) }

export async function requestPasswordReset(ctx, email) {
  const cleanEmail = String(email || '').trim().toLowerCase()
  if (!emailOk(cleanEmail)) throw fail(400, 'email', 'Enter a valid email address.')
  const generic = { ok: true, message: 'If an account exists for that email, we sent a link to reset your password.' }
  const user = (await ctx.db.query(`select * from profiles where email=$1`, [cleanEmail])).rows[0]
  if (!user || user.blocked_at) return generic
  let url
  if (ctx.config.authMode === 'supabase') {
    const admin = await supabaseAdmin(ctx.config)
    const { data, error } = await admin.auth.admin.generateLink({ type: 'recovery', email: cleanEmail })
    if (error) { await ctx.logError?.('auth.reset', error.message); return generic }
    url = `${ctx.config.appUrl}/#/reset/${encodeURIComponent(data.properties.hashed_token)}`
  } else {
    const token = signJwt({ uid: user.id, purpose: 'reset', fp: resetFingerprint(user) }, ctx.config.jwtSecret, 60 * 60 * 1000)
    url = `${ctx.config.appUrl}/#/reset/${encodeURIComponent(token)}`
  }
  const sent = await trySend(() => ctx.email.send({
    to: cleanEmail,
    subject: 'Reset your Easy Digital Signatures password',
    text: `Hi ${user.full_name || ''}, reset your password here (link works for 1 hour): ${url}\n\nIf you didn’t ask for this, ignore this email.`,
    html: htmlEmail({
      title: 'Reset your password',
      intro: `Hi ${esc(user.full_name || '')}, use the button below to choose a new password. The link works for 1 hour.`,
      button: 'Choose a new password',
      href: url,
      note: 'If you didn’t ask for this, you can ignore this email.',
      brand: { company: 'Easy Digital Signatures', color: '#0f766e' }
    })
  }), ctx)
  if (!sent) throw fail(503, 'email', 'We couldn’t send the reset email right now. Try again in a few minutes.')
  return generic
}

export async function resetPassword(ctx, { token, password }) {
  if (String(password || '').length < 8) throw fail(400, 'password', 'Use at least 8 characters.')
  const bad = () => fail(400, 'reset_invalid', 'This reset link is invalid or has expired. Request a new one from the login page.')
  if (!token) throw bad()
  let userId
  if (ctx.config.authMode === 'supabase') {
    const admin = await supabaseAdmin(ctx.config)
    const { data, error } = await admin.auth.verifyOtp({ type: 'recovery', token_hash: String(token) })
    if (error || !data?.user) throw bad()
    userId = data.user.id
    const upd = await admin.auth.admin.updateUserById(userId, { password: String(password) })
    if (upd.error) throw fail(400, 'password', upd.error.message)
    await ctx.db.query(`update profiles set email_verified_at=coalesce(email_verified_at, now()) where id=$1`, [userId])
  } else {
    const payload = readJwt(String(token), ctx.config.jwtSecret)
    if (!payload || payload.purpose !== 'reset') throw bad()
    const user = (await ctx.db.query(`select * from profiles where id=$1`, [payload.uid])).rows[0]
    if (!user || resetFingerprint(user) !== payload.fp) throw bad()
    userId = user.id
    await ctx.db.query(`update profiles set password_hash=$2, email_verified_at=coalesce(email_verified_at, now()) where id=$1`, [userId, hashPassword(String(password))])
  }
  const user = (await ctx.db.query(`select blocked_at from profiles where id=$1`, [userId])).rows[0]
  if (user?.blocked_at) throw fail(403, 'account_disabled', DISABLED_MESSAGE)
  return { ok: true, message: 'Password updated. Log in with your new password.' }
}

export async function logout(ctx, rawToken) {
  const token = splitSessionToken(ctx, rawToken).base
  if (ctx.config.authMode !== 'supabase' || !token) return { ok: true }
  try {
    const admin = await supabaseAdmin(ctx.config)
    await admin.auth.admin.signOut(token, 'local')
  } catch { /* token already invalid */ }
  return { ok: true }
}

// Public "resend confirmation" from the login page. Never reveals whether the email exists.
export async function resendByEmail(ctx, email) {
  const cleanEmail = String(email || '').trim().toLowerCase()
  if (!emailOk(cleanEmail)) throw fail(400, 'email', 'Enter a valid email address.')
  const row = (await ctx.db.query(`select id from profiles where email=$1 and email_verified_at is null`, [cleanEmail])).rows[0]
  if (row) await safeResend(ctx, row.id)
  return { ok: true, message: 'If that account is waiting for confirmation, we sent the link again.' }
}

async function sendVerifyEmail(ctx, email, name, url) {
  const preheader = 'Confirm this address so you can send documents.'
  await ctx.email.send({
    to: email,
    subject: 'Confirm your Easy Digital Signatures email',
    text: `Hi ${name},\n\n${preheader}\n\nConfirm email: ${url}\n`,
    html: htmlEmail({
      title: 'Confirm your email',
      preheader,
      intro: `Hi ${esc(name)}, confirm this address so you can send documents.`,
      button: 'Confirm email',
      href: url,
      brand: { company: 'Easy Digital Signatures', color: '#0f766e' }
    })
  })
}

export async function resendVerification(ctx, user) {
  if (user.email_verified_at) return { ok: true }
  if (ctx.config.authMode === 'supabase') {
    const admin = await supabaseAdmin(ctx.config)
    const { data, error } = await admin.auth.admin.generateLink({
      type: 'magiclink',
      email: user.email,
      options: { redirectTo: `${ctx.config.appUrl}/auth/confirmed` }
    })
    if (error) throw fail(400, 'email', error.message)
    await sendVerifyEmail(ctx, user.email, user.full_name, appConfirmUrl(ctx.config.appUrl, data.properties, 'magiclink'))
    return { ok: true }
  }
  const token = randomToken(32)
  await ctx.db.query(`update profiles set email_verify_token=$2 where id=$1`, [user.id, hashSecret(token, ctx.config.jwtSecret)])
  await sendVerifyEmail(ctx, user.email, user.full_name, `${ctx.config.appUrl}/auth/verify?token=${token}`)
  return { ok: true }
}

export async function verifyEmailToken(ctx, token) {
  if (!token) return { ok: false }
  const hash = hashSecret(token, ctx.config.jwtSecret)
  const row = await ctx.db.query(`select id, email from profiles where email_verify_token=$1`, [hash])
  if (!row.rows[0]) return { ok: false }
  await ctx.db.query(`update profiles set email_verified_at=now(), email_verify_token=null where id=$1`, [row.rows[0].id])
  return { ok: true, email: row.rows[0].email }
}

// ---------- two-factor authentication (TOTP) ----------
// A session token for an account with 2FA on carries a suffix "~<HMAC>" that proves the second factor
// was checked at login. userFromAuth rejects tokens without it, so a password-only session (including
// one minted directly against the auth provider) can't call the API.
function mfaSig(ctx, base) {
  return crypto.createHmac('sha256', String(ctx.config.jwtSecret)).update('mfa:' + base).digest('base64url')
}
export function withMfa(ctx, token) {
  return `${token}~${mfaSig(ctx, token)}`
}
export function splitSessionToken(ctx, token) {
  const t = String(token || '')
  const i = t.lastIndexOf('~')
  if (i < 0) return { base: t, mfa: false }
  const base = t.slice(0, i)
  const a = Buffer.from(t.slice(i + 1))
  const b = Buffer.from(mfaSig(ctx, base))
  return { base, mfa: a.length === b.length && crypto.timingSafeEqual(a, b) }
}

async function checkSecondFactor(ctx, user, { totp, recoveryCode }) {
  if (!await allow(ctx.db, `totp:${user.id}`, { limit: 10, windowMs: 15 * 60 * 1000 })) {
    throw fail(429, 'rate_limit', 'Too many two-factor attempts. Wait 15 minutes and try again.')
  }
  if (recoveryCode) {
    const hash = hashSecret(String(recoveryCode).trim().toLowerCase(), ctx.config.jwtSecret)
    const list = asJson(user.totp_recovery, [])
    if (!list.includes(hash)) return false
    await ctx.db.query(`update profiles set totp_recovery=$2::jsonb where id=$1`, [user.id, JSON.stringify(list.filter(h => h !== hash))])
    return true
  }
  const secret = unseal(user.totp_secret || '', ctx.config.jwtSecret)
  if (!secret) return false
  const step = checkTotp(secret, totp, { lastStep: user.totp_last_step })
  if (step == null) return false
  await ctx.db.query(`update profiles set totp_last_step=$2 where id=$1`, [user.id, step])
  return true
}

async function requireSecondFactor(ctx, userId, body, dropSession) {
  const user = (await ctx.db.query(`select * from profiles where id=$1`, [userId])).rows[0]
  if (!user?.totp_enabled_at) return false
  const totp = String(body?.totp || '').trim()
  const recoveryCode = String(body?.recoveryCode || '').trim()
  if (!totp && !recoveryCode) {
    await dropSession()
    throw fail(401, 'totp_required', 'Enter the 6-digit code from your authenticator app.')
  }
  if (!await checkSecondFactor(ctx, user, { totp, recoveryCode })) {
    await dropSession()
    throw fail(401, 'totp_invalid', 'That code didn’t work. Check your authenticator app and try again, or use a recovery code.')
  }
  return true
}

export async function startTwoFactor(ctx, user) {
  if (user.totp_enabled_at) throw fail(409, 'totp_on', 'Two-factor authentication is already on.')
  const secret = newTotpSecret()
  await ctx.db.query(`update profiles set totp_pending=$2 where id=$1`, [user.id, seal(secret, ctx.config.jwtSecret)])
  const url = otpauthUrl(secret, user.email)
  return { secret, otpauthUrl: url, qrSvg: qrSvg(url).replace(/^<\?xml[^>]*>\s*/, '') }
}

export async function enableTwoFactor(ctx, user, code, currentToken) {
  if (user.totp_enabled_at) throw fail(409, 'totp_on', 'Two-factor authentication is already on.')
  const secret = unseal(user.totp_pending || '', ctx.config.jwtSecret)
  if (!secret) throw fail(400, 'totp_setup', 'Start the setup again.')
  const step = checkTotp(secret, code)
  if (step == null) throw fail(400, 'totp_invalid', 'That code didn’t match. Make sure your phone’s clock is set automatically and try the newest code.')
  const codes = newRecoveryCodes()
  await ctx.db.query(
    `update profiles set totp_secret=$2, totp_pending=null, totp_enabled_at=now(), totp_last_step=$3, totp_recovery=$4::jsonb where id=$1`,
    [user.id, seal(secret, ctx.config.jwtSecret), step, JSON.stringify(codes.map(c => hashSecret(c, ctx.config.jwtSecret)))]
  )
  const base = splitSessionToken(ctx, currentToken).base
  return { ok: true, recoveryCodes: codes, token: withMfa(ctx, base) }
}

export async function disableTwoFactor(ctx, user, body) {
  if (!user.totp_enabled_at) return { ok: true, already: true }
  const ok = await checkSecondFactor(ctx, user, { totp: String(body?.totp || '').trim(), recoveryCode: String(body?.recoveryCode || '').trim() })
  if (!ok) throw fail(400, 'totp_invalid', 'Enter a current code from your authenticator app (or a recovery code) to turn off two-factor authentication.')
  await ctx.db.query(`update profiles set totp_secret=null, totp_pending=null, totp_enabled_at=null, totp_last_step=null, totp_recovery=null where id=$1`, [user.id])
  return { ok: true }
}

export async function login(ctx, body = {}) {
  const { email, password } = body
  const cleanEmail = String(email || '').trim().toLowerCase()
  if (ctx.config.authMode === 'supabase') {
    const { createClient } = await import('@supabase/supabase-js')
    const key = ctx.config.supabaseAnonKey || ctx.config.supabaseServiceKey
    const client = createClient(ctx.config.supabaseUrl, key, { auth: { persistSession: false, autoRefreshToken: false } })
    const { data, error } = await client.auth.signInWithPassword({ email: cleanEmail, password })
    if (error) {
      if (/confirm/i.test(error.message || '')) throw fail(403, 'email_unverified', 'Confirm your email first. We can send the link again from the login page.')
      throw fail(401, 'login', 'Email or password is incorrect.')
    }
    const prof = (await ctx.db.query(`select blocked_at from profiles where id=$1`, [data.user.id])).rows[0]
    if (prof?.blocked_at) throw fail(403, 'account_disabled', DISABLED_MESSAGE)
    const token = data.session.access_token
    const mfa = await requireSecondFactor(ctx, data.user.id, body, () => logout(ctx, token))
    return { token: mfa ? withMfa(ctx, token) : token, userId: data.user.id }
  }
  const found = await ctx.db.query(`select * from profiles where email=$1`, [cleanEmail])
  const user = found.rows[0]
  if (!user || !verifyPassword(password, user.password_hash)) throw fail(401, 'login', 'Email or password is incorrect.')
  if (user.blocked_at) throw fail(403, 'account_disabled', DISABLED_MESSAGE)
  const token = signJwt({ uid: user.id }, ctx.config.jwtSecret)
  const mfa = await requireSecondFactor(ctx, user.id, body, async () => {})
  return { token: mfa ? withMfa(ctx, token) : token, userId: user.id }
}

export async function userFromAuth(ctx, rawToken) {
  if (!rawToken) return null
  const { base: token, mfa } = splitSessionToken(ctx, rawToken)
  const profile = await userFromBaseToken(ctx, token)
  if (profile?.totp_enabled_at && !mfa) return null
  return profile
}

async function userFromBaseToken(ctx, token) {
  if (!token) return null
  if (ctx.config.authMode === 'supabase') {
    const admin = await supabaseAdmin(ctx.config)
    const { data, error } = await admin.auth.getUser(token)
    if (error || !data?.user) return null
    let row = await ctx.db.query(`select * from profiles where id=$1`, [data.user.id])
    if (!row.rows[0] && data.user.email) {
      // Auth user exists but the profile insert never happened (e.g. an earlier failed signup).
      try {
        await createProfile(ctx, { id: data.user.id, email: String(data.user.email).toLowerCase(), name: data.user.user_metadata?.full_name || '', passwordHash: null, ip: null })
      } catch (err) { console.error('profile backfill failed:', String(err?.message || err).slice(0, 200)) }
      row = await ctx.db.query(`select * from profiles where id=$1`, [data.user.id])
    }
    const profile = row.rows[0]
    if (!profile) return null
    if (data.user.email_confirmed_at && !profile.email_verified_at) {
      await ctx.db.query(`update profiles set email_verified_at=$2 where id=$1`, [profile.id, data.user.email_confirmed_at])
      profile.email_verified_at = data.user.email_confirmed_at
    }
    return profile
  }
  const payload = readJwt(token, ctx.config.jwtSecret)
  if (!payload?.uid) return null
  const row = await ctx.db.query(`select * from profiles where id=$1`, [payload.uid])
  return row.rows[0] || null
}

function phoneRequired(ctx) {
  return ctx.config.smsMode !== 'off'
}

export async function startPhone(ctx, user, phoneRaw) {
  if (!phoneRequired(ctx)) throw fail(404, 'sms_disabled', 'Phone verification is not enabled.')
  const phone = normalizePhone(phoneRaw)
  if (!phone) throw fail(400, 'phone', 'Enter a mobile number with country code, for example +1 415 555 0100.')
  const recent = await ctx.db.query(
    `select count(*)::int as n from phone_otps where user_id=$1 and created_at > now() - interval '1 hour'`,
    [user.id]
  )
  if (num(recent.rows[0].n) >= 5) throw fail(429, 'rate_limit', 'Too many code requests. Wait a bit and try again.')
  let lineType = 'unknown'
  try {
    lineType = await ctx.sms.lookup(phone)
  } catch {
    lineType = 'unknown'
  }
  await ctx.sms.start({ userId: user.id, phone, lineType, db: ctx.db })
  return {
    ok: true,
    phone,
    voip: isVoipLine(lineType),
    message: isVoipLine(lineType)
      ? 'Code sent. This number looks virtual, so it can verify your account but not the free document.'
      : 'Code sent.'
  }
}

export async function checkPhone(ctx, user, phoneRaw, code) {
  if (!phoneRequired(ctx)) throw fail(404, 'sms_disabled', 'Phone verification is not enabled.')
  const phone = normalizePhone(phoneRaw)
  if (!phone) throw fail(400, 'phone', 'Enter the same phone number you requested a code for.')
  const result = await ctx.sms.check({ userId: user.id, phone, code, db: ctx.db })
  if (!result.ok) throw fail(400, 'code', result.message)
  await ctx.db.query(
    `update profiles set phone_e164=$2, phone_verified_at=now(), phone_line_type=$3 where id=$1`,
    [user.id, phone, result.lineType || null]
  )
  return { ok: true, phone, voip: isVoipLine(result.lineType) }
}

export async function usageFor(ctx, user, device) {
  const entRow = await ctx.db.query(`select * from entitlements where user_id=$1`, [user.id])
  const ent = entRow.rows[0]
  const free = await evaluateFree(ctx.db.query.bind(ctx.db), user, {
    localId: device?.localId || '',
    cookieId: device?.cookieId || '',
    ip: device?.ip || '',
    limit: ctx.config.ipFreeLimit,
    phoneRequired: phoneRequired(ctx)
  })
  const membership = await membershipFor(ctx.db.query.bind(ctx.db), user.id)
  return {
    freeAvailable: !!free.ok,
    freeReason: free.ok ? null : free.error,
    freeMessage: free.ok ? 'Your free document is ready to send.' : free.message,
    credits: num(ent?.credits),
    ...(await promoUsage(ctx.db.query.bind(ctx.db), user.id)),
    teamCredits: membership?.credits || 0,
    team: membership ? { id: membership.teamId, name: membership.name, role: membership.role, credits: membership.credits } : null,
    emailVerified: !!user.email_verified_at,
    phoneVerified: !!user.phone_verified_at,
    phone: user.phone_e164 || '',
    phoneLineType: user.phone_line_type || ''
  }
}

function publicUser(user) {
  const brand = asJson(user.brand, {})
  return {
    id: user.id,
    email: user.email,
    name: user.full_name,
    emailVerified: !!user.email_verified_at,
    phone: user.phone_e164 || '',
    phoneVerified: !!user.phone_verified_at,
    brand: {
      company: brand.company || '',
      color: brand.color || '#0f766e',
      logoUrl: brand.logo ? `/api/brand/${user.id}/logo?v=${encodeURIComponent(brand.logo)}` : ''
    },
    folders: asJson(user.folders, ['All', 'Sales', 'HR', 'Real Estate', 'Legal']),
    proposal: asJson(user.proposal, null),
    twoFactor: !!user.totp_enabled_at,
    recoveryCodesLeft: user.totp_enabled_at ? asJson(user.totp_recovery, []).length : 0,
    reminderDefault: cadence(user.default_remind_days, 3),
    senderNudgeDays: cadence(user.sender_nudge_days, 0),
    favoriteFields: Array.isArray(asJson(user.favorite_fields, null)) ? asJson(user.favorite_fields, []) : ['signature', 'initials']
  }
}

async function loadSigners(q, documentId) {
  const rows = await q(`select * from signers where document_id=$1 order by sort_index`, [documentId])
  return rows.rows
}

async function loadByIds(q, sqlIn, ids) {
  if (!ids.length) return []
  const params = ids.map((_, i) => `$${i + 1}`).join(',')
  const rows = await q(sqlIn.replace('__IN__', params), ids)
  return rows.rows
}

async function loadEvents(q, ids) {
  return loadByIds(q, `select * from audit_events where document_id in (__IN__) order by created_at`, ids)
}

export async function stateFor(ctx, user, device) {
  const docs = await ctx.db.query(
    `select * from documents where owner_id=$1 order by created_at desc`,
    [user.id]
  )
  const ids = docs.rows.map(d => d.id)
  const signerRows = { rows: await loadByIds(ctx.db.query.bind(ctx.db), `select * from signers where document_id in (__IN__) order by sort_index`, ids) }
  const events = await loadByIds(ctx.db.query.bind(ctx.db), `select * from audit_events where document_id in (__IN__) order by created_at`, ids)
  const byDoc = new Map()
  for (const s of signerRows.rows) {
    if (!byDoc.has(s.document_id)) byDoc.set(s.document_id, [])
    byDoc.get(s.document_id).push(s)
  }
  const evBy = new Map()
  for (const e of events) {
    if (!evBy.has(e.document_id)) evBy.set(e.document_id, [])
    evBy.get(e.document_id).push(e)
  }
  const mapped = docs.rows.map(d => mapDoc(d, byDoc.get(d.id) || [], evBy.get(d.id) || [], ctx.config.jwtSecret, true))
  const shared = await sharedTemplates(ctx.db.query.bind(ctx.db), user.id)
  let sharedMapped = []
  if (shared.length) {
    const sids = shared.map(d => d.id)
    const sharedSigners = await loadByIds(ctx.db.query.bind(ctx.db), `select * from signers where document_id in (__IN__) order by sort_index`, sids)
    const sharedEvents = await loadByIds(ctx.db.query.bind(ctx.db), `select * from audit_events where document_id in (__IN__) order by created_at`, sids)
    const sBy = new Map()
    for (const s of sharedSigners) {
      if (!sBy.has(s.document_id)) sBy.set(s.document_id, [])
      sBy.get(s.document_id).push(s)
    }
    const eBy = new Map()
    for (const e of sharedEvents) {
      if (!eBy.has(e.document_id)) eBy.set(e.document_id, [])
      eBy.get(e.document_id).push(e)
    }
    sharedMapped = shared.map(d => mapDoc(d, sBy.get(d.id) || [], eBy.get(d.id) || [], ctx.config.jwtSecret, true))
  }
  const links = await ctx.db.query(`select * from signing_links where owner_id=$1 order by created_at desc`, [user.id])
  return {
    me: publicUser(user),
    usage: await usageFor(ctx, user, device),
    documents: mapped.filter(d => !d.tpl),
    templates: mapped.filter(d => d.tpl).concat(sharedMapped),
    links: links.rows.map(l => ({
      id: l.id,
      name: l.name,
      tpl: l.template_id,
      active: l.active,
      responses: l.responses,
      created: iso(l.created_at)
    }))
  }
}

export async function saveFavorites(ctx, user, types) {
  const allowed = new Set(FIELD_TYPES)
  const fav = [...new Set((Array.isArray(types) ? types : []).filter(t => allowed.has(t)))].slice(0, 40)
  await ctx.db.query(`update profiles set favorite_fields=$2::jsonb where id=$1`, [user.id, JSON.stringify(fav)])
  const next = await ctx.db.query(`select * from profiles where id=$1`, [user.id])
  return publicUser(next.rows[0])
}

export async function saveSettings(ctx, user, body) {
  const current = asJson(user.brand, {})
  const srcBrand = body.brand || current
  const brand = {
    company: String(srcBrand?.company || '').slice(0, 80),
    color: /^#[0-9a-fA-F]{6}$/.test(srcBrand?.color || '') ? srcBrand.color : '#0f766e'
  }
  if (current.logo) brand.logo = current.logo
  if (current.logoType) brand.logoType = current.logoType
  let folders = Array.isArray(body.folders) ? body.folders.map(f => String(f).slice(0, 40)).filter(Boolean).slice(0, 30) : null
  if (folders) {
    folders = folders.filter(f => f !== 'All')
    folders.unshift('All')
  }
  let proposal = null
  if (body.proposal && typeof body.proposal === 'object') {
    const raw = JSON.stringify(body.proposal)
    if (raw.length > 50000) throw fail(400, 'proposal', 'That proposal is too large.')
    proposal = raw
  }
  await ctx.db.query(
    `update profiles set brand=$2::jsonb, folders=coalesce($3::jsonb, folders), proposal=coalesce($4::jsonb, proposal) where id=$1`,
    [user.id, JSON.stringify(brand), folders ? JSON.stringify(folders) : null, proposal]
  )
  if (body.reminderDefault !== undefined) await ctx.db.query(`update profiles set default_remind_days=$2 where id=$1`, [user.id, cadence(body.reminderDefault, 3)])
  if (body.senderNudgeDays !== undefined) await ctx.db.query(`update profiles set sender_nudge_days=$2 where id=$1`, [user.id, cadence(body.senderNudgeDays, 0)])
  const next = await ctx.db.query(`select * from profiles where id=$1`, [user.id])
  return publicUser(next.rows[0])
}

function sniffImage(buf) {
  const b = Buffer.from(buf || [])
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png'
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg'
  if (b.length >= 12 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'image/webp'
  return null
}

function logoKey(userId) { return `brand/${userId}/logo` }

export async function saveLogo(ctx, user, bytes) {
  const buf = Buffer.from(bytes || [])
  if (buf.length < 24) throw fail(400, 'logo', 'That file is too small to be a logo.')
  if (buf.length > 400 * 1024) throw fail(400, 'logo', 'Use a logo under 400 KB.')
  const type = sniffImage(buf)
  if (!type) throw fail(400, 'logo', 'Use a PNG, JPEG, or WebP image.')
  await ctx.storage.put(logoKey(user.id), buf, type)
  const current = asJson(user.brand, {})
  const brand = {
    company: String(current.company || '').slice(0, 80),
    color: /^#[0-9a-fA-F]{6}$/.test(current.color || '') ? current.color : '#0f766e',
    logo: String(Date.now()),
    logoType: type
  }
  await ctx.db.query(`update profiles set brand=$2::jsonb where id=$1`, [user.id, JSON.stringify(brand)])
  const next = (await ctx.db.query(`select * from profiles where id=$1`, [user.id])).rows[0]
  return publicUser(next)
}

export async function removeLogo(ctx, user) {
  try { await ctx.storage.remove([logoKey(user.id)]) } catch { /* already gone */ }
  const current = asJson(user.brand, {})
  const brand = { company: current.company || '', color: current.color || '#0f766e' }
  await ctx.db.query(`update profiles set brand=$2::jsonb where id=$1`, [user.id, JSON.stringify(brand)])
  const next = (await ctx.db.query(`select * from profiles where id=$1`, [user.id])).rows[0]
  return publicUser(next)
}

export async function brandLogo(ctx, userId) {
  const row = (await ctx.db.query(`select id, brand from profiles where id=$1`, [userId])).rows[0]
  if (!row) throw fail(404, 'not_found', 'Logo not found.')
  const brand = asJson(row.brand, {})
  if (!brand.logo) throw fail(404, 'not_found', 'Logo not found.')
  try {
    const bytes = await ctx.storage.get(logoKey(row.id))
    return { bytes, type: brand.logoType || sniffImage(bytes) || 'image/png' }
  } catch {
    throw fail(404, 'not_found', 'Logo not found.')
  }
}

async function ownDoc(q, userId, id) {
  const row = await q(`select * from documents where id=$1 and owner_id=$2`, [id, userId])
  if (!row.rows[0]) throw fail(404, 'not_found', 'Document not found.')
  return row.rows[0]
}

async function loadAccessibleTemplate(q, userId, id) {
  const row = await q(`select * from documents where id=$1`, [id])
  const doc = row.rows[0]
  if (!doc || !doc.is_template) throw fail(404, 'not_found', 'Template not found.')
  if (!await canUseTemplate(q, userId, doc)) throw fail(404, 'not_found', 'Template not found.')
  return doc
}

export async function createBlank(ctx, user, body) {
  const name = String(body.name || 'Untitled document').slice(0, 160)
  const template = !!body.template
  const roles = Array.isArray(body.roles) && body.roles.length
    ? body.roles.map(r => String(r).slice(0, 80)).filter(Boolean).slice(0, 20)
    : ['Signer 1']
  const signers = cleanSigners(roles.map((r, i) => ({ name: r, email: '', role: 'signer', color: COLORS[i % COLORS.length] })))
  const bytes = await blankPdf(body.pages || 1)
  return storeNewDoc(ctx, user, { name, template, signers, bytes, folder: body.folder || 'Sales' })
}

export const UPLOAD_MAX_MB = 25
const UPLOAD_TYPES_MSG = 'Upload a PDF, PNG, or JPG here. Word, Excel, text, HEIC, and other images are converted to PDF in the browser by the uploader on easydigitalsignatures.com.'

export async function createUpload(ctx, user, { bytes, filename, name, template }) {
  const kind = sniff(bytes)
  if (!kind) throw fail(415, 'file_type', UPLOAD_TYPES_MSG)
  if (bytes.length > UPLOAD_MAX_MB * 1024 * 1024) throw fail(413, 'too_large', `Files must be ${UPLOAD_MAX_MB} MB or smaller.`)
  let pdf = bytes
  if (kind === 'png' || kind === 'jpg') pdf = await imageToPdf(bytes, kind)
  try { await assertReadablePdf(pdf) } catch {
    throw fail(400, 'file', 'That PDF could not be opened. It may be password-protected or damaged.')
  }
  const signers = cleanSigners([{ name: 'Signer 1', email: '', role: 'signer', color: COLORS[0] }])
  return storeNewDoc(ctx, user, { name: docTitle(name, filename), template: !!template, signers, bytes: pdf, folder: 'Sales' })
}

function docTitle(name, filename) {
  const base = String(name || filename || 'Document').replace(/\.(pdf|png|jpe?g|jfif|heic|heif|webp|gif|bmp|tiff?|docx?|xlsx?|xlsm|ods|odt|csv|txt|rtf|html?)$/i, '').trim().slice(0, 160)
  return base || 'Document'
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// Big files skip the serverless request-size limit: the browser uploads straight to storage
// with a one-time signed URL, then calls finishDirectUpload so we can check it and create the draft.
export async function startDirectUpload(ctx, user, { size }) {
  const n = Number(size) || 0
  if (n <= 0) throw fail(400, 'file', 'That file is empty.')
  if (n > UPLOAD_MAX_MB * 1024 * 1024) throw fail(413, 'too_large', `Files must be ${UPLOAD_MAX_MB} MB or smaller.`)
  if (!ctx.storage.signedUpload) return { direct: false }
  const id = crypto.randomUUID()
  const key = `${user.id}/${id}/original.pdf`
  const signed = await ctx.storage.signedUpload(key)
  return { direct: true, id, url: signed.url }
}

export async function finishDirectUpload(ctx, user, { id, name, filename, template }) {
  if (!UUID_RE.test(String(id || ''))) throw fail(400, 'file', 'Upload not found. Please try again.')
  const key = `${user.id}/${id}/original.pdf`
  const taken = await ctx.db.query(`select id from documents where id=$1`, [id])
  if (taken.rows[0]) throw fail(409, 'exists', 'That upload was already used.')
  let bytes
  try { bytes = await ctx.storage.get(key) } catch { throw fail(400, 'file', 'The upload didn’t finish. Please try again.') }
  const bad = async (status, error, message) => { await ctx.storage.remove([key]).catch(() => {}); return fail(status, error, message) }
  if (bytes.length > UPLOAD_MAX_MB * 1024 * 1024) throw await bad(413, 'too_large', `Files must be ${UPLOAD_MAX_MB} MB or smaller.`)
  if (sniff(bytes) !== 'pdf') throw await bad(415, 'file_type', UPLOAD_TYPES_MSG)
  try { await assertReadablePdf(bytes) } catch {
    throw await bad(400, 'file', 'That PDF could not be opened. It may be password-protected or damaged.')
  }
  const signers = cleanSigners([{ name: 'Signer 1', email: '', role: 'signer', color: COLORS[0] }])
  return storeNewDoc(ctx, user, { id, key, name: docTitle(name, filename), template: !!template, signers, bytes, folder: 'Sales', stored: true })
}

function sniff(buf) {
  const b = Buffer.from(buf)
  if (b.slice(0, 5).toString() === '%PDF-') return 'pdf'
  if (b[0] === 0x89 && b[1] === 0x50) return 'png'
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg'
  return null
}

export async function storeNewDoc(ctx, user, { name, template, signers, bytes, folder, teamId, id: givenId, key: givenKey, stored }) {
  const id = givenId || crypto.randomUUID()
  const key = givenKey || `${user.id}/${id}/original.pdf`
  if (!stored) await ctx.storage.put(key, bytes)
  await ctx.db.query(
    `insert into documents (id, owner_id, name, status, folder, is_template, original_path, remind_days, team_id)
     values ($1,$2,$3,'draft',$4,$5,$6,$7,$8)`,
    [id, user.id, name, folder || 'Sales', template, key, cadence(user.default_remind_days, 3), teamId || null]
  )
  await ctx.db.tx(q => insertSigners(q, id, signers))
  await audit(ctx.db.query.bind(ctx.db), id, { type: template ? 'Template created' : 'Document created', actor: user.full_name || 'You', email: user.email })
  return getOwned(ctx, user, id)
}

export function cleanRedirect(v) {
  const raw = String(v == null ? '' : v).trim()
  if (!raw) return null
  let u
  try { u = new URL(raw) } catch { throw fail(400, 'redirect', 'Enter a full web address that starts with https://') }
  if (!['https:', 'http:'].includes(u.protocol) || raw.length > 500 || !u.hostname.includes('.')) throw fail(400, 'redirect', 'Enter a full web address that starts with https://')
  return u.toString()
}

export async function saveDraft(ctx, user, id, body) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.status !== 'draft') throw fail(409, 'locked', 'This document has already been sent.')
  const signers = cleanSigners(body.signers || [])
  if (!signers) throw fail(400, 'signers', 'Add between 1 and 20 recipients.')
  const fields = cleanFields(body.fields || [], new Set(signers.map(s => s.id)), { previous: asJson(doc.fields, []), secret: ctx.config.jwtSecret })
  if (!fields) throw fail(400, 'fields', 'Too many fields.')
  const name = String(body.name || doc.name).slice(0, 160)
  const folder = String(body.folder || doc.folder || 'Sales').slice(0, 40)
  await ctx.db.tx(async q => {
    await q(
      `update documents set name=$2, folder=$3, ordered_sign=$4, expires_days=$5, remind_days=$6,
        message=$7, idv=$8, fields=$9::jsonb, redirect_url=$10, email_subject=$11, updated_at=now() where id=$1`,
      [
        id,
        name,
        folder,
        !!body.ordered,
        Math.max(1, Math.min(365, Number(body.expiresDays) || 30)),
        cadence(body.remindDays, 3),
        String(body.message || '').slice(0, 2000),
        !!body.idv,
        JSON.stringify(fields),
        body.redirectUrl === undefined ? (doc.redirect_url || null) : cleanRedirect(body.redirectUrl),
        body.emailSubject === undefined ? (doc.email_subject || null) : cleanSubject(body.emailSubject)
      ]
    )
    await insertSigners(q, id, signers)
  })
  return getOwned(ctx, user, id)
}

async function getOwned(ctx, user, id) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  const events = await loadEvents(ctx.db.query.bind(ctx.db), [id])
  return mapDoc(doc, signers, events, ctx.config.jwtSecret, true)
}

export async function instantiateTemplate(ctx, user, templateId) {
  const template = await loadAccessibleTemplate(ctx.db.query.bind(ctx.db), user.id, templateId)
  const old = await loadSigners(ctx.db.query.bind(ctx.db), templateId)
  const bytes = await ctx.storage.get(template.original_path)
  const next = cleanSigners(old.map(s => ({ name: s.full_name, email: '', role: s.role, color: s.color, privateMessage: s.private_message })))
  const created = await storeNewDoc(ctx, user, {
    name: template.name,
    template: false,
    signers: next,
    bytes,
    folder: template.folder,
    teamId: template.team_id || null
  })
  const fields = asJson(template.fields, []).map((f, i) => ({
    ...f,
    id: crypto.randomUUID(),
    signer: next[old.findIndex(s => s.id === f.signer)]?.id || next[0].id,
    value: null
  }))
  await ctx.db.query(
    `update documents set fields=$2::jsonb, ordered_sign=$3, expires_days=$4, remind_days=$5, message=$6, idv=$7, redirect_url=$8, email_subject=$9 where id=$1`,
    [created.id, JSON.stringify(fields), template.ordered_sign, template.expires_days, template.remind_days, template.message, template.idv, template.redirect_url || null, template.email_subject || null]
  )
  return getOwned(ctx, user, created.id)
}

export async function copyAsTemplate(ctx, user, id, name) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  const bytes = await ctx.storage.get(doc.original_path)
  const kept = signers.filter(s => s.role !== 'cc')
  const idMap = new Map()
  const nextSigners = kept.map(s => {
    const nid = crypto.randomUUID()
    idMap.set(s.id, nid)
    return { id: nid, name: s.full_name, email: '', role: s.role, color: s.color, privateMessage: s.private_message }
  })
  const created = await storeNewDoc(ctx, user, {
    name: String(name || doc.name).slice(0, 160),
    template: true,
    signers: nextSigners,
    bytes,
    folder: doc.folder
  })
  const fields = asJson(doc.fields, []).map(f => ({
    ...f,
    id: crypto.randomUUID(),
    signer: f.signer === ME_ID ? ME_ID : (idMap.get(f.signer) || created.signers[0]?.id),
    value: null
  }))
  await ctx.db.query(`update documents set fields=$2::jsonb, ordered_sign=$3, expires_days=$4, remind_days=$5, message=$6, idv=$7, redirect_url=$8, email_subject=$9 where id=$1`, [
    created.id, JSON.stringify(fields), doc.ordered_sign, doc.expires_days, doc.remind_days, doc.message, doc.idv, doc.redirect_url || null, doc.email_subject || null
  ])
  return getOwned(ctx, user, created.id)
}

export async function deleteDocument(ctx, user, id) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (!doc.is_template && doc.status !== 'draft') throw fail(409, 'locked', 'Sent documents stay in your account for the audit trail.')
  await ctx.db.tx(async q => {
    await q(`delete from signing_links where template_id=$1`, [id])
    // Drafts and templates were never sent, so their audit rows can go with them.
    await q(`select set_config('eds.audit_purge', 'on', true)`)
    await q(`delete from documents where id=$1 and (is_template or status='draft')`, [id])
  })
  return { ok: true }
}

// Owner-controlled deletion of a sent document's files and field values. The audit trail, signer
// records, and hashes stay (and a retention snapshot is taken first) so the record can still be verified.
export async function deleteDocumentContent(ctx, user, id, device = {}) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.is_template || doc.status === 'draft') throw fail(400, 'draft', 'Delete drafts and templates with the normal Delete button.')
  if (['sent', 'waiting'].includes(doc.status)) throw fail(409, 'status', 'This document is still out for signature. Void it or wait until it is completed, declined, or expired.')
  if (doc.content_deleted_at) return { ok: true, already: true }
  await retainAuditRecord(ctx.db.query.bind(ctx.db), id, 'content_deleted')
  const keys = [doc.original_path, doc.final_path, ...asJson(doc.fields, []).map(f => f.att?.key)].filter(Boolean)
  if (keys.length && ctx.storage.remove) await ctx.storage.remove(keys)
  const fields = asJson(doc.fields, []).map(f => { const { att, ...rest } = f; return { ...rest, value: null } })
  await ctx.db.query(
    `update documents set original_path=null, final_path=null, fields=$2::jsonb, comments='[]'::jsonb, content_deleted_at=now(), updated_at=now() where id=$1`,
    [id, JSON.stringify(fields)]
  )
  await audit(ctx.db.query.bind(ctx.db), id, { type: 'Document files and field values deleted by the owner (audit record kept)', actor: user.full_name || 'Owner', email: user.email, ip: device.ip, ua: device.ua })
  return { ok: true, contentDeleted: true }
}

function readyErrors(signers, fields, secret) {
  if (!fields.length) return 'Add at least one field first.'
  const need = signers.filter(s => s.role !== 'cc' && s.role !== 'approver' && !fields.some(f => f.signer === s.id))
  if (need.length) return `${need[0].name || 'A recipient'} has no fields.`
  for (const s of signers) {
    if (s.role === 'in-person') {
      if (!s.name.trim()) return 'Each in-person signer needs a name.'
      continue
    }
    if (!s.name.trim()) return 'Each recipient needs a name.'
    if (!emailOk(s.email)) return `Enter an email for ${s.name}.`
  }
  const revealed = decryptAllFields(fields, secret)
  for (const f of revealed.filter(x => x.signer === ME_ID && visible(revealed, x))) {
    if (f.type === 'formula') continue
    const empty = f.value == null || f.value === '' || f.value === false
    if (f.required && empty) return `Fill your “${f.label || f.type}” field before sending.`
    if (f.value && !validate(f, f.value)) return `Your “${f.label || f.type}” field doesn’t look valid.`
  }
  return null
}

function brandOf(user, ctx) {
  const brand = asJson(user?.brand, {})
  const out = { company: brand.company || user?.full_name || 'Easy Digital Signatures', color: brand.color || '#0f766e' }
  if (brand.logo && user?.id && ctx?.config?.appUrl) {
    out.logoUrl = `${ctx.config.appUrl}/api/brand/${user.id}/logo?v=${encodeURIComponent(brand.logo)}`
  }
  return out
}

// Remember which Resend message belongs to which document/signer so delivery webhooks can be audited.
async function trackEmail(ctx, sent, { documentId, signerId, email, kind }) {
  const id = sent && typeof sent.id === 'string' ? sent.id : null
  if (!id) return null
  try {
    await ctx.db.query(
      `insert into email_messages (message_id, document_id, signer_id, email, kind) values ($1,$2,$3,$4,$5) on conflict do nothing`,
      [id, documentId || null, signerId || null, email || null, kind]
    )
  } catch (err) { await ctx.logError?.('email.track', String(err?.message || err).slice(0, 200)) }
  return id
}

// Custom email subject: {document}, {sender} and {recipient} placeholders; blank keeps the default.
function customSubject(doc, user, reminder, signer) {
  const raw = String(doc.email_subject || '').trim()
  if (!raw) return null
  const out = raw
    .replace(/\{document\}/gi, doc.name || '')
    .replace(/\{sender\}/gi, user?.full_name || '')
    .replace(/\{recipient\}/gi, signer?.name || signer?.full_name || '')
    .replace(/\s+/g, ' ').trim().slice(0, 150)
  if (!out) return null
  return reminder ? 'Reminder: ' + out : out
}
function cleanSubject(v) {
  const t = String(v || '').replace(/\s+/g, ' ').trim().slice(0, 150)
  return t || null
}

async function emailSigner(ctx, user, doc, signer, token, accessCode, { reminder = false } = {}) {
  if (!signer.email) return null
  const href = `${ctx.config.appUrl}/#/sign/${token}`
  const first = String(signer.full_name || signer.name || '').trim().split(/\s+/)[0]
  const named = first && !/^signer$/i.test(first)
  const hi = named ? `Hi ${first}, ` : ''
  const hiHtml = named ? `Hi ${bdi(first)}, ` : ''
  const note = accessCode
    ? `Access code: <b>${esc(accessCode)}</b>. You don’t need an account.`
    : 'You don’t need an account. The link is unique to you.'
  const priv = signer.private_message
    ? `<br><br><span dir="auto" style="display:block;border-left:3px solid #94a3b8;padding:6px 10px;background:#f8fafc"><b>Private note for you${reminder ? '' : ' from ' + bdi(user.full_name)}:</b><br>${esc(signer.private_message).replace(/\n/g, '<br>')}</span>`
    : ''
  const sent = await ctx.email.send({
    to: signer.email,
    subject: customSubject(doc, user, reminder, signer) || (reminder ? `Reminder: “${doc.name}” is waiting for your ${signer.role === 'approver' ? 'review' : 'signature'}` : `${brandOf(user, ctx).company} sent you “${doc.name}” to ${signer.role === 'approver' ? 'review' : 'sign'}`),
    text: `${hi}${reminder ? 'reminder: ' : ''}${user.full_name} asked you to ${signer.role === 'approver' ? 'review' : 'sign'} ${doc.name}.${signer.private_message ? ' Private note for you: ' + signer.private_message : ''} ${href}${accessCode ? ' Access code: ' + accessCode : ''}`,
    html: htmlEmail({
      title: reminder ? `Reminder: ${doc.name}` : doc.name,
      intro: reminder
        ? `${hiHtml}${bdi(user.full_name)} is still waiting for your signature on <b>${bdi(doc.name)}</b>. It only takes a minute.<br><br><span dir="auto">${esc(doc.message || '')}</span>` + priv
        : `${hiHtml}${bdi(user.full_name)} asked you to ${signer.role === 'approver' ? 'review and approve' : 'review and sign'} this document.<br><br><span dir="auto">${esc(doc.message || '')}</span>` + priv,
      button: signer.role === 'approver' ? 'Review document' : 'Review and sign',
      href,
      note,
      brand: brandOf(user, ctx)
    })
  })
  return trackEmail(ctx, sent, { documentId: doc.id, signerId: signer.id, email: signer.email, kind: reminder ? 'reminder' : 'signing' })
}

export async function sendDocument(ctx, user, id, device, opts = {}) {
  let prepared
  try {
    prepared = await ctx.db.tx(async q => {
      const locked = await q(`select * from documents where id=$1 and owner_id=$2 for update`, [id, user.id])
      const doc = locked.rows[0]
      if (!doc) throw fail(404, 'not_found', 'Document not found.')
      if (doc.is_template) throw fail(400, 'template', 'Use the template to create a document, then send that document.')
      if (['sent', 'waiting', 'completed'].includes(doc.status)) return { ok: true, already: true, id }
      if (doc.status === 'scheduled' && !opts.dispatch) throw fail(409, 'scheduled', 'This document is scheduled. Use Send now or Cancel schedule.')
      if (doc.status !== 'draft' && !(opts.dispatch && doc.status === 'scheduled')) throw fail(409, 'status', `This document is ${doc.status}.`)
      const signers = await loadSigners(q, id)
      const fields = asJson(doc.fields, [])
      const clientSigners = signers.map(s => ({ ...s, name: s.full_name }))
      const problem = readyErrors(clientSigners, fields, ctx.config.jwtSecret)
      if (problem) throw fail(400, 'invalid', problem)
      const profile = (await q(`select * from profiles where id=$1 for update`, [user.id])).rows[0]
      if (profile.blocked_at) throw fail(403, 'account_disabled', DISABLED_MESSAGE)
      if (!profile.email_verified_at) throw fail(403, 'email_unverified', FREE_MESSAGES.email_unverified)
      const ent = (await q(`select * from entitlements where user_id=$1 for update`, [user.id])).rows[0]
      let source = doc.billing_source
      if (!source && doc.team_id) {
        const used = await consumeTeamCredit(q, user.id, doc.team_id)
        if (used.ok) source = `team:${doc.team_id}`
        else {
          return {
            ok: false,
            status: 402,
            error: 'payment_required',
            reason: 'team_credits',
            message: 'Your team is out of credits. An owner or admin can move credits from their account into the shared pool.'
          }
        }
      }
      if (!source) {
        const promoCode = await consumePromo(q, user.id)
        if (promoCode) source = `promo:${promoCode}`
      }
      if (!source) {
        const free = await evaluateFree(q, profile, {
          localId: device.localId,
          cookieId: device.cookieId,
          ip: device.ip,
          limit: ctx.config.ipFreeLimit,
          allowMissingDevice: !!device.allowMissingDevice,
          phoneRequired: phoneRequired(ctx)
        })
        if (free.ok) {
          await recordFreeClaim(q, profile, device)
          source = 'free'
        } else if (num(ent.credits) > 0) {
          await q(`update entitlements set credits = credits - 1 where user_id=$1 and credits > 0`, [user.id])
          source = 'credit'
        } else {
          return {
            ok: false,
            status: 402,
            error: 'payment_required',
            reason: free.error,
            message: `${free.message} Buy 1 document for $1, 10 for $5, or 50 for $10.`
          }
        }
      }
      if (opts.scheduleAt) {
        await q(`update documents set status='scheduled', billing_source=$2, scheduled_at=$3, updated_at=now() where id=$1`, [id, source, opts.scheduleAt])
        await audit(q, id, { type: `Scheduled to send ${opts.scheduleAt.replace('T', ' ').slice(0, 16)} UTC`, actor: profile.full_name, email: profile.email, ip: device.ip, ua: device.ua })
        return { ok: true, scheduled: true, id, source }
      }
      const issued = []
      for (const s of signers) {
        if (s.role === 'cc') continue
        const token = randomToken(32)
        const access = doc.idv ? String(Math.floor(100000 + Math.random() * 900000)) : null
        await q(
          `update signers set token=$2, token_hash=$3, access_code_hash=$4 where id=$1`,
          [s.id, seal(token, ctx.config.jwtSecret), sha256(token), access ? hashSecret(access, ctx.config.jwtSecret) : null]
        )
        issued.push({ ...s, name: s.full_name, token, access })
      }
      const bytes = await ctx.storage.get(doc.original_path)
      const hash = sha256(bytes)
      await q(
        `update documents set status='sent', billing_source=$2, original_sha256=$3, sent_at=now(), updated_at=now() where id=$1`,
        [id, source, hash]
      )
      await q(`update profiles set first_send_ip=coalesce(first_send_ip,$2) where id=$1`, [user.id, device.ip || null])
      await audit(q, id, { type: `Sent for signature (${doc.ordered_sign ? 'in order' : 'all at once'})${opts.dispatch ? ', on schedule' : ''}`, actor: profile.full_name, email: profile.email, ip: device.ip, ua: device.ua })
      return { ok: true, id, source, ordered: doc.ordered_sign, issued, doc: { ...doc, name: doc.name, message: doc.message }, profile }
    })
  } catch (err) {
    const reason = constraintReason(err)
    if (reason) return { ok: false, status: 402, error: 'payment_required', reason, message: FREE_MESSAGES[reason] }
    throw err
  }
  if (prepared.scheduled) return { ok: true, scheduled: true, billingSource: prepared.source, document: await getOwned(ctx, user, id) }
  if (!prepared.ok || prepared.already) return prepared.already ? { ok: true, already: true, document: await getOwned(ctx, user, id) } : prepared
  const firsts = prepared.ordered
    ? prepared.issued.filter(s => s.role !== 'cc').slice(0, 1)
    : prepared.issued.filter(s => s.role !== 'cc')
  for (const s of firsts) {
    if (s.role === 'in-person' || !s.email) continue
    try {
      const messageId = await emailSigner(ctx, prepared.profile, prepared.doc, s, s.token, s.access)
      await audit(ctx.db.query.bind(ctx.db), id, { type: `Email sent to ${s.full_name || s.name}`, actor: 'System', email: s.email, signerId: s.id, meta: messageId ? { messageId, provider: 'Resend' } : null })
    } catch (err) {
      await audit(ctx.db.query.bind(ctx.db), id, { type: 'Email failed', actor: 'System', email: s.email, signerId: s.id, meta: { error: String(err.message || err).slice(0, 200), email: s.email } })
    }
  }
  const document = await getOwned(ctx, user, id)
  return {
    ok: true,
    billingSource: prepared.source,
    document,
    links: prepared.issued.map(s => ({
      name: s.full_name || s.name,
      email: s.email,
      role: s.role,
      url: `${ctx.config.appUrl}/#/sign/${s.token}`,
      embedUrl: s.role === 'in-person' ? null : `${ctx.config.appUrl}/embed/sign/${s.token}`,
      accessCode: s.access || null
    }))
  }
}

export async function remind(ctx, user, id, { force = false, auto = false } = {}) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (!['sent', 'waiting'].includes(doc.status)) throw fail(409, 'status', 'This document is not waiting for signatures.')
  if (!force && doc.last_reminded_at && Date.now() - new Date(doc.last_reminded_at).getTime() < REMIND_GAP_MS) {
    const next = new Date(new Date(doc.last_reminded_at).getTime() + REMIND_GAP_MS)
    const err = fail(429, 'reminded_recently', `Already reminded in the last 24 hours. You can resend after ${next.toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} PT.`)
    err.nextAllowed = next.toISOString()
    throw err
  }
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  let pending = signers.filter(s => s.role !== 'cc' && !s.signed_at && !s.declined_at)
  if (doc.ordered_sign) pending = pending.slice(0, 1)
  let sent = 0
  for (const s of pending) {
    if (!s.email || !s.token) continue
    let access = null
    if (doc.idv) {
      access = String(Math.floor(100000 + Math.random() * 900000))
      await ctx.db.query(`update signers set access_code_hash=$2 where id=$1`, [s.id, hashSecret(access, ctx.config.jwtSecret)])
    }
    const token = unseal(s.token, ctx.config.jwtSecret)
    try {
      const messageId = await emailSigner(ctx, user, doc, { ...s, name: s.full_name }, token, access, { reminder: true })
      sent++
      await audit(ctx.db.query.bind(ctx.db), id, { type: `${auto ? 'Automatic reminder' : 'Reminder'} sent to ${s.full_name}`, actor: auto ? 'System' : user.full_name, email: s.email, signerId: s.id, meta: messageId ? { messageId, provider: 'Resend' } : null })
    } catch (err) {
      await ctx.logError?.('email.reminder', String(err?.message || err))
      await audit(ctx.db.query.bind(ctx.db), id, { type: 'Email failed', actor: 'System', meta: { error: String(err.message || err).slice(0, 200), email: s.email } })
    }
  }
  await ctx.db.query(
    `update documents set last_reminded_at=now()${auto ? ', auto_reminders = auto_reminders + 1' : ''} where id=$1`, [id]
  )
  return { ok: true, reminded: sent, lastReminded: new Date().toISOString() }
}

// Preview + run "Resend all unsigned" for one account. Skips documents reminded in the last 24 hours.
export async function remindAll(ctx, user, { dryRun = false, ids = null } = {}) {
  let docs = (await ctx.db.query(
    `select * from documents where owner_id=$1 and status in ('sent','waiting') and not is_template order by sent_at`, [user.id]
  )).rows
  if (Array.isArray(ids)) {
    if (ids.length > 100) throw fail(400, 'too_many', 'Select up to 100 documents at a time.')
    const want = new Set(ids.map(x => String(x)))
    docs = docs.filter(d => want.has(d.id))
  }
  const plan = []
  let skipped = 0
  for (const doc of docs) {
    if (doc.last_reminded_at && Date.now() - new Date(doc.last_reminded_at).getTime() < REMIND_GAP_MS) { skipped++; continue }
    const signers = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
    let pending = signers.filter(s => s.role !== 'cc' && !s.signed_at && !s.declined_at && s.email && s.token)
    if (doc.ordered_sign) pending = pending.slice(0, 1)
    if (pending.length) plan.push({ id: doc.id, signers: pending.length })
  }
  const totals = { documents: plan.length, signers: plan.reduce((a, p) => a + p.signers, 0), skipped }
  if (dryRun) return { ok: true, ...totals }
  let reminded = 0
  for (const p of plan) {
    try { reminded += (await remind(ctx, user, p.id)).reminded } catch (err) { if (err.code !== 'reminded_recently') throw err }
  }
  return { ok: true, ...totals, reminded }
}

export async function setDocReminders(ctx, user, id, remindDays) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  const n = cadence(remindDays, -1)
  if (n < 0) throw fail(400, 'remind_days', 'Choose Off, every 2 days, every 3 days, or weekly.')
  await ctx.db.query(`update documents set remind_days=$2, updated_at=now() where id=$1`, [doc.id, n])
  return { ok: true, id: doc.id, remindDays: n }
}

async function signerByToken(ctx, token) {
  if (!token || token.length < 20) return null
  const row = await ctx.db.query(`select * from signers where token_hash=$1`, [sha256(token)])
  return row.rows[0] || null
}

async function partyDoc(ctx, signer) {
  const row = await ctx.db.query(`select * from documents where id=$1`, [signer.document_id])
  return row.rows[0]
}

function waitingFor(doc, signers, signer) {
  if (!doc.ordered_sign) return null
  return signers.find(s => s.role !== 'cc' && s.sort_index < signer.sort_index && !s.signed_at) || null
}

export async function signSession(ctx, token, device, { markView }) {
  const signer = await signerByToken(ctx, token)
  if (!signer) throw fail(404, 'not_found', 'This signing link is not valid.')
  const doc = await partyDoc(ctx, signer)
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
  if (['declined', 'expired', 'voided'].includes(doc.status)) {
    return { status: doc.status, name: doc.name }
  }
  if (doc.sent_at && ['sent', 'waiting'].includes(doc.status)) {
    const exp = new Date(doc.sent_at).getTime() + Number(doc.expires_days) * 864e5
    if (Date.now() > exp) {
      await ctx.db.query(`update documents set status='expired', updated_at=now() where id=$1`, [doc.id])
      await audit(ctx.db.query.bind(ctx.db), doc.id, { type: 'Expired', actor: 'System' })
      await retainAuditRecord(ctx.db.query.bind(ctx.db), doc.id, 'expired').catch(() => {})
      return { status: 'expired', name: doc.name }
    }
  }
  const ahead = waitingFor(doc, signers, signer)
  if (ahead && !signer.signed_at) {
    const chain = signers.filter(x => x.role !== 'cc')
    return {
      status: 'waiting_turn', name: doc.name, waitingFor: ahead.full_name,
      order: chain.map(x => ({ name: x.full_name || 'Signer', role: x.role, done: !!x.signed_at, current: x.id === ahead.id, you: x.id === signer.id }))
    }
  }
  if (markView && !signer.viewed_at && !signer.signed_at) {
    await ctx.db.query(
      `update signers set viewed_at=now(), view_ip=$2, view_ua=$3 where id=$1`,
      [signer.id, device.ip, device.ua]
    )
    if (doc.status === 'sent') await ctx.db.query(`update documents set status='waiting', updated_at=now() where id=$1`, [doc.id])
    await audit(ctx.db.query.bind(ctx.db), doc.id, {
      type: `Viewed by ${signer.full_name}`,
      actor: signer.full_name,
      email: signer.email,
      ip: device.ip,
      ua: device.ua,
      signerId: signer.id
    })
  }
  const fresh = await partyDoc(ctx, signer)
  const freshSigners = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
  const events = await loadEvents(ctx.db.query.bind(ctx.db), [doc.id])
  const mapped = mapDoc(fresh, freshSigners, events, ctx.config.jwtSecret, false)
  mapped.fields = presentDocFields(fresh, ctx.config.jwtSecret, signer.id)
  const me = freshSigners.find(s => s.id === signer.id)
  const owner = (await ctx.db.query(`select * from profiles where id=$1`, [fresh.owner_id])).rows[0]
  return {
    status: fresh.status,
    consentText: CONSENT_TEXT,
    consentVersion: CONSENT_VERSION,
    accessCodeRequired: !!fresh.idv && !me.signed_at,
    redirectUrl: fresh.redirect_url || null,
    privateMessage: me.private_message || '',
    me: mapSigner(me, ctx.config.jwtSecret, false),
    document: mapped,
    brand: brandOf(owner, ctx)
  }
}

function cleanIncomingValue(f, value) {
  if (value == null || value === '') return null
  if (f.type === 'attachment') return f.att?.name ? '📎 ' + f.att.name : null
  if (f.type === 'checkbox') return value === true || value === 'true'
  if (f.type === 'signature' || f.type === 'initials' || f.type === 'stamp') {
    const s = String(value)
    if (!/^data:image\/(png|jpeg|jpg);base64,[a-z0-9+/=\r\n]+$/i.test(s)) return null
    if (s.length > 600000) throw fail(413, 'too_large', 'That image is too large.')
    return s
  }
  if (f.type === 'radio' || f.type === 'dropdown') {
    const opts = Array.isArray(f.options) ? f.options.map(String) : []
    const s = String(value)
    return opts.includes(s) ? s : null
  }
  if (f.type === 'age') {
    const n = Number(value)
    if (!Number.isInteger(n) || n < 0 || n > 150) return null
    return String(n)
  }
  return String(value).slice(0, 2000)
}

export async function saveSignFields(ctx, token, body, device) {
  const session = await signSession(ctx, token, device, { markView: true })
  if (session.me?.done) return session
  if (session.status !== 'sent' && session.status !== 'waiting') throw fail(409, 'status', 'This document is not open for signing.')
  const doc = session.document
  const raw = asJson((await ctx.db.query(`select fields from documents where id=$1`, [doc.id])).rows[0].fields, [])
  const mine = new Set(raw.filter(f => f.signer === session.me.id).map(f => f.id))
  const next = raw.map(f => {
    const incoming = (body.fields || []).find(x => x.id === f.id)
    if (!incoming || !mine.has(f.id)) return f
    let value = cleanIncomingValue(f, incoming.value)
    if (isSensitive(f.type)) value = storeSensitive(f.type, value, f.value, ctx.config.jwtSecret)
    return { ...f, value }
  })
  if (body.name && String(body.name).trim() && String(body.name).trim() !== session.me.name) {
    const name = String(body.name).trim().slice(0, 120)
    await ctx.db.query(`update signers set full_name=$2 where id=$1`, [session.me.id, name])
    await audit(ctx.db.query.bind(ctx.db), doc.id, { type: `Signer confirmed name as “${name}”`, actor: name, signerId: session.me.id, ip: device.ip, ua: device.ua })
  }
  await ctx.db.query(`update documents set fields=$2::jsonb, updated_at=now() where id=$1`, [doc.id, JSON.stringify(next)])
  return signSession(ctx, token, device, { markView: false })
}

export async function commentAs(ctx, { docId, who, text, signerId, ip, ua }) {
  const t = String(text || '').trim().slice(0, 2000)
  if (!t) throw fail(400, 'comment', 'Write a comment first.')
  const row = await ctx.db.query(`select comments from documents where id=$1`, [docId])
  const comments = asJson(row.rows[0].comments, [])
  comments.push({ t, who, ts: new Date().toISOString() })
  await ctx.db.query(`update documents set comments=$2::jsonb where id=$1`, [docId, JSON.stringify(comments)])
  await audit(ctx.db.query.bind(ctx.db), docId, { type: `Comment by ${who}`, actor: who, signerId, ip, ua })
}

export async function finishSign(ctx, token, body, device) {
  const signer = await signerByToken(ctx, token)
  if (!signer) throw fail(404, 'not_found', 'This signing link is not valid.')
  if (body?.consent !== true) throw fail(400, 'consent', 'Accept the electronic signature consent before finishing.')
  if (body?.consentVersion != null && String(body.consentVersion) !== CONSENT_VERSION) {
    throw fail(409, 'consent_version', 'The consent text on this page is out of date. Reload the page, review it, and sign again.')
  }
  await saveSignFields(ctx, token, body || {}, device)
  const doc = await partyDoc(ctx, signer)
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
  const me = signers.find(s => s.id === signer.id)
  if (me.signed_at) return { ok: true, already: true, status: doc.status }
  if (doc.idv) {
    const code = String(body.accessCode || '').trim()
    if (!code || hashSecret(code, ctx.config.jwtSecret) !== me.access_code_hash) {
      throw fail(400, 'access_code', 'Enter the access code from your email.')
    }
  }
  const fields = decryptAllFields(asJson((await ctx.db.query(`select fields from documents where id=$1`, [doc.id])).rows[0].fields, []), ctx.config.jwtSecret)
  const approver = me.role === 'approver'
  if (!approver) {
    const mine = fields.filter(f => f.signer === me.id && visible(fields, f))
    for (const f of mine) {
      if (INPUT_TYPES.includes(f.type) || f.type === 'dropdown' || f.type === 'radio') {
        if (f.value && !validate(f, f.value)) throw fail(400, 'field', `${f.label || 'A field'} doesn’t look valid.`)
      }
      const empty = f.value == null || f.value === '' || f.value === false
      if (f.required && empty) throw fail(400, 'field', `“${f.label || f.type}” is required.`)
    }
  }
  await audit(ctx.db.query.bind(ctx.db), doc.id, {
    type: `Electronic records and signature consent accepted by ${me.full_name}`,
    actor: me.full_name,
    email: me.email,
    ip: device.ip,
    ua: device.ua,
    signerId: me.id,
    meta: { consentVersion: CONSENT_VERSION, consentText: CONSENT_TEXT }
  })
  await ctx.db.query(
    `update signers set signed_at=now(), consent_at=now(), consent_text=$2, consent_version=$3, consent_ip=$4, consent_ua=$5, sign_ip=$4, sign_ua=$5 where id=$1`,
    [me.id, CONSENT_TEXT, CONSENT_VERSION, device.ip, device.ua]
  )
  await audit(ctx.db.query.bind(ctx.db), doc.id, {
    type: `${approver ? 'Approved' : 'Signed'} by ${me.full_name}`,
    actor: me.full_name,
    email: me.email,
    ip: device.ip,
    ua: device.ua,
    signerId: me.id,
    meta: {
      consentVersion: CONSENT_VERSION,
      consentTextSha256: sha256(Buffer.from(CONSENT_TEXT, 'utf8')),
      intent: approver ? 'Clicked Approve after checking the electronic-signature consent' : 'Clicked Finish after checking the electronic-signature consent',
      clientReportedConsentVersion: body?.consentVersion != null ? String(body.consentVersion).slice(0, 40) : null,
      documentSha256BeforeSigning: doc.original_sha256 || null,
      fieldsCompleted: approver ? 0 : fields.filter(f => f.signer === me.id && f.value != null && f.value !== '' && f.value !== false).length
    }
  })
  const after = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
  const remaining = after.filter(s => s.role !== 'cc' && !s.signed_at)
  if (remaining.length) {
    if (doc.ordered_sign) {
      const next = remaining[0]
      const tokenNext = unseal(next.token, ctx.config.jwtSecret)
      let access = null
      if (doc.idv && next.access_code_hash) {
        access = String(Math.floor(100000 + Math.random() * 900000))
        await ctx.db.query(`update signers set access_code_hash=$2 where id=$1`, [next.id, hashSecret(access, ctx.config.jwtSecret)])
      }
      const owner = (await ctx.db.query(`select * from profiles where id=$1`, [doc.owner_id])).rows[0]
      let messageId = null
      try { messageId = await emailSigner(ctx, owner, doc, next, tokenNext, access) } catch { /* link still works */ }
      await audit(ctx.db.query.bind(ctx.db), doc.id, { type: `Sent to ${next.full_name}`, actor: 'System', email: next.email, signerId: next.id, meta: messageId ? { messageId, provider: 'Resend' } : null })
    }
    return { ok: true, status: 'waiting', remaining: remaining.length }
  }
  await completeDocument(ctx, doc.id)
  return { ok: true, status: 'completed' }
}

export async function declineSign(ctx, token, reason, device) {
  const signer = await signerByToken(ctx, token)
  if (!signer) throw fail(404, 'not_found', 'This signing link is not valid.')
  const why = String(reason || '').trim().slice(0, 500)
  if (!why) throw fail(400, 'reason', 'Add a short reason for declining.')
  const doc = await partyDoc(ctx, signer)
  if (doc.status === 'completed') throw fail(409, 'status', 'This document is already complete.')
  await ctx.db.query(
    `update signers set declined_at=now(), decline_reason=$2 where id=$1`,
    [signer.id, why]
  )
  await ctx.db.query(`update documents set status='declined', updated_at=now() where id=$1`, [doc.id])
  await audit(ctx.db.query.bind(ctx.db), doc.id, {
    type: `Declined by ${signer.full_name}: ${why}`,
    actor: signer.full_name,
    email: signer.email,
    ip: device.ip,
    ua: device.ua,
    signerId: signer.id
  })
  const owner = (await ctx.db.query(`select * from profiles where id=$1`, [doc.owner_id])).rows[0]
  try {
    await ctx.email.send({
      to: owner.email,
      subject: `${signer.full_name} declined “${doc.name}”`,
      text: `${signer.full_name} declined ${doc.name}: ${why}`,
      html: htmlEmail({
        title: 'A recipient declined',
        intro: `${esc(signer.full_name)} declined <b>${esc(doc.name)}</b>.<br>${esc(why)}`,
        brand: brandOf(owner, ctx)
      })
    })
  } catch { /* audited already */ }
  try {
    await fireWebhooks(ctx, doc.owner_id, 'document.declined', {
      documentId: doc.id,
      name: doc.name,
      reason: why,
      signer: { name: signer.full_name, email: signer.email }
    })
  } catch { /* delivery recorded on the webhook */ }
  try { await retainAuditRecord(ctx.db.query.bind(ctx.db), doc.id, 'declined') } catch (err) { await ctx.logError?.('audit.retain', String(err?.message || err).slice(0, 200)) }
  return { ok: true, status: 'declined', reason: why }
}

export async function completeDocument(ctx, id) {
  const row = await ctx.db.query(`select * from documents where id=$1`, [id])
  const doc = row.rows[0]
  if (!doc) throw fail(404, 'not_found', 'Document not found.')
  if (doc.status === 'completed' && doc.final_path) return doc
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  const events = await loadEvents(ctx.db.query.bind(ctx.db), [id])
  const owner = (await ctx.db.query(`select * from profiles where id=$1`, [doc.owner_id])).rows[0]
  const original = await ctx.storage.get(doc.original_path)
  const completedAt = new Date().toISOString()
  const mappedSigners = signers.map(s => mapSigner(s, ctx.config.jwtSecret, false))
  const chainAtSeal = verifyChain(await loadChain(ctx.db.query.bind(ctx.db), id))
  const sealed = await sealPdf({
    original,
    verifyUrl: `${ctx.config.appUrl}/verify/${id}`,
    publicVerifyUrl: `${ctx.config.appUrl}/verify`,
    doc: {
      id,
      name: doc.name,
      ordered: doc.ordered_sign,
      hashOrig: doc.original_sha256 || sha256(original),
      completed: completedAt,
      sender: owner ? [owner.full_name, owner.email ? '<' + owner.email + '>' : ''].filter(Boolean).join(' ') : '',
      sent: iso(doc.sent_at),
      consentVersion: CONSENT_VERSION,
      fields: decryptAllFields(asJson(doc.fields, []), ctx.config.jwtSecret),
      signers: mappedSigners,
      events: events.map(e => ({ t: e.event_type, ts: iso(e.created_at), who: e.actor, ip: e.ip || '', email: e.email || '', ua: e.user_agent || '' })),
      consentText: CONSENT_TEXT,
      chainHead: chainAtSeal.head,
      chainLength: chainAtSeal.length,
      chainOk: chainAtSeal.ok
    }
  })
  const finalKey = `${doc.owner_id}/${id}/final.pdf`
  await ctx.storage.put(finalKey, sealed.bytes)
  const updated = await ctx.db.query(
    `update documents set status='completed', completed_at=$2, final_path=$3, content_sha256=$4, final_sha256=$5,
      original_sha256=coalesce(original_sha256,$6), audit_seal_hash=$7, updated_at=now()
     where id=$1 and status <> 'completed'
     returning id`,
    [id, completedAt, finalKey, sealed.contentHash, sealed.finalHash, sha256(original), chainAtSeal.head]
  )
  if (!updated.rows[0]) return (await ctx.db.query(`select * from documents where id=$1`, [id])).rows[0]
  await audit(ctx.db.query.bind(ctx.db), id, { type: 'Document completed', actor: 'System', meta: { originalSha256: doc.original_sha256 || sha256(original), contentSha256: sealed.contentHash, finalSha256: sealed.finalHash, auditChainHeadAtSeal: chainAtSeal.head, auditChainLengthAtSeal: chainAtSeal.length, auditChainVerified: chainAtSeal.ok } })
  const recipients = new Map()
  recipients.set(owner.email, owner.full_name)
  for (const s of signers) if (s.email) recipients.set(s.email, s.full_name)
  const filename = fileStem(doc.name) + '_signed.pdf'
  // Owner who just used their free document and has never bought: one plain line about what the next ones cost.
  let ownerNote = null
  try {
    const [ent, paid] = await Promise.all([
      ctx.db.query(`select credits from entitlements where user_id=$1`, [doc.owner_id]),
      ctx.db.query(`select 1 from payments where user_id=$1 limit 1`, [doc.owner_id])
    ])
    if (!paid.rows[0] && Number(ent.rows[0]?.credits || 0) === 0) ownerNote = `That was your free document. Your next ones are $1 each, or as little as 20¢ each in a 50-pack, with no subscription: <a href="${ctx.config.appUrl}/#/app">buy credits when you need them</a>.`
  } catch {}
  const ownBrand = asJson(owner?.brand, {})
  const signerFooter = `Sent with Easy Digital Signatures — <a href="${ctx.config.appUrl}/?utm_source=completed_email&utm_medium=email#/signup">send your own free</a>`
  const signerNote = ownBrand.company || ownBrand.logo ? null : signerFooter
  for (const [email, name] of recipients) {
    try {
      const sentId = await ctx.email.send({
        to: email,
        subject: `Completed: ${doc.name}`,
        text: `${doc.name} is signed. The sealed PDF is attached. Verify it at ${ctx.config.appUrl}/verify/${id}` + (email === owner.email && ownerNote ? `

That was your free document. Your next ones are $1 each, or as little as 20¢ each in a 50-pack, with no subscription: ${ctx.config.appUrl}/#/app` : '') + (email !== owner.email && signerNote ? `

Sent with Easy Digital Signatures — send your own free: ${ctx.config.appUrl}/#/signup` : ''),
        html: htmlEmail({
          title: 'Everyone has signed',
          intro: `Hi ${bdi(name || '')}, <b>${bdi(doc.name)}</b> is complete. The sealed PDF is attached. You can confirm the file fingerprint at the link below.`,
          button: 'Verify fingerprint',
          href: `${ctx.config.appUrl}/verify/${id}`,
          brand: brandOf(owner, ctx),
          note: email === owner.email ? ownerNote : signerNote
        }),
        attachments: [{ filename, content: Buffer.from(sealed.bytes).toString('base64') }]
      }).then(sent => trackEmail(ctx, sent, { documentId: id, signerId: signers.find(x => x.email === email)?.id || null, email, kind: 'completed' }))
      await audit(ctx.db.query.bind(ctx.db), id, { type: `Completed copy emailed to ${name || email}`, actor: 'System', email, meta: sentId ? { messageId: sentId, provider: 'Resend' } : null })
    } catch (err) {
      await audit(ctx.db.query.bind(ctx.db), id, { type: 'Completion email failed', actor: 'System', email, meta: { error: String(err.message || err).slice(0, 180) } })
    }
  }
  try { await retainAuditRecord(ctx.db.query.bind(ctx.db), id, 'completed') } catch (err) { await ctx.logError?.('audit.retain', String(err?.message || err).slice(0, 200)) }
  try {
    await fireWebhooks(ctx, doc.owner_id, 'document.signed', {
      documentId: id,
      name: doc.name,
      completed: completedAt,
      verifyUrl: `${ctx.config.appUrl}/verify/${id}`
    })
  } catch { /* delivery recorded on the webhook */ }
  return (await ctx.db.query(`select * from documents where id=$1`, [id])).rows[0]
}

export async function ownerFile(ctx, user, id, final) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.content_deleted_at) throw fail(410, 'deleted', 'The owner deleted this document’s files. The audit-trail record is kept.')
  if (final) {
    if (doc.status !== 'completed') throw fail(409, 'status', 'The sealed PDF is ready after everyone signs.')
    return { bytes: await ctx.storage.get(doc.final_path), name: doc.name }
  }
  return { bytes: await ctx.storage.get(doc.original_path), name: doc.name }
}

export async function signerFile(ctx, token, final) {
  const signer = await signerByToken(ctx, token)
  if (!signer) throw fail(404, 'not_found', 'This signing link is not valid.')
  const doc = await partyDoc(ctx, signer)
  if (doc.content_deleted_at) throw fail(410, 'deleted', 'The owner deleted this document’s files. The audit-trail record is kept.')
  if (final) {
    if (!doc.final_path) throw fail(409, 'status', 'The sealed PDF is not ready yet.')
    return { bytes: await ctx.storage.get(doc.final_path), name: doc.name }
  }
  return { bytes: await ctx.storage.get(doc.original_path), name: doc.name }
}

export async function createLink(ctx, user, templateId) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, templateId)
  if (!doc.is_template) throw fail(400, 'template', 'Turn the document into a template first.')
  const row = await ctx.db.query(
    `insert into signing_links (owner_id, template_id, name) values ($1,$2,$3) returning *`,
    [user.id, templateId, doc.name + ' (public link)']
  )
  return { id: row.rows[0].id, name: row.rows[0].name, tpl: templateId, active: true, responses: 0 }
}

export async function setLinkActive(ctx, user, id, active) {
  const row = await ctx.db.query(`update signing_links set active=$3 where id=$1 and owner_id=$2 returning id`, [id, user.id, !!active])
  if (!row.rows[0]) throw fail(404, 'not_found', 'Link not found.')
  return { ok: true }
}

async function cloneFromTemplate(ctx, template, { name, email, fields: merge = null }, asUser = null, { bulk = false } = {}) {
  const owner = asUser || (await ctx.db.query('select * from profiles where id=$1', [template.owner_id])).rows[0]
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), template.id)
  const signing = signers.filter(s => s.role !== 'cc')
  let variable, fixed = []
  if (signing.length === 1) variable = signing[0]
  else if (bulk) {
    const info = bulkTemplateInfo({ signers })
    if (!info.ok) throw fail(400, 'template', info.reason)
    variable = signers.find(s => s.id === info.variable.id)
    fixed = signers.filter(s => s.id !== variable.id && s.email)
    if (fixed.some(s => s.email.toLowerCase() === email)) throw fail(400, 'recipients', email + ' is already a fixed role on this template.')
  } else throw fail(400, 'template', 'Public links need a template with one signer.')
  const keep = signers.filter(s => s.id === variable.id || fixed.includes(s))
  const idMap = new Map(keep.map(s => [s.id, crypto.randomUUID()]))
  const bytes = await ctx.storage.get(template.original_path)
  const created = await storeNewDoc(ctx, owner, {
    name: (template.name + ' — ' + name).slice(0, 160),
    template: false,
    signers: keep.map(s => s.id === variable.id
      ? { id: idMap.get(s.id), name, email, role: s.role, color: s.color, privateMessage: s.private_message }
      : { id: idMap.get(s.id), name: s.full_name, email: s.email, role: s.role, color: s.color, privateMessage: s.private_message }),
    bytes,
    folder: template.folder,
    teamId: template.team_id || null
  })
  const byLabel = new Map(Object.entries(merge || {}).map(([k, v]) => [String(k).trim().toLowerCase(), String(v)]))
  const fields = asJson(template.fields, []).filter(f => idMap.has(f.signer) || f.signer === ME_ID).map(f => {
    const out = { ...f, id: crypto.randomUUID(), signer: f.signer === ME_ID ? ME_ID : idMap.get(f.signer), value: f.signer === ME_ID ? f.value : null }
    if (f.signer === ME_ID && f.label && !isSensitive(f.type) && byLabel.has(f.label.trim().toLowerCase())) out.value = byLabel.get(f.label.trim().toLowerCase())
    return out
  })
  await ctx.db.query(
    'update documents set fields=$2::jsonb, ordered_sign=$3, expires_days=$4, remind_days=$5, message=$6, idv=$7, redirect_url=$8, email_subject=$9 where id=$1',
    [created.id, JSON.stringify(fields), template.ordered_sign && keep.filter(s => s.role !== 'cc').length > 1, template.expires_days, template.remind_days, template.message, template.idv, template.redirect_url || null, template.email_subject || null]
  )
  return { owner, id: created.id }
}

export async function publicStart(ctx, linkId, { name, email }, device) {
  const link = await ctx.db.query(`select * from signing_links where id=$1`, [linkId])
  if (!link.rows[0] || !link.rows[0].active) throw fail(404, 'not_found', 'This link is inactive.')
  const template = await ctx.db.query(`select * from documents where id=$1`, [link.rows[0].template_id])
  if (!template.rows[0]) throw fail(404, 'not_found', 'This link is inactive.')
  const person = String(name || '').trim().slice(0, 120)
  const addr = String(email || '').trim().toLowerCase()
  if (!person) throw fail(400, 'name', 'Enter your name.')
  if (!emailOk(addr)) throw fail(400, 'email', 'Enter your email.')
  const cloned = await cloneFromTemplate(ctx, template.rows[0], { name: person, email: addr })
  const owner = cloned.owner
  const sent = await sendDocument(ctx, owner, cloned.id, { ...device, localId: '', cookieId: '', allowMissingDevice: true })
  if (!sent.ok) {
    await ctx.db.tx(async q => { await q(`select set_config('eds.audit_purge', 'on', true)`); await q(`delete from documents where id=$1 and status='draft'`, [cloned.id]) })
    throw fail(sent.status || 402, sent.error || 'payment_required', 'The sender has no documents left to send. Ask them to add a document credit.')
  }
  await ctx.db.query(`update signing_links set responses=responses+1 where id=$1`, [linkId])
  await audit(ctx.db.query.bind(ctx.db), cloned.id, { type: `Started from public link “${link.rows[0].name}”`, actor: person })
  const mine = (sent.links || []).find(l => l.email === addr) || sent.links?.[0]
  return { ok: true, url: mine?.url, token: mine?.url?.split('/sign/')[1] }
}

export async function bulkSend(ctx, user, { templateId, recipients }, device) {
  const template = await loadAccessibleTemplate(ctx.db.query.bind(ctx.db), user.id, templateId)
  const people = (recipients || []).map(r => ({
    name: String(r.name || '').trim().slice(0, 120),
    email: String(r.email || '').trim().toLowerCase(),
    fields: r.fields && typeof r.fields === 'object' ? Object.fromEntries(Object.entries(r.fields).slice(0, 30).map(([k, v]) => [String(k).slice(0, 80), String(v ?? '').slice(0, 500)])) : null
  })).filter(r => r.name)
  if (!people.length) throw fail(400, 'recipients', 'Add at least one recipient.')
  if (people.length > 100) throw fail(400, 'recipients', 'Send at most 100 at a time.')
  if (people.some(p => !emailOk(p.email))) throw fail(400, 'email', 'Each recipient needs a valid email.')
  const tplSigners = await loadSigners(ctx.db.query.bind(ctx.db), template.id)
  const info = bulkTemplateInfo({ signers: tplSigners })
  if (!info.ok) throw fail(400, 'template', info.reason)
  const targets = new Map(mergeTargets({ fields: asJson(template.fields, []) }).filter(f => !isSensitive(f.type)).map(f => [f.label.trim().toLowerCase(), f]))
  const mergeErrors = []
  for (const p of people) for (const [k, v] of Object.entries(p.fields || {})) {
    const f = targets.get(k.trim().toLowerCase())
    if (f && v && !validate(f, v)) mergeErrors.push(p.name + ': “' + f.label + '” value “' + v.slice(0, 40) + '” doesn’t look valid.')
  }
  if (mergeErrors.length) throw fail(400, 'merge', mergeErrors.slice(0, 3).join(' ') + (mergeErrors.length > 3 ? ' (and ' + (mergeErrors.length - 3) + ' more)' : ''))
  const usage = await usageFor(ctx, user, device)
  const capacity = template.team_id
    ? (usage.teamCredits || 0)
    : usage.credits + (usage.promoCredits || 0) + (usage.freeAvailable ? 1 : 0)
  const cost = { copies: people.length, creditsEach: 1, creditsUsed: people.length, available: capacity, need: Math.max(0, people.length - capacity) }
  if (capacity < people.length) {
    return {
      ok: false,
      status: 402,
      error: 'payment_required',
      message: `You can send ${capacity} more document${capacity === 1 ? '' : 's'} right now, and this list has ${people.length}. Each copy uses 1 credit. Buy a pack or remove recipients.`,
      need: cost.need,
      cost
    }
  }
  const links = []
  for (const person of people) {
    const cloned = await cloneFromTemplate(ctx, template, person, user, { bulk: true })
    const sent = await sendDocument(ctx, user, cloned.id, device)
    if (!sent.ok) return { ...sent, sent: links.length, links, cost: { ...cost, creditsUsed: links.length } }
    links.push({ name: person.name, email: person.email, url: (sent.links || []).find(l => l.email === person.email)?.url || sent.links?.[0]?.url })
  }
  const after = await usageFor(ctx, user, device)
  const remaining = template.team_id
    ? (after.teamCredits || 0)
    : (after.credits || 0) + (after.promoCredits || 0) + (after.freeAvailable ? 1 : 0)
  return { ok: true, sent: links.length, links, cost: { ...cost, remaining } }
}

export async function grantCheckout(ctx, session) {
  const meta = session.metadata || {}
  const userId = meta.userId
  const kind = meta.kind
  if (!userId || !PACKS[kind]) return { ok: false, message: 'This checkout session is not one of ours.' }
  if (!session.paid) return { ok: false, status: 402, error: 'unpaid', message: 'Payment is not complete yet.' }
  const applied = await ctx.db.tx(async q => {
    const ins = await q(
      `insert into payments (user_id, stripe_session_id, kind, amount_cents, card_fingerprint, document_id)
       values ($1,$2,$3,$4,$5,$6)
       on conflict (stripe_session_id) do nothing
       returning id`,
      [userId, session.id, kind, session.amount_cents || PACKS[kind].cents, session.card_fingerprint || null, meta.documentId || null]
    )
    if (!ins.rows[0]) return { ok: true, already: true, userId, kind, documentId: meta.documentId || null }
    await noteCardFingerprint(q, { fingerprint: session.card_fingerprint, userId })
    if (session.customer && typeof session.customer === 'string') {
      await q(`update profiles set stripe_customer_id=coalesce(stripe_customer_id,$2) where id=$1`, [userId, session.customer])
    }
    await q(`update entitlements set credits = credits + $2 where user_id=$1`, [userId, PACKS[kind].credits])
    return { ok: true, userId, kind, documentId: meta.documentId || null, fresh: true, credits: PACKS[kind].credits }
  })
  if (applied.fresh && applied.documentId) {
    const user = (await ctx.db.query(`select * from profiles where id=$1`, [applied.userId])).rows[0]
    if (user) await sendDocument(ctx, user, applied.documentId, { localId: '', cookieId: '', ip: '', ua: 'stripe-webhook' })
  }
  return applied
}


function daysLeft(doc) {
  const end = new Date(doc.sent_at).getTime() + Number(doc.expires_days) * 864e5
  return Math.max(0, Math.ceil((end - Date.now()) / 864e5))
}

function pendingSigners(signers, doc) {
  let pending = signers.filter(s => s.role !== 'cc' && !s.signed_at && !s.declined_at)
  if (doc.ordered_sign) pending = pending.slice(0, 1)
  return pending
}

async function sendExpiryWarnings(ctx) {
  const soon = await ctx.db.query(
    `select * from documents
     where status in ('sent','waiting') and sent_at is not null and not is_template
       and expiry_warned_at is null
       and sent_at + interval '12 hours' < now()
       and sent_at + make_interval(days => expires_days) > now()
       and sent_at + make_interval(days => expires_days) - interval '2 days' <= now()
     order by sent_at
     limit 200`
  )
  let warned = 0
  for (const doc of soon.rows) {
    const owner = (await ctx.db.query(`select * from profiles where id=$1`, [doc.owner_id])).rows[0]
    const signers = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
    const pending = pendingSigners(signers, doc)
    const left = daysLeft(doc)
    const when = left <= 1 ? 'tomorrow' : `in ${left} days`
    const waiting = pending.map(s => s.full_name || s.email).filter(Boolean).join(', ') || 'a signer'
    for (const s of pending) {
      if (!s.email || !s.token) continue
      const token = unseal(s.token, ctx.config.jwtSecret)
      const href = `${ctx.config.appUrl}/#/sign/${token}`
      try {
        await ctx.email.send({
          to: s.email,
          subject: `Your signing link for “${doc.name}” expires ${when}`,
          text: `${s.full_name ? 'Hi ' + s.full_name.split(/\s+/)[0] + ', ' : ''}${owner?.full_name || 'Someone'} is still waiting for you to sign ${doc.name}. The link expires ${when}. ${href}`,
          html: htmlEmail({
            title: `${doc.name} expires ${when}`,
            intro: `${s.full_name ? 'Hi ' + esc(s.full_name.split(/\s+/)[0]) + ', ' : ''}${esc(owner?.full_name || 'The sender')} is still waiting for your signature on <b>${esc(doc.name)}</b>. This link expires ${esc(when)}.`,
            button: 'Review and sign',
            href,
            note: 'If you already signed, you can ignore this email.',
            brand: brandOf(owner || {}, ctx)
          })
        })
      } catch (err) { await ctx.logError?.('email.expiry_warn', String(err?.message || err)) }
    }
    if (owner?.email) {
      try {
        await ctx.email.send({
          to: owner.email,
          subject: `“${doc.name}” expires ${when}`,
          text: `${doc.name} expires ${when} and is still waiting on ${waiting}.`,
          html: htmlEmail({
            title: `Expires ${when}`,
            intro: `<b>${esc(doc.name)}</b> expires ${esc(when)} and is still waiting on ${esc(waiting)}.`,
            button: 'Open dashboard',
            href: `${ctx.config.appUrl}/#/app`,
            brand: brandOf(owner, ctx)
          })
        })
      } catch (err) { await ctx.logError?.('email.expiry_warn_owner', String(err?.message || err)) }
    }
    await ctx.db.query(`update documents set expiry_warned_at=now() where id=$1`, [doc.id])
    await audit(ctx.db.query.bind(ctx.db), doc.id, { type: `Expiry warning sent (${when})`, actor: 'System' })
    warned++
  }
  return warned
}

async function expireDocument(ctx, id) {
  const updated = await ctx.db.query(
    `update documents set status='expired', updated_at=now() where id=$1 and status in ('sent','waiting') returning *`,
    [id]
  )
  const doc = updated.rows[0]
  if (!doc) return
  await audit(ctx.db.query.bind(ctx.db), doc.id, { type: 'Expired', actor: 'System' })
      await retainAuditRecord(ctx.db.query.bind(ctx.db), doc.id, 'expired').catch(() => {})
  const owner = (await ctx.db.query(`select * from profiles where id=$1`, [doc.owner_id])).rows[0]
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
  const waiting = signers.filter(s => s.role !== 'cc' && !s.signed_at && !s.declined_at)
  const names = waiting.map(s => s.full_name || s.email).filter(Boolean).join(', ') || 'a signer'
  if (owner?.email) {
    try {
      await ctx.email.send({
        to: owner.email,
        subject: `“${doc.name}” expired before everyone signed`,
        text: `${doc.name} expired. Still waiting on ${names}.`,
        html: htmlEmail({
          title: 'Document expired',
          intro: `<b>${esc(doc.name)}</b> expired before everyone signed. It was still waiting on ${esc(names)}.`,
          button: 'Open dashboard',
          href: `${ctx.config.appUrl}/#/app`,
          brand: brandOf(owner, ctx)
        })
      })
    } catch (err) { await ctx.logError?.('email.expired_owner', String(err?.message || err)) }
  }
  for (const s of waiting) {
    if (!s.email) continue
    try {
      await ctx.email.send({
        to: s.email,
        subject: `The signing link for “${doc.name}” has expired`,
        text: `The signing link for ${doc.name} has expired. Contact ${owner?.full_name || 'the sender'} if you still need to sign.`,
        html: htmlEmail({
          title: 'This link has expired',
          intro: `The signing link for <b>${esc(doc.name)}</b> has expired. Contact ${esc(owner?.full_name || 'the sender')} if you still need to sign.`,
          brand: brandOf(owner || {}, ctx)
        })
      })
    } catch (err) { await ctx.logError?.('email.expired_signer', String(err?.message || err)) }
  }
  try {
    await fireWebhooks(ctx, doc.owner_id, 'document.expired', {
      documentId: doc.id,
      name: doc.name,
      waiting: names
    })
  } catch { /* delivery recorded on the webhook */ }
}

export async function runMaintenance(ctx) {
  let scheduled = 0
  try { scheduled = (await dispatchScheduled(ctx)).sent } catch (err) { await ctx.logError?.('cron.scheduled', String(err.message || err)) }
  const warned = await sendExpiryWarnings(ctx)
  const expired = await ctx.db.query(
    `select id from documents where status in ('sent','waiting') and sent_at is not null
     and sent_at + make_interval(days => expires_days) < now()`
  )
  for (const row of expired.rows) {
    await expireDocument(ctx, row.id)
  }
  // Automatic signer reminders: cadence 2/3/7 days, at most 5, never within 24h of any reminder.
  const due = await ctx.db.query(
    `select d.id, d.owner_id from documents d join profiles p on p.id = d.owner_id
     where d.status in ('sent','waiting') and d.remind_days > 0 and d.sent_at is not null and not d.is_template
       and p.blocked_at is null
       and d.auto_reminders < $1
       and d.sent_at + make_interval(days => d.remind_days) < now() + interval '1 hour'
       and (d.last_reminded_at is null or d.last_reminded_at + make_interval(days => d.remind_days) < now() + interval '1 hour')
       and (d.last_reminded_at is null or d.last_reminded_at < now() - interval '24 hours')
     order by d.sent_at limit 200`, [MAX_AUTO_REMINDERS]
  )
  let reminded = 0, signers = 0
  for (const row of due.rows) {
    const user = (await ctx.db.query(`select * from profiles where id=$1`, [row.owner_id])).rows[0]
    if (!user) continue
    try {
      const r = await remind(ctx, user, row.id, { auto: true })
      reminded++; signers += r.reminded
    } catch (err) { await ctx.logError?.('cron.reminder', err.message) }
  }
  const nudged = await senderNudges(ctx)
  const welcomed = await welcomeCron(ctx)
  let webhooks = null
  try { webhooks = await retryDueWebhooks(ctx); await pruneDeliveries(ctx) } catch (err) { await ctx.logError?.('cron.webhooks', String(err.message || err)) }
  return { scheduled, expired: expired.rows.length, reminded, signers, nudged, warned, welcomed, webhooks }
}

function ago(date) {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 864e5)
  if (days <= 0) return 'today'
  return days === 1 ? '1 day ago' : `${days} days ago`
}

export function resendLinkToken(ctx, userId, docId) {
  return signJwt({ uid: userId, doc: docId, purpose: 'resend' }, ctx.config.jwtSecret, 7 * 864e5)
}

// Sender follow-up digest: lists the sender's documents still waiting, each with a one-click resend link.
async function senderNudges(ctx) {
  const senders = (await ctx.db.query(
    `select * from profiles where sender_nudge_days > 0 and blocked_at is null and email_verified_at is not null
       and (last_nudged_at is null or last_nudged_at + make_interval(days => sender_nudge_days) < now() + interval '1 hour')
     limit 200`
  )).rows
  let sent = 0
  for (const user of senders) {
    const docs = (await ctx.db.query(
      `select * from documents where owner_id=$1 and status in ('sent','waiting') and not is_template
         and sent_at < now() - make_interval(days => $2) order by sent_at limit 25`, [user.id, num(user.sender_nudge_days)]
    )).rows
    if (!docs.length) continue
    const items = []
    for (const doc of docs) {
      const signersRows = await loadSigners(ctx.db.query.bind(ctx.db), doc.id)
      const waiting = signersRows.filter(s => s.role !== 'cc' && !s.signed_at && !s.declined_at).map(s => s.full_name || s.email)
      if (!waiting.length) continue
      const link = `${ctx.config.appUrl}/r/${resendLinkToken(ctx, user.id, doc.id)}`
      items.push({ doc, waiting, link })
    }
    if (!items.length) continue
    const rows = items.map(i => `<tr><td style="padding:10px 0;border-bottom:1px solid #e2e8f0"><b>${esc(i.doc.name)}</b><br><span style="color:#64748b;font-size:13px">Still waiting on ${esc(i.waiting.join(', '))} · sent ${ago(i.doc.sent_at)}</span></td><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;text-align:right"><a href="${i.link}" style="color:#0E6B62;font-weight:700">Resend</a></td></tr>`).join('')
    try {
      await ctx.email.send({
        to: user.email,
        subject: items.length === 1 ? `Your “${items[0].doc.name}” is still waiting on ${items[0].waiting[0]}` : `${items.length} documents are still waiting for signatures`,
        text: items.map(i => `${i.doc.name}: still waiting on ${i.waiting.join(', ')}, sent ${ago(i.doc.sent_at)}. Resend: ${i.link}`).join('\n'),
        html: htmlEmail({
          title: 'Documents waiting for signatures',
          intro: `Hi ${esc(user.full_name || '')}, here’s what’s still open. One click resends the signing link to anyone who hasn’t signed.<table style="width:100%;border-collapse:collapse;margin-top:12px">${rows}</table>`,
          button: 'Open dashboard',
          href: `${ctx.config.appUrl}/#/app`,
          note: 'Change or turn off these follow-ups in Settings.',
          brand: { company: 'Easy Digital Signatures', color: '#0f766e' }
        })
      })
      sent++
    } catch (err) { await ctx.logError?.('email.nudge', String(err?.message || err)) }
    await ctx.db.query(`update profiles set last_nudged_at=now() where id=$1`, [user.id])
  }
  return sent
}

export async function resendFromLink(ctx, token) {
  const p = readJwt(String(token || ''), ctx.config.jwtSecret)
  if (!p || p.purpose !== 'resend') return { ok: false, message: 'This resend link has expired. Open your dashboard to resend.' }
  const user = (await ctx.db.query(`select * from profiles where id=$1`, [p.uid])).rows[0]
  if (!user || user.blocked_at) return { ok: false, message: 'This resend link is no longer valid.' }
  try {
    const r = await remind(ctx, user, p.doc)
    return { ok: true, message: r.reminded ? `Sent the signing link again to ${r.reminded} signer${r.reminded === 1 ? '' : 's'}.` : 'Nobody is waiting to sign this document.' }
  } catch (err) {
    return { ok: false, message: err.publicMessage || 'Could not resend this document.' }
  }
}

export async function verificationRecord(ctx, id) {
  const row = await ctx.db.query(
    `select id, name, status, original_sha256, content_sha256, final_sha256, completed_at from documents where id=$1`,
    [id]
  )
  let doc = row.rows[0]
  if (!doc) {
    // The document or account was deleted: fall back to the retained audit record.
    doc = (await ctx.db.query(
      `select document_id as id, document_name as name, status, original_sha256, content_sha256, final_sha256, completed_at
         from audit_records where document_id=$1 and status='completed' order by created_at limit 1`, [id])).rows[0]
  }
  if (!doc || doc.status !== 'completed') return null
  return {
    id: doc.id,
    name: doc.name,
    status: doc.status,
    completed: iso(doc.completed_at),
    originalSha256: doc.original_sha256,
    contentSha256: doc.content_sha256,
    finalSha256: doc.final_sha256
  }
}

// Owner-only evidence export: the full hash-chained audit trail plus a fresh chain check.
export async function documentEvidence(ctx, user, id) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  const q = ctx.db.query.bind(ctx.db)
  const chain = await loadChain(q, id)
  const check = verifyChain(chain)
  const signers = await loadSigners(q, id)
  return {
    exportedAt: new Date().toISOString(),
    operator: 'Boreal MT LLC (Easy Digital Signatures)',
    document: {
      id: doc.id, name: doc.name, status: doc.status, sentAt: iso(doc.sent_at), completedAt: iso(doc.completed_at),
      originalSha256: doc.original_sha256, contentSha256: doc.content_sha256, finalSha256: doc.final_sha256,
      auditChainHeadAtSeal: doc.audit_seal_hash || null, contentDeletedAt: iso(doc.content_deleted_at)
    },
    signers: signers.map(s => ({
      name: s.full_name, email: s.email, role: s.role, viewedAt: iso(s.viewed_at), signedAt: iso(s.signed_at), declinedAt: iso(s.declined_at),
      consentAt: iso(s.consent_at), consentVersion: s.consent_version, consentText: s.consent_text,
      signIp: s.sign_ip, signUserAgent: s.sign_ua, viewIp: s.view_ip, viewUserAgent: s.view_ua
    })),
    chain: { algorithm: 'event_hash = SHA-256(prev_hash + "|" + payload)', ok: check.ok, length: check.length, head: check.head, problems: check.problems },
    events: chain.map(r => ({ seq: r.seq, at: iso(r.created_at), type: r.event_type, actor: r.actor, email: r.email, ip: r.ip, userAgent: r.user_agent, meta: r.meta ?? null, prevHash: r.prev_hash, hash: r.event_hash, payload: r.payload }))
  }
}


// Fix a recipient's name or email after sending (typo in the address, wrong person). The old link stops working.
export async function correctSigner(ctx, user, id, signerId, body = {}, device = {}) {
  const q = ctx.db.query.bind(ctx.db)
  const doc = await ownDoc(q, user.id, id)
  if (!['sent', 'waiting'].includes(doc.status)) throw fail(409, 'status', 'Only documents that are still waiting for signatures can be corrected.')
  const signers = await loadSigners(q, id)
  const s = signers.find(x => x.id === signerId)
  if (!s) throw fail(404, 'not_found', 'Recipient not found.')
  if (s.signed_at || s.declined_at) throw fail(409, 'signed', 'This person has already signed or declined, so they can’t be changed.')
  const name = String(body.name ?? s.full_name ?? '').trim().slice(0, 120)
  const email = String(body.email ?? s.email ?? '').trim().toLowerCase().slice(0, 200)
  if (!name) throw fail(400, 'name', 'Enter a name.')
  if (s.role !== 'in-person' && !emailOk(email)) throw fail(400, 'email', 'Enter a valid email address.')
  if (name === s.full_name && email === (s.email || '')) throw fail(400, 'unchanged', 'Nothing changed.')
  if (s.role !== 'cc' && email && signers.some(x => x.id !== s.id && x.role !== 'cc' && (x.email || '').toLowerCase() === email)) throw fail(409, 'duplicate', 'That person is already a recipient on this document.')
  if (!await allow(ctx.db, 'correct:' + id, { limit: 5, windowMs: 24 * 3600 * 1000 })) throw fail(429, 'rate_limited', 'This document has been corrected 5 times today. Try again tomorrow, or void it and send a new one.')
  let token = null, access = null
  if (s.role !== 'cc') {
    token = randomToken(32)
    access = doc.idv ? String(Math.floor(100000 + Math.random() * 900000)) : null
    await q('update signers set full_name=$2, email=$3, token=$4, token_hash=$5, access_code_hash=$6, viewed_at=null, view_ip=null where id=$1',
      [s.id, name, email, seal(token, ctx.config.jwtSecret), sha256(token), access ? hashSecret(access, ctx.config.jwtSecret) : null])
  } else {
    await q('update signers set full_name=$2, email=$3 where id=$1', [s.id, name, email])
  }
  const changes = []
  if (name !== s.full_name) changes.push('name ' + (s.full_name || '(blank)') + ' → ' + name)
  if (email !== (s.email || '')) changes.push('email ' + (s.email || '(blank)') + ' → ' + email)
  await audit(q, id, { type: 'Recipient corrected: ' + changes.join(', ') + (token ? '. Previous signing link disabled.' : ''), actor: user.full_name, email: user.email, ip: device.ip, ua: device.ua, signerId: s.id })
  // Email the new address now if it is this person's turn.
  const pending = signers.filter(x => x.role !== 'cc' && !x.signed_at && !x.declined_at)
  const theirTurn = !doc.ordered_sign || pending[0]?.id === s.id
  let emailed = false
  if (token && theirTurn && s.role !== 'in-person' && email) {
    try {
      const messageId = await emailSigner(ctx, user, doc, { ...s, full_name: name, name, email }, token, access)
      emailed = true
      await audit(q, id, { type: 'Email sent to ' + name, actor: 'System', email, signerId: s.id, meta: messageId ? { messageId, provider: 'Resend' } : null })
    } catch (err) {
      await audit(q, id, { type: 'Email failed', actor: 'System', email, signerId: s.id, meta: { error: String(err.message || err).slice(0, 200), email } })
    }
  }
  return { ok: true, emailed, document: await getOwned(ctx, user, id), link: token ? { url: ctx.config.appUrl + '/#/sign/' + token, accessCode: access } : null }
}


// Signer attachments: the signer uploads a real file (PDF, PNG, or JPG, up to 4 MB) into an attachment field.
export const ATTACH_MAX_BYTES = 4 * 1024 * 1024
function sniffAttachment(buf) {
  if (buf.length > 4 && buf.slice(0, 5).toString('latin1') === '%PDF-') return { mime: 'application/pdf', ext: 'pdf' }
  if (buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return { mime: 'image/png', ext: 'png' }
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg' }
  return null
}
function attachName(raw, ext) {
  let n = ''
  try { n = decodeURIComponent(String(raw || '')) } catch { n = String(raw || '') }
  n = n.split(/[\\/]/).pop().replace(/[^\w .()\-]+/g, '_').replace(/^\.+/, '').trim().slice(0, 100)
  if (!n) n = 'attachment'
  if (!new RegExp('\\.' + ext + '$', 'i').test(n) && !(ext === 'jpg' && /\.jpe?g$/i.test(n))) n += '.' + ext
  return n
}

export async function uploadSignerAttachment(ctx, token, fieldId, bytes, filename, device = {}) {
  const session = await signSession(ctx, token, device, { markView: false })
  if (session.me?.done) throw fail(409, 'signed', 'You have already finished signing.')
  if (session.status !== 'sent' && session.status !== 'waiting') throw fail(409, 'status', 'This document is not open for signing.')
  const doc = session.document
  const raw = asJson((await ctx.db.query('select fields from documents where id=$1', [doc.id])).rows[0].fields, [])
  const f = raw.find(x => x.id === fieldId && x.signer === session.me.id && x.type === 'attachment')
  if (!f) throw fail(404, 'not_found', 'Attachment field not found.')
  const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.alloc(0)
  if (!buf.length) throw fail(400, 'empty', 'Choose a file to attach.')
  if (buf.length > ATTACH_MAX_BYTES) throw fail(413, 'too_large', 'That file is larger than 4 MB. Try a smaller PDF or a photo.')
  const kind = sniffAttachment(buf)
  if (!kind) throw fail(415, 'type', 'Attach a PDF, PNG, or JPG file.')
  if (!await allow(ctx.db, 'att:' + session.me.id, { limit: 20, windowMs: 3600 * 1000 })) throw fail(429, 'rate_limited', 'Too many uploads. Try again in an hour.')
  const name = attachName(filename, kind.ext)
  const key = 'att/' + doc.id + '/' + f.id
  await ctx.storage.put(key, buf, kind.mime)
  const hash = sha256(buf)
  const att = { key, name, size: buf.length, mime: kind.mime, sha256: hash, at: new Date().toISOString() }
  const next = raw.map(x => x.id === f.id ? { ...x, value: '📎 ' + name, att } : x)
  await ctx.db.query('update documents set fields=$2::jsonb, updated_at=now() where id=$1', [doc.id, JSON.stringify(next)])
  await audit(ctx.db.query.bind(ctx.db), doc.id, { type: 'Attachment uploaded by ' + session.me.name + ': ' + name + ' (' + Math.max(1, Math.round(buf.length / 1024)) + ' KB, SHA-256 ' + hash.slice(0, 16) + '…)', actor: session.me.name, email: session.me.email, ip: device.ip, ua: device.ua, signerId: session.me.id, meta: { fieldId: f.id, name, size: buf.length, mime: kind.mime, sha256: hash } })
  return { ok: true, field: { id: f.id, value: '📎 ' + name, att: { name, size: buf.length, mime: kind.mime, sha256: hash } } }
}

export async function ownerAttachment(ctx, user, id, fieldId) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  const f = asJson(doc.fields, []).find(x => x.id === fieldId && x.type === 'attachment')
  if (!f?.att?.key) throw fail(404, 'not_found', 'No file was attached to that field.')
  const bytes = await ctx.storage.get(f.att.key)
  return { bytes, name: f.att.name, mime: f.att.mime }
}


// A signer who isn't the right person can hand the document to someone else. The sender is emailed and it's audited.
export async function reassignSigner(ctx, token, body = {}, device = {}) {
  const q = ctx.db.query.bind(ctx.db)
  const s = await signerByToken(ctx, token)
  if (!s) throw fail(404, 'not_found', 'This signing link is not valid.')
  const doc = await partyDoc(ctx, s)
  if (!['sent', 'waiting'].includes(doc.status)) throw fail(409, 'status', 'This document is not open for signing.')
  if (s.signed_at || s.declined_at) throw fail(409, 'signed', 'You have already finished with this document.')
  if (s.role === 'in-person' || s.role === 'cc') throw fail(400, 'role', 'This signer can’t be reassigned.')
  const signers = await loadSigners(q, doc.id)
  const pending = signers.filter(x => x.role !== 'cc' && !x.signed_at && !x.declined_at)
  if (doc.ordered_sign && pending[0]?.id !== s.id) throw fail(409, 'waiting_turn', 'It isn’t your turn to sign yet.')
  const name = String(body.name || '').trim().slice(0, 120)
  const email = String(body.email || '').trim().toLowerCase().slice(0, 200)
  const reason = String(body.reason || '').trim().slice(0, 300)
  if (!name) throw fail(400, 'name', 'Enter the new signer’s name.')
  if (!emailOk(email)) throw fail(400, 'email', 'Enter a valid email address.')
  if (email === (s.email || '').toLowerCase()) throw fail(400, 'same', 'That’s the current signer’s email.')
  if (signers.some(x => x.id !== s.id && x.role !== 'cc' && (x.email || '').toLowerCase() === email)) throw fail(409, 'duplicate', 'That person is already signing this document.')
  if (!await allow(ctx.db, 'reassign:' + doc.id, { limit: 3, windowMs: 24 * 3600 * 1000 })) throw fail(429, 'rate_limited', 'This document has been reassigned too many times today.')
  const newToken = randomToken(32)
  const access = doc.idv ? String(Math.floor(100000 + Math.random() * 900000)) : null
  await q('update signers set full_name=$2, email=$3, token=$4, token_hash=$5, access_code_hash=$6, viewed_at=null, view_ip=null where id=$1',
    [s.id, name, email, seal(newToken, ctx.config.jwtSecret), sha256(newToken), access ? hashSecret(access, ctx.config.jwtSecret) : null])
  await audit(q, doc.id, { type: 'Reassigned by ' + s.full_name + ' (' + (s.email || 'no email') + ') to ' + name + ' (' + email + ')' + (reason ? ': ' + reason : '') + '. Previous signing link disabled.', actor: s.full_name, email: s.email, ip: device.ip, ua: device.ua, signerId: s.id, meta: { from: s.email, to: email, reason: reason || null } })
  const owner = (await q('select * from profiles where id=$1', [doc.owner_id])).rows[0]
  try {
    const messageId = await emailSigner(ctx, owner, doc, { ...s, full_name: name, name, email }, newToken, access)
    await audit(q, doc.id, { type: 'Email sent to ' + name, actor: 'System', email, signerId: s.id, meta: messageId ? { messageId, provider: 'Resend' } : null })
  } catch (err) {
    await audit(q, doc.id, { type: 'Email failed', actor: 'System', email, signerId: s.id, meta: { error: String(err.message || err).slice(0, 200), email } })
  }
  if (owner?.email) {
    try {
      await ctx.email.send({
        to: owner.email,
        subject: '“' + doc.name + '” was reassigned to ' + name,
        text: s.full_name + ' reassigned “' + doc.name + '” to ' + name + ' (' + email + ')' + (reason ? '. Reason: ' + reason : '') + '. ' + ctx.config.appUrl + '/#/app',
        html: htmlEmail({ title: 'Document reassigned', intro: esc(s.full_name) + ' passed <b>' + esc(doc.name) + '</b> to <b>' + esc(name) + '</b> (' + esc(email) + ')' + (reason ? '.<br><br>Reason: ' + esc(reason) : '.') + '<br><br>If that’s not right, open the document and use Edit recipient.', button: 'Open dashboard', href: ctx.config.appUrl + '/#/app', brand: brandOf(owner, ctx) })
      })
    } catch (err) { await ctx.logError?.('email.reassign', String(err.message || err)) }
  }
  return { ok: true, name, email }
}


// ---- Scheduled send ----
const SCHEDULE_MIN_MS = 5 * 60e3
const SCHEDULE_MAX_DAYS = 90
const DISPATCH_DEVICE = { localId: '', cookieId: '', ip: '', ua: 'scheduled-send', allowMissingDevice: true }

export async function scheduleDocument(ctx, user, id, at, device = {}) {
  const t = new Date(String(at || '')).getTime()
  if (!Number.isFinite(t)) throw fail(400, 'when', 'Pick a date and time to send.')
  if (t < Date.now() + SCHEDULE_MIN_MS) throw fail(400, 'when', 'Pick a time at least 5 minutes from now, or just press Send.')
  if (t > Date.now() + SCHEDULE_MAX_DAYS * 864e5) throw fail(400, 'when', 'You can schedule up to 90 days ahead.')
  return sendDocument(ctx, user, id, device, { scheduleAt: new Date(t).toISOString() })
}

export async function cancelSchedule(ctx, user, id) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.status !== 'scheduled') throw fail(409, 'status', 'This document is not scheduled.')
  const r = await ctx.db.query(`update documents set status='draft', scheduled_at=null, updated_at=now() where id=$1 and status='scheduled' returning id`, [id])
  if (!r.rows[0]) throw fail(409, 'status', 'This document was just sent.')
  await audit(ctx.db.query.bind(ctx.db), id, { type: 'Scheduled send canceled (back to draft; already paid for)', actor: user.full_name, email: user.email })
  return { ok: true, document: await getOwned(ctx, user, id) }
}

export async function sendScheduledNow(ctx, user, id) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.status !== 'scheduled') throw fail(409, 'status', 'This document is not scheduled.')
  return sendDocument(ctx, user, id, DISPATCH_DEVICE, { dispatch: true })
}

export async function dispatchScheduled(ctx, { limit = 50 } = {}) {
  const due = await ctx.db.query(`select id, owner_id from documents where status='scheduled' and scheduled_at <= now() order by scheduled_at limit $1`, [limit])
  let sent = 0, failed = 0
  for (const row of due.rows) {
    const owner = (await ctx.db.query(`select * from profiles where id=$1`, [row.owner_id])).rows[0]
    try {
      if (!owner || owner.blocked_at) throw fail(403, 'account_disabled', 'Account disabled.')
      const r = await sendDocument(ctx, owner, row.id, DISPATCH_DEVICE, { dispatch: true })
      if (!r.ok) throw fail(r.status || 400, r.error || 'send', r.message || 'Could not send.')
      sent++
    } catch (err) {
      failed++
      await ctx.db.query(`update documents set status='draft', scheduled_at=null, updated_at=now() where id=$1 and status='scheduled'`, [row.id])
      await audit(ctx.db.query.bind(ctx.db), row.id, { type: 'Scheduled send failed; moved back to draft', actor: 'System', meta: { error: String(err.message || err).slice(0, 200) } })
    }
  }
  return { sent, failed }
}

// ---- Standalone certificate of completion (the certificate pages of the sealed PDF) ----
async function certificateOf(ctx, doc) {
  if (doc.content_deleted_at) throw fail(410, 'deleted', 'The owner deleted this document’s files. The audit-trail record is kept.')
  if (doc.status !== 'completed' || !doc.final_path) throw fail(409, 'status', 'The certificate is ready after everyone signs.')
  const [finalBytes, original] = await Promise.all([ctx.storage.get(doc.final_path), ctx.storage.get(doc.original_path)])
  return { bytes: await extractCertificate(finalBytes, original), name: doc.name + '_certificate' }
}

export async function ownerCertificate(ctx, user, id) {
  return certificateOf(ctx, await ownDoc(ctx.db.query.bind(ctx.db), user.id, id))
}

export async function signerCertificate(ctx, token) {
  const signer = await signerByToken(ctx, token)
  if (!signer) throw fail(404, 'not_found', 'This signing link is not valid.')
  return certificateOf(ctx, await partyDoc(ctx, signer))
}


// ---- Embedded signing ----
export function cleanOrigins(list, { prod = true } = {}) {
  const arr = Array.isArray(list) ? list : String(list || '').split(/[\s,]+/)
  const out = []
  for (const raw of arr.map(x => String(x || '').trim()).filter(Boolean)) {
    let u
    try { u = new URL(raw) } catch { throw fail(400, 'origin', 'Not a valid site address: ' + raw.slice(0, 80)) }
    const local = ['localhost', '127.0.0.1'].includes(u.hostname)
    if (!(u.protocol === 'https:' || (u.protocol === 'http:' && local))) throw fail(400, 'origin', 'Use https:// addresses (http:// only for localhost): ' + raw.slice(0, 80))
    if (!local && !u.hostname.includes('.')) throw fail(400, 'origin', 'Not a valid site address: ' + raw.slice(0, 80))
    if (!out.includes(u.origin)) out.push(u.origin)
  }
  if (out.length > 5) throw fail(400, 'origin', 'Add up to 5 sites.')
  return out
}

export async function getEmbedOrigins(ctx, user) {
  const row = (await ctx.db.query('select embed_origins from profiles where id=$1', [user.id])).rows[0]
  return { origins: asJson(row?.embed_origins, []) }
}

export async function saveEmbedOrigins(ctx, user, body = {}) {
  const origins = cleanOrigins(body.origins)
  await ctx.db.query('update profiles set embed_origins=$2::jsonb where id=$1', [user.id, JSON.stringify(origins)])
  return { ok: true, origins }
}

export async function embedOriginsForToken(ctx, token) {
  const signer = await signerByToken(ctx, token)
  if (!signer) return null
  const row = (await ctx.db.query('select p.embed_origins from documents d join profiles p on p.id = d.owner_id where d.id=$1', [signer.document_id])).rows[0]
  return asJson(row?.embed_origins, [])
}


// ---- Owner voids a document that is out for signature ----
export async function voidDocument(ctx, user, id, body = {}) {
  const reason = String(body.reason || '').replace(/\s+/g, ' ').trim().slice(0, 300)
  if (reason.length < 3) throw fail(400, 'reason', 'Add a short reason. Recipients will see it.')
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.status === 'scheduled') throw fail(409, 'status', 'This document hasn’t been sent yet. Use Cancel schedule instead.')
  if (!['sent', 'waiting'].includes(doc.status)) throw fail(409, 'status', 'Only documents that are still out for signature can be voided.')
  const r = await ctx.db.query(`update documents set status='voided', updated_at=now() where id=$1 and status in ('sent','waiting') returning id`, [id])
  if (!r.rows[0]) throw fail(409, 'status', 'This document just changed. Reload and try again.')
  const q = ctx.db.query.bind(ctx.db)
  await audit(q, id, { type: 'Voided by ' + user.full_name + ': ' + reason, actor: user.full_name, email: user.email, meta: { reason } })
  await retainAuditRecord(q, id, 'voided').catch(() => {})
  // Tell the people who already had the document: in an ordered document, those up to the current signer.
  const signers = await loadSigners(q, id)
  const active = signers.filter(s => s.role !== 'cc')
  const current = doc.ordered_sign ? active.find(s => !s.signed_at) : null
  const told = active.filter(s => s.email && s.role !== 'in-person' && (!doc.ordered_sign || s.signed_at || s.viewed_at || (current && s.sort_index <= current.sort_index)))
  const owner = (await q('select * from profiles where id=$1', [doc.owner_id])).rows[0]
  let notified = 0
  for (const s of told) {
    try {
      await ctx.email.send({
        to: s.email,
        subject: 'Voided: ' + doc.name,
        text: (owner?.full_name || 'The sender') + ' canceled the signing request for “' + doc.name + '”. Reason: ' + reason + '. You don’t need to do anything, and the signing link no longer works.',
        html: htmlEmail({ title: 'Signing request canceled', intro: 'Hi ' + esc(s.full_name || '') + ', ' + esc(owner?.full_name || 'the sender') + ' canceled the signing request for <b>' + esc(doc.name) + '</b>.<br><br>Reason: ' + esc(reason) + '<br><br>You don’t need to do anything. The signing link no longer works.', brand: brandOf(owner, ctx) })
      })
      notified++
      await audit(q, id, { type: 'Void notice emailed to ' + s.full_name, actor: 'System', email: s.email, signerId: s.id })
    } catch (err) {
      await audit(q, id, { type: 'Void notice failed', actor: 'System', email: s.email, signerId: s.id, meta: { error: String(err.message || err).slice(0, 200) } })
    }
  }
  try { await fireWebhooks(ctx, doc.owner_id, 'document.voided', { documentId: id, name: doc.name, reason }) } catch {}
  return { ok: true, notified, document: await getOwned(ctx, user, id) }
}


// ---- Duplicate a document (or template) as a new draft, keeping recipients, fields, and settings ----
export async function duplicateDocument(ctx, user, id) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.content_deleted_at || !doc.original_path) throw fail(410, 'deleted', 'This document’s files were deleted, so it can’t be duplicated.')
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  const bytes = await ctx.storage.get(doc.original_path)
  const idMap = new Map()
  const nextSigners = signers.map(s => {
    const nid = crypto.randomUUID()
    idMap.set(s.id, nid)
    return { id: nid, name: s.full_name, email: s.email || '', role: s.role, color: s.color, privateMessage: s.private_message }
  })
  const created = await storeNewDoc(ctx, user, { name: (doc.name + ' (copy)').slice(0, 160), template: !!doc.is_template, signers: nextSigners, bytes, folder: doc.folder })
  const fields = decryptAllFields(asJson(doc.fields, []), ctx.config.jwtSecret).map(f => {
    const c = { ...f, id: crypto.randomUUID(), signer: idMap.get(f.signer) || f.signer }
    delete c.att
    if (f.signer === ME_ID && f.type !== 'signature' && f.type !== 'initials' && f.type !== 'stamp') c.value = f.value ?? null
    else c.value = null
    return c
  })
  const fieldIds = new Map(asJson(doc.fields, []).map((f, i) => [f.id, fields[i]?.id]))
  for (const f of fields) if (f.cond) f.cond = fieldIds.get(f.cond) || null
  await ctx.db.query(`update documents set fields=$2::jsonb, ordered_sign=$3, expires_days=$4, remind_days=$5, message=$6, idv=$7, redirect_url=$8, replaces=$9, email_subject=$10 where id=$1`, [
    created.id, JSON.stringify(fields), doc.ordered_sign, doc.expires_days, doc.remind_days, doc.message, doc.idv, doc.redirect_url || null, doc.is_template ? null : id, doc.email_subject || null
  ])
  await audit(ctx.db.query.bind(ctx.db), created.id, { type: 'Duplicated from “' + doc.name + '”', actor: user.full_name || 'You', email: user.email })
  return getOwned(ctx, user, created.id)
}

// ---- Change the expiry of a document that is already out for signature ----
export async function extendExpiry(ctx, user, id, days) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (!['sent', 'waiting'].includes(doc.status)) throw fail(409, 'status', 'Only documents that are still out for signature have an expiry to change.')
  const n = Math.round(Number(days))
  if (!Number.isFinite(n) || n < 1 || n > 365) throw fail(400, 'days', 'Choose between 1 and 365 days.')
  const end = new Date(doc.sent_at).getTime() + n * 864e5
  if (end <= Date.now()) throw fail(400, 'days', 'That expiry is already in the past. Pick more days.')
  await ctx.db.query(`update documents set expires_days=$2, updated_at=now() where id=$1`, [id, n])
  const when = new Date(end).toISOString().slice(0, 10)
  await audit(ctx.db.query.bind(ctx.db), id, { type: 'Expiry changed from ' + doc.expires_days + ' to ' + n + ' days after sending (expires ' + when + ' UTC)', actor: user.full_name, email: user.email })
  return { ok: true, expiresDays: n, document: await getOwned(ctx, user, id) }
}

// ---- Remind one chosen signer ----
export async function remindSigner(ctx, user, id, signerId) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (!['sent', 'waiting'].includes(doc.status)) throw fail(409, 'status', 'This document is not waiting for signatures.')
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  const s = signers.find(x => x.id === signerId)
  if (!s) throw fail(404, 'not_found', 'Recipient not found.')
  if (s.role === 'cc') throw fail(400, 'role', 'Copied recipients don’t sign, so there’s nothing to remind them about.')
  if (s.signed_at) throw fail(409, 'done', s.full_name + ' has already ' + (s.role === 'approver' ? 'approved' : 'signed') + '.')
  if (s.declined_at) throw fail(409, 'declined', s.full_name + ' declined this document.')
  if (waitingFor(doc, signers, s)) throw fail(409, 'not_turn', 'It isn’t ' + s.full_name + '’s turn yet. They’ll get an email when it is.')
  if (!s.email) throw fail(400, 'no_email', s.full_name + ' has no email address. Open their signing link and hand them the device instead.')
  if (!s.token) throw fail(409, 'no_link', 'This recipient has no active signing link.')
  if (!await allow(ctx.db, 'remind1:' + s.id, { limit: 1, windowMs: 24 * 3600 * 1000 })) throw fail(429, 'reminded_recently', 'You already reminded ' + s.full_name + ' in the last 24 hours.')
  let access = null
  if (doc.idv) {
    access = String(Math.floor(100000 + Math.random() * 900000))
    await ctx.db.query(`update signers set access_code_hash=$2 where id=$1`, [s.id, hashSecret(access, ctx.config.jwtSecret)])
  }
  const token = unseal(s.token, ctx.config.jwtSecret)
  let messageId
  try {
    messageId = await emailSigner(ctx, user, doc, { ...s, name: s.full_name }, token, access, { reminder: true })
  } catch (err) {
    await audit(ctx.db.query.bind(ctx.db), id, { type: 'Email failed', actor: 'System', meta: { error: String(err.message || err).slice(0, 200), email: s.email } })
    throw fail(502, 'email', 'The reminder email could not be sent. Try again later.')
  }
  await audit(ctx.db.query.bind(ctx.db), id, { type: 'Reminder sent to ' + s.full_name, actor: user.full_name, email: s.email, signerId: s.id, meta: messageId ? { messageId, provider: 'Resend' } : null })
  return { ok: true, reminded: 1, name: s.full_name }
}

// ---- Resend the completed PDF to one recipient ----
export async function resendCompletedCopy(ctx, user, id, signerId) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.status !== 'completed') throw fail(409, 'status', 'Only completed documents have a sealed PDF to send.')
  if (doc.content_deleted_at || !doc.final_path) throw fail(410, 'content_deleted', 'The signed file for this document has been deleted, so it can no longer be emailed.')
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  const s = signers.find(x => x.id === signerId)
  if (!s) throw fail(404, 'not_found', 'Recipient not found.')
  if (!s.email) throw fail(400, 'no_email', (s.full_name || 'This recipient') + ' has no email address.')
  if (!await allow(ctx.db, 'recopy1:' + s.id, { limit: 1, windowMs: 3600 * 1000 })) throw fail(429, 'sent_recently', 'You already sent ' + s.full_name + ' a copy in the last hour.')
  if (!await allow(ctx.db, 'recopyD:' + id, { limit: 10, windowMs: 24 * 3600 * 1000 })) throw fail(429, 'limit', 'This document has reached its limit of 10 resent copies per day.')
  const bytes = await ctx.storage.get(doc.final_path)
  if (!bytes) throw fail(410, 'content_deleted', 'The signed file for this document is no longer available.')
  const owner = (await ctx.db.query('select * from profiles where id=$1', [doc.owner_id])).rows[0]
  const filename = fileStem(doc.name) + '_signed.pdf'
  const from = owner?.full_name || 'The sender'
  let messageId
  try {
    messageId = await ctx.email.send({
      to: s.email,
      subject: 'Copy of completed: ' + doc.name,
      replyTo: owner?.email || undefined,
      text: from + ' sent you another copy of ' + doc.name + '. The sealed PDF is attached. Verify it at ' + ctx.config.appUrl + '/verify/' + id,
      html: htmlEmail({
        title: 'Your copy of the signed document',
        intro: 'Hi ' + esc(s.full_name || '') + ', ' + esc(from) + ' sent you another copy of <b>' + esc(doc.name) + '</b>. The sealed PDF is attached. You can confirm the file fingerprint at the link below.',
        button: 'Verify fingerprint',
        href: ctx.config.appUrl + '/verify/' + id,
        brand: brandOf(owner, ctx)
      }),
      attachments: [{ filename, content: Buffer.from(bytes).toString('base64') }]
    }).then(sent => trackEmail(ctx, sent, { documentId: id, signerId: s.id, email: s.email, kind: 'completed' }))
  } catch (err) {
    await audit(ctx.db.query.bind(ctx.db), id, { type: 'Copy email failed', actor: 'System', email: s.email, meta: { error: String(err.message || err).slice(0, 180) } })
    throw fail(502, 'email', 'The email could not be sent. Try again later.')
  }
  await audit(ctx.db.query.bind(ctx.db), id, { type: 'Completed copy resent to ' + (s.full_name || s.email), actor: user.full_name, email: s.email, signerId: s.id, meta: messageId ? { messageId, provider: 'Resend' } : null })
  return { ok: true, name: s.full_name, email: s.email }
}

// ---- API: document status ----
export async function apiDocumentStatus(ctx, user, id) {
  if (!/^[0-9a-f-]{36}$/i.test(String(id || ''))) throw fail(404, 'not_found', 'Document not found.')
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  if (doc.is_template) throw fail(404, 'not_found', 'Document not found.')
  const signers = await loadSigners(ctx.db.query.bind(ctx.db), id)
  const expiresAt = doc.sent_at ? new Date(new Date(doc.sent_at).getTime() + Number(doc.expires_days) * 864e5).toISOString() : null
  return {
    id: doc.id,
    name: doc.name,
    status: doc.status,
    ordered: !!doc.ordered_sign,
    created: iso(doc.created_at),
    scheduledAt: iso(doc.scheduled_at),
    sent: iso(doc.sent_at),
    expiresAt,
    completed: iso(doc.completed_at),
    contentDeleted: !!doc.content_deleted_at,
    verifyUrl: doc.status === 'completed' ? ctx.config.appUrl + '/verify/' + doc.id : null,
    sha256: doc.status === 'completed' ? { original: doc.original_sha256 || null, signedContent: doc.content_sha256 || null, completeFile: doc.final_sha256 || null } : null,
    signers: signers.map(s => ({
      id: s.id, name: s.full_name, email: s.email, role: s.role, order: s.sort_index + 1,
      status: s.role === 'cc' ? 'copied' : s.signed_at ? (s.role === 'approver' ? 'approved' : 'signed') : s.declined_at ? 'declined' : s.viewed_at ? 'viewed' : 'pending',
      viewedAt: iso(s.viewed_at), signedAt: iso(s.signed_at), declinedAt: iso(s.declined_at), declineReason: s.decline_reason || null
    }))
  }
}

// ---- Rename a document or move it to another folder (any status; content unchanged, so the audit trail is untouched) ----
// Document tags: up to 10 short labels, trimmed, unique ignoring case.
function cleanTags(v) {
  const list = Array.isArray(v) ? v : String(v || '').split(',')
  const out = []
  for (const raw of list) {
    const t = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 30)
    if (t && !out.some(x => x.toLowerCase() === t.toLowerCase())) out.push(t)
  }
  if (out.length > 10) return { error: 'Use up to 10 tags per document.' }
  return out
}

export async function organizeDocument(ctx, user, id, body = {}) {
  const doc = await ownDoc(ctx.db.query.bind(ctx.db), user.id, id)
  const name = body.name === undefined ? doc.name : String(body.name || '').replace(/\s+/g, ' ').trim().slice(0, 160)
  const folder = body.folder === undefined ? doc.folder : String(body.folder || '').replace(/\s+/g, ' ').trim().slice(0, 40)
  if (!name) throw fail(400, 'name', 'Enter a name.')
  if (!folder) throw fail(400, 'folder', 'Choose a folder.')
  const tags = body.tags === undefined ? null : cleanTags(body.tags)
  if (tags && tags.error) throw fail(400, 'tags', tags.error)
  if (tags) await ctx.db.query('update documents set name=$2, folder=$3, tags=$4::jsonb, updated_at=now() where id=$1', [id, name, folder, JSON.stringify(tags)])
  else await ctx.db.query(`update documents set name=$2, folder=$3, updated_at=now() where id=$1`, [id, name, folder])
  return { ok: true, document: await getOwned(ctx, user, id) }
}

// ---- API: list documents ----
const API_LIST_STATUSES = ['draft', 'scheduled', 'sent', 'waiting', 'completed', 'declined', 'expired', 'voided']
export async function apiListDocuments(ctx, user, query = {}) {
  const status = String(query.status || '').trim().toLowerCase()
  if (status && !API_LIST_STATUSES.includes(status)) throw fail(400, 'status', 'Unknown status. Use one of: ' + API_LIST_STATUSES.join(', ') + '.')
  const limit = Math.max(1, Math.min(100, Math.round(Number(query.limit) || 25)))
  const offset = Math.max(0, Math.round(Number(query.offset) || 0))
  const q = String(query.q || '').trim().slice(0, 100)
  const where = ['owner_id=$1 and not is_template']
  const params = [user.id]
  if (status === 'waiting') where.push("status in ('sent','waiting')")
  else if (status) { params.push(status); where.push('status=$' + params.length) }
  if (q) {
    params.push('%' + q.replace(/[\\%_]/g, m => '\\' + m) + '%')
    where.push('(name ilike $' + params.length + ' or folder ilike $' + params.length + ')')
  }
  const w = where.join(' and ')
  const total = (await ctx.db.query('select count(*)::int as n from documents where ' + w, params)).rows[0].n
  const rows = (await ctx.db.query('select id from documents where ' + w + ' order by created_at desc limit $' + (params.length + 1) + ' offset $' + (params.length + 2), [...params, limit, offset])).rows
  const documents = []
  for (const r of rows) {
    const d = await apiDocumentStatus(ctx, user, r.id)
    documents.push({ id: d.id, name: d.name, status: d.status, created: d.created, sent: d.sent, completed: d.completed, expiresAt: d.expiresAt, signers: d.signers.map(s => ({ name: s.name, email: s.email, role: s.role, status: s.status })) })
  }
  return { total, limit, offset, documents }
}
