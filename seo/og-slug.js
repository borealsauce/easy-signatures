// Stable file name for a page's Open Graph image.
export function ogSlug(path) {
  if (!path || path === '/') return 'home'
  return path.replace(/^\//, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
}

export function ogImagePath(path) {
  return '/og/p/' + ogSlug(path) + '.png'
}
