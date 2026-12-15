
import { readFileSync } from 'node:fs'
import { TEMPLATE_LIBRARY } from './template-library.js'
import { cleanSigners, storeNewDoc, fail } from './service.js'

const COLORS = ['#2563eb', '#db2777', '#16a34a', '#ea580c', '#7c3aed', '#0891b2']

export function libraryList() {
  return TEMPLATE_LIBRARY.map(t => ({ key: t.key, title: t.title, category: t.category, blurb: t.blurb, roles: t.roles, fields: t.fields.length, file: '/templates/' + t.file }))
}

export async function createFromLibrary(ctx, user, body = {}) {
  const t = TEMPLATE_LIBRARY.find(x => x.key === String(body.key || ''))
  if (!t) throw fail(404, 'not_found', 'That library template doesn’t exist.')
  const asTemplate = !!body.template
  const bytes = readFileSync(new URL('../seo/assets/templates/' + t.file, import.meta.url))
  const signers = cleanSigners(t.roles.map((r, i) => ({ name: r, email: '', role: 'signer', color: COLORS[i % COLORS.length] })))
  const doc = await storeNewDoc(ctx, user, { name: t.title, template: asTemplate, signers, bytes, folder: body.folder || 'Sales' })
  const fields = t.fields.map(f => ({ ...f, id: crypto.randomUUID(), page: 0, signer: f.signer === 'me' ? 'me' : signers[f.signer]?.id || signers[0].id, required: f.signer === 'me' ? false : f.required !== false }))
  await ctx.db.query('update documents set fields=$2::jsonb, updated_at=now() where id=$1', [doc.id, JSON.stringify(fields)])
  return { ...doc, fields }
}
