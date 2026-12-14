import crypto from 'node:crypto'

const EVENTS = ['document.signed', 'document.declined', 'document.expired', 'document.voided']
// Retry schedule after a failed delivery (attempt 1 is immediate). Retries run from the maintenance job.
export const RETRY_DELAYS_MIN = [5, 30, 120, 720, 1440]
const MAX_ATTEMPTS = RETRY_DELAYS_MIN.length + 1

export function signBody(secret, body, ts) {
  const legacy = 'sha256=' + crypto.createHmac('sha256', secret).update(body).digest('hex')
  const v2 = 't=' + ts + ',v1=' + crypto.createHmac('sha256', secret).update(ts + '.' + body).digest('hex')
  return { legacy, v2 }
}

// Receivers can call this to check a delivery and reject replays older than toleranceSec.
export function verifySignature(secret, body, header, { toleranceSec = 300, now = Date.now() } = {}) {
  const m = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(String(header || ''))
  if (!m) return false
  if (Math.abs(now / 1000 - Number(m[1])) > toleranceSec) return false
  const want = crypto.createHmac('sha256', secret).update(m[1] + '.' + body).digest('hex')
  return crypto.timingSafeEqual(Buffer.from(want), Buffer.from(m[2]))
}

async function attempt(ctx, hook, delivery) {
  const ts = Math.floor(Date.now() / 1000)
  const sig = signBody(hook.secret, delivery.body, ts)
  let status = 0, error = null
  try {
    const ac = new AbortController()
    const t = setTimeout(() => ac.abort(), 5000)
    const res = await fetch(hook.url, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        'content-type': 'application/json', 'user-agent': 'EasyDigitalSignatures-Webhooks/1.0',
        'x-eds-event': delivery.event, 'x-eds-delivery': delivery.id, 'x-eds-timestamp': String(ts),
        'x-eds-signature': sig.legacy, 'x-eds-signature-v2': sig.v2
      },
      body: delivery.body,
      signal: ac.signal
    })
    clearTimeout(t)
    status = res.status
    if (!res.ok) error = 'HTTP ' + res.status
  } catch (err) {
    error = String(err.message || err).slice(0, 200)
  }
  const attempts = (delivery.attempts || 0) + 1
  const ok = !error
  const giveUp = !ok && attempts >= MAX_ATTEMPTS
  const next = ok || giveUp ? null : new Date(Date.now() + RETRY_DELAYS_MIN[attempts - 1] * 60000).toISOString()
  await ctx.db.query(
    'update webhook_deliveries set attempts=$2, status=$3, last_status=$4, last_error=$5, next_at=$6, last_attempt_at=now(), delivered_at=case when $3 = \'delivered\' then now() else delivered_at end where id=$1',
    [delivery.id, attempts, ok ? 'delivered' : giveUp ? 'failed' : 'pending', status || null, error, next]
  )
  await ctx.db.query('update webhooks set last_status=$2, last_error=$3, last_sent_at=now() where id=$1', [hook.id, status || null, error])
  return { ok, status: status || null, error, attempts, nextAt: next }
}

async function deliver(ctx, hook, event, payload) {
  const body = JSON.stringify({ event, created: new Date().toISOString(), data: payload })
  const row = (await ctx.db.query(
    'insert into webhook_deliveries (webhook_id, user_id, event, body, status) values ($1,$2,$3,$4,\'pending\') returning *',
    [hook.id, hook.user_id, event, body]
  )).rows[0]
  return { id: row.id, ...(await attempt(ctx, hook, row)) }
}

export async function fireWebhooks(ctx, userId, event, payload) {
  if (!EVENTS.includes(event) || !userId) return
  let hooks
  try {
    hooks = (await ctx.db.query('select * from webhooks where user_id=$1 and active=true and $2 = any(events)', [userId, event])).rows
  } catch { return }
  for (const hook of hooks) {
    try { await deliver(ctx, hook, event, payload) } catch (err) { await ctx.logError?.('webhook.deliver', String(err.message || err)) }
  }
}

export async function sendTestEvent(ctx, hook) {
  return deliver(ctx, hook, 'webhook.test', { message: 'Test event from Easy Digital Signatures. Your endpoint is reachable.', webhookId: hook.id })
}

export async function redeliver(ctx, hook, delivery) {
  return attempt(ctx, hook, delivery)
}

export async function retryDueWebhooks(ctx, { limit = 100 } = {}) {
  const due = (await ctx.db.query(
    'select d.*, w.url, w.secret, w.active from webhook_deliveries d join webhooks w on w.id = d.webhook_id where d.status=\'pending\' and d.next_at is not null and d.next_at <= now() order by d.next_at limit $1',
    [limit]
  )).rows
  let delivered = 0, failed = 0
  for (const d of due) {
    if (!d.active) { await ctx.db.query('update webhook_deliveries set status=\'failed\', last_error=$2, next_at=null where id=$1', [d.id, 'Webhook turned off']); failed++; continue }
    const r = await attempt(ctx, { id: d.webhook_id, url: d.url, secret: d.secret }, d)
    if (r.ok) delivered++; else failed++
  }
  return { due: due.length, delivered, failed }
}

export async function pruneDeliveries(ctx) {
  await ctx.db.query('delete from webhook_deliveries where created_at < now() - interval \'30 days\'')
}
