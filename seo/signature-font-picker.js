// Signature font picker. Shows each handwriting style at once and downloads a transparent PNG.
(() => {
  const $ = s => document.querySelector(s)
  const FONTS = ['Great Vibes', 'Dancing Script', 'Caveat', 'Allura', 'Sacramento']
  const nameIn = $('#sfp-name')
  const grid = $('#sfp-grid')
  if (!nameIn || !grid) return
  let font = FONTS[0], color = '#0F172A'

  grid.innerHTML = FONTS.map((f, i) => `<button type="button" class="sfp-card" data-font="${f}" aria-pressed="${i === 0}"><span class="sfp-label">${f}</span><canvas aria-hidden="true"></canvas></button>`).join('')

  function label() { return nameIn.value.trim() || 'Your Name' }

  async function paint(canvas, family, alpha) {
    const r = canvas.getBoundingClientRect(), d = Math.max(2, window.devicePixelRatio || 1)
    canvas.width = Math.max(2, Math.round(r.width * d))
    canvas.height = Math.max(2, Math.round(r.height * d))
    const ctx = canvas.getContext('2d')
    const text = label()
    try { await document.fonts.load(`64px "${family}"`) } catch {}
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    let size = canvas.height * 0.52
    ctx.font = `${size}px "${family}"`
    const max = canvas.width * 0.9
    while (ctx.measureText(text).width > max && size > 10) { size -= 2; ctx.font = `${size}px "${family}"` }
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.globalAlpha = alpha
    ctx.fillText(text, canvas.width / 2, canvas.height / 2)
    ctx.globalAlpha = 1
  }

  async function render() {
    const alpha = nameIn.value.trim() ? 1 : 0.4
    for (const card of grid.querySelectorAll('.sfp-card')) await paint(card.querySelector('canvas'), card.dataset.font, alpha)
  }

  function trimmed(c) {
    const { width: w, height: h } = c
    const data = c.getContext('2d').getImageData(0, 0, w, h).data
    let x0 = w, y0 = h, x1 = -1, y1 = -1
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    }
    if (x1 < 0) return null
    const pad = Math.round(Math.min(w, h) * 0.06)
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad)
    const out = document.createElement('canvas')
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1
    out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height)
    return out
  }

  grid.addEventListener('click', e => {
    const card = e.target.closest('[data-font]'); if (!card) return
    font = card.dataset.font
    grid.querySelectorAll('.sfp-card').forEach(x => x.setAttribute('aria-pressed', String(x === card)))
  })
  document.querySelectorAll('[data-sfp-color]').forEach(b => b.addEventListener('click', () => {
    color = b.dataset.sfpColor
    document.querySelectorAll('[data-sfp-color]').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    render()
  }))
  nameIn.addEventListener('input', render)
  window.addEventListener('resize', render)
  document.fonts && document.fonts.ready.then(render)
  render()

  $('#sfp-download').addEventListener('click', async () => {
    if (!nameIn.value.trim()) { nameIn.focus(); $('#sfp-msg').textContent = 'Type your name first.'; return }
    const c = document.createElement('canvas')
    c.width = 1200; c.height = 400
    const ctx = c.getContext('2d')
    try { await document.fonts.load(`64px "${font}"`) } catch {}
    let size = 180
    ctx.font = `${size}px "${font}"`
    while (ctx.measureText(nameIn.value.trim()).width > 1080 && size > 28) { size -= 4; ctx.font = `${size}px "${font}"` }
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(nameIn.value.trim(), 600, 210)
    const out = trimmed(c)
    if (!out) { $('#sfp-msg').textContent = 'Type your name first.'; return }
    const a = document.createElement('a')
    a.download = 'signature.png'
    a.href = out.toDataURL('image/png')
    document.body.appendChild(a); a.click(); a.remove()
    $('#sfp-msg').textContent = 'Downloaded signature.png in ' + font + '. The background is transparent, and nothing was uploaded.'
    $('#sfp-next').hidden = false
    window.edsTrack && window.edsTrack('signature_download', { tool: 'font-picker', font })
    window.edsTrack && window.edsTrack('send_prompt', { tool: 'font-picker' })
  })
})()
