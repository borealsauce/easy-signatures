// Initials generator. Runs entirely in the browser: nothing is uploaded.
(() => {
  const $ = s => document.querySelector(s)
  const FONTS = ['Great Vibes', 'Dancing Script', 'Caveat', 'Allura', 'Sacramento']
  const nameIn = $('#ini-name')
  const preview = $('#ini-preview')
  if (!nameIn || !preview) return
  let font = FONTS[0], color = '#0F172A'

  function initialsFrom(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean)
    if (!parts.length) return ''
    if (parts.length === 1 && parts[0].length <= 4 && parts[0] === parts[0].toUpperCase()) return parts[0]
    return parts.map(p => p[0]).join('').toUpperCase().slice(0, 4)
  }

  function fit(c) {
    const r = c.getBoundingClientRect(), d = Math.max(2, window.devicePixelRatio || 1)
    c.width = Math.round(r.width * d); c.height = Math.round(r.height * d)
    return d
  }

  async function render() {
    const d = fit(preview)
    const text = initialsFrom(nameIn.value) || 'JH'
    try { await document.fonts.load(`64px "${font}"`) } catch {}
    const ctx = preview.getContext('2d')
    ctx.clearRect(0, 0, preview.width, preview.height)
    let size = preview.height * 0.55
    ctx.font = `${size}px "${font}"`
    const max = preview.width * 0.86
    while (ctx.measureText(text).width > max && size > 12) { size -= 2; ctx.font = `${size}px "${font}"` }
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.globalAlpha = nameIn.value.trim() ? 1 : 0.35
    ctx.fillText(text, preview.width / 2, preview.height / 2 + d)
    ctx.globalAlpha = 1
    $('#ini-out').textContent = initialsFrom(nameIn.value) || '—'
  }

  function trimmed(c) {
    const { width: w, height: h } = c
    const data = c.getContext('2d').getImageData(0, 0, w, h).data
    let x0 = w, y0 = h, x1 = -1, y1 = -1
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    }
    if (x1 < 0) return null
    const pad = Math.round(Math.min(w, h) * 0.08)
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad)
    const out = document.createElement('canvas')
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1
    out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height)
    return out
  }

  async function downloadCanvas() {
    const text = initialsFrom(nameIn.value)
    const c = document.createElement('canvas')
    c.width = 800; c.height = 400
    const ctx = c.getContext('2d')
    try { await document.fonts.load(`64px "${font}"`) } catch {}
    let size = 220
    ctx.font = `${size}px "${font}"`
    while (ctx.measureText(text).width > 700 && size > 24) { size -= 4; ctx.font = `${size}px "${font}"` }
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(text, 400, 210)
    return trimmed(c)
  }

  const fontsBox = $('#ini-fonts')
  fontsBox.innerHTML = FONTS.map((f, i) => `<button type="button" class="ini-font" aria-pressed="${i === 0}" data-font="${f}" style="font-family:'${f}',cursive">${f}</button>`).join('')
  fontsBox.addEventListener('click', e => {
    const b = e.target.closest('[data-font]'); if (!b) return
    font = b.dataset.font
    fontsBox.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    render()
  })
  document.querySelectorAll('[data-ini-color]').forEach(b => b.addEventListener('click', () => {
    color = b.dataset.iniColor
    document.querySelectorAll('[data-ini-color]').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    render()
  }))
  nameIn.addEventListener('input', render)
  window.addEventListener('resize', render)
  document.fonts && document.fonts.ready.then(render)
  render()

  $('#ini-download').addEventListener('click', async () => {
    if (!initialsFrom(nameIn.value)) { nameIn.focus(); $('#ini-msg').textContent = 'Type your name or initials first.'; return }
    const out = await downloadCanvas()
    if (!out) { $('#ini-msg').textContent = 'Type your name or initials first.'; return }
    const a = document.createElement('a')
    a.download = 'initials.png'
    a.href = out.toDataURL('image/png')
    document.body.appendChild(a); a.click(); a.remove()
    $('#ini-msg').textContent = 'Downloaded initials.png. The background is transparent, and nothing was uploaded.'
    $('#ini-next').hidden = false
    window.edsTrack && window.edsTrack('signature_download', { tool: 'initials' })
    window.edsTrack && window.edsTrack('send_prompt', { tool: 'initials' })
  })
})()
