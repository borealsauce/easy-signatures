// Transparent signature PNG maker. Runs entirely in the browser: nothing is uploaded.
(() => {
  const $ = s => document.querySelector(s)
  const FONTS = ['Great Vibes', 'Dancing Script', 'Caveat', 'Allura', 'Sacramento']
  let font = FONTS[0], color = '#0F172A', mode = 'type', scale = 2
  const typed = $('#png-type-canvas'), drawC = $('#png-draw-canvas')
  if (!typed || !drawC) return
  const tctx = typed.getContext('2d'), dctx = drawC.getContext('2d')
  const nameIn = $('#png-name')
  const strokes = []
  let current = null

  function fit(c) {
    const r = c.getBoundingClientRect(), d = Math.max(2, window.devicePixelRatio || 1)
    c.width = Math.round(r.width * d); c.height = Math.round(r.height * d)
    return d
  }

  async function renderTyped() {
    const d = fit(typed)
    const text = nameIn.value.trim() || 'Your Name'
    try { await document.fonts.load(`64px "${font}"`) } catch {}
    tctx.clearRect(0, 0, typed.width, typed.height)
    let size = typed.height * 0.5
    tctx.font = `${size}px "${font}"`
    const max = typed.width * 0.9
    while (tctx.measureText(text).width > max && size > 12) { size -= 2; tctx.font = `${size}px "${font}"` }
    tctx.fillStyle = color; tctx.textAlign = 'center'; tctx.textBaseline = 'middle'
    tctx.globalAlpha = nameIn.value.trim() ? 1 : 0.35
    tctx.fillText(text, typed.width / 2, typed.height / 2 + d)
    tctx.globalAlpha = 1
  }

  function paintStrokes(ctx, w, h, lineWidth) {
    ctx.clearRect(0, 0, w, h)
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    for (const s of strokes) {
      ctx.strokeStyle = s.color; ctx.lineWidth = lineWidth
      ctx.beginPath()
      const p = s.pts
      if (p.length === 1) {
        ctx.arc(p[0][0] * w, p[0][1] * h, lineWidth / 2, 0, 7)
        ctx.fillStyle = s.color; ctx.fill()
        continue
      }
      ctx.moveTo(p[0][0] * w, p[0][1] * h)
      for (let i = 1; i < p.length - 1; i++) {
        const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2
        ctx.quadraticCurveTo(p[i][0] * w, p[i][1] * h, mx * w, my * h)
      }
      const last = p[p.length - 1]
      ctx.lineTo(last[0] * w, last[1] * h)
      ctx.stroke()
    }
  }

  function redraw() {
    const d = fit(drawC)
    paintStrokes(dctx, drawC.width, drawC.height, Number($('#png-width').value) * d)
    $('#png-draw-hint').hidden = strokes.length > 0
  }

  const pos = e => { const r = drawC.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] }
  drawC.addEventListener('pointerdown', e => { drawC.setPointerCapture(e.pointerId); current = { color, pts: [pos(e)] }; strokes.push(current); redraw(); e.preventDefault() })
  drawC.addEventListener('pointermove', e => { if (!current) return; current.pts.push(pos(e)); redraw() })
  const end = () => { current = null }
  drawC.addEventListener('pointerup', end); drawC.addEventListener('pointercancel', end)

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

  async function renderTypedDownload(mult) {
    const text = nameIn.value.trim()
    const r = typed.getBoundingClientRect()
    const c = document.createElement('canvas')
    c.width = Math.max(400, Math.round(r.width * mult))
    c.height = Math.max(140, Math.round(r.height * mult))
    const ctx = c.getContext('2d')
    try { await document.fonts.load(`64px "${font}"`) } catch {}
    let size = c.height * 0.5
    ctx.font = `${size}px "${font}"`
    const max = c.width * 0.9
    while (ctx.measureText(text).width > max && size > 12) { size -= 2; ctx.font = `${size}px "${font}"` }
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(text, c.width / 2, c.height / 2)
    return c
  }

  function renderDrawDownload(mult) {
    const r = drawC.getBoundingClientRect()
    const c = document.createElement('canvas')
    c.width = Math.max(400, Math.round(r.width * mult))
    c.height = Math.max(140, Math.round(r.height * mult))
    const ctx = c.getContext('2d')
    paintStrokes(ctx, c.width, c.height, Number($('#png-width').value) * mult)
    return c
  }

  $('#png-download').addEventListener('click', async () => {
    if (mode === 'type') {
      if (!nameIn.value.trim()) { nameIn.focus(); $('#png-msg').textContent = 'Type your name first.'; return }
    } else if (!strokes.length) {
      $('#png-msg').textContent = 'Draw your signature first.'; return
    }
    const src = mode === 'type' ? await renderTypedDownload(scale) : renderDrawDownload(scale)
    const out = trimmed(src)
    if (!out) { $('#png-msg').textContent = 'Draw your signature first.'; return }
    const a = document.createElement('a')
    a.download = 'signature.png'
    a.href = out.toDataURL('image/png')
    document.body.appendChild(a); a.click(); a.remove()
    $('#png-msg').textContent = 'Downloaded signature.png (transparent background).'
    $('#png-next').hidden = false
    window.edsTrack && window.edsTrack('signature_download', { mode, tool: 'png', scale })
    window.edsTrack && window.edsTrack('send_prompt', { tool: 'png' })
  })

  document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
    mode = b.dataset.mode
    document.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-selected', String(x === b)))
    $('#png-type').hidden = mode !== 'type'; $('#png-draw').hidden = mode !== 'draw'
    $('#png-msg').textContent = ''
    mode === 'type' ? renderTyped() : redraw()
  }))
  const fontsBox = $('#png-fonts')
  fontsBox.innerHTML = FONTS.map((f, i) => `<button type="button" class="png-font" aria-pressed="${i === 0}" data-font="${f}" style="font-family:'${f}',cursive">${f}</button>`).join('')
  fontsBox.addEventListener('click', e => {
    const b = e.target.closest('[data-font]'); if (!b) return
    font = b.dataset.font
    fontsBox.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    renderTyped()
  })
  document.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', () => {
    color = b.dataset.color
    document.querySelectorAll('[data-color]').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    for (const s of strokes) s.color = color
    mode === 'type' ? renderTyped() : redraw()
  }))
  document.querySelectorAll('[data-scale]').forEach(b => b.addEventListener('click', () => {
    scale = Number(b.dataset.scale)
    document.querySelectorAll('[data-scale]').forEach(x => x.setAttribute('aria-pressed', String(x === b)))
  }))
  nameIn.addEventListener('input', renderTyped)
  $('#png-width').addEventListener('input', redraw)
  $('#png-undo').addEventListener('click', () => { strokes.pop(); redraw() })
  $('#png-clear').addEventListener('click', () => { strokes.length = 0; redraw() })
  window.addEventListener('resize', () => (mode === 'type' ? renderTyped() : redraw()))
  document.fonts && document.fonts.ready.then(renderTyped)
  renderTyped()
})()
