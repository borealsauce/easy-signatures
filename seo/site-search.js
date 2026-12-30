// Filters the help and blog index on the 404 page.
(function () {
  var form = document.getElementById('site-search')
  if (!form) return
  var input = document.getElementById('site-search-q')
  var out = document.getElementById('site-search-out')
  var pages = []
  fetch('/site-search.json').then(function (r) { return r.json() }).then(function (data) { pages = data; render() }).catch(function () { out.textContent = 'Search is unavailable right now.' })
  function render() {
    var q = input.value.trim().toLowerCase()
    var hits = pages.filter(function (p) { return !q || (p.title + ' ' + p.path).toLowerCase().indexOf(q) !== -1 }).slice(0, 8)
    out.innerHTML = hits.length ? '<ul>' + hits.map(function (p) { return '<li><a href="' + p.path + '">' + p.title.replace(/</g, '') + '</a></li>' }).join('') + '</ul>' : '<p>No matching help or blog pages.</p>'
  }
  input.addEventListener('input', render)
  form.addEventListener('submit', function (e) { e.preventDefault(); render() })
})()
