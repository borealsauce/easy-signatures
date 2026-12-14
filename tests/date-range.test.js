import test from 'node:test'
import assert from 'node:assert/strict'
import { filterDocs, matchesDateRange } from '../shared/doc-filter.js'

const at = (y, m, d, h = 12) => new Date(y, m - 1, d, h).toISOString()
const docs = [
  { id: 'a', name: 'A', folder: 'Sales', status: 'draft', created: at(2026, 12, 1), signers: [] },
  { id: 'b', name: 'B', folder: 'Sales', status: 'completed', created: at(2026, 12, 10, 23), signers: [] },
  { id: 'c', name: 'C', folder: 'HR', status: 'draft', created: at(2026, 12, 14, 0), signers: [] }
]

test('date range filter uses local created dates, inclusive on both ends', () => {
  assert.deepEqual(filterDocs(docs, {}).map(d => d.id), ['a', 'b', 'c'])
  assert.deepEqual(filterDocs(docs, { from: '2026-12-10' }).map(d => d.id), ['b', 'c'])
  assert.deepEqual(filterDocs(docs, { to: '2026-12-10' }).map(d => d.id), ['a', 'b'])
  assert.deepEqual(filterDocs(docs, { from: '2026-12-10', to: '2026-12-10' }).map(d => d.id), ['b'])
  assert.deepEqual(filterDocs(docs, { from: '2026-12-02', to: '2026-12-13', folder: 'HR' }).map(d => d.id), [])
  assert.equal(matchesDateRange({ created: 'not a date' }, '2026-12-01', ''), false)
  assert.equal(matchesDateRange({ created: 'not a date' }, '', ''), true)
})
