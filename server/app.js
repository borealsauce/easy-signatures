import { welcomeNow, unsubscribe as welcomeUnsubscribe } from './welcome.js'
import express from 'express'
import { createHash } from 'node:crypto'
import { clientIp } from './crypto.js'
import multer from 'multer'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadConfig, PACKS } from './config.js'
import { openDatabase } from './db.js'
import { createStorage } from './storage.js'
import { createEmail, createPayments, createSms, htmlEmail } from './providers.js'
import {
  bulkSend, checkPhone, commentAs, copyAsTemplate, createBlank, createLink, createUpload, finishDirectUpload, instantiateTemplate, startDirectUpload, UPLOAD_MAX_MB,
  startTwoFactor, enableTwoFactor, disableTwoFactor,
  declineSign, deleteDocument, deleteDocumentContent, documentEvidence, deviceFrom, fail, finishSign, grantCheckout, login,
  ownerFile, publicStart, remind, remindSigner, resendCompletedCopy, apiDocumentStatus, apiListDocuments, organizeDocument, voidDocument, duplicateDocument, extendExpiry, getEmbedOrigins, saveEmbedOrigins, embedOriginsForToken, scheduleDocument, cancelSchedule, sendScheduledNow, dispatchScheduled, ownerCertificate, signerCertificate, correctSigner, reassignSigner, uploadSignerAttachment, ownerAttachment, resendVerification, runMaintenance,
  saveDraft, saveSettings, saveFavorites, saveLogo, removeLogo, brandLogo, saveSignFields, sendDocument, setLinkActive, signSession,
  signerFile, signup, startPhone, stateFor, userFromAuth, verificationRecord,
  verifyEmailToken, resendByEmail, requestPasswordReset, resetPassword, logout, remindAll, setDocReminders, resendFromLink
} from './service.js'
import { confirmedPageHtml } from './confirmed-page.js'
import { libraryList, createFromLibrary } from './library.js'
import { confirmEmailLink } from './confirm-link.js'
import {
  teamState, createTeam, renameTeam, transferCredits, inviteToTeam, revokeInvite,
  acceptInvite, acceptPendingById, removeMember, leaveTeam, setTemplateShare
} from './teams.js'
import { adminCreateCode, adminListCodes, adminSetActive, isAdmin, redeemCode } from './promo.js'
import {
  DISABLED_MESSAGE, adminActivity, adminAdjustCredits, adminDeleteUser, adminHealth, adminIncome, adminListDocuments,
  adminListUsers, adminSetBlocked, adminSupport, adminUserDetail, adminVoidDocument, logError
} from './admin.js'
import { allow } from './ratelimit.js'
import { dropboxImportUrl, fetchDropboxFile, safeImportName } from './cloud-import.js'
import { streamHelp } from './help.js'
import {
  userFromApiKey, listKeys, createKey, revokeKey,
  listWebhooks, createWebhook, updateWebhook, deleteWebhook, sendFromTemplate, testWebhook, listDeliveries, redeliverOne
} from './developer.js'
import { existsSync, readFileSync } from 'node:fs'
import { verifySvix, forwardInbound } from './inbound.js'
import { retryDueWebhooks } from './webhooks.js'
import { recordDeliveryEvent, lookupByHash } from './evidence.js'
import { recordEvent, cleanClientEvent, funnelReport, realVisitorsReport, ipHash } from './funnel.js'
import { SEO_PAGES, registerSeo } from '../seo/routes.js'
import { notFoundPage } from '../seo/layout.js'
import { calcEmailRequest } from './calc-email.js'
import { signedPdfEmailRequest } from './signed-pdf-email.js'

function projectRoot() {
  const here = dirname(fileURLToPath(import.meta.url))
  const candidates = [join(here, '..'), process.cwd(), here]
  return candidates.find(dir => existsSync(join(dir, 'index.html'))) || candidates[0]
}
const root = projectRoot()

// Accounts whose visits never count as real traffic: owner/admin emails, the smoke-test account, and FUNNEL_EXCLUDE_EMAILS.
export function internalEmails(config) {
  return [...new Set([...(config.adminEmails || []), 'borealsauce-t0vm8s@mail.grokbot.com', ...(config.funnelExcludeEmails || [])].map(e => String(e).toLowerCase()))]
}

function asyncRoute(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
}

// ASCII fallback plus an RFC 5987 filename* so a Hebrew document name survives the download.
export function contentDisposition(download, name, ext = 'pdf', keepSpaces = false) {
  const raw = String(name || 'document').replace(/[\r\n"]/g, '').trim() || 'document'
  const ascii = (keepSpaces ? raw.replace(/[^\x20-\x7E]/g, '_') : raw.replace(/[^\w.\-]+/g, '_')).slice(0, keepSpaces ? 180 : 80) || 'document'
  const star = encodeURIComponent(raw.slice(0, 180)).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase())
  const suffix = ext ? '.' + ext : ''
  return `${download ? 'attachment' : 'inline'}; filename="${ascii}${suffix}"; filename*=UTF-8''${star}${suffix}`
}

function pdf(res, file, download) {
  res.setHeader('Content-Type', 'application/pdf')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Content-Disposition', contentDisposition(download, file.name, 'pdf'))
  res.send(Buffer.from(file.bytes))
}

export async function createApp(env = process.env) {
  const config = loadConfig(env)
  const db = await openDatabase(config)
  const storage = createStorage(config)
  const mailbox = []
  const email = createEmail(config, mailbox)
  const sms = createSms(config, mailbox)
  const payments = createPayments(config)
  const ctx = { config, db, storage, email, sms, payments, mailbox }
  ctx.logError = (source, message) => logError(db, source, message)
  const app = express()
  app.disable('x-powered-by')
  app.locals.ctx = ctx
  app.use((req, res, next) => {
    res.setHeader('X-Frame-Options', 'SAMEORIGIN')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    next()
  })

  app.post('/api/billing/webhook', express.raw({ type: 'application/json', limit: '1mb' }), asyncRoute(async (req, res) => {
    if (config.stripeMode !== 'stripe') return res.status(404).json({ error: 'not_found', message: 'Stripe is not configured.' })
    const stripe = await payments.client()
    let event
    try {
      event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], config.stripeWebhookSecret)
    } catch {
      return res.status(400).json({ error: 'signature', message: 'Invalid Stripe signature.' })
    }
    const seen = await db.query(`insert into stripe_events (id) values ($1) on conflict do nothing returning id`, [event.id])
    if (!seen.rows[0]) return res.json({ received: true, duplicate: true })
    if (event.type === 'checkout.session.completed') {
      const full = await payments.retrieve(event.data.object.id)
      await grantCheckout(ctx, full)
    }
    res.json({ received: true })
  }))

  app.post('/api/inbound-email', express.raw({ type: '*/*', limit: '2mb' }), asyncRoute(async (req, res) => {
    if (!config.resendWebhookSecret) return res.status(404).json({ error: 'not_found', message: 'Inbound email is not configured.' })
    const raw = Buffer.isBuffer(req.body) ? req.body : Buffer.from('')
    if (!verifySvix(config.resendWebhookSecret, req.headers, raw)) return res.status(401).json({ error: 'signature', message: 'Invalid webhook signature.' })
    let event
    try { event = JSON.parse(raw.toString('utf8')) } catch { return res.status(400).json({ error: 'json', message: 'Invalid JSON.' }) }
    if (event?.type && event.type !== 'email.received') {
      try {
        return res.json({ received: true, ...(await recordDeliveryEvent(db, event, req.headers['svix-id'])) })
      } catch (e) {
        ctx.logError?.('email-events', String(e?.message || e).slice(0, 300))
        return res.status(500).json({ error: 'record_failed', message: 'Could not record the email event.' })
      }
    }
    try {
      res.json({ received: true, ...(await forwardInbound(config, event)) })
    } catch (e) {
      ctx.logError?.('inbound-email', String(e?.message || e).slice(0, 300))
      res.status(500).json({ error: 'forward_failed', message: 'Could not forward email.' })
    }
  }))

  // Funnel beacon (navigator.sendBeacon). Rows hold a random visitor id and a salted IP hash, never the raw IP or an email.
  app.post('/api/ev', express.text({ type: '*/*', limit: '4kb' }), asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    let body = null
    try { body = JSON.parse(typeof req.body === 'string' ? req.body : '') } catch {}
    const ev = cleanClientEvent(body, req.headers['user-agent'])
    const ip = clientIp(req, config) || String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim()
    if (ev) {
      ev.ipHash = ipHash(ip, config.jwtSecret)
      if (/(?:^|;\s*)eds_internal=1/.test(String(req.headers.cookie || ''))) ev.internal = true
    }
    await maybeDispatch()
    if (ev && await allow(db, 'ev:' + createHash('sha256').update(ip || 'unknown').digest('hex').slice(0, 16), { limit: 600, windowMs: 60 * 60 * 1000 })) await recordEvent(db, ev)
    res.status(204).end()
  }))

  app.use(express.json({ limit: '8mb' }))
  // The device cookie is only issued on API, auth and signing-link requests. Public HTML pages stay cookie-free
  // so the CDN can cache them (a Set-Cookie response is never edge-cached).
  const NO_COOKIE = { append() {} }
  app.use((req, res, next) => {
    const p = req.path || ''
    req.device = deviceFrom(req, p.startsWith('/api/') || p.startsWith('/auth/') || p.startsWith('/r/') || p.startsWith('/email/') ? res : NO_COOKIE, config)
    next()
  })

  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } })

  async function auth(req, res, next) {
    try {
      const header = req.headers.authorization || ''
      const token = header.startsWith('Bearer ') ? header.slice(7) : ''
      const user = await userFromAuth(ctx, token)
      if (!user) return res.status(401).json({ error: 'auth', message: 'Log in again.' })
      if (user.blocked_at) return res.status(403).json({ error: 'account_disabled', message: DISABLED_MESSAGE })
      req.user = user
      next()
    } catch (err) { next(err) }
  }

  app.get('/api/health', (req, res) => {
    res.json({ ok: true, auth: config.authMode, email: config.emailMode, sms: config.smsMode, stripe: config.stripeMode, storage: storage.mode })
  })

  app.get('/api/config', (req, res) => {
    const body = {
      authMode: config.authMode,
      stripeMode: config.stripeMode,
      smsMode: config.smsMode,
      smsEnabled: config.smsMode !== 'off',
      emailMode: config.emailMode,
      appUrl: config.appUrl,
      publishableKey: config.stripePublishableKey || '',
      helpChat: !!config.aiKey,
      prices: { doc1: 1, doc10: 5, doc50: 10, credits: { doc1: 1, doc10: 10, doc50: 50 } }
    }
    if (config.dropboxAppKey) body.dropboxAppKey = config.dropboxAppKey
    if (config.googlePickerClientId && config.googlePickerApiKey && config.googlePickerAppId) {
      body.googlePickerClientId = config.googlePickerClientId
      body.googlePickerApiKey = config.googlePickerApiKey
      body.googlePickerAppId = config.googlePickerAppId
    }
    res.json(body)
  })

  app.get('/api/dev/mailbox', (req, res) => {
    if (!config.devMailbox) return res.status(404).json({ error: 'not_found' })
    res.json(mailbox)
  })

  app.post('/api/auth/signup', asyncRoute(async (req, res) => {
    const user = await signup(ctx, { name: req.body.name, email: req.body.email, password: req.body.password, ip: req.device.ip, promo: req.body.promo, acceptTerms: req.body.acceptTerms === true })
    res.status(201).json({ ok: true, email: user.email, emailSent: user.emailSent !== false, promo: user.promo || null })
  }))

  app.post('/api/calc-email', asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    const out = await calcEmailRequest(ctx, req)
    res.status(out.status).json(out.body)
  }))

  app.post('/api/signed-pdf-email', asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    const out = await signedPdfEmailRequest(ctx, req)
    res.status(out.status).json(out.body)
  }))

  app.post('/api/auth/forgot', asyncRoute(async (req, res) => {
    if (!await allow(db, `forgot:${req.device.ip || 'unknown'}`, { limit: 6, windowMs: 60 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many reset requests. Try again in an hour.' })
    }
    res.json(await requestPasswordReset(ctx, req.body?.email))
  }))

  app.post('/api/auth/reset', asyncRoute(async (req, res) => {
    if (!await allow(db, `reset:${req.device.ip || 'unknown'}`, { limit: 10, windowMs: 60 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many attempts. Try again in an hour.' })
    }
    res.json(await resetPassword(ctx, req.body || {}))
  }))

  app.post('/api/auth/logout', asyncRoute(async (req, res) => {
    const header = req.headers.authorization || ''
    res.json(await logout(ctx, header.startsWith('Bearer ') ? header.slice(7) : ''))
  }))

  app.post('/api/auth/resend-email', asyncRoute(async (req, res) => {
    if (!await allow(db, `resend:${req.device.ip || 'unknown'}`, { limit: 5, windowMs: 60 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many requests. Try again in an hour.' })
    }
    res.json(await resendByEmail(ctx, req.body?.email))
  }))

  app.post('/api/auth/login', asyncRoute(async (req, res) => {
    if (!await allow(db, `login:${req.device.ip || 'unknown'}`, { limit: Number(process.env.LOGIN_PER_15M || 30), windowMs: 15 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many login attempts from this network. Wait 15 minutes and try again.' })
    }
    const out = await login(ctx, req.body)
    res.json(out)
  }))

  app.post('/api/2fa/setup', auth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.json(await startTwoFactor(ctx, req.user))
  }))
  app.post('/api/2fa/enable', auth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    const header = req.headers.authorization || ''
    res.json(await enableTwoFactor(ctx, req.user, req.body?.code, header.startsWith('Bearer ') ? header.slice(7) : ''))
  }))
  app.post('/api/2fa/disable', auth, asyncRoute(async (req, res) => {
    res.json(await disableTwoFactor(ctx, req.user, req.body || {}))
  }))

  app.post('/api/auth/resend', auth, asyncRoute(async (req, res) => {
    try {
      res.json(await resendVerification(ctx, req.user))
    } catch (err) {
      console.error('resend verification failed:', String(err?.message || err).slice(0, 300))
      res.status(503).json({ error: 'email', message: 'We couldn’t send the email right now. Try again in a few minutes.' })
    }
  }))

  async function welcomeByEmail(email) {
    if (!email) return
    try { const u = (await db.query('select * from profiles where email=$1', [String(email).toLowerCase()])).rows[0]; if (u) await welcomeNow(ctx, u) } catch { /* never block confirmation */ }
  }
  const unsubPage = ok => `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Unsubscribe</title><body style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:60px auto;padding:0 16px;color:#14213d"><h1 style="font-size:22px">${ok ? 'You’re unsubscribed' : 'That link didn’t work'}</h1><p style="color:#64748b">${ok ? 'You won’t get any more tips or offers from us. Account and signing emails (like signed copies) still arrive.' : 'The unsubscribe link is invalid or expired. Reply to any of our emails and we’ll take you off the list.'}</p><p><a href="/" style="color:#0f766e">Back to Easy Digital Signatures</a></p></body>`
  app.get('/email/unsubscribe', asyncRoute(async (req, res) => { res.setHeader('Cache-Control', 'no-store'); res.type('html').send(unsubPage((await welcomeUnsubscribe(ctx, req.query.t)).ok)) }))
  app.post('/email/unsubscribe', asyncRoute(async (req, res) => { const ok = (await welcomeUnsubscribe(ctx, req.query.t)).ok; res.status(ok ? 200 : 400).json({ ok }) }))

  app.get('/auth/verify', asyncRoute(async (req, res) => {
    const result = await verifyEmailToken(ctx, req.query.token)
    if (result.ok) {
      await welcomeByEmail(result.email)
      const q = new URLSearchParams({ verified: '1' })
      if (result.email) q.set('email', result.email)
      res.redirect('/auth/confirmed?' + q.toString())
    } else {
      res.redirect('/auth/confirmed?verified=0')
    }
  }))

  app.get('/auth/confirm', asyncRoute(async (req, res) => {
    const result = await confirmEmailLink(ctx, { tokenHash: req.query.token_hash, type: req.query.type })
    if (result.ok) {
      await welcomeByEmail(result.email)
      const q = new URLSearchParams({ verified: '1' })
      if (result.email) q.set('email', result.email)
      res.redirect('/auth/confirmed?' + q.toString())
    } else {
      res.redirect('/auth/confirmed?verified=0')
    }
  }))

  app.get('/auth/confirmed', (req, res) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow')
    res.setHeader('Cache-Control', 'no-store')
    res.type('html').send(confirmedPageHtml())
  })

  app.get('/api/me', auth, asyncRoute(async (req, res) => {
    if (req.user.welcome_enrolled_at && !req.user.welcome_step && req.user.email_verified_at) welcomeNow(ctx, req.user).catch(() => {})
    const state = await stateFor(ctx, req.user, req.device)
    res.json({ me: { ...state.me, isAdmin: isAdmin(config, req.user), internal: internalEmails(config).includes(String(req.user.email || '').toLowerCase()) }, usage: state.usage })
  }))
  app.patch('/api/me/favorites', auth, asyncRoute(async (req, res) => {
    res.json(await saveFavorites(ctx, req.user, req.body?.types))
  }))

  app.post('/api/promo/redeem', auth, asyncRoute(async (req, res) => {
    if (!await allow(db, `promo:${req.user.id}`, { limit: 10, windowMs: 60 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many promo code attempts. Try again in an hour.' })
    }
    const out = await redeemCode(db, req.user.id, req.body?.code)
    res.json({ ...out, message: `${out.code} applied: ${out.granted} free documents added to your account.` })
  }))

  async function adminOnly(req, res, next) {
    await auth(req, res, (err) => {
      if (err) return next(err)
      if (!isAdmin(config, req.user)) return res.status(403).json({ error: 'forbidden', message: 'This page is only for the site owner.' })
      next()
    })
  }

  app.get('/admin', (req, res) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow')
    res.setHeader('Cache-Control', 'no-store')
    res.sendFile(join(root, 'admin.html'))
  })

  app.get('/api/admin/promo', adminOnly, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.json({ codes: await adminListCodes(db) })
  }))

  app.post('/api/admin/promo', adminOnly, asyncRoute(async (req, res) => {
    res.status(201).json(await adminCreateCode(db, req.body || {}))
  }))

  app.get('/api/admin/users', adminOnly, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.json({ users: await adminListUsers(ctx) })
  }))

  app.post('/api/admin/users/:id/block', adminOnly, asyncRoute(async (req, res) => {
    res.json(await adminSetBlocked(ctx, req.params.id, req.body?.blocked !== false))
  }))

  app.delete('/api/admin/users/:id', adminOnly, asyncRoute(async (req, res) => {
    res.json(await adminDeleteUser(ctx, req.params.id))
  }))

  app.get('/api/admin/users/:id', adminOnly, asyncRoute(async (req, res) => {
    res.json(await adminUserDetail(ctx, req.params.id))
  }))

  app.post('/api/admin/users/:id/credits', adminOnly, asyncRoute(async (req, res) => {
    res.json(await adminAdjustCredits(ctx, req.params.id, req.body?.delta))
  }))

  app.get('/api/admin/income', adminOnly, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    try {
      res.json(await adminIncome(ctx))
    } catch (err) {
      await ctx.logError('admin.income', err.message)
      res.status(502).json({ error: 'stripe', message: 'Could not load income from Stripe: ' + String(err.message || err).slice(0, 200) })
    }
  }))

  app.get('/api/admin/documents', adminOnly, asyncRoute(async (req, res) => {
    res.json({ documents: await adminListDocuments(ctx, { q: req.query.q || '', status: req.query.status || '' }) })
  }))

  app.post('/api/admin/documents/:id/void', adminOnly, asyncRoute(async (req, res) => {
    res.json(await adminVoidDocument(ctx, req.params.id))
  }))

  app.post('/api/admin/documents/:id/resend', adminOnly, asyncRoute(async (req, res) => {
    const doc = (await db.query(`select owner_id from documents where id=$1`, [req.params.id])).rows[0]
    if (!doc) return res.status(404).json({ error: 'not_found', message: 'Document not found.' })
    const owner = (await db.query(`select * from profiles where id=$1`, [doc.owner_id])).rows[0]
    const out = await remind(ctx, owner, req.params.id, { force: true })
    res.json({ ...out, message: `Signing link sent again to ${out.reminded} recipient${out.reminded === 1 ? '' : 's'}.` })
  }))

  app.get('/api/admin/activity', adminOnly, asyncRoute(async (req, res) => {
    res.json(await adminActivity(ctx))
  }))

  app.get('/api/admin/support', adminOnly, asyncRoute(async (req, res) => {
    res.json({ messages: await adminSupport(ctx) })
  }))

  app.get('/api/admin/funnel', adminOnly, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    const excludeEmails = req.query.all === '1' ? [] : internalEmails(config)
    const report = await funnelReport(ctx, { days: req.query.days, excludeEmails })
    report.real = await realVisitorsReport(ctx, { days: req.query.days, excludeEmails: internalEmails(config), excludeIpHashes: config.funnelExcludeIpHashes })
    report.myIpExcluded = (await db.query(`select 1 from funnel_excluded_ips where ip_hash=$1`, [ipHash(req.device.ip, config.jwtSecret)])).rows.length > 0
    res.json(report)
  }))
  // Exclude (or stop excluding) the admin's current network from "Real visitors". Only the salted hash is stored.
  app.post('/api/admin/funnel/exclude-ip', adminOnly, asyncRoute(async (req, res) => {
    const h = ipHash(req.device.ip, config.jwtSecret)
    if (!h) return res.status(400).json({ error: 'ip', message: 'Could not read your IP address.' })
    if (req.body?.remove) await db.query(`delete from funnel_excluded_ips where ip_hash=$1`, [h])
    else await db.query(`insert into funnel_excluded_ips (ip_hash, label) values ($1,$2) on conflict (ip_hash) do nothing`, [h, String(req.body?.label || '').slice(0, 60) || null])
    res.json({ ok: true, excluded: !req.body?.remove })
  }))

  app.get('/api/admin/health', adminOnly, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.json(await adminHealth(ctx))
  }))

  app.patch('/api/admin/promo/:code', adminOnly, asyncRoute(async (req, res) => {
    res.json(await adminSetActive(db, req.params.code, req.body?.active))
  }))

  // Scheduled sends: dispatched by the daily cron, /api/cron/scheduled pings, and opportunistically on app and page activity.
  let lastDispatch = 0
  const maybeDispatch = async () => {
    if (Date.now() - lastDispatch < 60e3) return null
    lastDispatch = Date.now()
    try { await retryDueWebhooks(ctx).catch(() => {}); return await dispatchScheduled(ctx) } catch (err) { await ctx.logError?.('scheduled.dispatch', String(err.message || err)); return null }
  }
  const dispatchRoute = asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    const r = await maybeDispatch()
    res.json({ ok: true, ran: !!r, sent: r?.sent || 0 })
  })
  app.get('/api/cron/scheduled', dispatchRoute)
  app.post('/api/cron/scheduled', dispatchRoute)

  app.get('/api/state', auth, asyncRoute(async (req, res) => {
    await maybeDispatch()
    const state = await stateFor(ctx, req.user, req.device)
    res.json({ ...state, me: { ...state.me, isAdmin: isAdmin(config, req.user), internal: internalEmails(config).includes(String(req.user.email || '').toLowerCase()) } })
  }))

  app.put('/api/settings', auth, asyncRoute(async (req, res) => {
    res.json(await saveSettings(ctx, req.user, req.body || {}))
  }))
  app.post('/api/settings/logo', auth, upload.single('file'), asyncRoute(async (req, res) => {
    if (!req.file?.buffer) throw fail(400, 'logo', 'Choose a PNG, JPEG, or WebP image.')
    res.json(await saveLogo(ctx, req.user, req.file.buffer))
  }))
  app.delete('/api/settings/logo', auth, asyncRoute(async (req, res) => {
    res.json(await removeLogo(ctx, req.user))
  }))
  app.get('/api/developer/keys', auth, asyncRoute(async (req, res) => {
    res.json(await listKeys(ctx, req.user))
  }))
  app.post('/api/developer/keys', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await createKey(ctx, req.user, req.body?.name))
  }))
  app.delete('/api/developer/keys/:id', auth, asyncRoute(async (req, res) => {
    res.json(await revokeKey(ctx, req.user, req.params.id))
  }))
  app.get('/api/developer/embed', auth, asyncRoute(async (req, res) => {
    res.json(await getEmbedOrigins(ctx, req.user))
  }))
  app.put('/api/developer/embed', auth, asyncRoute(async (req, res) => {
    res.json(await saveEmbedOrigins(ctx, req.user, req.body || {}))
  }))

  app.get('/api/developer/webhooks', auth, asyncRoute(async (req, res) => {
    res.json(await listWebhooks(ctx, req.user))
  }))
  app.post('/api/developer/webhooks', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await createWebhook(ctx, req.user, req.body || {}))
  }))
  app.patch('/api/developer/webhooks/:id', auth, asyncRoute(async (req, res) => {
    res.json(await updateWebhook(ctx, req.user, req.params.id, req.body || {}))
  }))
  app.post('/api/developer/webhooks/:id/test', auth, asyncRoute(async (req, res) => {
    res.json(await testWebhook(ctx, req.user, req.params.id))
  }))
  app.get('/api/developer/webhooks/:id/deliveries', auth, asyncRoute(async (req, res) => {
    res.json(await listDeliveries(ctx, req.user, req.params.id))
  }))
  app.post('/api/developer/deliveries/:id/redeliver', auth, asyncRoute(async (req, res) => {
    res.json(await redeliverOne(ctx, req.user, req.params.id))
  }))
  app.delete('/api/developer/webhooks/:id', auth, asyncRoute(async (req, res) => {
    res.json(await deleteWebhook(ctx, req.user, req.params.id))
  }))
  async function apiAuth(req, res, next) {
    try {
      const header = req.headers.authorization || ''
      const token = header.startsWith('Bearer ') ? header.slice(7) : ''
      const user = await userFromApiKey(ctx, token)
      if (!user) return res.status(401).json({ error: 'auth', message: 'Invalid or revoked API key.' })
      if (user.blocked_at) return res.status(403).json({ error: 'account_disabled', message: DISABLED_MESSAGE })
      req.user = user
      req.device = { ...req.device, localId: req.device.localId || 'api', cookieId: req.device.cookieId || 'api', allowMissingDevice: true }
      next()
    } catch (err) { next(err) }
  }
  app.get('/api/v1/templates', apiAuth, asyncRoute(async (req, res) => {
    const state = await stateFor(ctx, req.user, req.device)
    res.json({ templates: state.templates.map(t => ({ id: t.id, name: t.name, roles: t.signers.map(s => ({ id: s.id, name: s.name, role: s.role })), fields: (t.fields || []).length })) })
  }))
  app.get('/api/v1/documents', apiAuth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.json(await apiListDocuments(ctx, req.user, req.query || {}))
  }))

  app.get('/api/v1/documents/:id', apiAuth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.json(await apiDocumentStatus(ctx, req.user, req.params.id))
  }))

  app.get('/api/v1/documents/:id/download', apiAuth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    if (!/^[0-9a-f-]{36}$/i.test(String(req.params.id || ''))) return res.status(404).json({ error: 'not_found', message: 'Document not found.' })
    pdf(res, await ownerFile(ctx, req.user, req.params.id, true), true)
  }))

  app.get('/api/v1/documents/:id/certificate', apiAuth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    if (!/^[0-9a-f-]{36}$/i.test(String(req.params.id || ''))) return res.status(404).json({ error: 'not_found', message: 'Document not found.' })
    pdf(res, await ownerCertificate(ctx, req.user, req.params.id), true)
  }))

  app.post('/api/v1/documents/:id/void', apiAuth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    if (!/^[0-9a-f-]{36}$/i.test(String(req.params.id || ''))) return res.status(404).json({ error: 'not_found', message: 'Document not found.' })
    const out = await voidDocument(ctx, req.user, req.params.id, req.body || {})
    res.json({ ok: true, notified: out.notified, document: await apiDocumentStatus(ctx, req.user, req.params.id) })
  }))

  app.post('/api/v1/documents/:id/remind', apiAuth, asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    if (!/^[0-9a-f-]{36}$/i.test(String(req.params.id || ''))) return res.status(404).json({ error: 'not_found', message: 'Document not found.' })
    const signerId = req.body?.signerId
    if (signerId) {
      if (!/^[0-9a-f-]{36}$/i.test(String(signerId))) throw fail(404, 'not_found', 'Recipient not found.')
      return res.json(await remindSigner(ctx, req.user, req.params.id, String(signerId)))
    }
    res.json(await remind(ctx, req.user, req.params.id))
  }))

  app.post('/api/v1/documents/send', apiAuth, asyncRoute(async (req, res) => {
    try {
      res.status(201).json(await sendFromTemplate(ctx, req.user, req.body || {}, req.device))
    } catch (err) {
      if (err.body && err.status) return res.status(err.status).json(err.body)
      throw err
    }
  }))
  app.get('/api/team', auth, asyncRoute(async (req, res) => {
    res.json(await teamState(ctx, req.user))
  }))
  app.post('/api/team', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await createTeam(ctx, req.user, req.body?.name))
  }))
  app.patch('/api/team', auth, asyncRoute(async (req, res) => {
    res.json(await renameTeam(ctx, req.user, req.body?.name))
  }))
  app.post('/api/team/credits', auth, asyncRoute(async (req, res) => {
    res.json(await transferCredits(ctx, req.user, req.body?.amount))
  }))
  app.post('/api/team/invites', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await inviteToTeam(ctx, req.user, req.body?.email, req.body?.role))
  }))
  app.delete('/api/team/invites/:id', auth, asyncRoute(async (req, res) => {
    res.json(await revokeInvite(ctx, req.user, req.params.id))
  }))
  app.post('/api/team/invites/accept', auth, asyncRoute(async (req, res) => {
    res.json(req.body?.token ? await acceptInvite(ctx, req.user, req.body.token) : await acceptPendingById(ctx, req.user, req.body?.id))
  }))
  app.post('/api/team/leave', auth, asyncRoute(async (req, res) => {
    res.json(await leaveTeam(ctx, req.user))
  }))
  app.delete('/api/team/members/:id', auth, asyncRoute(async (req, res) => {
    res.json(await removeMember(ctx, req.user, req.params.id))
  }))
  app.post('/api/documents/:id/share', auth, asyncRoute(async (req, res) => {
    res.json(await setTemplateShare(ctx, req.user, req.params.id, !!req.body?.share))
  }))
  app.get('/api/brand/:userId/logo', asyncRoute(async (req, res) => {
    const file = await brandLogo(ctx, req.params.userId)
    res.setHeader('Content-Type', file.type)
    res.setHeader('Cache-Control', 'public, max-age=86400')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.send(Buffer.from(file.bytes))
  }))

  app.post('/api/phone/start', auth, asyncRoute(async (req, res) => {
    res.json(await startPhone(ctx, req.user, req.body.phone))
  }))

  app.post('/api/phone/check', auth, asyncRoute(async (req, res) => {
    res.json(await checkPhone(ctx, req.user, req.body.phone, req.body.code))
    req.user = (await userFromAuth(ctx, (req.headers.authorization || '').slice(7))) || req.user
  }))

  app.post('/api/documents/blank', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await createBlank(ctx, req.user, req.body || {}))
  }))

  app.post('/api/documents/upload-url', auth, asyncRoute(async (req, res) => {
    res.json(await startDirectUpload(ctx, req.user, req.body || {}))
  }))

  app.post('/api/documents/upload-complete', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await finishDirectUpload(ctx, req.user, req.body || {}))
  }))

  // CORS fallback after the Dropbox Chooser. The file then goes through the same browser conversion + upload pipeline.
  app.post('/api/documents/import-fetch', auth, asyncRoute(async (req, res) => {
    if (!await allow(db, `import-fetch:${req.user.id}`, { limit: 30, windowMs: 60 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many cloud imports. Try again in a bit.' })
    }
    if (!dropboxImportUrl(req.body?.url)) throw fail(400, 'url', 'That Dropbox link isn’t valid.')
    const file = await fetchDropboxFile(req.body.url, {
      maxBytes: UPLOAD_MAX_MB * 1024 * 1024,
      name: req.body?.name
    })
    const filename = safeImportName(file.name)
    res.setHeader('Content-Type', file.type || 'application/octet-stream')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)
    res.send(file.bytes)
  }))

  app.post('/api/documents/upload', auth, upload.single('file'), asyncRoute(async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'file', message: 'Choose a file.' })
    res.status(201).json(await createUpload(ctx, req.user, {
      bytes: req.file.buffer,
      filename: req.file.originalname,
      name: req.body.name,
      template: req.body.template === 'true' || req.body.template === true
    }))
  }))

  app.put('/api/documents/:id', auth, asyncRoute(async (req, res) => {
    res.json(await saveDraft(ctx, req.user, req.params.id, req.body || {}))
  }))

  app.get('/api/template-library', auth, (req, res) => res.json({ templates: libraryList() }))
  app.post('/api/documents/from-library', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await createFromLibrary(ctx, req.user, req.body || {}))
  }))
  app.post('/api/documents/from-template', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await instantiateTemplate(ctx, req.user, req.body.templateId))
  }))

  app.post('/api/documents/:id/template', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await copyAsTemplate(ctx, req.user, req.params.id, req.body.name))
  }))

  app.delete('/api/documents/:id', auth, asyncRoute(async (req, res) => {
    res.json(await deleteDocument(ctx, req.user, req.params.id))
  }))
  app.post('/api/documents/:id/delete-content', auth, asyncRoute(async (req, res) => {
    res.json(await deleteDocumentContent(ctx, req.user, req.params.id, req.device))
  }))
  app.get('/api/documents/:id/evidence', auth, asyncRoute(async (req, res) => {
    const out = await documentEvidence(ctx, req.user, req.params.id)
    res.setHeader('Cache-Control', 'no-store')
    if (req.query.download === '1') res.setHeader('Content-Disposition', `attachment; filename="evidence-${out.document.id}.json"`)
    res.json(out)
  }))

  app.post('/api/documents/:id/send', auth, asyncRoute(async (req, res) => {
    const result = await sendDocument(ctx, req.user, req.params.id, req.device)
    if (!result.ok) return res.status(result.status || 400).json(result)
    res.json(result)
  }))

  app.patch('/api/documents/:id/organize', auth, asyncRoute(async (req, res) => {
    res.json(await organizeDocument(ctx, req.user, req.params.id, req.body || {}))
  }))

  app.post('/api/documents/:id/duplicate', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await duplicateDocument(ctx, req.user, req.params.id))
  }))

  app.patch('/api/documents/:id/expiry', auth, asyncRoute(async (req, res) => {
    res.json(await extendExpiry(ctx, req.user, req.params.id, req.body?.expiresDays))
  }))

  app.post('/api/documents/:id/void', auth, asyncRoute(async (req, res) => {
    res.json(await voidDocument(ctx, req.user, req.params.id, req.body || {}))
  }))

  app.post('/api/documents/:id/schedule', auth, asyncRoute(async (req, res) => {
    const result = await scheduleDocument(ctx, req.user, req.params.id, req.body?.at, req.device)
    if (!result.ok) return res.status(result.status || 400).json(result)
    res.json(result)
  }))

  app.delete('/api/documents/:id/schedule', auth, asyncRoute(async (req, res) => {
    res.json(await cancelSchedule(ctx, req.user, req.params.id))
  }))

  app.post('/api/documents/:id/send-now', auth, asyncRoute(async (req, res) => {
    const result = await sendScheduledNow(ctx, req.user, req.params.id)
    if (!result.ok) return res.status(result.status || 400).json(result)
    res.json(result)
  }))

  app.get('/api/documents/:id/certificate', auth, asyncRoute(async (req, res) => {
    pdf(res, await ownerCertificate(ctx, req.user, req.params.id), true)
  }))

  app.get('/api/sign/:token/certificate', asyncRoute(async (req, res) => {
    pdf(res, await signerCertificate(ctx, req.params.token), true)
  }))

  app.post('/api/documents/remind-all', auth, asyncRoute(async (req, res) => {
    res.json(await remindAll(ctx, req.user, { dryRun: !!req.body?.dryRun, ids: Array.isArray(req.body?.ids) ? req.body.ids : null }))
  }))

  app.patch('/api/documents/:id/reminders', auth, asyncRoute(async (req, res) => {
    res.json(await setDocReminders(ctx, req.user, req.params.id, req.body?.remindDays))
  }))

  const resendPage = (title, body) => `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title>
    <body style="font-family:Inter,system-ui,sans-serif;background:#0b1f3a;color:#14213d;margin:0;display:grid;place-items:center;min-height:100vh">
    <div style="background:#fff;padding:32px;border-radius:16px;max-width:440px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25)">
    <p style="letter-spacing:.12em;text-transform:uppercase;color:#0E6B62;font-size:12px;font-weight:700;margin:0 0 8px">Easy Digital Signatures</p>${body}</div></body>`

  app.get('/r/:token', (req, res) => {
    res.setHeader('X-Robots-Tag', 'noindex')
    res.type('html').send(resendPage('Resend signing link', `<h1 style="font-size:22px">Resend the signing link?</h1><p style="color:#64748b">We’ll email everyone who hasn’t signed yet. This doesn’t use any credits.</p>
      <form method="post"><button style="background:#0E6B62;color:#fff;border:0;border-radius:10px;padding:12px 20px;font:inherit;font-weight:700;cursor:pointer">Resend now</button></form>`))
  })

  app.post('/r/:token', asyncRoute(async (req, res) => {
    const out = await resendFromLink(ctx, req.params.token)
    res.type('html').send(resendPage(out.ok ? 'Sent' : 'Not sent', `<h1 style="font-size:22px">${out.ok ? 'Done' : 'Not sent'}</h1><p style="color:#64748b">${escapeHtml(out.message)}</p><p><a href="/#/app" style="color:#0E6B62;font-weight:700">Open dashboard</a></p>`))
  }))

  app.post('/api/documents/:id/remind', auth, asyncRoute(async (req, res) => {
    res.json(await remind(ctx, req.user, req.params.id))
  }))

  app.post('/api/documents/:id/signers/:signerId/remind', auth, asyncRoute(async (req, res) => {
    res.json(await remindSigner(ctx, req.user, req.params.id, req.params.signerId))
  }))

  app.post('/api/documents/:id/signers/:signerId/resend-copy', auth, asyncRoute(async (req, res) => {
    res.json(await resendCompletedCopy(ctx, req.user, req.params.id, req.params.signerId))
  }))

  app.patch('/api/documents/:id/signers/:signerId', auth, asyncRoute(async (req, res) => {
    res.json(await correctSigner(ctx, req.user, req.params.id, req.params.signerId, req.body || {}, deviceFrom(req, res, ctx.config)))
  }))

  app.post('/api/documents/:id/comment', auth, asyncRoute(async (req, res) => {
    await commentAs(ctx, { docId: req.params.id, who: req.user.full_name, text: req.body.text, ip: req.device.ip, ua: req.device.ua })
    res.json({ ok: true })
  }))

  app.get('/api/documents/:id/file', auth, asyncRoute(async (req, res) => {
    pdf(res, await ownerFile(ctx, req.user, req.params.id, false), false)
  }))

  app.get('/api/documents/:id/download', auth, asyncRoute(async (req, res) => {
    pdf(res, await ownerFile(ctx, req.user, req.params.id, true), true)
  }))

  app.get('/api/documents/:id/attachments/:fieldId', auth, asyncRoute(async (req, res) => {
    const out = await ownerAttachment(ctx, req.user, req.params.id, req.params.fieldId)
    res.setHeader('Content-Type', out.mime)
    res.setHeader('Content-Disposition', contentDisposition(true, out.name, '', true))
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', 'private, no-store')
    res.end(out.bytes)
  }))

  app.post('/api/sign/:token/attachments/:fieldId', express.raw({ type: () => true, limit: '4200kb' }), asyncRoute(async (req, res) => {
    res.json(await uploadSignerAttachment(ctx, req.params.token, req.params.fieldId, req.body, req.get('x-filename'), deviceFrom(req, res, ctx.config)))
  }))

  app.post('/api/sign/:token/reassign', asyncRoute(async (req, res) => {
    res.json(await reassignSigner(ctx, req.params.token, req.body || {}, deviceFrom(req, res, ctx.config)))
  }))

  app.post('/api/links', auth, asyncRoute(async (req, res) => {
    res.status(201).json(await createLink(ctx, req.user, req.body.templateId))
  }))

  app.patch('/api/links/:id', auth, asyncRoute(async (req, res) => {
    res.json(await setLinkActive(ctx, req.user, req.params.id, req.body.active))
  }))

  app.post('/api/links/:id/start', asyncRoute(async (req, res) => {
    res.json(await publicStart(ctx, req.params.id, req.body || {}, req.device))
  }))

  app.post('/api/bulk', auth, asyncRoute(async (req, res) => {
    const result = await bulkSend(ctx, req.user, req.body || {}, req.device)
    if (!result.ok) return res.status(result.status || 400).json(result)
    res.json(result)
  }))

  app.get('/api/sign/:token', asyncRoute(async (req, res) => {
    res.json(await signSession(ctx, req.params.token, req.device, { markView: true }))
  }))

  app.put('/api/sign/:token/fields', asyncRoute(async (req, res) => {
    res.json(await saveSignFields(ctx, req.params.token, req.body || {}, req.device))
  }))

  app.post('/api/sign/:token/finish', asyncRoute(async (req, res) => {
    res.json(await finishSign(ctx, req.params.token, req.body || {}, req.device))
  }))

  app.post('/api/sign/:token/decline', asyncRoute(async (req, res) => {
    res.json(await declineSign(ctx, req.params.token, req.body.reason, req.device))
  }))

  app.post('/api/sign/:token/comment', asyncRoute(async (req, res) => {
    const session = await signSession(ctx, req.params.token, req.device, { markView: false })
    if (!session.document) throw fail(409, 'status', 'This document is not open.')
    await commentAs(ctx, {
      docId: session.document.id,
      who: session.me?.name || 'Signer',
      text: req.body.text,
      signerId: session.me?.id,
      ip: req.device.ip,
      ua: req.device.ua
    })
    res.json({ ok: true })
  }))

  app.get('/api/sign/:token/file', asyncRoute(async (req, res) => {
    pdf(res, await signerFile(ctx, req.params.token, false), false)
  }))

  app.get('/api/sign/:token/download', asyncRoute(async (req, res) => {
    pdf(res, await signerFile(ctx, req.params.token, true), true)
  }))

  app.post('/api/billing/checkout', auth, asyncRoute(async (req, res) => {
    const kind = req.body.kind
    if (!PACKS[kind]) return res.status(400).json({ error: 'kind', message: 'Choose 1, 10, or 50 documents.' })
    if (req.body.documentId) {
      const owned = await db.query(`select id, status from documents where id=$1 and owner_id=$2`, [req.body.documentId, req.user.id])
      if (!owned.rows[0]) return res.status(404).json({ error: 'not_found', message: 'Document not found.' })
      if (owned.rows[0].status !== 'draft') return res.status(409).json({ error: 'status', message: 'That document has already been sent.' })
    }
    let customerId = req.user.stripe_customer_id
    if (payments.mode === 'stripe' && !customerId) {
      customerId = await payments.createCustomer({ email: req.user.email, name: req.user.full_name, userId: req.user.id })
      await db.query(`update profiles set stripe_customer_id=$2 where id=$1`, [req.user.id, customerId])
    }
    const session = await payments.checkout({
      userId: req.user.id,
      email: req.user.email,
      name: req.user.full_name,
      customerId,
      kind,
      documentId: req.body.documentId || ''
    })
    await recordEvent(db, { name: 'checkout_started', userId: req.user.id, path: '/api/billing/checkout', meta: { pack: kind } })
    res.json({ url: session.url, id: session.id })
  }))

  app.post('/api/billing/confirm', auth, asyncRoute(async (req, res) => {
    const session = await payments.retrieve(req.body.sessionId)
    if (!session) return res.status(404).json({ error: 'not_found', message: 'Checkout session not found.' })
    if ((session.metadata || {}).userId !== req.user.id) return res.status(403).json({ error: 'auth', message: 'That payment belongs to another account.' })
    const result = await grantCheckout(ctx, session)
    if (!result.ok) return res.status(result.status || 400).json(result)
    res.json(result)
  }))

  app.post('/api/billing/dev/complete', asyncRoute(async (req, res) => {
    if (payments.mode !== 'dev') return res.status(404).json({ error: 'not_found' })
    const session = await payments.markPaid(req.body.sessionId, { cardFingerprint: req.body.cardFingerprint })
    if (!session) return res.status(404).json({ error: 'not_found', message: 'Checkout session not found.' })
    res.json(await grantCheckout(ctx, session))
  }))

  app.post('/api/billing/portal', auth, asyncRoute(async (req, res) => {
    if (payments.mode !== 'stripe' || !req.user.stripe_customer_id) {
      return res.status(400).json({ error: 'stripe', message: 'Receipts are available after your first purchase.' })
    }
    res.json({ url: await payments.portal({ customerId: req.user.stripe_customer_id }) })
  }))

  const cron = asyncRoute(async (req, res) => {
    const expected = config.cronSecret || (config.prod ? '' : 'dev-cron')
    if (!expected || req.headers.authorization !== `Bearer ${expected}`) {
      return res.status(401).json({ error: 'auth', message: 'Cron secret required.' })
    }
    res.json(await runMaintenance(ctx))
  })
  app.get('/api/cron/reminders', cron)
  app.post('/api/cron/reminders', cron)

  // Public hash check for /verify. The file is hashed in the browser; only the 64-hex SHA-256 is sent.
  // The answer is limited to match / no match, the completion date, and the number of signers.
  app.post('/api/verify', asyncRoute(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    if (!await allow(db, `verify:${req.device.ip || 'unknown'}`, { limit: 60, windowMs: 60 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many checks from this network. Try again in an hour.' })
    }
    const out = await lookupByHash(db.query.bind(db), req.body?.sha256)
    if (!out.valid) return res.status(400).json({ error: 'sha256', message: 'Send a 64-character SHA-256 hex value.' })
    res.json(out.match ? { match: true, completed: out.completed, signers: out.signers } : { match: false })
  }))

  app.get('/verify/:id', asyncRoute(async (req, res) => {
    const id = String(req.params.id || '')
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
    const rec = isUuid ? await verificationRecord(ctx, id) : null
    if (!rec) {
      return res.status(404).type('html').send(notFoundPage({
        path: '/verify', h1: 'We couldn’t find that document',
        lede: 'No completed document matches this verification link.',
        body: '<p>Check that you copied the whole link from the certificate page of the signed PDF. Verification links only work for documents that every signer has finished signing.</p><p>If you think this is a mistake, <a href="/contact">contact us</a> and include the document ID from the certificate.</p>'
      }))
    }
    const row = (label, value) => `<p><b>${label}</b><br><span style="font-family:ui-monospace,monospace;word-break:break-all">${value || '—'}</span></p>`
    res.type('html').send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>Verify document</title>
      <body style="font-family:Inter,system-ui,sans-serif;background:#eef3f8;color:#14213d;margin:0">
      <main style="max-width:720px;margin:40px auto;background:#fff;padding:28px;border-radius:16px">
      <p style="letter-spacing:.08em;text-transform:uppercase;color:#0f766e;font-size:12px">Easy Digital Signatures</p>
      <h1>Document fingerprint</h1>
      <p>${escapeHtml(rec.name)}</p>
      <p>Completed ${escapeHtml(rec.completed || '')}. Compare these values with the certificate page. If someone edits the file, the complete-file SHA-256 will no longer match.</p>
      ${row('Original document SHA-256', rec.originalSha256)}
      ${row('Signed content SHA-256', rec.contentSha256)}
      ${row('Complete file SHA-256', rec.finalSha256)}
      </main></body>`)
  }))

  app.get('/dev/checkout', (req, res) => {
    if (payments.mode !== 'dev') return res.status(404).send('Not found')
    const id = String(req.query.session || '')
    res.type('html').send(`<!doctype html><meta charset="utf-8"><title>Test checkout</title>
      <body style="font-family:Inter,system-ui,sans-serif;background:#0f172a;color:#e2e8f0;display:grid;place-items:center;min-height:100vh">
      <form id="f" style="background:#111827;padding:28px;border-radius:16px;max-width:420px">
        <p style="color:#5eead4;font-size:12px;letter-spacing:.08em">LOCAL TEST MODE</p>
        <h1>Simulate card payment</h1>
        <p>No charge is made. Apple Pay and Google Pay appear on the real Stripe Checkout page once test keys are configured.</p>
        <button style="background:#0f766e;color:#fff;border:0;border-radius:8px;padding:12px 16px;font-weight:700">Pay with test card</button>
      </form>
      <script>
        document.getElementById('f').onsubmit = async (e) => {
          e.preventDefault()
          const r = await fetch('/api/billing/dev/complete', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ sessionId: ${JSON.stringify(id)} }) })
          if (!r.ok) return alert('Payment could not be completed')
          location.href = '/?checkout=success&session_id=' + encodeURIComponent(${JSON.stringify(id)}) + '#/app'
        }
      </script></body>`)
  })

  app.post('/api/contact', asyncRoute(async (req, res) => {
    if (req.body?.company_url) return res.json({ ok: true })
    const name = String(req.body?.name || '').trim().slice(0, 120)
    const email = String(req.body?.email || '').trim().toLowerCase()
    const message = String(req.body?.message || '').trim().slice(0, 5000)
    const documentId = String(req.body?.documentId || '').trim().slice(0, 80)
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 4) {
      return res.status(400).json({ error: 'invalid', message: 'Enter your name, email, and a message.' })
    }
    const ok = await allow(db, `contact:${req.device.ip || 'unknown'}`, { limit: 5, windowMs: 60 * 60 * 1000 })
    if (!ok) return res.status(429).json({ error: 'rate_limit', message: 'Too many messages from this network. Try again in an hour.' })
    await db.query(`insert into support_messages (kind, name, email, document_id, message, ip) values ('contact',$1,$2,$3,$4,$5)`, [name, email, documentId || null, message, req.device.ip || null])
      .catch(err => ctx.logError('support.store', err.message))
    const to = config.supportTo || 'support@localhost'
    const brand = { company: 'Easy Digital Signatures', color: '#0E6B62' }
    await ctx.email.send({
      to,
      replyTo: email,
      subject: `Help request from ${name}`,
      text: `${name} <${email}>\nDocument: ${documentId || '—'}\n\n${message}`,
      html: htmlEmail({
        title: 'New help request',
        intro: `<b>${escapeHtml(name)}</b> &lt;${escapeHtml(email)}&gt;<br>Document: ${escapeHtml(documentId || '—')}<br><br>${escapeHtml(message).replace(/\n/g, '<br>')}`,
        brand
      })
    })
    await ctx.email.send({
      to: email,
      subject: 'We received your message',
      text: `Hi ${name}, we received your note and will reply to this email address.`,
      html: htmlEmail({
        title: 'We received your message',
        intro: `Hi ${escapeHtml(name)}, thanks for writing. We’ll reply to ${escapeHtml(email)}.`,
        brand
      })
    })
    res.json({ ok: true })
  }))

  app.post('/api/help/chat', asyncRoute(async (req, res) => {
    if (!config.aiKey) return res.status(404).json({ error: 'disabled', message: 'Help chat is not configured.' })
    const ip = req.device.ip || 'unknown'
    if (!await allow(db, `chatm:${ip}`, { limit: 8, windowMs: 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many questions. Use Contact support if you’re stuck.' })
    }
    if (!await allow(db, `chat:${ip}`, { limit: 30, windowMs: 60 * 60 * 1000 })) {
      return res.status(429).json({ error: 'rate_limit', message: 'Too many questions. Use Contact support if you’re stuck.' })
    }
    const list = Array.isArray(req.body?.messages) ? req.body.messages : []
    const last = list[list.length - 1]
    if (last && last.role === 'user' && typeof last.content === 'string' && last.content.trim()) {
      await db.query(`insert into support_messages (kind, message, ip) values ('chat',$1,$2)`, [last.content.trim().slice(0, 2000), ip])
        .catch(err => ctx.logError('support.store', err.message))
    }
    await streamHelp(ctx, req.body?.messages, res)
  }))

  registerSeo(app, { root, config })
  // Embedded signing: the signing page, framable only by the sites the document owner listed.
  let indexHtml = null
  app.get('/embed/sign/:token', asyncRoute(async (req, res) => {
    const origins = await embedOriginsForToken(ctx, String(req.params.token || ''))
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Robots-Tag', 'noindex')
    if (!origins) return res.status(404).type('html').send(notFoundPage({ path: '/embed/sign', h1: 'This signing link is not valid', lede: 'Ask the sender for a new link.', body: '' }))
    if (origins.length) res.removeHeader('X-Frame-Options')
    res.setHeader('Content-Security-Policy', "frame-ancestors 'self'" + (origins.length ? ' ' + origins.join(' ') : ''))
    if (!indexHtml) indexHtml = readFileSync(join(root, 'index.html'), 'utf8')
    const meta = '<meta name="eds-embed-origins" content="' + origins.join(' ').replace(/[^\w:/.\- ]/g, '') + '">'
    res.type('html').send(indexHtml.replace('</head>', meta + '</head>'))
  }))

  app.get('/', (req, res) => res.sendFile(join(root, 'index.html')))
  for (const page of ['/contact', '/signup', '/login', '/pricing', '/app']) {
    app.get(page, (req, res) => res.sendFile(join(root, 'index.html')))
  }
  // Edge-cache app code per deployment (Vercel purges on deploy); browsers always revalidate.
  const STATIC_CACHE = { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400, must-revalidate' } }
  app.get('/app.js', (req, res) => res.sendFile(join(root, 'app.js'), STATIC_CACHE))
  app.get('/app.css', (req, res) => res.sendFile(join(root, 'app.css'), STATIC_CACHE))
  app.get('/home.css', (req, res) => res.sendFile(join(root, 'home.css'), STATIC_CACHE))
  app.get('/help.css', (req, res) => res.sendFile(join(root, 'help.css'), STATIC_CACHE))
  app.get('/help.js', (req, res) => res.sendFile(join(root, 'help.js'), STATIC_CACHE))
  app.get('/marketing.js', (req, res) => res.sendFile(join(root, 'marketing.js'), STATIC_CACHE))
  app.use('/shared', express.static(join(root, 'shared'), { maxAge: 0, setHeaders: res => res.setHeader('Cache-Control', STATIC_CACHE.headers['Cache-Control']) }))
  app.get('/layouts', (req, res) => res.sendFile(join(root, 'layouts', 'index.html')))
  app.get('/layouts/:id', (req, res, next) => {
    if (!['a', 'b', 'c'].includes(req.params.id)) return next()
    res.sendFile(join(root, 'layouts', req.params.id + '.html'))
  })
  app.use('/layouts', express.static(join(root, 'layouts')))

  // Friendly 404 for unknown pages: suggest the closest pages by shared words in the URL.
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/') || !req.accepts('html')) return next()
    const words = req.path.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 2)
    const score = p => p.path.toLowerCase().split(/[^a-z0-9]+/).filter(w => words.includes(w)).length
    const pages = SEO_PAGES.filter(p => !p.robots && p.path !== '/')
    const best = pages.map(p => [score(p), p]).filter(([n]) => n > 0).sort((a, b) => b[0] - a[0]).slice(0, 5).map(([, p]) => p)
    const li = list => '<ul>' + list.map(p => '<li><a href="' + escapeHtml(p.path) + '">' + escapeHtml(p.crumb || p.h1) + '</a></li>').join('') + '</ul>'
    const popular = ['/sign-pdf-online', '/free-tools', '/compare', '/e-signature-pricing', '/blog', '/faq', '/real-estate-agents'].map(x => pages.find(p => p.path === x)).filter(Boolean)
    res.status(404).type('html').send(notFoundPage({
      path: req.path.slice(0, 200), h1: 'Page not found',
      lede: 'That address doesn’t match a page on this site.',
      body: '<h2>Search help and blog</h2><form id="site-search" role="search"><label for="site-search-q">Search help and blog</label><input id="site-search-q" type="search" placeholder="Try lease, pricing, or sign a PDF" autocomplete="off"><div id="site-search-out" aria-live="polite"></div></form><script defer src="/site-search.js"></script>' + (best.length ? '<h2>Were you looking for</h2>' + li(best) : '') + '<h2>Helpful links</h2>' + li(popular) + '<p>Or <a href="/#/signup" data-cta="404-signup">send a document for signature</a>: your first one is free.</p>'
    }))
  })

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'too_large', message: 'Files must be 25 MB or smaller.' })
    const status = err.status || 500
    if (status >= 500) {
      console.error(err)
      ctx.logError(`${req.method} ${req.path}`.slice(0, 60), err.message || String(err))
    }
    res.status(status).json({
      error: err.code || 'server',
      message: err.publicMessage || (status >= 500 ? 'Something went wrong.' : err.message)
    })
  })

  return {
    app,
    config,
    db,
    mailbox,
    async close() { await db.close() }
  }
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
}
