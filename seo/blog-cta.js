// Shows a dismissible free-send prompt after a reader scrolls halfway through a blog post.
(() => {
  if (sessionStorage.getItem('eds_blog_cta') === '1') return
  const bar = document.getElementById('blog-cta')
  if (!bar) return
  const close = bar.querySelector('[data-blog-cta-close]')
  let shown = false
  const show = () => {
    if (shown) return
    shown = true
    bar.hidden = false
    try { window.edsTrack && window.edsTrack('send_prompt', { page: location.pathname, source: 'blog-scroll' }) } catch {}
  }
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (max > 0 && window.scrollY / max >= 0.5) show()
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  if (close) close.addEventListener('click', () => {
    bar.hidden = true
    try { sessionStorage.setItem('eds_blog_cta', '1') } catch {}
  })
})()
