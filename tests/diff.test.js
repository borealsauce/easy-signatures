import test from 'node:test'
import assert from 'node:assert/strict'
import { myers, compareTexts, contextOf, sentences } from '../shared/diff.js'

const apply = (a, b, ops) => ops.filter(o => o[0] !== '-').map(o => o[0] === '=' ? a[o[1]] : b[o[2]])

test('myers produces a minimal edit script that rebuilds the target', () => {
  const a = 'the quick brown fox jumps over the lazy dog'.split(' ')
  const b = 'the quick red fox leaped over the lazy dog today'.split(' ')
  const ops = myers(a, b)
  assert.deepEqual(apply(a, b, ops), b)
  assert.equal(ops.filter(o => o[0] !== '=').length, 5)
  assert.deepEqual(myers([], []), [])
  assert.deepEqual(apply([], ['x'], myers([], ['x'])), ['x'])
})

test('random strings round-trip', () => {
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648
  for (let t = 0; t < 200; t++) {
    const a = Array.from({ length: Math.floor(rnd() * 30) }, () => 'abcde'[Math.floor(rnd() * 5)])
    const b = Array.from({ length: Math.floor(rnd() * 30) }, () => 'abcde'[Math.floor(rnd() * 5)])
    assert.deepEqual(apply(a, b, myers(a, b)), b)
  }
})

test('compareTexts finds the changed words in a contract and ignores whitespace and smart quotes', () => {
  const v1 = 'Lease Agreement. The monthly rent is $1,500 due on the 1st.\nTenant pays utilities. Landlord’s address is 1 Main St.'
  const v2 = 'Lease  Agreement. The monthly rent is $1,650 due on the 5th.\nTenant pays utilities. Pets are allowed with a $300 deposit. Landlord\'s address is 1 Main St.'
  const r = compareTexts(v1, v2)
  assert.equal(r.identical, false)
  const changes = r.blocks.filter(b => b.change).map(b => b.change)
  assert.equal(changes.length, 2)
  assert.deepEqual(changes[0].filter(p => p[0] !== '=').map(p => p.join('')), ['-$1,500', '+$1,650', '-1st.', '+5th.'])
  assert.deepEqual(changes[1], [['+', 'Pets are allowed with a $300 deposit.']])
  assert.equal(r.added, 9)
  assert.equal(r.removed, 2)
  assert.equal(compareTexts(v1, v1.replace(/ /g, '  ')).identical, true)
})

test('large documents with a small change stay fast', () => {
  const base = Array.from({ length: 4000 }, (_, i) => 'Clause ' + i + ' says the parties agree to term number ' + i + '.').join(' ')
  const changed = base.replace('term number 2500.', 'term number 2500 unless terminated earlier.')
  const t0 = Date.now()
  const r = compareTexts(base, changed)
  assert.ok(Date.now() - t0 < 1500)
  assert.equal(r.added, 4)
  assert.equal(r.removed, 1)
  assert.equal(sentences(base).length, 4000)
})

test('contextOf shortens long unchanged text', () => {
  const long = Array.from({ length: 200 }, (_, i) => 'w' + i).join(' ')
  const c = contextOf(long, 10)
  assert.equal(c.skipped, 180)
  assert.equal(c.head.split(' ').length, 10)
  assert.equal(contextOf('short text').skipped, 0)
})
