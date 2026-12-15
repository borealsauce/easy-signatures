// Builds the library-only templates into seo/assets/templates (run: node scripts/build-library-extra.js).
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from './build-re-templates.js'
import { EXTRA_TEMPLATES } from './library-extra-templates.js'
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'templates')
for (const t of EXTRA_TEMPLATES) writeFileSync(join(out, t.file), await build(t))
console.log('wrote', EXTRA_TEMPLATES.length, 'templates')
