// A file name that keeps Hebrew and other letters. Only characters that break
// a file name on Windows or in an email attachment are removed.
export function fileStem(name, fallback = 'document') {
  const cleaned = String(name || '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80)
  return cleaned || fallback
}
