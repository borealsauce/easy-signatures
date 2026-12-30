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
      card('<h2>Sending one for someone else to sign?</h2><p>Gmail does not connect to Easy Digital Signatures. Download the PDF, then upload that file. Each person gets a secure signing link. You get a sealed PDF with an audit certificate when everyone is done.</p>' + steps(SEND_STEPS)),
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
      card('<h2>Need a client or colleague to sign?</h2><p>Outlook does not connect to Easy Digital Signatures. Download the PDF, then upload that file. Each signer gets a link, and you get a sealed PDF with an audit certificate.</p>' + steps(SEND_STEPS)),
      card('<h2>Tips</h2>' + checklist(['If the attachment opens in a preview pane, use Download rather than Save to OneDrive so you have a local copy.', 'On Windows you can also follow our guide for <a href="/sign-pdf-on-windows">signing a PDF on Windows</a>; on a Mac, <a href="/sign-pdf-on-mac">signing on a Mac</a>.']))
    ] },
    faqs: [['Can Outlook sign PDFs?', 'Outlook has email signatures, not PDF signatures. Save the PDF, sign it with a free tool, and attach the signed copy.'], ['Does this work in the Outlook phone app?', 'Yes. Save the attachment to Files, open the free signer in your phone’s browser, sign, and attach the result to your reply.']]
  })
]


const driveSteps = ['Open the PDF in Google Drive, click the three-dot menu, and choose Download. (On a phone, tap the three dots, then Open in or Download.)', 'Open the <a href="/sign-pdf-online">free PDF signer</a> and choose the downloaded file. It stays on your device.', 'Draw or type your signature, tap where it goes, and add the date and initials if needed.', 'Download the signed PDF.', 'Upload the signed copy back to Drive, or email it to whoever asked for it.']
const textSteps = ['Open the text message and tap the PDF. On an iPhone, tap the share icon and choose Save to Files; on Android, tap Download or the three-dot menu.', 'Open the <a href="/sign-pdf-online">free PDF signer</a> in your phone’s browser and choose the saved file.', 'Draw your signature with your finger, tap where it goes, and add the date.', 'Download the signed PDF, then attach it to a reply message or email it back.']

export const MORE_HOWTO_PAGES = [
  howPage({
    path: '/sign-pdf-from-google-drive',
    title: 'How to Sign a PDF From Google Drive, Free (No Account)',
    description: 'Got a PDF in Google Drive to sign? Download it, sign it free in your browser, and upload the signed copy back. Works on phones and computers. No account.',
    crumb: 'Sign a PDF from Google Drive', h1: 'How to sign a PDF stored in Google Drive',
    lede: 'Drive can preview a PDF but can’t sign it. Download it, sign it free in your browser, and put the signed copy back in Drive.',
    body: { steps: driveSteps, cards: [
      card('<h2>Steps</h2>' + steps(driveSteps)),
      card('<h2>Need someone else to sign a Drive file?</h2><p>Google Drive does not connect to Easy Digital Signatures. Download the PDF from Drive, then upload that file. Each signer gets a secure link; you get a sealed PDF with an audit certificate.</p>' + steps(SEND_STEPS)),
      card('<h2>Tips</h2>' + checklist(['A Google Doc needs to be downloaded as PDF first: File → Download → PDF Document. Or see <a href="/sign-google-doc">how to sign a Google Doc</a>.', 'Shared “view only” files can still be downloaded unless the owner turned downloads off.']))
    ] },
    faqs: [['Can I sign directly inside Google Drive?', 'Not on its own. Download the file, sign it with a free tool, and upload the result.'], ['Is my file uploaded to your servers?', 'Not with the free signer. It runs in your browser.']]
  }),
  howPage({
    path: '/sign-pdf-from-text-message',
    title: 'How to Sign a PDF You Got by Text Message, Free',
    description: 'A PDF came in a text? Save it to your phone, sign it free in your browser with your finger, and send it back. iPhone and Android steps. No account.',
    crumb: 'Sign a PDF from a text', h1: 'How to sign a PDF someone texted you',
    lede: 'Save the PDF from the message, sign it with your finger in your phone’s browser, and send the signed copy back. No app and no account.',
    body: { steps: textSteps, cards: [
      card('<h2>Steps</h2>' + steps(textSteps)),
      card('<h2>Want to send documents for signature instead?</h2><p>Instead of texting a PDF back and forth, send each signer a secure link by email and get a sealed PDF when everyone is done.</p>' + steps(SEND_STEPS)),
      card('<h2>More phone guides</h2><p><a href="/sign-pdf-on-iphone">Sign a PDF on iPhone</a> · <a href="/sign-pdf-on-android">Sign a PDF on Android</a></p>')
    ] },
    faqs: [['Can I sign inside the Messages app?', 'On some iPhones you can mark up a PDF in Messages. For a clean signature field and date, the free signer in your browser is easier.'], ['How do I send the signed PDF back by text?', 'Download it, then attach it from Files or Downloads in a new message.']]
  }),
  howPage({
    path: '/sign-pdf-from-dropbox',
    lastmod: '2026-12-30',
    title: 'How to Sign a PDF From Dropbox, Free (Download, Then Sign)',
    description: 'Sign a PDF from Dropbox: download it, sign it free in your browser, and upload the signed copy. To ask others to sign, upload the downloaded PDF.',
    crumb: 'Sign a PDF from Dropbox', h1: 'How to sign a PDF stored in Dropbox',
    lede: 'Dropbox can store and preview a PDF. It does not sign the PDF for you, and it does not connect to Easy Digital Signatures. Download the file, then sign it or upload it.',
    body: { steps: [
      'In Dropbox, open the PDF and download it to your computer or phone.',
      'If you only need your own signature, open the <a href="/sign-pdf-online">free PDF signer</a> and choose the downloaded PDF. The file stays on your device.',
      'Add your signature, initials, and date, then download the signed PDF.',
      'Upload the signed copy back to Dropbox, or send it to whoever asked for it.',
      'If other people must sign, upload the downloaded PDF to Easy Digital Signatures instead of emailing it around.'
    ], cards: [
      card('<h2>Steps</h2>' + steps([
        'In Dropbox, open the PDF and download it to your computer or phone.',
        'If you only need your own signature, open the <a href="/sign-pdf-online">free PDF signer</a> and choose the downloaded PDF. The file stays on your device.',
        'Add your signature, initials, and date, then download the signed PDF.',
        'Upload the signed copy back to Dropbox, or send it to whoever asked for it.',
        'If other people must sign, upload the downloaded PDF to Easy Digital Signatures instead of emailing it around.'
      ])),
      card('<h2>Need someone else to sign a Dropbox file?</h2><p>Download the PDF from Dropbox, then upload that file to Easy Digital Signatures. There is no Dropbox button that sends the file for signature. Each signer gets a secure link, and you get a sealed PDF with an audit certificate.</p>' + steps(SEND_STEPS)),
      card('<h2>Tips</h2>' + checklist(['A shared link can still be downloaded if the owner allowed downloads.', 'Keep the original Dropbox file. Upload the signed copy as a new file so the unsigned version stays available.', 'The same download-then-upload steps work for <a href="/sign-pdf-from-google-drive">Google Drive</a>, <a href="/sign-pdf-from-gmail">Gmail</a>, and <a href="/sign-pdf-from-outlook">Outlook</a>.']))
    ] },
    faqs: [
      ['Can I sign a PDF inside Dropbox?', 'Dropbox can preview a PDF. To add a signature, download the file, sign it, and upload the signed copy.'],
      ['Does Easy Digital Signatures open files from Dropbox?', 'No. Download the PDF first, then upload that file if you want other people to sign it.'],
      ['Is the free signer uploading my Dropbox file?', 'No. After you download the PDF, the free signer opens it in your browser.']
    ]
  })
]

