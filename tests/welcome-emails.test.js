import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('welcome series: email 1 on confirm, 2 on day 2, 3 on day 5, unsubscribe, existing accounts untouched', async () => {
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', TRUST_PROXY: '1', JWT_SECRET: 'test-secret', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-wel-')), DEV_MAILBOX: '1', SIGNUP_PER_HOUR: '20', SIGNUP_PER_DAY: '50' })
  await new Promise(r => { ctx.server = ctx.app.listen(0, '127.0.0.1', r) })
  const base = 'http://127.0.0.1:' + ctx.server.address().port
  const H = ip => ({ 'Content-Type': 'application/json', 'X-Forwarded-For': ip, 'X-Device-Local': 'dev-' + ip })
  const mails = (to, re) => ctx.mailbox.filter(m => m.to === to && re.test(m.subject || ''))
  async function make(email, ip) {
    const r = await fetch(base + '/api/auth/signup', { method: 'POST', headers: H(ip), body: JSON.stringify({ name: 'Test Person', email, password: 'correct-horse', acceptTerms: true }) })
    assert.equal(r.status, 201, await r.text())
    const c = ctx.mailbox.filter(m => m.to === email && /Confirm/.test(m.subject || '')).pop()
    await fetch(base + '/auth/verify?token=' + new URL(c.url).searchParams.get('token'))
  }
  const welcomeCron = async () => { const r = await fetch(base + '/api/cron/reminders', { headers: { Authorization: 'Bearer dev-cron' } }); assert.equal(r.status, 200, await r.text()) }
  const age = (email, days) => ctx.db.query("update profiles set created_at=now()-make_interval(days=>$2), welcome_last_at=now()-interval '2 days' where email=$1", [email, days])
  try {
    const a = 'welcome-a@example.com', b = 'welcome-b@example.com'
    await make(a, '198.51.100.10')
    assert.equal(mails(a, /free document in 2 minutes/).length, 1, 'email 1 right after confirmation')
    await welcomeCron()
    assert.equal(mails(a, /free document is still waiting/).length, 0, 'no email 2 on day 0')
    await age(a, 2); await welcomeCron()
    assert.equal(mails(a, /free document is still waiting/).length, 1, 'email 2 on day 2')
    await age(a, 5); delete process.env.MAIL_POSTAL_ADDRESS; await welcomeCron()
    assert.equal(mails(a, /20¢ a document/).length, 0, 'email 3 held without a postal address')
    process.env.MAIL_POSTAL_ADDRESS = '123 Test St, Testville, CA 00000'
    await welcomeCron()
    const e3 = mails(a, /20¢ a document/)
    assert.equal(e3.length, 1, 'email 3 on day 5')
    await welcomeCron(); await welcomeCron()
    assert.equal(ctx.mailbox.filter(m => m.to === a && /free document in 2 minutes|still waiting|20¢ a document/.test(m.subject)).length, 3, 'never repeats')
    assert.doesNotMatch(JSON.stringify(ctx.mailbox), /VIP(10|50|100)/)

    // Unsubscribe stops the series.
    await make(b, '198.51.100.11')
    const row = (await ctx.db.query('select id from profiles where email=$1', [b])).rows[0]
    const { unsubToken } = await import('../server/welcome.js')
    const page = await fetch(base + '/email/unsubscribe?t=' + encodeURIComponent(unsubToken(ctx, row.id)))
    assert.match(await page.text(), /unsubscribed/)
    await age(b, 2); await welcomeCron()
    assert.equal(mails(b, /still waiting/).length, 0, 'unsubscribed gets nothing more')

    // Accounts that existed before the series (not enrolled) never get it.
    await ctx.db.query("update profiles set welcome_enrolled_at=null, welcome_step=0, created_at=now()-interval '3 days' where email=$1", [a])
    const before = ctx.mailbox.length
    await welcomeCron()
    assert.equal(ctx.mailbox.filter((m, i) => i >= before && m.to === a).length, 0)
  } finally {
    delete process.env.MAIL_POSTAL_ADDRESS
    await new Promise(r => ctx.server.close(r))
  }
})
