// Hebrew and other right-to-left text for sealed PDFs.
// Standard PDF fonts are WinAnsi, so a Hebrew letter cannot be drawn with Helvetica.
// Noto Sans Hebrew (SIL OFL) covers the Hebrew letters. Latin, digits, and punctuation
// stay in Helvetica. The Unicode bidi algorithm places each character, including numbers
// inside a Hebrew phrase.

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import fontkit from '@pdf-lib/fontkit'
import bidiFactory from 'bidi-js'

const here = dirname(fileURLToPath(import.meta.url))
const HEB_REG = readFileSync(join(here, '../assets/fonts/NotoSansHebrew-Regular.ttf'))
const HEB_BOLD = readFileSync(join(here, '../assets/fonts/NotoSansHebrew-Bold.ttf'))
const hebFace = fontkit.create(HEB_REG)
const bidi = bidiFactory()

export function hasHebrewGlyph(ch) {
  const cp = ch.codePointAt(0)
  return cp != null && hebFace.hasGlyphForCodePoint(cp)
}

// Strip bidi overrides so a name cannot spoof the direction of the line, and
// fold punctuation Helvetica and Noto Hebrew do not both contain.
export function cleanText(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF\uD800-\uDFFF]/g, '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00A0/g, ' ')
    .replace(/[ \t\r\n]+/g, ' ')
    .trim()
}

// direction: 'ltr' keeps an English certificate line left-aligned while Hebrew
// inside it still runs right to left. 'auto' follows the first strong letter,
// which is what a text field should do.
export function layoutLine(text, widthOf, direction = 'auto') {
  const dir = direction === 'ltr' || direction === 'rtl' ? direction : undefined
  const emb = bidi.getEmbeddingLevels(text, dir)
  const visualToLogical = bidi.getReorderedIndices(text, emb)
  const xAt = new Array(text.length)
  let x = 0
  const runs = []
  let run = null
  for (let v = 0; v < visualToLogical.length; v++) {
    const i = visualToLogical[v]
    const logical = text[i]
    const mirrored = (emb.levels[i] & 1) ? bidi.getMirroredCharacter(logical) : null
    const ch = mirrored || logical
    const w = widthOf(ch) || 0
    xAt[i] = x
    const kind = hasHebrewGlyph(logical) ? 'he' : 'latin'
    if (!run || run.kind !== kind) {
      run = { text: ch, x, kind }
      runs.push(run)
    } else run.text += ch
    x += w
  }
  return { width: x, base: emb.paragraphs[0]?.level || 0, xAt, runs }
}

export async function embedTextFonts(pd) {
  pd.registerFontkit(fontkit)
  const hebrew = await pd.embedFont(HEB_REG, { subset: true })
  const hebrewBold = await pd.embedFont(HEB_BOLD, { subset: true })
  return { hebrew, hebrewBold }
}

export function latinEncodable(font, text) {
  try { font.widthOfTextAtSize(text, 12); return true } catch { return false }
}

function widthOfChar(ch, size, latin, hebrew) {
  const font = hasHebrewGlyph(ch) ? hebrew : latin
  try { return font.widthOfTextAtSize(ch, size) } catch { return latin.widthOfTextAtSize('?', size) }
}

function drawRun(page, run, y, size, latin, hebrew, color) {
  const font = run.kind === 'he' ? hebrew : latin
  try { page.drawText(run.text, { x: run.x, y, size, font, color }) }
  catch {
    for (const ch of run.text) {
      try { page.drawText(ch, { x: run.x, y, size, font: latin, color }) } catch { /* skip a glyph neither font can draw */ }
    }
  }
}

// Draw one line. x is the left edge of the box, boxWidth the width available.
// Right-to-left lines sit against the right edge. Returns the font size used.
export function drawTextLine(page, raw, x, y, boxWidth, { size, latin, hebrew, color, direction = 'auto', minSize = 6 }) {
  const text = cleanText(raw)
  if (!text) return size
  if (latinEncodable(latin, text)) {
    const used = Math.min(size, boxWidth ? fitLatin(latin, text, size, boxWidth, minSize) : size)
    page.drawText(text, { x, y, size: used, font: latin, color })
    return used
  }
  let used = size
  let placed = layoutLine(text, ch => widthOfChar(ch, used, latin, hebrew), direction)
  while (boxWidth && used > minSize && placed.width > boxWidth) {
    used = Math.round((used - 0.5) * 10) / 10
    placed = layoutLine(text, ch => widthOfChar(ch, used, latin, hebrew), direction)
  }
  const x0 = placed.base === 1 && boxWidth ? x + Math.max(0, boxWidth - placed.width) : x
  for (const run of placed.runs) drawRun(page, { ...run, x: x0 + run.x }, y, used, latin, hebrew, color)
  return used
}

function fitLatin(font, text, size, boxWidth, minSize) {
  let used = size
  while (used > minSize && font.widthOfTextAtSize(text, used) > boxWidth) used = Math.round((used - 0.5) * 10) / 10
  return used
}

export function wrapText(raw, size, maxWidth, latin, hebrew) {
  const text = cleanText(raw)
  if (!text) return []
  const width = s => {
    if (latinEncodable(latin, s)) return latin.widthOfTextAtSize(s, size)
    return layoutLine(s, ch => widthOfChar(ch, size, latin, hebrew), 'ltr').width
  }
  const words = text.split(' ')
  const lines = []
  let line = ''
  for (const word of words) {
    const next = line ? line + ' ' + word : word
    if (line && width(next) > maxWidth) { lines.push(line); line = word } else line = next
  }
  if (line) lines.push(line)
  return lines
}
