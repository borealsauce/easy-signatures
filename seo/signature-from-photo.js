// Clean a photo of a signature into a transparent PNG. Runs in the browser; nothing is uploaded.
(() => {
  const $ = s => document.querySelector(s)
  const fileIn = $('#ph-file')
  const preview = $('#ph-preview')
  if (!fileIn || !preview) return
  let source = null
  let threshold = 210

  function clean(img) {
    const k = Math.min(1, 1400 / Math.max(img.width, img.height))
    const c = document.createElement('canvas')
    c.width = Math.max(1, Math.round(img.width * k))
    c.height = Math.max(1, Math.round(img.height * k))
    const ctx = c.getContext('2d')
    ctx.drawImage(img, 0, 0, c.width, c.height)
    const data = ctx.getImageData(0, 0, c.width, c.height)
    const a = data.data
    const soft = Math.max(20, threshold - 45)
    for (let i = 0; i < a.length; i += 4) {
      const l = 0.299 * a[i] + 0.587 * a[i + 1] + 0.114 * a[i + 2]
      if (l > threshold) a[i + 3] = 0
      else if (l > soft) a[i + 3] = Math.min(a[i + 3], Math.round((threshold - l) / (threshold - soft) * 255))
    }
    ctx.putImageData(data, 0, 0)
    return trim(c)
  }

  function trim(c) {
    const { width: w, height: h } = c
    const data = c.getContext('2d').getImageData(0, 0, w, h).data
    let x0 = w, y0 = h, x1 = -1, y1 = -1
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    }
    if (x1 < 0) return null
    const pad = Math.round(Math.min(w, h) * 0.04) + 4
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad)
    const out = document.createElement('canvas')
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1
    out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height)
    return out
  }

  function show() {
    if (!source) return
    const out = clean(source)
    const ctx = preview.getContext('2d')
    const r = preview.getBoundingClientRect(), d = Math.max(2, window.devicePixelRatio || 1)
    preview.width = Math.round(r.width * d); preview.height = Math.round(r.height * d)
    ctx.clearRect(0, 0, preview.width, preview.height)
    if (!out) { $('#ph-msg').textContent = 'No signature ink found. Try a darker photo, or lower the cleanup.'; return }
    const scale = Math.min(preview.width / out.width, preview.height / out.height) * 0.9
    const w = out.width * scale, h = out.height * scale
    ctx.drawImage(out, (preview.width - w) / 2, (preview.height - h) / 2, w, h)
    preview.dataset.ready = '1'
    $('#ph-msg').textContent = ''
  }

  fileIn.addEventListener('change', async () => {
    const f = fileIn.files[0]; if (!f) return
    try {
      const url = URL.createObjectURL(f)
      const img = new Image(); img.src = url; await img.decode(); URL.revokeObjectURL(url)
      source = img
      $('#ph-download').disabled = false
      show()
      window.edsTrack && window.edsTrack('pdf_tool_open', { tool: 'photo-signature' })
    } catch { $('#ph-msg').textContent = 'That image couldn’t be read. Try a PNG or JPG.' }
  })
  $('#ph-threshold').addEventListener('input', () => {
    threshold = Number($('#ph-threshold').value)
    $('#ph-threshold-val').textContent = String(threshold)
    show()
  })
  window.addEventListener('resize', show)
  $('#ph-download').addEventListener('click', () => {
    if (!source) { $('#ph-msg').textContent = 'Choose a photo of your signature first.'; return }
    const out = clean(source)
    if (!out) { $('#ph-msg').textContent = 'No signature ink found. Try a darker photo.'; return }
    const a = document.createElement('a')
    a.download = 'signature.png'
    a.href = out.toDataURL('image/png')
    document.body.appendChild(a); a.click(); a.remove()
    $('#ph-msg').textContent = 'Downloaded signature.png. The background is transparent, and nothing was uploaded.'
    $('#ph-next').hidden = false
    window.edsTrack && window.edsTrack('signature_download', { tool: 'photo' })
    window.edsTrack && window.edsTrack('send_prompt', { tool: 'photo' })
  })
})()
