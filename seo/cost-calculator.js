// E-signature cost calculator. Prices read on each vendor's pricing page on the date shown on the page.
(function () {
  var el = document.getElementById('calc'); if (!el) return
  var inp = document.getElementById('calc-n'), out = document.getElementById('calc-out')
  function eds(n) { // cheapest mix of $1 singles, $5 10-packs, $10 50-packs; first document free
    n = Math.max(0, n - 1); var best = n
    for (var a = 0; a <= Math.ceil(n / 50); a++) for (var b = 0; b <= 5; b++) { var c = 10 * a + 5 * b + Math.max(0, n - 50 * a - 10 * b); if (c < best) best = c }
    return best
  }
  function rows(m) {
    var y = m * 12
    var ds = m <= 5 ? ['DocuSign', 'Personal, annual ($11/mo)', 132] : ['DocuSign', 'Standard, annual ($30/user/mo, 100 envelopes/user/yr) × ' + Math.ceil(y / 100) + ' user' + (Math.ceil(y / 100) > 1 ? 's' : ''), 360 * Math.ceil(y / 100)]
    var pd = m <= 5 ? ['PandaDoc', 'Free (5 documents/mo)', 0] : ['PandaDoc', 'Starter, annual ($19/seat/mo)', 228]
    return [['Easy Digital Signatures', 'Pay per document (first free)', eds(y)], ds, ['Dropbox Sign', 'Essentials, billed yearly ($10.05/mo, unlimited requests)', 120.6], ['Adobe Acrobat Sign', 'Acrobat Standard, annual ($14.99/mo)', 179.88], pd]
  }
  var money = function (v) { return '$' + (Math.round(v * 100) / 100).toFixed(v % 1 ? 2 : 0) }
  function render() {
    var m = Math.min(500, Math.max(0, Math.round(+inp.value || 0))), r = rows(m), us = r[0][2]
    out.innerHTML = '<p class="calc-sum"><b>' + (m * 12) + ' documents a year.</b> Easy Digital Signatures: <b>' + money(us) + '</b> for the year.</p><div class="tbl-wrap"><table><thead><tr><th>Service</th><th>Plan used</th><th>Annual cost</th><th>You save with us</th></tr></thead><tbody>' +
      r.map(function (x, i) { return '<tr' + (i ? '' : ' class="us"') + '><td>' + (i ? x[0] : '<b>' + x[0] + '</b>') + '</td><td>' + x[1] + '</td><td data-v="' + x[2] + '">' + money(x[2]) + '</td><td data-v="' + (i ? x[2] - us : 0) + '">' + (i ? (x[2] - us > 0 ? money(x[2] - us) : '—') : '—') + '</td></tr>' }).join('') + '</tbody></table></div>'
    if (window.edsSortTables) window.edsSortTables(out)
  }
  inp.addEventListener('input', render)
  el.querySelectorAll('[data-n]').forEach(function (b) { b.addEventListener('click', function () { inp.value = b.getAttribute('data-n'); render() }) })

  var form = document.getElementById('calc-mail')
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault()
    var msg = document.getElementById('calc-mail-msg'), btn = form.querySelector('button')
    var say = function (t, bad) { msg.textContent = t; msg.style.color = bad ? '#B91C1C' : '#0F766E' }
    if (!document.getElementById('calc-consent').checked) return say('Tick the box to say you want this email.', true)
    btn.disabled = true; say('Sending…')
    fetch('/api/calc-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: document.getElementById('calc-email').value, perMonth: +inp.value || 0, consent: true, company: document.getElementById('calc-hp').value }) })
      .then(function (r) { return r.json().then(function (j) { return [r.ok, j] }) })
      .then(function (x) { btn.disabled = false; say(x[0] ? 'Sent. Check your inbox.' : (x[1].message || 'Could not send.'), !x[0]); if (x[0] && window.edsTrack) try { window.edsTrack('calc_email', {}) } catch (er) {} })
      .catch(function () { btn.disabled = false; say('Could not send. Try again.', true) })
  })
  render()
})()
