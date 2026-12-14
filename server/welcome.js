// Welcome series for new signups: 1) right after email confirmation, how to send the free document;
// 2) ~day 2, a reminder if nothing has been sent; 3) ~day 5, a pack offer if nothing has been bought.
// Only accounts created after this shipped are enrolled (profiles.welcome_enrolled_at is set in createProfile).
// Every email has a one-click unsubscribe link (also as List-Unsubscribe headers).
// Email 3 is promotional: it only goes out when MAIL_POSTAL_ADDRESS is set (CAN-SPAM needs a postal address).
import { htmlEmail } from './providers.js'
import { signJwt, readJwt } from './crypto.js'

const BRAND = { company: 'Easy Digital Signatures', color: '#0f766e' }
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

export function unsubToken(ctx, userId) {
  return signJwt({ uid: userId, purpose: 'welcome-unsub' }, ctx.config.jwtSecret, 400 * 864e5)
}
export async function unsubscribe(ctx, token) {
  const p = readJwt(String(token || ''), ctx.config.jwtSecret)
  if (!p || p.purpose !== 'welcome-unsub' || !p.uid) return { ok: false }
  await ctx.db.query('update profiles set welcome_unsub_at=coalesce(welcome_unsub_at, now()) where id=$1', [p.uid])
  return { ok: true }
}

function postal() { return String(process.env.MAIL_POSTAL_ADDRESS || '').trim() }

export function welcomeEmail(ctx, user, step) {
  const app = ctx.config.appUrl
  const first = esc(String(user.full_name || '').split(' ')[0] || 'there')
  const unsub = app + '/email/unsubscribe?t=' + encodeURIComponent(unsubToken(ctx, user.id))
  const foot = 'You’re getting this because you created an Easy Digital Signatures account. <a href="' + unsub + '" style="color:#64748b">Unsubscribe from these tips</a>.' + (postal() ? '<br>Boreal MT LLC · ' + esc(postal()) : '')
  const E = {
    1: {
      subject: 'Send your free document in 2 minutes',
      preheader: 'Upload a PDF, place fields, send a link. Your first one is on us.',
      title: 'Your free document is ready',
      intro: 'Hi ' + first + ', your account is confirmed and your first document is free. Here’s how to send it:<ol style="padding-left:18px;margin:12px 0"><li>Upload a PDF (Word files and photos work too).</li><li>Add each signer’s name and email.</li><li>Drag signature, initials, and date fields onto the page.</li><li>Click Send. Signers get a secure link and sign on any device, no account needed.</li></ol>When everyone signs, you both get the signed PDF and an audit certificate.',
      button: 'Send your free document', href: app + '/#/new'
    },
    2: {
      subject: 'Your free document is still waiting',
      preheader: 'One upload and a link. Signers don’t need an account.',
      title: 'Still need something signed?',
      intro: 'Hi ' + first + ', you haven’t sent your free document yet. It takes about two minutes: upload the PDF, place the fields, and send the link.<br><br>Just need to sign something yourself? The <a href="' + app + '/sign-pdf-online">free PDF signer</a> works in your browser, and nothing is uploaded.',
      button: 'Send it now', href: app + '/#/new'
    },
    3: {
      subject: 'Keep sending from 20¢ a document',
      preheader: 'No subscription. 10 for $5 or 50 for $10.',
      title: 'Pay per document, not per month',
      intro: 'Hi ' + first + ', when you need more than your free document, you buy credits only when you send:<ul style="padding-left:18px;margin:12px 0"><li><b>$1</b> for 1 document</li><li><b>$5</b> for 10 (50¢ each)</li><li><b>$10</b> for 50 (20¢ each), the best value</li></ul>One credit covers one document no matter how many people sign it. No subscription and nothing to cancel.' + (user.free_claimed_at ? '' : '<br><br>Your free document is still available too.'),
      button: 'See the packs', href: app + '/#/pricing'
    }
  }[step]
  const unsubHeaders = { 'List-Unsubscribe': '<' + unsub + '>', 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
  return {
    to: user.email, subject: E.subject, headers: unsubHeaders,
    text: E.title + '\n\n' + E.intro.replace(/<li>/g, '\n- ').replace(/<br>/g, '\n').replace(/<[^>]+>/g, '') + '\n\n' + E.button + ': ' + E.href + '\n\nUnsubscribe: ' + unsub,
    html: htmlEmail({ title: E.title, intro: E.intro, button: E.button, href: E.href, note: foot, brand: BRAND, preheader: E.preheader })
  }
}

async function send(ctx, user, step) {
  await ctx.email.send(welcomeEmail(ctx, user, step))
  await ctx.db.query('update profiles set welcome_step=$2, welcome_last_at=now() where id=$1', [user.id, step])
}
const eligible = u => u && u.welcome_enrolled_at && !u.welcome_unsub_at && !u.blocked_at && u.email_verified_at

// Email 1, as soon as the account is confirmed. Safe to call repeatedly.
export async function welcomeNow(ctx, userOrId) {
  try {
    const user = typeof userOrId === 'object' ? userOrId : (await ctx.db.query('select * from profiles where id=$1', [userOrId])).rows[0]
    if (!eligible(user) || (user.welcome_step || 0) > 0) return false
    const claimed = await ctx.db.query('update profiles set welcome_step=1, welcome_last_at=now() where id=$1 and welcome_step=0 returning id', [user.id])
    if (!claimed.rows[0]) return false
    try { await ctx.email.send(welcomeEmail(ctx, user, 1)) } catch (err) {
      await ctx.db.query('update profiles set welcome_step=0 where id=$1', [user.id]); throw err
    }
    return true
  } catch (err) { await ctx.logError?.('email.welcome', String(err?.message || err)); return false }
}

// Emails 2 and 3, from the daily cron.
export async function welcomeCron(ctx) {
  let sent = 0
  const users = (await ctx.db.query(
    "select * from profiles where welcome_enrolled_at is not null and welcome_unsub_at is null and blocked_at is null and email_verified_at is not null and welcome_step between 0 and 2 and created_at > now() - interval '30 days' limit 500")).rows
  for (const u of users) {
    try {
      if ((u.welcome_step || 0) === 0) { if (await welcomeNow(ctx, u)) sent++; continue }
      const lastOk = !u.welcome_last_at || new Date(u.welcome_last_at) < Date.now() - 20 * 36e5
      if (!lastOk) continue
      const age = (Date.now() - new Date(u.created_at)) / 864e5
      if (u.welcome_step === 1 && age >= 1.9) {
        const sentDoc = (await ctx.db.query('select 1 from documents where owner_id=$1 and sent_at is not null limit 1', [u.id])).rows.length
        if (sentDoc) await ctx.db.query('update profiles set welcome_step=2 where id=$1', [u.id])
        else { await send(ctx, u, 2); sent++ }
      } else if (u.welcome_step === 2 && age >= 4.9) {
        const paid = (await ctx.db.query('select 1 from payments where user_id=$1 limit 1', [u.id])).rows.length
        if (paid) await ctx.db.query('update profiles set welcome_step=3 where id=$1', [u.id])
        else if (postal()) { await send(ctx, u, 3); sent++ }
      }
    } catch (err) { await ctx.logError?.('email.welcome', String(err?.message || err)) }
  }
  return sent
}
