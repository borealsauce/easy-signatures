import test from 'node:test'
import assert from 'node:assert/strict'
import { crc32 as nodeCrc } from 'node:zlib'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { makeZip, crc32, uniqueNames, safeEntryName } from '../shared/zip.js'

test('crc32 matches zlib', () => {
  const b = new TextEncoder().encode('Easy Digital Signatures %PDF-1.7 ' + 'x'.repeat(1000))
  assert.equal(crc32(b), nodeCrc(b))
})

test('names are made safe and unique', () => {
  assert.equal(safeEntryName('Sales/../Lease: A?.pdf'), 'Sales/_/Lease_ A_.pdf')
  assert.deepEqual(uniqueNames(['a.pdf', 'A.pdf', 'a.pdf', 'b']), ['a.pdf', 'A (2).pdf', 'a (3).pdf', 'b'])
})

test('zip round-trips through python zipfile with folders and unicode names', () => {
  const files = [
    { name: 'Sales/Lease – Smith_signed.pdf', bytes: new TextEncoder().encode('%PDF-1.4 one') },
    { name: 'Sales/Lease – Smith_signed.pdf', bytes: new TextEncoder().encode('%PDF-1.4 two') },
    { name: 'HR/Offer_certificate.pdf', bytes: new Uint8Array(70000).map((_, i) => i % 251) }
  ]
  const zip = makeZip(files, new Date(2026, 11, 14, 12, 30, 10))
  const dir = mkdtempSync(join(tmpdir(), 'eds-zip-'))
  const path = join(dir, 'out.zip')
  writeFileSync(path, zip)
  const py = spawnSync('python3', ['-c', 'import zipfile,sys,json\nz=zipfile.ZipFile(sys.argv[1])\nassert z.testzip() is None\nprint(json.dumps([[i.filename,i.file_size,len(z.read(i))] for i in z.infolist()]))', path], { encoding: 'utf8' })
  if (py.error) return // python not available
  assert.equal(py.status, 0, py.stderr)
  const list = JSON.parse(py.stdout)
  assert.deepEqual(list.map(x => x[0]), ['Sales/Lease – Smith_signed.pdf', 'Sales/Lease – Smith_signed (2).pdf', 'HR/Offer_certificate.pdf'])
  assert.equal(list[2][1], 70000)
})
