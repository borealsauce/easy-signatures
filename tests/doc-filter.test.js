import test from 'node:test'
import assert from 'node:assert/strict'
import { filterDocs, statusCounts, docsToCsv, matchesQuery, matchesStatus } from '../shared/doc-filter.js'

const now = Date.parse('2026-12-14T12:00:00Z')
const docs = [
  { id: 1, name: 'Lease 12 Elm', status: 'sent', folder: 'Rentals', sent: '2026-11-16T12:00:00Z', expiresDays: 30, created: '2026-11-16T10:00:00Z', signers: [{ name: 'Pat Lee', email: 'pat@example.com' }, { name: 'Copy', email: 'cc@example.com', role: 'cc' }], events: [{ ts: '2026-11-17T00:00:00Z' }] },
  { id: 2, name: 'NDA Acme', status: 'completed', folder: 'All', created: '2026-12-01T00:00:00Z', sent: '2026-12-01T00:00:00Z', completed: '2026-12-02T00:00:00Z', signers: [{ name: 'Sam Roe', email: 'sam@example.com', done: true }], events: [] },
  { id: 3, name: '=HYPERLINK("x")', status: 'draft', created: '2026-12-10T00:00:00Z', signers: [], events: [] },
  { id: 4, name: 'Old offer', status: 'expired', created: '2026-10-01T00:00:00Z', signers: [{ name: 'Kim', email: 'kim@example.com' }], events: [] }
]

test('dashboard search matches document, signer name, and email, all words', () => {
  assert.equal(matchesQuery(docs[0], 'pat'), true)
  assert.equal(matchesQuery(docs[0], 'PAT@EXAMPLE'), true)
  assert.equal(matchesQuery(docs[0], 'lease elm'), true)
  assert.equal(matchesQuery(docs[0], 'lease acme'), false)
  assert.deepEqual(filterDocs(docs, { q: 'sam' }).map(d => d.id), [2])
})

test('dashboard status filters, expiring soon, folder, and counts', () => {
  assert.deepEqual(filterDocs(docs, { status: 'waiting' }, now).map(d => d.id), [1])
  assert.equal(matchesStatus(docs[0], 'expiring', now), true, 'expires Dec 16, within 3 days')
  assert.equal(matchesStatus(docs[0], 'expiring', Date.parse('2026-11-20T00:00:00Z')), false)
  assert.deepEqual(filterDocs(docs, { folder: 'Rentals' }).map(d => d.id), [1])
  const c = statusCounts(docs, 'All', now)
  assert.equal(c.all, 4); assert.equal(c.draft, 1); assert.equal(c.completed, 1); assert.equal(c.expired, 1); assert.equal(c.expiring, 1)
})

test('CSV export quotes cells, skips cc, and blocks formula injection', () => {
  const csv = docsToCsv(docs)
  const lines = csv.trim().split('\r\n')
  assert.equal(lines.length, 5)
  assert.match(lines[0], /^"Document","Status"/)
  assert.match(lines[1], /"Pat Lee <pat@example.com>"/)
  assert.doesNotMatch(lines[1], /cc@example.com/)
  assert.match(lines[1], /"0\/1"/)
  assert.match(lines[1], /"2026-12-16"/, 'expiry date for waiting docs')
  assert.match(lines[3], /^"'=HYPERLINK\(""x""\)"/)
})

test('dashboard filters: not opened, and opened but not signed', () => {
  const docs = [
    { id: 'a', status: 'sent', signers: [{ name: 'A', viewed: false }, { name: 'B', viewed: false }] },
    { id: 'b', status: 'waiting', signers: [{ name: 'A', viewed: true }, { name: 'B', done: true }] },
    { id: 'c', status: 'sent', ordered: true, signers: [{ name: 'A', viewed: true }, { name: 'B', viewed: false }] },
    { id: 'd', status: 'completed', signers: [{ name: 'A', done: true }] },
    { id: 'e', status: 'draft', signers: [{ name: 'A' }] }
  ]
  assert.deepEqual(filterDocs(docs, { status: 'unopened' }).map(d => d.id), ['a'])
  assert.deepEqual(filterDocs(docs, { status: 'opened' }).map(d => d.id), ['b', 'c'])
  const c = statusCounts(docs)
  assert.equal(c.unopened, 1)
  assert.equal(c.opened, 2)
})

test('CSV export: recipient progress per signer', () => {
  const csv = docsToCsv([
    { name: 'Ordered', status: 'sent', ordered: true, signers: [{ name: 'Ann', done: true }, { name: 'Bob', viewed: true }, { name: 'Cy' }] },
    { name: 'Parallel', status: 'sent', signers: [{ name: 'Ann', viewed: true }, { name: 'Bob' }, { name: 'Dee', declined: true }] },
    { name: 'Draft', status: 'draft', signers: [{ name: 'Ann' }] }
  ])
  const lines = csv.split('\r\n')
  assert.match(lines[0], /"Signed","Recipient progress","Created"/)
  assert.match(lines[1], /"Ann: signed; Bob: viewed; Cy: waiting turn"/)
  assert.match(lines[2], /"Ann: viewed; Bob: not opened; Dee: declined"/)
  assert.match(lines[3], /"0\/1","",/)
})
