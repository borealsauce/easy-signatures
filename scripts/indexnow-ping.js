#!/usr/bin/env node
// Submit public URLs to IndexNow (Bing, Yandex, and other participating engines).
// Usage:
//   node scripts/indexnow-ping.js
//   node scripts/indexnow-ping.js --dry-run
//   node scripts/indexnow-ping.js https://easydigitalsignatures.com/sign-pdf-online
// With no URL arguments, every <loc> in the live sitemap is submitted.
import { INDEXNOW_KEY } from '../seo/routes.js'

const HOST = 'easydigitalsignatures.com'
const SITE = 'https://' + HOST
const KEY_LOCATION = `${SITE}/${INDEXNOW_KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

const args = process.argv.slice(2)
const dry = args.includes('--dry-run')
const given = args.filter(a => a !== '--dry-run')

async function urlsFromSitemap() {
  const xml = await (await fetch(SITE + '/sitemap.xml')).text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
}

const urlList = given.length ? given.map(u => u.startsWith('http') ? u : SITE + (u.startsWith('/') ? u : '/' + u)) : await urlsFromSitemap()
if (!urlList.length) {
  console.error('No URLs to submit.')
  process.exit(1)
}

const body = { host: HOST, key: INDEXNOW_KEY, keyLocation: KEY_LOCATION, urlList }
console.log(`${dry ? 'Would submit' : 'Submitting'} ${urlList.length} URL${urlList.length === 1 ? '' : 's'} to IndexNow`)
if (dry) {
  for (const u of urlList) console.log(u)
  process.exit(0)
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body)
})
const text = await res.text()
console.log(res.status, text || res.statusText)
if (!res.ok && res.status !== 202) process.exit(1)
