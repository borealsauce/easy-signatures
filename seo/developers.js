// Public developer docs: REST API, webhooks, embedded signing, and no-code (Make / Zapier) setups. Facts match server/developer.js and server/webhooks.js.
const card = (id, inner) => '<section class="card" id="' + id + '"><div class="prose">' + inner + '</div></section>'
const code = s => '<pre tabindex="0" style="white-space:pre-wrap;overflow-x:auto;font-size:13px;background:#f8fafc;border:1px solid #e2e8f0;padding:12px;border-radius:8px"><code>' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre>'
const tbl = (head, rows) => '<div class="tbl-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'

const NODE_VERIFY = `import crypto from 'node:crypto'

// rawBody: the exact request body string; header: req.headers['x-eds-signature-v2']
export function verifyEds(secret, rawBody, header, toleranceSec = 300) {
  const m = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(header || '')
  if (!m) return false
  if (Math.abs(Date.now() / 1000 - Number(m[1])) > toleranceSec) return false // replay guard
  const want = crypto.createHmac('sha256', secret).update(m[1] + '.' + rawBody).digest('hex')
  return crypto.timingSafeEqual(Buffer.from(want), Buffer.from(m[2]))
}`

const PY_VERIFY = `import hmac, hashlib, re, time

def verify_eds(secret: str, raw_body: bytes, header: str, tolerance: int = 300) -> bool:
    m = re.fullmatch(r"t=(\d+),v1=([0-9a-f]{64})", header or "")
    if not m or abs(time.time() - int(m.group(1))) > tolerance:
        return False
    signed = m.group(1).encode() + b"." + raw_body
    want = hmac.new(secret.encode(), signed, hashlib.sha256).hexdigest()
    return hmac.compare_digest(want, m.group(2))`

const SEND_REQ = `curl -X POST https://easydigitalsignatures.com/api/v1/documents/send \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "templateId": "YOUR_TEMPLATE_ID",
    "name": "Acme NDA - Alex Client",
    "signers": [{ "role": "Client", "name": "Alex Client", "email": "alex@example.com" }],
    "message": "Please review and sign.",
    "expiresDays": 14,
    "redirectUrl": "https://example.com/thanks"
  }'`

const SEND_RES = `{
  "ok": true,
  "id": "9b2f…",
  "name": "Acme NDA - Alex Client",
  "status": "sent",
  "billingSource": "credit",
  "links": [{
    "name": "Alex Client",
    "email": "alex@example.com",
    "role": "signer",
    "url": "https://easydigitalsignatures.com/#/sign/…",
    "embedUrl": "https://easydigitalsignatures.com/embed/sign/…",
    "accessCode": null
  }]
}`

const HOOK_BODY = `{
  "event": "document.signed",
  "created": "2026-12-14T21:04:11.512Z",
  "data": {
    "documentId": "9b2f…",
    "name": "Acme NDA - Alex Client",
    "completed": "2026-12-14T21:04:10.987Z",
    "verifyUrl": "https://easydigitalsignatures.com/verify/9b2f…"
  }
}`

const STATUS_RES = `{
  "id": "9b2f…",
  "name": "Acme NDA - Alex Client",
  "status": "waiting",
  "ordered": true,
  "created": "2026-12-14T20:00:00.000Z",
  "scheduledAt": null,
  "sent": "2026-12-14T20:00:05.000Z",
  "expiresAt": "2026-12-28T20:00:05.000Z",
  "completed": null,
  "contentDeleted": false,
  "verifyUrl": null,
  "sha256": null,
  "signers": [
    { "name": "Alex Client", "email": "alex@example.com", "role": "signer", "order": 1,
      "status": "viewed", "viewedAt": "2026-12-14T20:10:00.000Z", "signedAt": null,
      "declinedAt": null, "declineReason": null }
  ]
}`

const EMBED = `<iframe src="EMBED_URL" style="width:100%;height:900px;border:0" title="Sign document"></iframe>
<script>
window.addEventListener('message', e => {
  if (e.origin !== 'https://easydigitalsignatures.com') return
  if (e.data?.source !== 'easy-digital-signatures') return
  // e.data.type: 'eds.loaded' | 'eds.signed' | 'eds.declined' | 'eds.error'
  // eds.signed also has e.data.status: 'waiting' (others still to sign) or 'completed'
})
<\/script>`

export const DEV_PAGES = [{
  path: '/developers',
  title: 'E-Signature API, Webhooks and Embedded Signing | Easy Digital Signatures',
  description: 'Developer docs for Easy Digital Signatures: send documents from a template with a REST API, get signed webhooks with retries, embed signing in your app, and connect Make or Zapier.',
  crumb: 'Developers', h1: 'API, webhooks, and embedded signing',
  lede: 'Send a template for signature with one API call, get a signed webhook when it is done, and let people sign inside your own app. No API plan to buy: each send uses one document from your balance, the same as sending from the dashboard.',
  ctaHref: '/#/signup', cta: 'Get an API key',
  body: [
    card('contents', '<h2>On this page</h2><ul class="devtoc" style="columns:2;gap:24px"><li><a href="#reference">Endpoint reference</a></li><li><a href="#start">Get started</a></li><li><a href="#templates">List templates</a></li><li><a href="#send">Send a document from a template</a></li><li><a href="#status">Check a document’s status</a></li><li><a href="#download">Download the signed PDF and certificate</a></li><li><a href="#list">List documents</a></li><li><a href="#manage">Void a document or send a reminder</a></li><li><a href="#webhooks">Webhooks</a></li><li><a href="#embed">Embedded signing</a></li><li><a href="#nocode">No-code: Make and Zapier</a></li></ul>'),
    card('reference', '<h2>Endpoint reference</h2><p>Base URL: <code>https://easydigitalsignatures.com</code>. All endpoints need <code>Authorization: Bearer YOUR_API_KEY</code>.</p><div style="overflow-x:auto"><table><thead><tr><th>Method</th><th>Endpoint</th><th>What it does</th></tr></thead><tbody>' + [
      ['GET', '/api/v1/templates', 'List your templates with their IDs and role names.'],
      ['POST', '/api/v1/documents/send', 'Create and send a document from a template. Uses one document from your balance.'],
      ['GET', '/api/v1/documents', 'List documents, with status, search, and paging.'],
      ['GET', '/api/v1/documents/{id}', 'Get one document’s status and its recipients.'],
      ['GET', '/api/v1/documents/{id}/download', 'Download the sealed PDF of a completed document.'],
      ['GET', '/api/v1/documents/{id}/certificate', 'Download the certificate of completion of a completed document.'],
      ['POST', '/api/v1/documents/{id}/void', 'Cancel a document that is still out for signature, with an optional reason.'],
      ['POST', '/api/v1/documents/{id}/remind', 'Email a reminder to recipients who have not signed, or to one recipient.']
    ].map(r => '<tr><td><code>' + r[0] + '</code></td><td><code>' + r[1] + '</code></td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table></div>'),
    card('start', '<h2>Get started</h2><ol><li>Create a free account and build a template: upload a PDF, place the fields, and name each signer role (for example "Client").</li><li>Open <a href="/#/developer">Developer</a> in the app and create an API key. It is shown once, so store it in a secret manager.</li><li>Call <code>GET /api/v1/templates</code> to get the template ID and role names, then <code>POST /api/v1/documents/send</code>.</li></ol><p>Every request uses <code>Authorization: Bearer YOUR_API_KEY</code> over HTTPS. Responses are JSON. Errors look like <code>{"error": "code", "message": "Readable text"}</code>.</p>'),
    card('templates', '<h2>List templates</h2><p><code>GET /api/v1/templates</code> returns <code>{"templates": [{"id", "name", "roles": [{"id", "name", "role"}], "fields"}]}</code>. <code>roles[].name</code> is the role name you match in the send call, and <code>fields</code> is the number of fields on the template.</p>'),
    card('send', '<h2>Send a document from a template</h2>' + code(SEND_REQ) + tbl(['Field', 'Required', 'Notes'], [
      ['<code>templateId</code>', 'Yes', 'From <code>GET /api/v1/templates</code>.'],
      ['<code>signers</code>', 'Yes', 'One object per role: <code>role</code>, <code>name</code>, <code>email</code>. Matched to template roles by role name (not case-sensitive), or by position if no role name matches.'],
      ['<code>name</code>', 'No', 'Document name shown to signers. Defaults to the template name.'],
      ['<code>message</code>', 'No', 'Email message, up to 2,000 characters. Defaults to the template message.'],
      ['<code>expiresDays</code>', 'No', 'Days before the signing links close (1–365). Defaults to the template setting.'],
      ['<code>signers[].privateMessage</code>', 'No', 'A private note for that recipient only (up to 1,000 characters). It appears in their email and on their signing page. If omitted, the note saved on the template role is used.'],
      ['<code>emailSubject</code>', 'No', 'Subject line for the signing invitation and reminder emails, up to 150 characters. You can use <code>{document}</code>, <code>{sender}</code> and <code>{recipient}</code>. Defaults to the subject saved on the template, or the standard subject if there is none.'],
      ['<code>redirectUrl</code>', 'No', 'An https:// page that remote signers are sent to 5 seconds after they finish. Defaults to the template setting.']
    ]) + '<p>A successful send returns <b>201</b>:</p>' + code(SEND_RES) + '<p><code>url</code> is the normal signing link (it is also emailed to the signer). <code>embedUrl</code> is the same link for an iframe, see <a href="#embed">embedded signing</a>. <code>accessCode</code> is set only when the template requires an emailed access code.</p>' + tbl(['Status', 'Meaning'], [
      ['401 <code>auth</code>', 'Missing, wrong, or revoked API key.'],
      ['403 <code>email_unverified</code>', 'Confirm the account email before sending.'],
      ['400', 'Bad input, for example a missing <code>templateId</code>, an invalid email, or a template that is not ready to send.'],
      ['402 <code>payment_required</code>', 'No documents left. Buy a pack in the app (1 for $1, 10 for $5, 50 for $10), then retry.']
    ])),
    card('status', '<h2>Check a document’s status</h2><p><code>GET /api/v1/documents/{id}</code>, using the <code>id</code> returned by the send call, returns the document status and each recipient’s progress. Only API keys on the account that owns the document can read it; other keys get 404.</p>' + code(STATUS_RES) + tbl(['Field', 'Meaning'], [
      ['<code>status</code>', '<code>draft</code>, <code>scheduled</code>, <code>sent</code>, <code>waiting</code> (at least one person opened it), <code>completed</code>, <code>declined</code>, <code>expired</code>, or <code>voided</code>.'],
      ['<code>scheduledAt</code>, <code>sent</code>, <code>expiresAt</code>, <code>completed</code>', 'Times in UTC, or <code>null</code> when they don’t apply.'],
      ['<code>signers[]</code>', '<code>name</code>, <code>email</code>, <code>role</code>, <code>order</code>, <code>status</code> (<code>pending</code>, <code>viewed</code>, <code>signed</code>, <code>approved</code>, <code>declined</code>, or <code>copied</code>), <code>viewedAt</code>, <code>signedAt</code>, <code>declinedAt</code>, <code>declineReason</code>.'],
      ['<code>verifyUrl</code>, <code>sha256</code>', 'Set once the document is completed: the public verification page and the SHA-256 fingerprints of the original, the signed content, and the complete file.'],
      ['<code>contentDeleted</code>', '<code>true</code> if the owner deleted the document’s files. The status and audit record remain.']
    ]) + '<p>Signing links and access codes are never returned by this endpoint. For real-time updates, use webhooks instead of polling.</p>'),
    card('download', '<h2>Download the signed PDF and certificate</h2><p>Once a document is completed, download the sealed PDF or its certificate of completion as a PDF. Both calls return the file itself (<code>application/pdf</code>).</p>' + code(`curl -L https://easydigitalsignatures.com/api/v1/documents/{id}/download \n  -H "Authorization: Bearer YOUR_API_KEY" -o signed.pdf\n\ncurl -L https://easydigitalsignatures.com/api/v1/documents/{id}/certificate \n  -H "Authorization: Bearer YOUR_API_KEY" -o certificate.pdf`) + tbl(['Response', 'Meaning'], [['<code>200</code>', 'The PDF file.'], ['<code>404</code>', 'No document with that id on your account.'], ['<code>409</code>', 'The document is not completed yet.'], ['<code>410</code>', 'The owner deleted the document’s files.']])),
    card('list', '<h2>List documents</h2><p><code>GET /api/v1/documents</code> lists the documents on your account, newest first, with each recipient’s progress. Templates are not included.</p>' + tbl(['Query', 'Default', 'Meaning'], [
      ['<code>status</code>', 'all', 'One of <code>draft</code>, <code>scheduled</code>, <code>sent</code>, <code>waiting</code>, <code>completed</code>, <code>declined</code>, <code>expired</code>, <code>voided</code>. <code>waiting</code> also includes documents nobody has opened yet (<code>sent</code>).'],
      ['<code>q</code>', '', 'Text in the document name or folder.'],
      ['<code>limit</code>', '25', 'Up to 100 per page.'],
      ['<code>offset</code>', '0', 'Skip this many documents, for paging.']
    ]) + '<p>The response is <code>{"total", "limit", "offset", "documents": [...]}</code>. Each document has <code>id</code>, <code>name</code>, <code>status</code>, <code>created</code>, <code>sent</code>, <code>completed</code>, <code>expiresAt</code>, and <code>signers</code> (<code>name</code>, <code>email</code>, <code>role</code>, <code>status</code>). Signing links are never listed.</p>'),
    card('webhooks', '<h2>Webhooks</h2><p>Add an endpoint on the <a href="/#/developer">Developer</a> page. We POST JSON when a document is <code>document.signed</code> (everyone finished), <code>document.declined</code>, <code>document.expired</code>, or <code>document.voided</code> (you canceled it). The <b>Send test</b> button sends a <code>webhook.test</code> event.</p>' + code(HOOK_BODY) + tbl(['Event', '<code>data</code> fields'], [
      ['<code>document.signed</code>', '<code>documentId</code>, <code>name</code>, <code>completed</code>, <code>verifyUrl</code>'],
      ['<code>document.declined</code>', '<code>documentId</code>, <code>name</code>, <code>reason</code>, <code>signer</code> (<code>name</code>, <code>email</code>)'],
      ['<code>document.expired</code>', '<code>documentId</code>, <code>name</code>, <code>waiting</code> (names of people who had not signed)'],
      ['<code>document.voided</code>', '<code>documentId</code>, <code>name</code>, <code>reason</code>'],
      ['<code>webhook.test</code>', '<code>message</code>, <code>webhookId</code>']
    ]) + '<h3>Headers</h3><ul><li><code>X-EDS-Event</code>: the event name.</li><li><code>X-EDS-Delivery</code>: a unique delivery ID. Retries reuse it, so use it to skip duplicates.</li><li><code>X-EDS-Timestamp</code>: Unix seconds when this attempt was signed.</li><li><code>X-EDS-Signature-V2</code>: <code>t=TIMESTAMP,v1=HEX</code>, where HEX is the HMAC-SHA256 of <code>TIMESTAMP + "." + raw body</code> using your webhook secret.</li><li><code>X-EDS-Signature</code>: older format, <code>sha256=</code> HMAC of the body only. Prefer V2, which also protects against replays.</li></ul><h3>Verify the signature</h3><p>Use the raw request body, before any JSON parsing.</p>' + code(NODE_VERIFY) + code(PY_VERIFY) + '<h3>Delivery and retries</h3><ul><li>Return any 2xx within 5 seconds. Do slow work after you respond.</li><li>Anything else (an error status, a timeout, or a redirect, which we don’t follow) is retried, up to 6 attempts in all, waiting at least 5 minutes, 30 minutes, 2 hours, 12 hours, and 24 hours between attempts. Retries run with our background jobs, so one can arrive later than that minimum.</li><li>The Developer page lists each delivery with its status code, attempts, and next retry, and has a <b>Redeliver</b> button.</li><li>Endpoints must use https://. Private and internal network addresses are refused.</li></ul>'),
    card('embed', '<h2>Embedded signing</h2><p>Let people sign inside your website or app instead of opening an email link. On the Developer page, list up to 5 sites (origins such as <code>https://app.example.com</code>) that may embed your signing pages. Then put the <code>embedUrl</code> from the send response in an iframe:</p>' + code(EMBED) + '<ul><li>The embedded page has no Easy Digital Signatures header or menu, only the document and the signing controls.</li><li>The page sends a <code>Content-Security-Policy: frame-ancestors</code> header that names only your listed sites, so browsers refuse to show it in a frame anywhere else. With no sites listed, embedding is off.</li><li>Events are posted only to your listed sites. They tell your page what happened, but treat the <code>document.signed</code> webhook (or the API) as the source of truth before you act on a signature.</li><li>The signer still sees the electronic-signature consent and the same audit trail and certificate are recorded.</li></ul>'),
    card('manage', '<h2>Void a document or send a reminder</h2><p><code>POST /api/v1/documents/{id}/void</code> cancels a document that is still out for signature. A <code>reason</code> of at least 3 characters is required, and recipients who already have the document are emailed with it. Their signing links stop working. The response includes how many people were notified and the updated document.</p>' + code(`curl -X POST https://easydigitalsignatures.com/api/v1/documents/{id}/void \n  -H "Authorization: Bearer YOUR_API_KEY" \n  -H "Content-Type: application/json" \n  -d '{"reason": "Wrong price in section 4"}'`) + '<p><code>POST /api/v1/documents/{id}/remind</code> emails a reminder to everyone who still needs to sign (in an ordered document, only the person whose turn it is). Add <code>signerId</code> to remind one recipient instead; recipient ids are in <code>signers[].id</code> from the status endpoint. Each document can be reminded once every 24 hours, and each recipient once every 24 hours when reminded individually.</p>' + code(`curl -X POST https://easydigitalsignatures.com/api/v1/documents/{id}/remind \n  -H "Authorization: Bearer YOUR_API_KEY" \n  -H "Content-Type: application/json" \n  -d '{"signerId": "RECIPIENT_ID"}'`) + tbl(['Status', 'Meaning'], [['<code>400</code>', 'Void without a reason of at least 3 characters.'],['<code>404</code>', 'No document with that id on your account, or no such recipient.'],['<code>409</code>', 'The document is not out for signature (for example a draft, completed, or already voided), or the recipient already signed, declined, or is not up yet.'],['<code>429</code>', 'A reminder was already sent in the last 24 hours.']])),
    card('nocode', '<h2>No-code: Make and Zapier</h2><p>We don’t have our own app in the Make or Zapier directories yet. Both tools can use the webhooks and API above.</p><h3>Make</h3><ol><li>In a new scenario, add the <b>Webhooks</b> app’s <b>Custom webhook</b> trigger and copy its URL.</li><li>Paste that URL as a webhook endpoint on our Developer page and press <b>Send test</b> so Make learns the data structure.</li><li>Add the next steps, for example a row in Google Sheets with <code>data.name</code> and <code>data.completed</code>.</li><li>To send documents from Make, use the <b>HTTP</b> app’s <b>Make a request</b> module: POST to <code>/api/v1/documents/send</code> with the Authorization header and the JSON body above.</li></ol><h3>Zapier</h3><ol><li>Use <b>Webhooks by Zapier</b> with the <b>Catch Hook</b> trigger and paste its URL as a webhook endpoint here. Zapier lists Webhooks by Zapier as a premium app, which needs a paid Zapier plan.</li><li>For sending, use a Webhooks by Zapier <b>POST</b> action with the same URL, header, and body as the API example.</li></ol><p>Zapier and Make catch-hook URLs can’t check our signature header, so keep those URLs private, and check <code>data.documentId</code> with your records before you act.</p>'),
    card('more', '<h2>Other things you can automate without code</h2><ul><li><b>Bulk send</b>: one template to many people from a CSV, with extra columns filling the sender’s fields. See <a href="/#/bulk">Bulk send</a> in the app.</li><li><b>Public signing links</b>: a reusable link for a template that anyone can open and sign, for example on your website.</li><li><b>Automatic reminders</b>, <b>expiry</b>, and the <b>after-signing page</b> are template settings, so API sends inherit them. <b>Scheduled sending</b> (pick a date and time) is available in the app.</li><li><b>Proof</b>: every completed document has a certificate of completion and a SHA-256 fingerprint that anyone can check at <a href="/verify">/verify</a>.</li></ul>')
  ].join('\n'),
  faqs: [
    ['Do I need a paid API plan?', 'No. The API is included. Each document you send through it uses one document from your balance, the same as the dashboard: your first is free, then $1 each, 10 for $5, or 50 for $10.'],
    ['Is there a sandbox?', 'Not a separate one. Send to your own email addresses while you build. Every document you send uses one from your balance.'],
    ['Can I create a document from a PDF through the API?', 'Not yet. The API sends from templates, which hold the PDF and field positions. Build the template once in the app, then send it as often as you like.'],
    ['How do I know a webhook really came from you?', 'Check the X-EDS-Signature-V2 header with your webhook secret as shown above, and reject timestamps older than 5 minutes.']
  ]
}].map(p => ({ ...p, body: p.body }))
