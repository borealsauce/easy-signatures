import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../server/app.js'
import { cleanClientEvent } from '../server/funnel.js'

test('signature photo tool is public, and funnel accepts download and send-prompt events', async () => {
  assert.equal(cleanClientEvent({ name: 'signature_download', sid: 'abcdef123456', path: '/signature-from-photo', data: { tool: 'photo' } }, 'Mozilla/5.0').meta.tool, 'photo')
  assert.equal(cleanClientEvent({ name: 'send_prompt', sid: 'abcdef123456', path: '/sign-pdf-online', data: { tool: 'sign-pdf' } }, 'Mozilla/5.0').name, 'send_prompt')
  const ctx = await createApp({ NODE_ENV: 'test', APP_URL: 'http://127.0.0.1:9', JWT_SECRET: 't', DATA_DIR: mkdtempSync(join(tmpdir(), 'eds-photo-')), DEV_MAILBOX: '1' })
  const server = await new Promise(resolve => { const s = ctx.app.listen(0, '127.0.0.1', () => resolve(s)) })
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const html = await (await fetch(base + '/signature-from-photo')).text()
    assert.match(html, /<title>Signature from Photo: Clean a Signature into a Transparent PNG<\/title>/)
    assert.match(html, /"@type":"HowTo"/)
    assert.match(html, /id="ph-download"/)
    assert.match(html, /Send this to someone else to sign/)
    assert.doesNotMatch(html, /VIP10|VIP50|VIP100|referral/i)
    const js = await (await fetch(base + '/signature-from-photo.js')).text()
    assert.match(js, /nothing was uploaded/)
    assert.match(js, /signature_download/)
    const alias = await fetch(base + '/clean-signature-photo', { redirect: 'manual' })
    assert.equal(alias.status, 301)
    assert.equal(alias.headers.get('location'), '/signature-from-photo')
    const map = await (await fetch(base + '/sitemap.xml')).text()
    assert.match(map, /signature-from-photo<\/loc><lastmod>2026-12-30/)
    const signer = await (await fetch(base + '/sign-pdf-online')).text()
    assert.match(signer, /href="\/signature-from-photo"/)
    assert.match(signer, /href="\/initials-generator"/)
    const beacon = await fetch(base + '/api/ev', { method: 'POST', headers: { 'content-type': 'text/plain', 'user-agent': 'Mozilla/5.0' }, body: JSON.stringify({ name: 'signature_download', sid: 'phototest01', path: '/signature-from-photo', data: { tool: 'photo' } }) })
    assert.equal(beacon.status, 204)
    const row = (await ctx.db.query(`select name, meta from funnel_events where sid='phototest01'`)).rows[0]
    assert.equal(row.name, 'signature_download')
    assert.equal(row.meta.tool, 'photo')
  } finally {
    await new Promise(resolve => server.close(resolve))
    await ctx.close()
  }
})
