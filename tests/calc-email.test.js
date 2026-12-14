import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'

test('calculator result email: needs consent, honeypot, rate limits, address in footer, fake addresses only', async () => {
const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', TRUST_PROXY: '1', JWT_SECRET: 'test-secret', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-calc-')), DEV_MAILBOX: '1', SIGNUP_PER_HOUR: '20', SIGNUP_PER_DAY: '50' })
  await new Promise(r => { ctx.server = ctx.app.listen(0, '127.0.0.1', r) })
  const base = 'http://127.0.0.1:' + ctx.server.address().port
  const post = (body, ip = '198.51.100.30') => fetch(base + '/api/calc-email', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip, 'X-Device-Local': 'dev-' + ip }, body: JSON.stringify(body) })
  const sent = to => ctx.mailbox.filter(m => m.to === to)
  try {
    const e = 'calc-test-1@example.com'
    assert.equal((await post({ email: e, perMonth: 10 })).status, 400, 'no consent field')
    assert.equal((await post({ email: e, perMonth: 10, consent: false })).status, 400, 'unchecked box')
    assert.equal((await post({ email: e, perMonth: 10, consent: 'yes' })).status, 400, 'only literal true counts')
    assert.equal((await post({ email: 'not-an-email', perMonth: 10, consent: true })).status, 400, 'bad email')
    assert.equal(sent(e).length, 0, 'nothing sent without consent')
    assert.equal((await post({ email: 'calc-bot@example.com', perMonth: 10, consent: true, company: 'Spam Inc' })).status, 200)
    assert.equal(sent('calc-bot@example.com').length, 0, 'honeypot sends nothing')
    assert.equal((await post({ email: e, perMonth: 10, consent: true })).status, 200)
    const m = sent(e)
    assert.equal(m.length, 1)
    assert.match(m[0].subject, /\$30 a year at 120 documents/)
    assert.match(m[0].text, /7914 Calle Jalisco, Carlsbad, CA 92009/)
    assert.match(m[0].text, /DocuSign/)
    assert.doesNotMatch(JSON.stringify(ctx.mailbox), /VIP(10|50|100)/)
    assert.equal((await post({ email: e, perMonth: 25, consent: true })).status, 200)
    assert.equal((await post({ email: e, perMonth: 4, consent: true })).status, 429, 'third request to the same address in a day is blocked')
    for (let i = 0; i < 5; i++) await post({ email: 'calc-r' + i + '@example.com', perMonth: 4, consent: true }, '198.51.100.31')
    assert.equal((await post({ email: 'calc-r9@example.com', perMonth: 4, consent: true }, '198.51.100.31')).status, 429, 'per-IP limit')
  } finally {
    await new Promise(r => ctx.server.close(r))
  }
})
