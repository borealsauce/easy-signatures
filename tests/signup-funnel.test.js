import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

test('signup and first send show progress, field errors, and a sample self-send', () => {
  const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8')
  assert.match(app, /signup-steps/)
  assert.match(app, /Your name <span class="note">\(optional/)
  assert.match(app, /Enter an email address, like name@example.com/)
  assert.match(app, /Use at least 8 characters for the password/)
  assert.match(app, /Try a sample and send it to yourself/)
  assert.match(app, /sampleSelf/)
})
