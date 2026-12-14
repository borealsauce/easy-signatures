import { howPage, SEND_STEPS_EXPORT as SEND_STEPS } from './howto-2026-12.js'
import { checklist } from './layout.js'

// Round U how-tos (2026-12-14).
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const steps = items => '<ol class="steps">' + items.map(i => '<li>' + i + '</li>').join('') + '</ol>'
const sendCard = (what) => card('<h2>' + what + '</h2><p>Upload it to Easy Digital Signatures and send each person a secure signing link. You get a sealed PDF with an audit certificate when everyone is done.</p>' + steps(SEND_STEPS))
const FAQ_BROWSER = ['Is my file uploaded to your servers?', 'Not with the free signer. It runs in your browser and the file stays on your device.']

const waSteps = ['Open the chat and tap the PDF. On an iPhone, tap the share icon and choose Save to Files; on Android, tap the document and save or download it to your phone.', 'Open the <a href="/sign-pdf-online">free PDF signer</a> in your phone’s browser and choose the saved file.', 'Draw your signature with your finger, tap where it goes, and add the date.', 'Download the signed PDF.', 'Back in the chat, tap the attach icon, choose Document, and send the signed file.']
const odSteps = ['Open the PDF in OneDrive and download a copy to your device.', 'Open the <a href="/sign-pdf-online">free PDF signer</a> and choose the downloaded file.', 'Add your signature, initials, and date where they belong.', 'Download the signed PDF.', 'Upload it back to OneDrive, or attach it to a reply email.']
const linuxSteps = ['Open the <a href="/sign-pdf-online">free PDF signer</a> in any browser, such as Firefox or Chromium. Nothing to install.', 'Choose the PDF from your computer.', 'Type, draw, or upload your signature, then click where it goes. Add initials and the date if needed.', 'Download the signed PDF.']
const printSteps = ['Open the <a href="/sign-pdf-online">free PDF signer</a> on your phone or computer and choose the PDF.', 'Type or draw your signature with a mouse, trackpad, or finger, then click where it goes.', 'Add the date and any initials.', 'Download the signed PDF and send it back by email or upload it to the portal that asked for it.']

export const HOWTO_PAGES_3 = [
  howPage({
    path: '/sign-pdf-from-whatsapp',
    title: 'How to Sign a PDF Received on WhatsApp, Free',
    description: 'Got a PDF to sign in WhatsApp? Save it, sign it free in your browser, and send the signed copy back in the chat. Works on iPhone and Android. No account.',
    crumb: 'Sign a PDF from WhatsApp', h1: 'How to sign a PDF someone sent you on WhatsApp',
    lede: 'WhatsApp can’t sign a PDF itself. Save the file, sign it free in your phone’s browser, and send the signed copy back in the same chat.',
    body: { steps: waSteps, cards: [card('<h2>Steps</h2>' + steps(waSteps)), sendCard('Need someone else to sign a document you have?'), card('<h2>Tips</h2>' + checklist(['If the sender needs a legally traceable record, ask them to send it through a signing service instead of a chat.', 'A photo of a paper form can be turned into a PDF first with our <a href="/jpg-to-pdf">JPG to PDF tool</a>.']))] },
    faqs: [['Can I sign inside WhatsApp?', 'Not directly. Save the PDF, sign it with a free tool, and send the signed file back.'], FAQ_BROWSER]
  }),
  howPage({
    path: '/sign-pdf-from-onedrive',
    title: 'How to Sign a PDF Stored in OneDrive, Free (No Account)',
    description: 'Got a PDF in OneDrive to sign? Download it, sign it free in your browser, and upload the signed copy back or email it. Works on phones and computers.',
    crumb: 'Sign a PDF from OneDrive', h1: 'How to sign a PDF stored in OneDrive',
    lede: 'Download the PDF, sign it free in your browser, and put the signed copy back in OneDrive or reply with it. No account and no subscription.',
    body: { steps: odSteps, cards: [card('<h2>Steps</h2>' + steps(odSteps)), sendCard('Need someone else to sign a OneDrive file?'), card('<h2>Tips</h2>' + checklist(['A Word file in OneDrive needs to be saved as PDF first, or see <a href="/sign-word-document-online">how to sign a Word document</a>.', 'Keep the original and the signed copy side by side so you can tell them apart.']))] },
    faqs: [['Can I sign directly inside OneDrive?', 'Not on its own. Download the file, sign it with a free tool, and upload the result.'], FAQ_BROWSER]
  }),
  howPage({
    path: '/sign-pdf-on-linux',
    title: 'How to Sign a PDF on Linux, Free (No Install)',
    description: 'Sign a PDF on Linux without installing anything: open the free signer in Firefox or Chromium, add your signature, and download. No account.',
    crumb: 'Sign a PDF on Linux', h1: 'How to sign a PDF on Linux',
    lede: 'No extra software needed. The free signer runs in any modern browser, so it works on Ubuntu, Fedora, and every other distribution.',
    body: { steps: linuxSteps, cards: [card('<h2>Steps</h2>' + steps(linuxSteps)), sendCard('Need other people to sign?'), card('<h2>Tips</h2>' + checklist(['Prefer a signature image? Make a transparent one with the <a href="/signature-generator">signature generator</a>.', 'Fillable forms can be completed first with <a href="/fill-pdf-online">fill PDF online</a>.']))] },
    faqs: [['Do I need to install anything on Linux?', 'No. It works in the browser.'], FAQ_BROWSER]
  }),
  howPage({
    path: '/sign-pdf-without-printing',
    title: 'How to Sign a PDF Without Printing It, Free',
    description: 'Sign a PDF without printing or scanning: add your signature in your browser and download the signed file. Works on phones and computers. No account.',
    crumb: 'Sign a PDF without printing', h1: 'How to sign a PDF without printing and scanning it',
    lede: 'Skip the printer and scanner. Add your signature to the PDF in your browser and send the signed file back.',
    body: { steps: printSteps, cards: [card('<h2>Steps</h2>' + steps(printSteps)), sendCard('Need to collect a signature from someone else?'), card('<h2>Tips</h2>' + checklist(['Most organizations accept an e-signed PDF. If a form says it needs a wet-ink signature or a notary, follow its instructions. See <a href="/notarization-vs-e-signature">notarization vs e-signature</a>.', 'Keep a copy of the signed PDF for your records.']))] },
    faqs: [['Is a signed PDF valid without printing?', 'In the US, electronic signatures are generally valid under the ESIGN Act and state UETA laws for most documents, with exceptions such as wills and some court documents. Check whether the receiver has special requirements.'], FAQ_BROWSER]
  })
]
