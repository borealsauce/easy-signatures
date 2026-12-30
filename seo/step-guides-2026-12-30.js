import { APP_LD, checklist } from './layout.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const shot = (file, alt) => `<p><img src="/guides/${file}" alt="${alt}" width="1280" height="860" loading="lazy" style="width:100%;height:auto;border:1px solid #E2E8F0;border-radius:12px"></p>`

function guide({ path, title, description, crumb, h1, lede, image, alt, steps, faqs }) {
  return {
    path, title, description, crumb, h1, lede,
    eyebrow: 'Step guide',
    lastmod: '2026-12-30',
    jsonld: [APP_LD, { '@context': 'https://schema.org', '@type': 'HowTo', name: h1, step: steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })) }],
    body: [
      card(`<h2>Steps</h2><ol class="steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol>${shot(image, alt)}<p class="src">Screenshot from the Easy Digital Signatures app, captured with a test account. No real customer document is shown.</p>`),
      card(`<h2>Related guides</h2><p><a href="/guides/sign-a-pdf">Sign a PDF</a> · <a href="/guides/send-for-signature">Send for signature</a> · <a href="/guides/multiple-signers">Multiple signers</a> · <a href="/guides/signing-order">Signing order</a> · <a href="/guides/download-audit-trail">Download the audit trail</a></p>`)
    ].join('\n'),
    faqs
  }
}

export const STEP_GUIDE_PAGES = [
  guide({
    path: '/guides/sign-a-pdf',
    title: 'How to Sign a PDF: Step-by-Step Screenshot Guide',
    description: 'Sign a PDF in the browser: open the free signer, add your signature, and download. Screenshot steps from the real tool. No account required.',
    crumb: 'Sign a PDF', h1: 'How to sign a PDF, step by step',
    lede: 'Open the free signer, add your signature, and download the PDF. The screenshot below is from the real tool.',
    image: 'sign-pdf.png', alt: 'Free PDF signer with a typed signature placed on a sample agreement',
    steps: ['Open the free PDF signer and choose a PDF, or try the sample.', 'Click Signature, type or draw your name, and add it to the page.', 'Drag the signature onto the signature line.', 'Download the signed PDF.'],
    faqs: [['Do I need an account to sign my own PDF?', 'No. The free signer runs in your browser and does not ask for an account.'], ['Where does the signed file go?', 'It downloads to your device. You can also ask the signer to email you that one copy.'], ['Is the screenshot from the real tool?', 'Yes. It was captured from the free signer using a sample PDF.']]
  }),
  guide({
    path: '/guides/send-for-signature',
    title: 'How to Send a Document for Signature: Screenshot Guide',
    description: 'Send a PDF for signature: upload the file, add the signer, place fields, and click Send. Screenshot from the real app.',
    crumb: 'Send for signature', h1: 'How to send a document for signature',
    lede: 'Upload the PDF, add the signer, place the fields, and send. The screenshot is from the real editor.',
    image: 'send-document.png', alt: 'Document editor with a sample agreement and the Send button',
    steps: ['Create an account and open New document.', 'Upload the PDF, or start from the sample agreement.', 'Add the signer’s name and email.', 'Place signature and date fields, then click Send.'],
    faqs: [['Does the signer need an account?', 'No. The signer opens the email link and signs in the browser.'], ['What does a send cost?', 'The first document is free after email and phone verification. After that, $1 each, 10 for $5, or 50 for $10.'], ['Is the screenshot from the real app?', 'Yes. It shows the editor with a sample agreement and a test account.']]
  }),
  guide({
    path: '/guides/multiple-signers',
    title: 'How to Add Multiple Signers: Screenshot Guide',
    description: 'Add more than one signer to a document. Each person gets their own link. Screenshot from the real editor.',
    crumb: 'Multiple signers', h1: 'How to add multiple signers',
    lede: 'Add each person with a name and email. Each signer gets a separate link.',
    image: 'multiple-signers.png', alt: 'Document editor showing two signers, Alex Signer and Blair Signer',
    steps: ['Open the document in the editor.', 'Click Add recipient.', 'Enter each signer’s name and email.', 'Place fields for each signer, then send.'],
    faqs: [['Does each signer get a separate link?', 'Yes. Each person opens their own email link.'], ['Does a second signer cost extra?', 'No. One document uses one credit, however many people sign it.'], ['Is the screenshot from the real app?', 'Yes. It shows two test signers in the editor.']]
  }),
  guide({
    path: '/guides/signing-order',
    title: 'How to Set Signing Order: Screenshot Guide',
    description: 'Turn on Sign in order so each person signs after the one before them. Screenshot from the real editor.',
    crumb: 'Signing order', h1: 'How to set signing order',
    lede: 'Turn on Sign in order when the second person should wait for the first signature.',
    image: 'signing-order.png', alt: 'Document editor with Sign in order checked and two numbered signers',
    steps: ['Add every signer.', 'Check Sign in order.', 'Put the signers in the order you want.', 'Send. The next person is emailed after the previous person finishes.'],
    faqs: [['What happens if signing order is off?', 'Everyone can sign at the same time.'], ['Can I change the order?', 'Yes. Use the arrow beside a signer before you send.'], ['Is the screenshot from the real app?', 'Yes. Sign in order is checked, and the signers are numbered.']]
  }),
  guide({
    path: '/guides/download-audit-trail',
    title: 'How to Download the Audit Trail: Screenshot Guide',
    description: 'After everyone signs, open the completed document and download the sealed PDF or the certificate. Screenshot from the real app.',
    crumb: 'Download the audit trail', h1: 'How to download the audit trail',
    lede: 'When everyone has signed, open the completed document and download the certificate.',
    image: 'audit-trail.png', alt: 'Certificate of completion with download buttons for the sealed PDF and certificate',
    steps: ['Wait until every signer has finished.', 'Open the completed document from the dashboard.', 'Download the sealed PDF or the certificate PDF.', 'Keep both with your records.'],
    faqs: [['What is on the certificate?', 'The certificate lists the document, completion time, fingerprints, and each signer.'], ['Can I download the audit trail before everyone signs?', 'The completed certificate is available after the document is finished.'], ['Is the screenshot from the real app?', 'Yes. It shows a completed test document with example.com signer addresses.']]
  })
]
