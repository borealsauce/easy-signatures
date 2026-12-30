// Makes every table on SEO pages sortable: click a header to sort, click again to reverse.
(function () {
  function val(td) { var v = td.getAttribute('data-v'); if (v != null) return parseFloat(v); var t = td.textContent.trim(), n = parseFloat(t.replace(/[$,€¢]/g, '')); return /^[\s$€\d.,¢-]+$/.test(t) && !isNaN(n) ? n : t.toLowerCase() }
  function make(table) {
    if (table.dataset.sortable) return; table.dataset.sortable = '1'
    table.querySelectorAll('thead th').forEach(function (th, col) {
      th.style.cursor = 'pointer'; th.setAttribute('tabindex', '0'); th.setAttribute('aria-sort', 'none'); th.title = 'Sort'
      var go = function () {
        var dir = th.getAttribute('aria-sort') === 'ascending' ? -1 : 1
        table.querySelectorAll('thead th').forEach(function (h) { h.setAttribute('aria-sort', 'none') })
        th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending')
        var tb = table.tBodies[0], rows = [].slice.call(tb.rows)
        rows.sort(function (a, b) { var x = val(a.cells[col] || a), y = val(b.cells[col] || b); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * dir })
        rows.forEach(function (r) { tb.appendChild(r) })
      }
      th.addEventListener('click', go); th.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } })
    })
  }
  window.edsSortTables = function (root) { (root || document).querySelectorAll('table').forEach(make) }
  var start = function () { if (document.querySelector('table')) window.edsSortTables() }
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 })
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
