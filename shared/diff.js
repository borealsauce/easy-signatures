// Text comparison for "Compare versions": sentence-level Myers diff, then word-level inside changed spots.
// Pure functions, shared by the browser and tests.

export function myers(a, b, maxD = 1500) {
  const n = a.length, m = b.length, max = n + m, off = max + 1
  const v = new Int32Array(2 * max + 3)
  const trace = []
  for (let d = 0; d <= Math.min(max, maxD); d++) {
    trace.push({ lo: -d - 1, arr: v.slice(off - d - 1, off + d + 2) })
    for (let k = -d; k <= d; k += 2) {
      let x = (k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])) ? v[off + k + 1] : v[off + k - 1] + 1
      let y = x - k
      while (x < n && y < m && a[x] === b[y]) { x++; y++ }
      v[off + k] = x
      if (x >= n && y >= m) return backtrack(trace, n, m)
    }
  }
  return null
}

function backtrack(trace, n, m) {
  const ops = []
  let x = n, y = m
  for (let d = trace.length - 1; d >= 0; d--) {
    const T = trace[d], get = k => T.arr[k - T.lo]
    const k = x - y
    const prevK = (k === -d || (k !== d && get(k - 1) < get(k + 1))) ? k + 1 : k - 1
    const prevX = get(prevK), prevY = prevX - prevK
    while (x > prevX && y > prevY) { ops.push(['=', x - 1, y - 1]); x--; y-- }
    if (d > 0) { if (x === prevX) ops.push(['+', -1, y - 1]); else ops.push(['-', x - 1, -1]) }
    x = prevX; y = prevY
  }
  return ops.reverse()
}

export const normalizeText = s => String(s || '').replace(/[\u00a0\t\r]+/g, ' ').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/ *\n */g, '\n').replace(/ {2,}/g, ' ').trim()
export const sentences = s => normalizeText(s).split(/(?<=[.!?;:])\s+|\n+/).map(x => x.trim()).filter(Boolean)
const words = s => s.split(/\s+/).filter(Boolean)

function wordDiff(delText, addText) {
  const a = words(delText), b = words(addText)
  const ops = myers(a, b, 2000)
  if (!ops) return [['-', delText], ['+', addText]].filter(p => p[1])
  const parts = []
  const push = (t, s) => { const last = parts[parts.length - 1]; if (last && last[0] === t) last[1] += ' ' + s; else parts.push([t, s]) }
  for (const [t, i, j] of ops) push(t, t === '+' ? b[j] : a[i])
  return parts
}

// Returns { blocks: [{ same: 'text' } | { change: [['=', s] | ['-', s] | ['+', s]] }], added, removed, identical }
export function compareTexts(aText, bText) {
  const A = sentences(aText), B = sentences(bText)
  const ops = myers(A, B) || [...A.map((_, i) => ['-', i, -1]), ...B.map((_, j) => ['+', -1, j])]
  const blocks = []
  let dels = [], adds = []
  const flush = () => {
    if (!dels.length && !adds.length) return
    blocks.push({ change: wordDiff(dels.join(' '), adds.join(' ')) })
    dels = []; adds = []
  }
  for (const [t, i, j] of ops) {
    if (t === '=') {
      flush()
      const last = blocks[blocks.length - 1]
      if (last && last.same != null) last.same += ' ' + A[i]; else blocks.push({ same: A[i] })
    } else if (t === '-') dels.push(A[i])
    else adds.push(B[j])
  }
  flush()
  let added = 0, removed = 0
  for (const b of blocks) if (b.change) for (const [t, s] of b.change) { if (t === '+') added += words(s).length; if (t === '-') removed += words(s).length }
  return { blocks, added, removed, identical: !added && !removed }
}

// Shorten long unchanged stretches to their first and last few words.
export function contextOf(text, keep = 25) {
  const w = words(text)
  if (w.length <= keep * 2 + 10) return { head: text, skipped: 0, tail: '' }
  return { head: w.slice(0, keep).join(' '), skipped: w.length - keep * 2, tail: w.slice(-keep).join(' ') }
}
