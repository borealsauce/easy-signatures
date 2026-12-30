import { APP_LD, SITE } from './layout.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`

// Short glossary entries. General information, not legal advice.
const TERMS = [
  ['audit-trail', 'Audit trail', 'A record of what happened to a document: who was asked to sign, when they opened it, and when they signed. Easy Digital Signatures adds that record to the finished PDF as a certificate.', ['certificate-of-completion', 'hash-chain', 'timestamp']],
  ['esign-act', 'ESIGN Act', 'The federal Electronic Signatures in Global and National Commerce Act. It says a signature or contract generally cannot be denied legal effect just because it is electronic, for transactions in interstate commerce. Some documents, such as wills, are excluded.', ['ueta', 'electronic-signature', 'consumer-consent']],
  ['ueta', 'UETA', 'The Uniform Electronic Transactions Act, a model state law. Most states adopted it. It treats electronic records and signatures as valid when the parties agree to do business electronically.', ['esign-act', 'electronic-signature', 'intent-to-sign']],
  ['signer-authentication', 'Signer authentication', 'Steps used to check that the person signing is the person who was invited. A common method is a unique link sent to the signer’s email. Stronger checks, such as an ID scan, are a separate feature and are not the same as the signature itself.', ['email-signing-link', 'signer', 'audit-trail']],
  ['tamper-evident', 'Tamper-evident', 'A finished file is tamper-evident when a later change can be detected. A hash of the signed PDF lets someone check whether the file still matches the copy that was completed.', ['sha-256', 'document-hash', 'flattened-pdf']],
  ['certificate-of-completion', 'Certificate of completion', 'A page or file that summarizes the signing: names, email addresses, and times. It travels with the signed PDF so the parties can keep the record.', ['audit-trail', 'timestamp', 'signer']],
  ['hash-chain', 'Hash chain', 'A sequence in which each audit event includes a hash of the event before it. If an earlier event is changed, the chain no longer matches.', ['audit-trail', 'sha-256', 'tamper-evident']],
  ['electronic-signature', 'Electronic signature', 'An electronic sound, symbol, or process attached to a record and used with intent to sign. Typing a name, drawing a signature, or clicking to adopt a signature can all be electronic signatures when the intent is there.', ['digital-signature', 'intent-to-sign', 'esign-act']],
  ['digital-signature', 'Digital signature', 'A signature created with cryptography, often a certificate and a private key. It is one way to sign electronically. Not every electronic signature is a digital signature.', ['electronic-signature', 'pki', 'certificate-authority']],
  ['electronic-vs-digital-signature', 'Electronic signature vs digital signature', 'An electronic signature is the legal idea: a person intended to sign a record electronically. A digital signature is a technical method that uses cryptography. A drawn signature on a PDF can be an electronic signature without being a digital signature.', ['electronic-signature', 'digital-signature', 'pki']],
  ['consumer-consent', 'Consumer consent', 'Under ESIGN, a consumer must agree to receive records electronically before a business can rely on electronic delivery for certain disclosures. The consent rules are specific. This glossary is not legal advice.', ['esign-act', 'electronic-record', 'intent-to-sign']],
  ['intent-to-sign', 'Intent to sign', 'The signer meant the mark or click to be their signature. A signature image pasted without that intent is not the same thing.', ['electronic-signature', 'adopt-signature', 'ueta']],
  ['electronic-record', 'Electronic record', 'A contract or other record created, stored, or sent electronically. ESIGN and UETA generally allow electronic records to satisfy a writing requirement, with listed exceptions.', ['esign-act', 'ueta', 'record-retention']],
  ['wet-signature', 'Wet signature', 'A signature made with ink on paper. Some documents still require a wet signature, a notary, or recording. Check the document and the law that applies.', ['electronic-signature', 'notarization', 'esign-act']],
  ['notarization', 'Notarization', 'A notary confirms identity and witnesses a signature under state notary law. An electronic signature is not automatically a notarization. Remote online notarization has its own rules.', ['wet-signature', 'signer-authentication', 'ueta']],
  ['signer', 'Signer', 'A person asked to sign a document. On Easy Digital Signatures, a signer opens an email link and signs in the browser. The signer does not need an account.', ['sender', 'email-signing-link', 'signing-order']],
  ['sender', 'Sender', 'The person who uploads the document, places fields, and emails the signing request. The sender needs an account. Signers do not.', ['signer', 'envelope', 'document-credit']],
  ['envelope', 'Envelope', 'A term some e-signature products use for one sending: the document or set of documents in that request. Easy Digital Signatures charges per document credit, not per envelope allowance.', ['document-credit', 'sender', 'signer']],
  ['document-credit', 'Document credit', 'One credit sends one document for signature, however many people sign it. The first document is free. After that, credits are $1 each, 10 for $5, or 50 for $10.', ['envelope', 'sender', 'pay-per-document']],
  ['pay-per-document', 'Pay per document', 'Pricing that charges when you send a document, instead of a monthly subscription. It fits uneven volume. A subscription can cost less if you send a large, steady volume.', ['document-credit', 'envelope', 'sender']],
  ['signing-order', 'Signing order', 'A setting that asks people to sign one after another. Later signers wait until the person before them has signed. Without it, everyone can sign at the same time.', ['signer', 'countersignature', 'reminder']],
  ['countersignature', 'Countersignature', 'A second signature, often the sender signing after the other party. Signing order can put the countersignature last.', ['signing-order', 'signer', 'sender']],
  ['signature-field', 'Signature field', 'A marked spot on the PDF where a signer adds a signature. Other fields can collect initials, a date, a name, or text.', ['initials-field', 'date-field', 'adopt-signature']],
  ['initials-field', 'Initials field', 'A field for a signer’s initials, often used on each page or next to a change. Initials show the signer reviewed that spot. They are not a substitute for the signature the document requires.', ['signature-field', 'signer', 'adopt-signature']],
  ['date-field', 'Date field', 'A field that records the date a person signed, or a date the signer types. The audit trail also records the time of signing.', ['signature-field', 'timestamp', 'audit-trail']],
  ['adopt-signature', 'Adopt a signature', 'The step where a signer draws, types, or uploads a signature and applies it to the document. Adopting a signature is how the signer shows intent to sign that field.', ['intent-to-sign', 'signature-field', 'electronic-signature']],
  ['email-signing-link', 'Email signing link', 'A unique link sent to the signer’s email. Opening the link is how the signer reaches the document. Anyone who has the link may be able to open it, so the email address should be one the signer controls.', ['signer-authentication', 'signer', 'reminder']],
  ['reminder', 'Reminder', 'An email sent when a document is still waiting for a signature. Reminders do not change the document. They ask the signer to finish.', ['signer', 'expiration', 'email-signing-link']],
  ['expiration', 'Expiration', 'A date after which a signing link stops working. The sender can set it so an old request does not stay open forever.', ['reminder', 'void', 'sender']],
  ['void', 'Void', 'Canceling a signing request before it is complete. After a request is voided, the old link no longer works. A completed document is not voided by this step.', ['expiration', 'sender', 'audit-trail']],
  ['timestamp', 'Timestamp', 'The date and time recorded for an event, such as when a signer opened the link or signed. Timestamps are part of the audit trail.', ['audit-trail', 'certificate-of-completion', 'date-field']],
  ['sha-256', 'SHA-256', 'A hash function. It turns a file into a fixed fingerprint. If the file changes, the fingerprint changes. Easy Digital Signatures uses SHA-256 fingerprints so a completed PDF can be checked later.', ['document-hash', 'tamper-evident', 'hash-chain']],
  ['document-hash', 'Document hash', 'The fingerprint of a document. Comparing the hash of a file you received with the hash recorded at completion shows whether the file is the same.', ['sha-256', 'tamper-evident', 'flattened-pdf']],
  ['flattened-pdf', 'Flattened PDF', 'A PDF in which signatures and filled fields are written into the page, so they are not separate editable fields. The parties receive the same finished copy.', ['tamper-evident', 'signature-field', 'document-hash']],
  ['pki', 'PKI', 'Public key infrastructure: certificates and keys used to create and check digital signatures. A simple electronic signature does not always use PKI.', ['digital-signature', 'certificate-authority', 'electronic-signature']],
  ['certificate-authority', 'Certificate authority', 'An organization that issues digital certificates used in PKI. A certificate of completion from an e-signature service is a different thing: it is a record of the signing, not a PKI certificate.', ['pki', 'digital-signature', 'certificate-of-completion']],
  ['record-retention', 'Record retention', 'Keeping the signed PDF and its certificate for as long as the parties or the law require. How long to keep a record depends on the document. This is not legal advice.', ['electronic-record', 'audit-trail', 'certificate-of-completion']],
  ['ip-address', 'IP address', 'The network address recorded when someone opens or signs a document. It is one fact in an audit trail. It does not by itself prove who was at the keyboard.', ['audit-trail', 'signer-authentication', 'timestamp']]
]

const bySlug = Object.fromEntries(TERMS.map(t => [t[0], t]))

function termPage([slug, name, def, related], index) {
  const prev = TERMS[(index + TERMS.length - 1) % TERMS.length]
  const next = TERMS[(index + 1) % TERMS.length]
  const links = related.map(s => `<li><a href="/glossary/${s}">${bySlug[s][1]}</a></li>`).join('')
  return {
    path: '/glossary/' + slug,
    title: `${name}: e-signature glossary`,
    description: `${def}`.slice(0, 155),
    crumb: name,
    eyebrow: 'Glossary',
    h1: name,
    lede: def,
    lastmod: '2026-12-30',
    jsonld: [APP_LD, {
      '@context': 'https://schema.org',
      '@type': 'DefinedTerm',
      name,
      description: def,
      url: SITE + '/glossary/' + slug,
      inDefinedTermSet: SITE + '/glossary'
    }],
    body: [
      card(`<h2>What it means</h2><p>${def}</p><p>This is a short definition for people sending or signing documents. It is not legal advice.</p>`),
      card(`<h2>Related terms</h2><ul>${links}</ul><p><a href="/glossary/${prev[0]}">Previous: ${prev[1]}</a> · <a href="/glossary">Back to the e-signature glossary</a> · <a href="/glossary/${next[0]}">Next: ${next[1]}</a></p>`)
    ].join('\n'),
    related: { name: 'glossary', links: [['/glossary', 'E-signature glossary'], ...related.map(s => ['/glossary/' + s, bySlug[s][1]])] },
    faqs: [
      [`What is ${name.toLowerCase()}?`, def],
      ['Is this legal advice?', 'No. These definitions are general information. Rules differ by document and by state. Ask a lawyer about a specific document.']
    ]
  }
}

const hubLinks = TERMS.map(([slug, name]) => `<li><a href="/glossary/${slug}">${name}</a></li>`).join('')

export const GLOSSARY_PAGES = [
  {
    path: '/glossary',
    title: 'E-signature glossary: audit trail, ESIGN Act, UETA, and more',
    description: 'Short definitions of e-signature terms, including audit trail, ESIGN Act, UETA, signer authentication, and certificate of completion. Each term has its own page.',
    crumb: 'Glossary',
    eyebrow: 'Glossary',
    h1: 'E-signature glossary',
    lede: 'Plain definitions for the words that show up when you send or sign a document. Each term has its own short page.',
    lastmod: '2026-12-30',
    jsonld: [APP_LD, {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: 'E-signature glossary',
      url: SITE + '/glossary',
      hasDefinedTerm: TERMS.map(([slug, name]) => ({ '@type': 'DefinedTerm', name, url: SITE + '/glossary/' + slug }))
    }],
    body: card(`<h2>${TERMS.length} terms</h2><p>These pages explain the terms. They are not legal advice.</p><ul>${hubLinks}</ul>`),
    related: { name: 'glossary', links: TERMS.slice(0, 6).map(([slug, name]) => ['/glossary/' + slug, name]) },
    faqs: [
      ['What is an audit trail?', 'An audit trail is the record of who was asked to sign and when they signed. See the audit trail page for the short definition.'],
      ['What is the difference between ESIGN and UETA?', 'ESIGN is the federal law. UETA is the model state law that most states adopted. Both generally recognize electronic signatures, with exceptions.'],
      ['Is an electronic signature the same as a digital signature?', 'No. An electronic signature is the legal idea of signing electronically. A digital signature uses cryptography. See the comparison page.']
    ]
  },
  ...TERMS.map(termPage)
]
