// Free in-browser PDF tools: fill PDF forms, merge PDFs/images, and make a PDF signable (adds a signature page).
// pdf-lib loads from a CDN only when a file is chosen. Files never leave the browser.
(function () {
  var PDFLIB = 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js'
  var root = document.querySelector('[data-pdf-tool]')
  if (!root) return
  var mode = root.getAttribute('data-pdf-tool')
  var $ = function (s) { return root.querySelector(s) }
  var msg = function (t, bad) { var m = document.querySelector('.pt-msg'); m.textContent = t; m.style.color = bad ? '#B91C1C' : '#0F766E' }
  var libP = null
  function lib() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib)
    if (!libP) libP = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = PDFLIB; s.onload = function () { res(window.PDFLib) }; s.onerror = function () { rej(new Error('Could not load the PDF library. Check your connection.')) }; document.head.appendChild(s) })
    return libP
  }
  function track(n, d) { try { window.edsTrack && window.edsTrack(n, d || {}) } catch (e) {} }
  function readBuf(f) { return f.arrayBuffer ? f.arrayBuffer() : new Response(f).arrayBuffer() }
  function download(bytes, name) {
    var url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
    var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove()
    setTimeout(function () { URL.revokeObjectURL(url) }, 4000)
    var n = document.querySelector('.pt-next'); if (n) n.hidden = false
    track('pdf_tool_download', { tool: mode })
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function baseName(n) { return String(n || 'document').replace(/\.[^.]+$/, '').slice(0, 60) }
  async function addFileTo(L, out, f) {
    var buf = await readBuf(f)
    if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
      var src = await L.PDFDocument.load(buf, { ignoreEncryption: true })
      var pages = await out.copyPages(src, src.getPageIndices()); pages.forEach(function (p) { out.addPage(p) })
      return
    }
    var img = /png$/i.test(f.type) || /\.png$/i.test(f.name) ? await out.embedPng(buf) : /jpe?g$/i.test(f.type) || /\.jpe?g$/i.test(f.name) ? await out.embedJpg(buf) : null
    if (!img) throw new Error(f.name + ': use a PDF, JPG, or PNG file.')
    var W = 612, H = 792, M = 36, s = Math.min((W - 2 * M) / img.width, (H - 2 * M) / img.height, 1)
    var page = out.addPage([W, H]); page.drawImage(img, { x: (W - img.width * s) / 2, y: (H - img.height * s) / 2, width: img.width * s, height: img.height * s })
  }

  // ---------- fill ----------
  if (mode === 'fill') {
    var doc = null, fname = ''
    $('.pt-file').addEventListener('change', async function (e) {
      var f = e.target.files[0]; if (!f) return
      fname = baseName(f.name); msg('Opening…'); track('pdf_tool_open', { tool: 'fill' })
      try {
        var L = await lib(); doc = await L.PDFDocument.load(await readBuf(f), { ignoreEncryption: true })
        var fields = doc.getForm().getFields(), box = $('.pt-fields'), html = ''
        fields.forEach(function (fl, i) {
          var name = esc(fl.getName()), t = fl.constructor.name
          if (fl instanceof L.PDFTextField) html += '<label>' + name + '<input data-i="' + i + '" type="text" value="' + esc(fl.getText() || '') + '"></label>'
          else if (fl instanceof L.PDFCheckBox) html += '<label class="pt-check"><input data-i="' + i + '" type="checkbox"' + (fl.isChecked() ? ' checked' : '') + '> ' + name + '</label>'
          else if (fl instanceof L.PDFDropdown || fl instanceof L.PDFRadioGroup) html += '<label>' + name + '<select data-i="' + i + '"><option value=""></option>' + fl.getOptions().map(function (o) { return '<option>' + esc(o) + '</option>' }).join('') + '</select></label>'
        })
        if (!html) { box.innerHTML = '<p>This PDF has no fillable form fields. Use the <a href="/sign-pdf-online">free PDF signer</a> to type text, dates, and check marks anywhere on the page.</p>'; $('.pt-go').hidden = true; msg(''); return }
        box.innerHTML = html; $('.pt-go').hidden = false; msg(fields.length + ' fields found. Fill them in, then download.')
      } catch (err) { msg(String(err.message || err), true) }
    })
    $('.pt-go').addEventListener('click', async function () {
      if (!doc) return
      try {
        var L = await lib(), fields = doc.getForm().getFields()
        root.querySelectorAll('.pt-fields [data-i]').forEach(function (el) {
          var fl = fields[+el.getAttribute('data-i')]
          if (el.type === 'checkbox') el.checked ? fl.check() : fl.uncheck()
          else if (el.tagName === 'SELECT') { if (el.value) fl.select(el.value) }
          else fl.setText(el.value)
        })
        if ($('.pt-flatten').checked) doc.getForm().flatten()
        download(await doc.save(), fname + '-filled.pdf'); msg('Downloaded. Your file never left this device.')
      } catch (err) { msg(String(err.message || err), true) }
    })
  }

  // ---------- merge ----------
  if (mode === 'merge') {
    var files = []
    var draw = function () {
      $('.pt-list').innerHTML = files.map(function (f, i) { return '<li><span>' + esc(f.name) + '</span><button type="button" data-up="' + i + '" aria-label="Move up">↑</button><button type="button" data-down="' + i + '" aria-label="Move down">↓</button><button type="button" data-rm="' + i + '" aria-label="Remove">✕</button></li>' }).join('')
      $('.pt-go').hidden = files.length < 1
    }
    $('.pt-file').addEventListener('change', function (e) { files = files.concat([].slice.call(e.target.files)); e.target.value = ''; draw(); track('pdf_tool_open', { tool: 'merge' }); msg(files.length + ' file' + (files.length === 1 ? '' : 's') + ' ready. Reorder, then merge.') })
    $('.pt-list').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return
      var i = +(b.dataset.up || b.dataset.down || b.dataset.rm)
      if (b.dataset.rm != null) files.splice(i, 1)
      else if (b.dataset.up != null && i > 0) files.splice(i - 1, 0, files.splice(i, 1)[0])
      else if (b.dataset.down != null && i < files.length - 1) files.splice(i + 1, 0, files.splice(i, 1)[0])
      draw()
    })
    $('.pt-go').addEventListener('click', async function () {
      try {
        msg('Merging…'); var L = await lib(), out = await L.PDFDocument.create()
        for (var i = 0; i < files.length; i++) await addFileTo(L, out, files[i])
        download(await out.save(), 'merged.pdf'); msg('Merged ' + out.getPageCount() + ' pages. Your files never left this device.')
      } catch (err) { msg(String(err.message || err), true) }
    })
  }

  // ---------- signable ----------
  if (mode === 'signable') {
    var picked = []
    $('.pt-file').addEventListener('change', function (e) { picked = [].slice.call(e.target.files); $('.pt-go').hidden = !picked.length; track('pdf_tool_open', { tool: 'signable' }); msg(picked.length ? picked.length + ' file' + (picked.length === 1 ? '' : 's') + ' ready.' : '') })
    $('.pt-go').addEventListener('click', async function () {
      try {
        msg('Building…'); var L = await lib(), out = await L.PDFDocument.create()
        for (var i = 0; i < picked.length; i++) await addFileTo(L, out, picked[i])
        var n = +$('.pt-signers').value || 1, title = $('.pt-title').value.trim() || 'Signatures'
        var font = await out.embedFont(L.StandardFonts.Helvetica), bold = await out.embedFont(L.StandardFonts.HelveticaBold)
        var p = out.addPage([612, 792]), y = 720, M = 54
        p.drawText(title, { x: M, y: y, size: 18, font: bold }); y -= 22
        p.drawText('By signing below, each party agrees to the attached document (' + (out.getPageCount() - 1) + ' page' + (out.getPageCount() === 2 ? '' : 's') + ').', { x: M, y: y, size: 10, font: font }); y -= 50
        for (var k = 0; k < n; k++) {
          p.drawLine({ start: { x: M, y: y }, end: { x: M + 300, y: y }, thickness: 0.8 }); p.drawLine({ start: { x: M + 340, y: y }, end: { x: 558, y: y }, thickness: 0.8 })
          p.drawText('Signature', { x: M, y: y - 12, size: 8.5, font: font }); p.drawText('Date', { x: M + 340, y: y - 12, size: 8.5, font: font }); y -= 30
          p.drawLine({ start: { x: M, y: y }, end: { x: M + 300, y: y }, thickness: 0.5 }); p.drawText('Printed name', { x: M, y: y - 12, size: 8.5, font: font }); y -= 56
        }
        download(await out.save(), baseName(picked[0] && picked[0].name) + '-signable.pdf'); msg('Done. Your files never left this device.')
      } catch (err) { msg(String(err.message || err), true) }
    })
  }
})()
