import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

// How-to batch (2026-12-14): contracts, initials, multiple signers, Chromebook, iPad.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const steps = items => '<ol class="steps">' + items.map(i => '<li>' + i + '</li>').join('') + '</ol>'

export function howPage({ path, title, description, crumb, h1, lede, body, faqs }) {
  return {
    path, title, description, crumb, eyebrow: 'How-to guide', h1, lede,
    ...(arguments[0].lastmod ? { lastmod: arguments[0].lastmod } : {}),
    jsonld: [APP_LD, { '@context': 'https://schema.org', '@type': 'HowTo', name: h1, step: (body.steps || []).map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s.replace(/<[^>]+>/g, '') })) }],
    body: body.cards.join('\n'),
    faqs: [
      ...faqs,
      ['Do signers need an account?', 'No. Each person gets a secure link by email and signs in a browser on a phone, tablet, or computer.'],
      ['Is there a free option?', 'Yes. Signing your own PDF with our <a href="/sign-pdf-online">free PDF signer</a> is free and unlimited. To ask others to sign, your first document is free after you verify your email, then $1 each, 10 for $5, or 50 for $10.']
    ]
  }
}

const SEND_STEPS = ['Create a free account and upload the PDF (or a Word .docx file, which we convert to PDF).', 'Add each signer’s name and email, and set a signing order if it matters.', 'Drag signature, initials, date, and text fields onto the page for each signer.', 'Click Send. Each signer gets a secure link and signs in any browser, no account needed.', 'When everyone has signed, everyone gets the flattened PDF and an audit certificate.']

const contractSteps = SEND_STEPS
const initialsSteps = ['Open the <a href="/sign-pdf-online">free PDF signer</a> and choose your PDF. It stays on your device.', 'Pick <b>Initials</b>, then type or draw them once.', 'Click each page where your initials belong, usually the bottom corner, and drag to place.', 'Add your full signature and the date on the signature page.', 'Download the signed PDF.']
const multiSteps = ['Upload the PDF to Easy Digital Signatures.', 'Add every signer and choose whether they sign in order or all at once.', 'Give each signer their own signature, initials, and date fields.', 'Send. Each person gets their own link; you see who has signed on the dashboard.', 'When the last person signs, everyone receives one PDF with all signatures and an audit certificate.']
const cbSteps = ['Open the PDF from Files or Google Drive in Chrome, or go straight to our <a href="/sign-pdf-online">free PDF signer</a>.', 'Choose the PDF. It opens in the browser tab and is not uploaded.', 'Draw your signature with the touchpad, a stylus, or a finger on a touchscreen, or type it.', 'Place it, add the date or text, and download the signed copy to Files or Drive.']
const ipadSteps = ['Open the <a href="/sign-pdf-online">free PDF signer</a> in Safari on your iPad and choose the PDF from Files.', 'Draw your signature with an Apple Pencil or your finger, or type it.', 'Tap where it goes, resize it, and add the date.', 'Download the signed PDF and share it from Files or Mail.']

export const HOWTO_PAGES_4 = [
  howPage({
    path: '/sign-contract-online',
    title: 'How to Sign a Contract Online (and Get It Countersigned)',
    description: 'Sign a contract online in minutes: upload the PDF, add signers, and email a secure link. Signed PDF plus audit certificate. First document free.',
    crumb: 'Sign a contract online',
    h1: 'How to sign a contract online',
    lede: 'Most contracts can be signed electronically. Upload the PDF, place fields for each party, and send one link per signer. Nobody has to print, scan, or create an account.',
    body: { steps: contractSteps, cards: [
      card('<h2>Steps</h2>' + steps(contractSteps) + '<p>Only signing it yourself? Use the <a href="/sign-pdf-online">free PDF signer</a> instead; no account needed.</p>'),
      card('<h2>What makes an online contract signature hold up</h2>' + checklist(['Each signer showed intent: they clicked to adopt and apply a signature.', 'Each signer agreed to do business electronically.', 'The final file can’t be changed without it showing: we seal it with a SHA-256 fingerprint.', 'There’s a record of who signed, when, and from where: the audit certificate lists timestamps and IP addresses.']) + LEGAL_NOTE),
      card('<h2>How it works</h2>' + HOW_IT_WORKS + '<p>Related: <a href="/contractor-agreement-e-signature">contractor agreements</a> · <a href="/consulting-agreement-e-signature">consulting agreements</a> · <a href="/nda">NDAs</a> · <a href="/electronic-signature-laws-by-state">e-signature laws by state</a>.</p>'),
      card('<h2>Pricing</h2>' + PRICING_BLOCK)
    ] },
    faqs: [
      ['Is a contract signed online legally binding?', 'In the US, the federal ESIGN Act and state UETA laws generally give electronic signatures the same effect as handwritten ones, with exceptions such as wills and some court and family-law papers. This isn’t legal advice.'],
      ['Can both parties sign the same contract?', 'Yes. Add both signers. With signing order on, the second person gets their link after the first signs.'],
      ['What file types can I upload?', 'PDF works best. Word (.docx) files, photos, and several other formats are converted to PDF when you upload them.']
    ]
  }),
  howPage({
    path: '/add-initials-to-pdf',
    title: 'How to Add Initials to a PDF (Free, Every Page)',
    description: 'Add your initials to every page of a PDF for free, in your browser, with no upload. Or request initials from others with a signing link.',
    crumb: 'Add initials to a PDF',
    h1: 'How to add initials to a PDF',
    lede: 'Leases, loan papers, and contracts often ask for initials on each page. You can add them yourself for free, or ask each signer to initial with their own link.',
    body: { steps: initialsSteps, cards: [
      card('<h2>Initial a PDF yourself, free</h2>' + steps(initialsSteps) + '<p>Nothing is uploaded: the <a href="/sign-pdf-online">free PDF signer</a> runs entirely in your browser.</p>'),
      card('<h2>Ask someone else to initial each page</h2><p>Upload the PDF, add the signer, and drop an <b>Initials</b> field on every page that needs one. The signer adopts their initials once and taps each field. The audit certificate records each one.</p>' + HOW_IT_WORKS),
      card('<h2>Related</h2><p><a href="/leases">Leases</a> · <a href="/blog/how-to-sign-a-pdf">how to sign a PDF</a> · <a href="/transparent-signature-png">transparent signature PNG</a> · <a href="/fill-and-sign-pdf">fill and sign a PDF</a>.</p>'),
      card('<h2>Pricing when others initial</h2>' + PRICING_BLOCK)
    ] },
    faqs: [
      ['Do initials count as a signature?', 'Initials usually show that someone read or agreed to a page or a change. The full signature still goes on the signature page. This isn’t legal advice.'],
      ['Can I add initials on a phone?', 'Yes. The free PDF signer works in mobile browsers; draw with your finger or type your initials.'],
      ['Is there a watermark?', 'No. The free signer adds no watermark.']
    ]
  }),
  howPage({
    path: '/multiple-signatures-on-pdf',
    title: 'How to Get Multiple Signatures on One PDF',
    description: 'Collect signatures from several people on one PDF: set a signing order, give each signer their own fields, and get one final copy. First document free.',
    crumb: 'Multiple signatures on a PDF',
    h1: 'How to get multiple signatures on one PDF',
    lede: 'Emailing a PDF around for each person to sign in turn is slow and easy to lose track of. Send it once, give everyone their own fields, and get back one signed copy.',
    body: { steps: multiSteps, cards: [
      card('<h2>Steps</h2>' + steps(multiSteps)),
      card('<h2>In order, or all at once?</h2>' + checklist(['<b>In order</b> when one person must sign after another, like an employee then a manager, or a tenant then a landlord.', '<b>All at once</b> when order doesn’t matter. Everyone gets their link right away, and the document completes when the last person signs.', 'Add people who only need a copy as <b>CC</b>. They don’t sign and don’t use extra credits.'])),
      card('<h2>How it works</h2>' + HOW_IT_WORKS + '<p>Sending the same form to many people, each signing their own copy? Use <a href="/bulk-send-documents-for-signature">bulk send</a>. Related: <a href="/send-document-for-signature">send a document for signature</a> · <a href="/get-document-signed-by-email">get a document signed by email</a>.</p>'),
      card('<h2>Pricing</h2>' + PRICING_BLOCK + '<p>One document with several signers uses one credit.</p>')
    ] },
    faqs: [
      ['Does each signer cost extra?', 'No. A document uses one credit no matter how many people sign it.'],
      ['Can I sign the PDF too?', 'Yes. Add yourself as a signer, first or last.'],
      ['What if someone declines?', 'They can decline with a reason. You see it on the dashboard and can fix the document and send it again.']
    ]
  }),
  howPage({
    path: '/sign-pdf-on-chromebook',
    title: 'How to Sign a PDF on a Chromebook (Free, No App)',
    description: 'Sign a PDF on a Chromebook for free in Chrome. Draw or type your signature, add the date, and download. Your file never leaves the device.',
    crumb: 'Sign a PDF on a Chromebook',
    h1: 'How to sign a PDF on a Chromebook',
    lede: 'Chromebooks don’t include a full PDF editor, and many add-ons upload your file. A browser-based signer that runs on the device keeps the file private.',
    body: { steps: cbSteps, cards: [
      card('<h2>Steps</h2>' + steps(cbSteps)),
      card('<h2>Need someone else to sign?</h2><p>Download the PDF to the Chromebook first, then upload that file to Easy Digital Signatures. Place fields and email a link. They can sign on any device.</p>' + HOW_IT_WORKS),
      card('<h2>Other devices</h2><p><a href="/sign-pdf-on-windows">Windows</a> · <a href="/sign-pdf-on-mac">Mac</a> · <a href="/sign-pdf-on-iphone">iPhone</a> · <a href="/sign-pdf-on-android">Android</a> · <a href="/sign-pdf-on-ipad">iPad</a>.</p>'),
      card('<h2>Pricing when others sign</h2>' + PRICING_BLOCK)
    ] },
    faqs: [
      ['Do I need to install anything on my Chromebook?', 'No. The free signer runs in Chrome. Nothing to install and no extension.'],
      ['Can I sign a PDF from Google Drive?', 'Yes. Download it from Drive to Files, then open it in the free signer. Save the signed copy back to Drive.'],
      ['Is my document uploaded?', 'No. The free signer opens, signs, and saves the PDF in your browser.']
    ]
  }),
  howPage({
    path: '/sign-pdf-on-ipad',
    title: 'How to Sign a PDF on an iPad (Free, Apple Pencil or Finger)',
    description: 'Sign a PDF on an iPad for free in Safari with an Apple Pencil or your finger. No app, no account, and the file stays on your iPad.',
    crumb: 'Sign a PDF on an iPad',
    h1: 'How to sign a PDF on an iPad',
    lede: 'An iPad with an Apple Pencil is one of the nicest ways to sign. You can sign in Safari with no app, and send documents to others from the same tab.',
    body: { steps: ipadSteps, cards: [
      card('<h2>Steps</h2>' + steps(ipadSteps) + '<p>You can also use Markup in Files or Mail. Our signer adds dates, text, and check marks and never uploads your file.</p>'),
      card('<h2>Get someone else to sign from your iPad</h2><p>Save the PDF to Files, then upload that file in Safari. Place fields and send. Signers get a link and sign on whatever device they have.</p>' + HOW_IT_WORKS),
      card('<h2>Other devices</h2><p><a href="/sign-pdf-on-iphone">iPhone</a> · <a href="/sign-pdf-on-mac">Mac</a> · <a href="/sign-pdf-on-windows">Windows</a> · <a href="/sign-pdf-on-android">Android</a> · <a href="/sign-pdf-on-chromebook">Chromebook</a>.</p>'),
      card('<h2>Pricing when others sign</h2>' + PRICING_BLOCK)
    ] },
    faqs: [
      ['Do I need an app to sign a PDF on iPad?', 'No. The free signer works in Safari or Chrome on iPad.'],
      ['Can I use an Apple Pencil?', 'Yes. Draw your signature with the Pencil or your finger.'],
      ['Where does the signed PDF go?', 'It downloads to the Files app. Share it from there by Mail, Messages, or AirDrop.']
    ]
  })
]

export const SEND_STEPS_EXPORT = SEND_STEPS
