import { APP_LD } from './layout.js'

// Public FAQ page (2026-12-14). Answers match the product and the pricing page; no pricing changes.
const card = (id, inner) => '<section class="card" id="' + id + '"><div class="prose">' + inner + '</div></section>'
const qa = ([q, a]) => '<h3>' + q + '</h3><p>' + a + '</p>'

const GROUPS = [
  ['start', 'Getting started', [
    ['How do I send a document for signature?', 'Create a free account, upload a PDF, Word file, spreadsheet, or image, add your recipients, place signature fields, and click Send. Each signer gets an email with a private link. See <a href="/send-document-for-signature">send a document for signature</a>.'],
    ['Can I start from a ready-made agreement?', 'Yes. The template library in the app has common agreements, such as a bill of sale, NDA, change order, and service agreement, with signature fields already placed. You can also download free PDF templates from <a href="/free-templates">free templates</a>.'],
    ['Which files can I upload?', 'PDF, Word, Excel, CSV, text, and images such as JPG, PNG, and HEIC. Files can be up to 25 MB each. Several photos become one document.'],
    ['Can I send a Hebrew document?', 'Yes. Upload the Hebrew PDF you already have. Hebrew you type into a field, and a Hebrew signer name, are written right to left on the signed PDF and on the certificate. See <a href="/sign-hebrew-documents">sending Hebrew documents</a>. This is not an Israeli certified electronic signature.'],
    ['Is my first document free?', 'Yes. The first document on an account is free after you confirm your email and verify a mobile number. See <a href="/e-signature-pricing">pricing</a>.'],
    ['Do I need a subscription?', 'No. After the free first document, you buy credits and use one credit per send: $1 for one document, $5 for 10, or $10 for 50.']
  ]],
  ['signers', 'For signers', [
    ['Do signers need an account?', 'No. Signers open the link from their email and sign in any browser, on a computer or phone.'],
    ['How do signers create a signature?', 'They can generate a signature from their name, draw one, type one, or upload an image.'],
    ['Why is a signer asked to agree to electronic records?', 'The consent box is the agreement to do business electronically under the ESIGN Act and UETA. The consent time is recorded in the audit trail.'],
    ['What if a document is sent to the wrong person?', 'The signer can use “Assign to someone else” on the signing page, or decline. The sender can also fix a recipient’s name or email, which sends a new link and stops the old one.'],
    ['Can people sign in order?', 'Yes. Turn on signing order and each person gets the link after the one before finishes. Anyone waiting for their turn sees the signing order and who is up.']
  ]],
  ['track', 'Tracking and records', [
    ['How do I know who has signed?', 'The dashboard shows each recipient’s progress: signed, viewed, not opened, waiting for their turn, or declined. The timeline lists every event, grouped by day.'],
    ['Can I send reminders?', 'Yes. You can resend to one document or remind several selected documents at once, and set automatic reminders. Reminders don’t use credits.'],
    ['What is the certificate of completion?', 'It is an audit record added to the completed PDF. It lists recipients, times, IP addresses, consent, the event history, and SHA-256 fingerprints of the document.'],
    ['How can I check a signed file wasn’t changed?', 'Upload or drop the file on the <a href="/verify">verify page</a> to compare its fingerprint with the recorded one.'],
    ['Are electronic signatures legal?', 'Electronic signatures are generally valid in the US under the ESIGN Act and state UETA laws. Some documents, such as certain wills or notarized documents, may have special rules. See <a href="/blog/are-electronic-signatures-legal">are electronic signatures legal</a>. This is not legal advice.']
  ]],
  ['features', 'Templates, teams, and developers', [
    ['Can I reuse a document?', 'Yes. Save it as a template with roles, duplicate a document, or use a signing link so people can fill and sign a template themselves.'],
    ['Can I send one document to many people?', 'Yes. Bulk send sends one template to many recipients from a list, and each person gets their own copy to sign.'],
    ['Can I add my logo?', 'Yes. In Settings, add your company name, color, and logo. They appear on signing emails and the signing page.'],
    ['Is there an API?', 'Yes. The API can send a template, check status, download signed PDFs, void, and send reminders, and webhooks notify your app when documents are signed. See the <a href="/developers">API documentation</a>.'],
    ['Where can I get more help?', 'Open the <a href="/#/help">help center</a> in the app, or <a href="/#/contact">contact us</a>.']
  ]]
]

export const FAQ_PAGES = [{
  path: '/faq',
  title: 'E-Signature FAQ: Sending, Signing, Tracking, and Pricing Questions',
  description: 'Answers to common questions about Easy Digital Signatures: sending documents, what signers need, signing order, reminders, the audit certificate, templates, and pricing.',
  crumb: 'FAQ', h1: 'Frequently asked questions',
  lede: 'Short answers about sending documents for signature, what signers see, tracking progress, and pricing.',
  breadcrumbs: [['Home', '/'], ['FAQ', '/faq']],
  jsonld: [APP_LD],
  body: card('topics', '<h2>Topics</h2><ul>' + GROUPS.map(([id, name]) => '<li><a href="#' + id + '">' + name + '</a></li>').join('') + '</ul>') + GROUPS.map(([id, name, items]) => card(id, '<h2>' + name + '</h2>' + items.map(qa).join(''))).join('\n'),
  faqs: GROUPS.flatMap(([, , items]) => items.map(([q, a]) => [q, a.replace(/<[^>]+>/g, '')]))
}]
