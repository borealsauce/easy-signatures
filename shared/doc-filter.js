// Dashboard search, status filters, and CSV export. Pure functions shared by the browser and tests.
export const STATUS_FILTERS = [
  ['all', 'All'], ['draft', 'Drafts'], ['scheduled', 'Scheduled'], ['waiting', 'Waiting'], ['expiring', 'Expiring soon'], ['completed', 'Completed'], ['declined', 'Declined'], ['expired', 'Expired'], ['voided', 'Voided']
]
const DAY = 864e5

export function expiresAt(d) {
  if (d.expiresAt) return d.expiresAt
  if (d.sent && d.expiresDays) return new Date(new Date(d.sent).getTime() + d.expiresDays * DAY).toISOString()
  return null
}

export function matchesStatus(d, key, now = Date.now()) {
  const st = d.status
  if (!key || key === 'all') return true
  if (key === 'waiting') return st === 'sent' || st === 'waiting'
  if (key === 'expiring') {
    if (st !== 'sent' && st !== 'waiting') return false
    const e = expiresAt(d); if (!e) return false
    const left = new Date(e).getTime() - now
    return left > 0 && left <= 3 * DAY
  }
  return st === key
}

export function matchesQuery(d, q) {
  q = String(q || '').trim().toLowerCase()
  if (!q) return true
  const hay = [d.name, d.folder, ...(d.tags || []), ...(d.signers || []).flatMap(s => [s.name, s.email])].filter(Boolean).join(' ').toLowerCase()
  return q.split(/\s+/).every(w => hay.includes(w))
}

export function matchesTag(d, tag) {
  if (!tag) return true
  return (d.tags || []).some(t => String(t).toLowerCase() === String(tag).toLowerCase())
}

export function tagCounts(docs) {
  const m = new Map()
  for (const d of docs) for (const t of d.tags || []) {
    const k = String(t).toLowerCase()
    const cur = m.get(k) || { tag: t, n: 0 }
    cur.n++
    m.set(k, cur)
  }
  return [...m.values()].sort((a, b) => b.n - a.n || a.tag.localeCompare(b.tag))
}

export function filterDocs(docs, { folder = 'All', status = 'all', q = '', tag = '' } = {}, now = Date.now()) {
  return docs.filter(d => (folder === 'All' || d.folder === folder) && matchesStatus(d, status, now) && matchesQuery(d, q) && matchesTag(d, tag))
}

export function statusCounts(docs, folder = 'All', now = Date.now()) {
  const inFolder = docs.filter(d => folder === 'All' || d.folder === folder)
  return Object.fromEntries(STATUS_FILTERS.map(([k]) => [k, inFolder.filter(d => matchesStatus(d, k, now)).length]))
}

// Spreadsheet-safe CSV: quote every cell and neutralize leading = + - @ so a name can't run as a formula.
const cell = v => {
  let s = v == null ? '' : String(v)
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s
  return '"' + s.replace(/"/g, '""') + '"'
}
const day = ts => ts ? new Date(ts).toISOString().slice(0, 10) : ''

export function docsToCsv(docs) {
  const head = ['Document', 'Status', 'Folder', 'Tags', 'Recipients', 'Signed', 'Created', 'Sent', 'Completed', 'Expires', 'Last activity']
  const rows = docs.map(d => {
    const sg = (d.signers || []).filter(s => s.role !== 'cc')
    const who = sg.map(s => s.email ? s.name + ' <' + s.email + '>' : s.name).join('; ')
    const last = (d.events || []).at(-1)?.ts
    return [d.name, d.status, d.folder || '', (d.tags || []).join('; '), who, sg.filter(s => s.done).length + '/' + sg.length, day(d.created), day(d.sent), day(d.completed), (d.status === 'sent' || d.status === 'waiting') ? day(expiresAt(d)) : '', day(last)]
  })
  return [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n') + '\r\n'
}
