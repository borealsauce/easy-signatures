import { howPage, SEND_STEPS_EXPORT as SEND_STEPS } from './howto-2026-12.js'
import { checklist } from './layout.js'

// Email-attachment how-tos (2026-12-14).
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const steps = items => '<ol class="steps">' + items.map(i => '<li>' + i + '</li>').join('') + '</ol>'

const gmailSteps = ['In Gmail, open the email and download the PDF attachment: on a computer, hover over it and click the download arrow; on a phone, tap it, then use the download or share button to save it to Files.', 'Open the <a href="/sign-pdf-online">free PDF signer</a> and choose the downloaded PDF. It isn’t uploaded anywhere.', 'Draw or type your signature, tap where it goes, and add the date or initials.', 'Download the signed PDF.', 'Reply to the email and attach the signed PDF.']
const outlookSteps = ['In Outlook, open the email and save the PDF attachment: on the web or desktop, click the arrow next to the attachment and choose Download; on a phone, tap it and save it to Files.', 'Open the <a href="/sign-pdf-online">free PDF signer</a> and choose the saved PDF. It stays on your device.', 'Add your signature, initials, and date where they belong.', 'Download the signed PDF.', 'Reply and attach the signed file.']

export const EMAIL_HOWTO_PAGES = [
  howPage({
    path: '/sign-pdf-from-gmail',
    title: 'How to Sign a PDF From Gmail (Phone or Computer), Free',
    description: 'Got a PDF to sign in Gmail? Download it, sign it free in your browser, and reply with the signed copy. Works on iPhone, Android, and computers. No account.',
    crumb: 'Sign a PDF from Gmail', h1: 'How to sign a PDF attachment from Gmail',
    lede: 'Gmail doesn’t sign PDFs itself. The quickest free way: download the attachment, sign it in your browser, and reply with the signed copy.',
    body: { steps: gmailSteps, cards: [
      card('<h2>Steps</h2>' + steps(gmailSteps)),
      card('<h2>Sending one for someone else to sign?</h2><p>Instead of emailing a PDF back and forth, upload it to Easy Digital Signatures and send each person a secure signing link. You get a sealed PDF with an audit certificate when everyone is done.</p>' + steps(SEND_STEPS)),
      card('<h2>Tips</h2>' + checklist(['If the PDF opens in Google Drive’s preview, use the download button at the top right.', 'Scanned PDFs work too: the signer places your signature on top of the page.', 'Keep the original email thread so the signed copy sits next to the request.']))
    ] },
    faqs: [['Can I sign a PDF inside Gmail?', 'Not directly. Download it, sign it with a free tool, and attach the signed copy to your reply.'], ['Is the free signer safe for private documents?', 'Yes. It runs in your browser and the file isn’t uploaded to our servers.']]
  }),
  howPage({
    path: '/sign-pdf-from-outlook',
    title: 'How to Sign a PDF From Outlook Email, Free (Any Device)',
    description: 'Sign a PDF you received in Outlook: save the attachment, sign it free in your browser, and reply with the signed PDF. Works on Windows, Mac, iPhone, and Android.',
    crumb: 'Sign a PDF from Outlook', h1: 'How to sign a PDF attachment from Outlook',
    lede: 'Save the attachment, sign it in your browser for free, and reply with the signed PDF. No Adobe subscription and no account.',
    body: { steps: outlookSteps, cards: [
      card('<h2>Steps</h2>' + steps(outlookSteps)),
      card('<h2>Need a client or colleague to sign?</h2><p>Send it with Easy Digital Signatures instead of as an attachment: each signer gets a link, reminders go out automatically, and you get a sealed PDF with an audit certificate.</p>' + steps(SEND_STEPS)),
      card('<h2>Tips</h2>' + checklist(['If the attachment opens in a preview pane, use Download rather than Save to OneDrive so you have a local copy.', 'On Windows you can also follow our guide for <a href="/sign-pdf-on-windows">signing a PDF on Windows</a>; on a Mac, <a href="/sign-pdf-on-mac">signing on a Mac</a>.']))
    ] },
    faqs: [['Can Outlook sign PDFs?', 'Outlook has email signatures, not PDF signatures. Save the PDF, sign it with a free tool, and attach the signed copy.'], ['Does this work in the Outlook phone app?', 'Yes. Save the attachment to Files, open the free signer in your phone’s browser, sign, and attach the result to your reply.']]
  })
]
