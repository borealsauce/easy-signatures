// Compact yearly-cost widget: Easy Digital Signatures vs DocuSign and Dropbox Sign list prices.
(function () {
  var root = document.getElementById('price-widget')
  if (!root) return
  var input = document.getElementById('price-widget-n')
  var out = document.getElementById('price-widget-out')
  function eds(n) {
    n = Math.max(0, n - 1)
    var best = n
    for (var a = 0; a <= Math.ceil(n / 50); a++) for (var b = 0; b <= 5; b++) {
      var c = 10 * a + 5 * b + Math.max(0, n - 50 * a - 10 * b)
      if (c < best) best = c
    }
    return best
  }
  function money(v) { return '$' + (Math.round(v * 100) / 100).toFixed(v % 1 ? 2 : 0) }
  function render() {
    var m = Math.min(500, Math.max(0, Math.round(+input.value || 0)))
    var year = m * 12
    var us = eds(year)
    var ds = m <= 5 ? 132 : 360 * Math.ceil(year / 100)
    var db = 120.6
    var es = document.documentElement.lang === 'es'
    out.innerHTML = es
      ? '<p><b>' + year + ' documentos al año.</b></p><ul>' +
        '<li>Easy Digital Signatures: <b>' + money(us) + '</b> al año, después del primer documento gratis.</li>' +
        '<li>DocuSign: <b>' + money(ds) + '</b> al año, con el plan anual de lista que cubre este volumen.</li>' +
        '<li>Dropbox Sign Essentials: <b>' + money(db) + '</b> al año, facturado al año.</li>' +
        '</ul>'
      : '<p><b>' + year + ' documents a year.</b></p><ul>' +
        '<li>Easy Digital Signatures: <b>' + money(us) + '</b> for the year, after the free first document.</li>' +
        '<li>DocuSign: <b>' + money(ds) + '</b> for the year, using the listed annual plan that covers this volume.</li>' +
        '<li>Dropbox Sign Essentials: <b>' + money(db) + '</b> for the year, billed yearly.</li>' +
        '</ul>'
  }
  input.addEventListener('input', render)
  render()
})()
