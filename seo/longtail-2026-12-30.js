import { APP_LD, checklist } from './layout.js'
import { competitorTable, PRICING_BLOCK, HOW_IT_WORKS, LEGAL_NOTE } from './shared-blocks.js'

// Long-tail pages for Dec 30, 2026. Each page targets a search that the existing
// guides do not already answer, and links to the free signer or a paid send.
const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const wide = inner => `<section class="card">${inner}</section>`

function page({ path, title, description, crumb, eyebrow, h1, lede, body, faqs, cta }) {
  return {
    path, title, description, crumb, eyebrow, h1, lede, cta,
    lastmod: '2026-12-30',
    jsonld: [APP_LD],
    body: body.join('\n'),
    faqs
  }
}

export const LONGTAIL_PAGES = [
  page({
    path: '/sign-pdf-without-an-account',
    title: 'Sign a PDF Without an Account: Free, in Your Browser',
    description: 'Sign a PDF without creating an account. Draw, type, or upload a signature in your browser, download the file, and keep the PDF on your device.',
    crumb: 'Sign without an account', eyebrow: 'Free signing',
    h1: 'Sign a PDF without creating an account',
    lede: 'If you only need to sign your own copy, you should not have to register, confirm an email, or install an app. The free PDF signer does that in the browser.',
    body: [
      card(`<h2>When no account is the right choice</h2>
<p>A permission slip, a form from your landlord, or a one-page acknowledgment usually needs your signature and nothing else. Creating an account for that is extra work, and some tools ask for an email before they let you download the file.</p>
<p>Use the <a href="/sign-pdf-online">free PDF signer</a> when you are the only person who needs to sign. Choose the PDF, add a signature, initials, text, or a date, and download it. The file is opened and saved on your device.</p>`),
      card(`<h2>What you can do without signing up</h2>
${checklist(['Draw a signature with a finger, mouse, or trackpad', 'Type your name in a handwriting style', 'Upload a photo of a signature on paper', 'Add initials, typed text, dates, and check marks', 'Download the signed PDF with no watermark'])}
<p>You can also make a reusable image first with the <a href="/signature-generator">signature generator</a> or the <a href="/initials-generator">initials generator</a>, then place that image on the PDF.</p>`),
      card(`<h2>When the other person should not need an account either</h2>
<p>Signing your own copy is different from asking a client or tenant to sign. They should be able to open a link and sign without registering. With Easy Digital Signatures, the sender has an account; each signer gets an email link and signs in the browser. The finished PDF includes an audit certificate.</p>
<p>Your first document you send is free. After that it is $1, or less in a pack. See <a href="/pay-per-document-e-signature">pay-per-document pricing</a>.</p>
<p><a class="s-btn" href="/#/signup" data-cta="no-account-send">Send a document for signature</a></p>`),
      card(`<h2>A pasted signature is not the same as a signing record</h2>
<p>A signature image on a PDF can be enough for informal paperwork. It does not show who added the image, or whether the file changed afterward. If you need that record, send the document for e-signature instead of emailing a signed copy around.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Do I need an email address to sign a PDF here?', 'No. The free signer does not ask for an email, and it does not upload the PDF.'],
      ['Can the person I send a document to sign without an account?', 'Yes. They open the signing link from the email and sign in the browser. Only the sender needs an account.'],
      ['Is the free signer the same as sending for signature?', 'No. The free signer is for your own copy. Sending for signature emails each person a link and returns a signed PDF with an audit certificate.']
    ]
  }),

  page({
    path: '/sign-scanned-pdf',
    title: 'Sign a Scanned PDF Online: Add a Signature to a Scan',
    description: 'Sign a scanned PDF in your browser. Add a signature, initials, and dates on top of the scan, then download. No account, and the file stays on your device.',
    crumb: 'Sign a scanned PDF', eyebrow: 'How-to',
    h1: 'Sign a scanned PDF',
    lede: 'A scan is just a picture of paper inside a PDF. You can still sign it: place your signature on the page, add the date, and download a new PDF.',
    body: [
      card(`<h2>Why scans are different from fillable PDFs</h2>
<p>A fillable PDF has fields you can type into. A scan usually has none. The words are part of the image, so a form filler will not find blanks. You sign a scan by placing items on top of the page, the same way you would write on a printout.</p>
<p>If the scan is crooked or sideways, straighten it first with <a href="/rotate-pdf">rotate PDF</a>. If you photographed pages separately, combine them with <a href="/jpg-to-pdf">JPG to PDF</a> or <a href="/merge-pdf">merge PDF</a>.</p>`),
      card(`<h2>How to sign the scan</h2>
<ol class="steps">
<li>Open the scan in the <a href="/sign-pdf-online">free PDF signer</a>.</li>
<li>Tap <b>Signature</b> and draw, type, or upload your signature.</li>
<li>Drag it onto the signature line. Use the corner handle if it is too large for the line.</li>
<li>Add the date, and initials on any page that asks for them.</li>
<li>If a blank on the scan needs a name or address, tap <b>Text</b> and type it over the blank.</li>
<li>Download the signed PDF. The marks are saved into the file.</li>
</ol>`),
      card(`<h2>Make the scan easier to read before you sign</h2>
${checklist(['Scan or photograph in good light so the signature line is visible.', 'Keep the page flat. A curved phone photo makes placement harder.', 'Use one PDF for the whole document so page order stays intact.', 'Check every page. Scanned packets often hide an initials line on the last page.'])}
<p>Large scans can take a few seconds to open on an older phone. The signer accepts PDFs up to 50 MB.</p>`),
      card(`<h2>When the scan has to go back to someone else</h2>
<p>If you received the scan and only you need to sign, download the signed copy and return it. If you are the one collecting signatures on a scanned agreement, upload that PDF and send a signing link. Signers can sign the scan on a phone, and you get one finished file with an audit certificate.</p>
<p><a class="s-btn" href="/#/signup" data-cta="scanned-send">Send a scanned PDF for signature</a></p>
<p>First document free, then $1, 10 for $5, or 50 for $10.</p>`)
    ],
    faqs: [
      ['Can I type into a scanned PDF?', 'Not into the original blanks, because those blanks are part of the image. You can place text boxes on top of the blanks with the free PDF signer.'],
      ['Will the signature cover the scan?', 'The signature sits on the page. Use a dark ink color and size it so it stays on the signature line.'],
      ['Does signing a scan upload the file?', 'No. The free signer opens and saves the PDF in your browser.']
    ]
  }),

  page({
    path: '/e-signature-audit-trail',
    title: 'E-Signature Audit Trail: What the Certificate Records',
    description: 'What an e-signature audit trail should show: who was sent the document, when they signed, and a fingerprint of the file. How to check a signed PDF.',
    crumb: 'Audit trail', eyebrow: 'Guide',
    h1: 'What an e-signature audit trail should show',
    lede: 'A signature on a PDF is only half the record. The audit trail is how you later show who signed, when they signed, and that the file is the one they signed.',
    body: [
      card(`<h2>Why the signed page is not enough</h2>
<p>Anyone can paste a signature image onto a PDF. That image does not say which email address received the request, when the person opened it, or whether a page was swapped after signing. An audit trail is the separate record of those events, kept with the finished document.</p>
<p>In the US, electronic signatures are generally valid under the ESIGN Act and state UETA laws when the signer intended to sign and the record can be kept. An audit trail is how businesses usually keep that record. This is general information, not legal advice.</p>`),
      card(`<h2>What our certificate includes</h2>
${checklist(['The document name and the people who were asked to sign', 'When each person was sent the request, opened it, and signed', 'The IP address recorded at signing', 'SHA-256 fingerprints of the original and the signed content', 'A verification link so someone else can compare the fingerprints'])}
<p>The certificate is attached to the flattened PDF. Signers and the sender both receive the finished file. You can check a document later on the <a href="/verify">verify</a> page.</p>`),
      card(`<h2>How to read a fingerprint</h2>
<p>A SHA-256 fingerprint is a short code computed from the file’s bytes. If even one character in the PDF changes, the fingerprint changes. Comparing the fingerprint on the certificate with the fingerprint of the file you were given is a practical way to see whether you have the same document.</p>
<p>The fingerprint does not prove the signer’s legal identity by itself. It proves the file matches the one that was signed. Identity comes from the email the link was sent to, the signing event, and whatever checks the parties agreed to use.</p>`),
      card(`<h2>When you need the trail, and when you do not</h2>
<p>If you are signing a form only for your own records, the <a href="/sign-pdf-online">free PDF signer</a> is enough. If a landlord, client, employer, or buyer may later ask “who signed this, and is this the same file?”, send it for signature so the certificate is created with the document.</p>
<p><a class="s-btn" href="/#/signup" data-cta="audit-send">Send a document and get the certificate</a></p>
${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Is the audit certificate part of the PDF?', 'Yes. The finished download is a flattened PDF with a certificate page attached.'],
      ['Can a signer check the document later?', 'Yes. The certificate includes fingerprints and a link to the verify page.'],
      ['Does the free PDF signer create an audit trail?', 'No. It signs the file on your device. The audit certificate is created when you send a document for other people to sign.']
    ]
  }),

  page({
    path: '/adobe-sign-pricing',
    title: 'Adobe Sign Pricing: Acrobat Plans vs Paying per Document',
    description: 'Adobe Acrobat Sign pricing from Adobe’s public plans, and what the same year costs if you pay per document instead of a monthly Acrobat subscription.',
    crumb: 'Adobe Sign pricing', eyebrow: 'Pricing',
    h1: 'Adobe Sign pricing, and when a subscription is more than you need',
    lede: 'Adobe sells e-signatures inside Acrobat plans. That can be the right buy if you also need the PDF editor. If you only send a few documents, compare the yearly cost with paying per document.',
    body: [
      wide(`<h2>Listed Acrobat prices</h2>
<p>These are the US list prices we use on our comparison pages, read from Adobe’s public pricing. Adobe changes plans and regional prices, so confirm on Adobe’s site before you buy.</p>
${competitorTable(['adobe'])}`),
      card(`<h2>What the Acrobat price includes</h2>
<p>Acrobat Standard is listed for fill, sign, and requesting e-signatures, plus Adobe’s PDF tools. Acrobat Pro adds templates, bulk send, web forms, and branding. If you already live in Acrobat for editing, redacting, and organizing PDFs, the subscription may replace several tools.</p>
<p>If you only need to send a lease, an NDA, or a contractor agreement a few times a year, you are paying for a PDF suite to get the signature request. That is the comparison that matters, not the feature list alone.</p>`),
      card(`<h2>The same year, paid per document</h2>
${checklist(['Your first document is free.', 'After that, $1 for one document, $5 for 10, or $10 for 50.', 'One credit covers one document, however many people sign it.', 'There is no monthly bill to cancel.'])}
<p>Twelve documents in a year is $6 after the free first document if you buy singles, or less if you buy a pack. Sixty documents is $15 with one 50-pack and one 10-pack. Use the <a href="/esignature-cost-calculator">cost calculator</a> with your own volume.</p>
<p>Adobe’s listed monthly price is the subscription. Our price is only for documents you send. Signing your own PDF stays free in the <a href="/sign-pdf-online">browser signer</a>.</p>`),
      card(`<h2>When Adobe is the better fit</h2>
<p>Choose Acrobat if you need Adobe’s editor, if your company already standardized on Acrobat, or if you send enough documents that a seat is cheaper than buying credits. Choose pay per document if sending is occasional and you want the signed PDF with an audit certificate without a monthly plan.</p>
<p>More detail: <a href="/adobe-sign-alternative">Adobe Sign alternative</a> and <a href="/blog/e-signature-cost-comparison">e-signature cost comparison</a>.</p>
<p><a class="s-btn" href="/#/signup" data-cta="adobe-pricing">Send your first document free</a></p>`)
    ],
    faqs: [
      ['Does Adobe Acrobat include e-signatures?', 'Acrobat Standard and Pro include requesting e-signatures, according to Adobe’s plan descriptions we cite. Confirm the current plan on Adobe’s pricing page.'],
      ['Is Adobe Sign the same as Fill & Sign?', 'Fill & Sign is for completing and signing your own copy. Requesting someone else’s signature is part of the paid Acrobat plans listed above.'],
      ['Do I need Acrobat to use Easy Digital Signatures?', 'No. You upload a PDF, and signers use a browser link.']
    ]
  }),

  page({
    path: '/dropbox-sign-pricing',
    title: 'Dropbox Sign Pricing (HelloSign): Plans vs Pay per Document',
    description: 'Dropbox Sign pricing, formerly HelloSign, from the public plans, compared with paying per document when you only send a few agreements a month.',
    crumb: 'Dropbox Sign pricing', eyebrow: 'Pricing',
    h1: 'Dropbox Sign pricing, including the HelloSign name',
    lede: 'Dropbox Sign is the current name for HelloSign. The paid plans are monthly or yearly. If you send a handful of documents, compare that bill with paying only when you send.',
    body: [
      wide(`<h2>Listed Dropbox Sign prices</h2>
<p>These figures are the US list prices on our comparison pages. Dropbox Sign has changed plan names and prices before, so check the vendor page before you subscribe.</p>
${competitorTable(['dropbox'])}`),
      card(`<h2>HelloSign and Dropbox Sign</h2>
<p>HelloSign was renamed Dropbox Sign. Searches for HelloSign pricing usually mean the same product. Our <a href="/dropbox-sign-alternative">Dropbox Sign alternative</a> page covers the product comparison. This page is only about the cost of a plan versus paying per document.</p>
<p>Essentials is the single-user paid plan in the table. Standard is priced per user for teams. A free tier and trials change over time; the table is the paid list price, not a promise that a free plan still has the same limits.</p>`),
      card(`<h2>Occasional sending, priced by the document</h2>
<p>A landlord who sends a lease and a renewal, or a freelancer who sends a few contracts a year, often does not use a monthly plan enough to justify it. Pay per document matches that pattern: nothing due in a month when you send nothing.</p>
${PRICING_BLOCK}
<p>Signers do not need a Dropbox account or an Easy Digital Signatures account. They open the link and sign.</p>`),
      card(`<h2>When a Dropbox Sign plan is worth it</h2>
<p>A subscription can be the better buy if you send every week, need Dropbox’s team features, or already pay for Dropbox and want signing inside that account. If the work is a few PDFs and a signed copy with an audit trail, paying per document is usually less for the year.</p>
<p><a class="s-btn" href="/#/signup" data-cta="dropbox-pricing">Send your first document free</a> · <a href="/esignature-cost-calculator">Compare a year of costs</a></p>`)
    ],
    faqs: [
      ['Is HelloSign pricing the same as Dropbox Sign pricing?', 'HelloSign is now Dropbox Sign. Use Dropbox Sign’s current pricing page for the live price; the table here is the list price we recorded for comparison.'],
      ['Is there a free way to try sending?', 'Yes. Your first document on Easy Digital Signatures is free after you verify your email.'],
      ['Does pay per document limit signers?', 'No. One credit covers one document, and you can add the signers that document needs.']
    ]
  }),

  page({
    path: '/cheap-docusign-alternative',
    title: 'Cheap DocuSign Alternative: Pay per Document, Not per Month',
    description: 'A cheap DocuSign alternative for occasional sending: first document free, then $1, 10 for $5, or 50 for $10. Compare that with DocuSign’s listed monthly plans.',
    crumb: 'Cheap DocuSign alternative', eyebrow: 'Compare',
    h1: 'A cheaper DocuSign alternative when you do not send every week',
    lede: 'DocuSign is built for teams that send often. If you send a few envelopes a year, the monthly plan is usually the expensive part. Paying per document keeps the cost tied to the work.',
    body: [
      wide(`<h2>DocuSign’s listed plans</h2>
<p>These are the US list prices we recorded from DocuSign’s public pricing page. Personal is the small plan; Standard and Business Pro are per user. Confirm the current price on DocuSign’s site.</p>
${competitorTable(['docusign'])}`),
      card(`<h2>What “cheap” means at low volume</h2>
<p>DocuSign Personal is listed at $11 a month on an annual plan, with a monthly envelope limit. Twelve months is $132 even if you send far fewer than the limit. That can be reasonable for a busy office. It is a high price for a landlord, a tutor, or a contractor who sends a lease or a change order now and then.</p>
${checklist(['1 document after the free first one: $1', '10 documents: $5, which is 50¢ each', '50 documents: $10, which is 20¢ each', 'A month with no sends: $0'])}
<p>The <a href="/docusign-pricing">DocuSign pricing</a> page walks through envelope limits. The <a href="/free-docusign-alternative">free DocuSign alternative</a> page covers free tiers. This page is the cost comparison for people who want the lowest bill, not the longest feature list.</p>`),
      card(`<h2>What you still get</h2>
${checklist(['Email a secure link; signers do not need an account', 'Signature, initials, date, and text fields', 'Signing order and reminders', 'A flattened PDF and an audit certificate'])}
<p>You do not get DocuSign’s full integration catalog, identity add-ons, or enterprise admin. If those are required, a cheaper tool is the wrong trade.</p>`),
      card(`<h2>Try it on the next document</h2>
<p>Upload the PDF, place the fields, and send. The first document is free, so you can compare the signing experience before you buy a pack.</p>
<p><a class="s-btn" href="/#/signup" data-cta="cheap-docusign">Send your first document free</a> · <a href="/docusign-alternative">Full DocuSign alternative comparison</a></p>`)
    ],
    faqs: [
      ['Is this cheaper than DocuSign for every team?', 'No. A team that sends constantly and needs DocuSign’s admin and integrations may prefer the subscription. Pay per document is cheaper when volume is low or uneven.'],
      ['Are there envelope limits?', 'Credits are documents you send. There is no monthly envelope cap on a subscription, because there is no subscription.'],
      ['Can I sign a PDF without paying?', 'Yes. Signing your own PDF in the free signer does not use a credit. Credits are for sending a document to other people.']
    ]
  }),

  page({
    path: '/subscription-free-e-signature',
    title: 'E-Signature With No Subscription: Pay Only When You Send',
    description: 'Send documents for e-signature without a monthly subscription. First document free, then $1, 10 for $5, or 50 for $10. Signers do not need an account.',
    crumb: 'No subscription', eyebrow: 'Pricing',
    h1: 'E-signature with no monthly subscription',
    lede: 'A subscription bills you in months when you send nothing. If your signing work comes in bursts, pay for the documents you send and leave the rest of the year alone.',
    body: [
      card(`<h2>Who a subscription fits, and who it does not</h2>
<p>A monthly plan fits a team that sends every day and needs shared templates, admin controls, and integrations. It fits poorly when sending is occasional: a lease in the spring, a contractor agreement, an annual policy acknowledgment.</p>
<p>The <a href="/blog/e-signature-cost-comparison">cost comparison</a> and the <a href="/pay-per-document-e-signature">pay-per-document</a> page cover the same pricing. This page is for the search “no subscription”: what you give up, and what you still get.</p>`),
      card(`<h2>What you pay</h2>
${PRICING_BLOCK}
<p>Credits do not expire on a monthly cycle you have to remember. You buy a pack and use it when the next document is ready. One credit is one document, not one signer.</p>`),
      card(`<h2>What you give up</h2>
${checklist(['No seat-based admin console for a large company', 'No claim that every third-party integration exists here', 'No bundled PDF editor like a full Acrobat plan'])}
<p>What you keep is the signing job itself: upload, place fields, email the link, remind people who have not signed, and download the finished PDF with the audit certificate.</p>`),
      card(`<h2>Free signing is separate</h2>
<p>If you only need your own signature on a PDF, you do not need a subscription or a credit. Use the <a href="/sign-pdf-online">free PDF signer</a>. Pay only when someone else has to sign and you want the record of that.</p>
<p><a class="s-btn" href="/#/signup" data-cta="no-sub">Send your first document free</a></p>`)
    ],
    faqs: [
      ['Will I be charged every month?', 'No. There is no subscription. You buy document credits when you need them.'],
      ['What if I send nothing for six months?', 'You pay nothing for those months. Unused credits stay available for the next document.'],
      ['Is the first document really free?', 'Yes. After you verify your email, the first document you send is free.']
    ]
  }),

  page({
    path: '/esignature-for-accountants',
    title: 'E-Signature for Accountants: Engagement Letters and Forms',
    description: 'Accountants can send engagement letters, organizer acknowledgments, and client forms for e-signature. Clients sign on a phone. First document free, then $1.',
    crumb: 'Accountants', eyebrow: 'Use case',
    h1: 'E-signature for accountants and bookkeepers',
    lede: 'Clients delay engagement letters and organizer sign-offs when the only option is print, sign, and scan. Send the PDF, and they can sign from the email on a phone.',
    body: [
      card(`<h2>Documents firms send for signature</h2>
${checklist(['Engagement letters', 'Client organizer acknowledgments', 'E-file authorization forms your firm already uses', 'Bookkeeping service agreements', 'Invoice approvals', 'Year-end representation letters'])}
<p class="src">Upload your own documents. We don’t provide IRS or state forms.</p>`),
      card(`<h2>Why the email link helps during tax season</h2>
<p>Clients are often traveling, or they open mail on a phone between other tasks. A signing link lets them finish the engagement letter without a printer. You can see who has signed and who is still waiting, and send a reminder instead of another “just checking in” email with the PDF attached again.</p>
<p>Save the engagement letter as a template with fields for the client name, fee, and signature. Each new client is a fill-in and a send. A 50-pack is $10, so a season of letters stays inexpensive.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}`),
      card(`<h2>Keep tax forms and signatures in the right place</h2>
<p>Some tax authorizations have their own rules about how a signature must be collected. Use the form and the method your firm’s compliance process requires. An e-signature on a PDF is not a substitute for a form that must be filed a specific way.</p>
<p>For ordinary engagement letters and service agreements, US e-signature laws generally treat an electronic signature like a handwritten one. See <a href="/blog/are-electronic-signatures-legal">whether e-signatures are legal</a>. This is not legal or tax advice.</p>`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}
<p><a class="s-btn" href="/#/signup" data-cta="accountants">Send an engagement letter free</a></p>`)
    ],
    faqs: [
      ['Can a client sign on a phone?', 'Yes. The signing link opens in the phone’s browser. No app and no account.'],
      ['Can two spouses sign the same letter?', 'Yes. Add both as signers, and choose whether they sign in order or at the same time.'],
      ['Do you store the signed letter?', 'The completed PDF and certificate are available to download from the document. Keep the copy in your own client file as you normally would.']
    ]
  }),

  page({
    path: '/sign-permission-slip',
    title: 'Sign a Permission Slip Online: Schools, Trips, and Activities',
    description: 'Sign a school or activity permission slip online. Parents can sign the PDF on a phone, or the organizer can send one slip to each family for e-signature.',
    crumb: 'Permission slips', eyebrow: 'How-to',
    h1: 'Sign a permission slip online',
    lede: 'Permission slips come home as PDFs, photos, and paper. A parent can sign the PDF on a phone. A coach or teacher who needs every family to sign can send a link instead of collecting paper.',
    body: [
      card(`<h2>If you are the parent signing one slip</h2>
<ol class="steps">
<li>Save the slip as a PDF. If you only have a photo, use <a href="/jpg-to-pdf">JPG to PDF</a>.</li>
<li>Open it in the <a href="/sign-pdf-online">free PDF signer</a>.</li>
<li>Add your signature, the date, and any phone number or allergy note the slip asks for.</li>
<li>Download the signed PDF and return it the way the school or organizer asked.</li>
</ol>
<p>No account is required for this. The slip stays on your device.</p>`),
      card(`<h2>If you are collecting slips from many families</h2>
<p>Paper slips get lost in backpacks. Upload the blank slip, add a signature field and any text fields you need, and send it to each family. Each parent signs on a phone. You download the signed copies instead of sorting paper.</p>
<p>For the same slip sent to a whole roster, see <a href="/bulk-send-documents-for-signature">bulk send</a>. One credit is one document sent, so a class set is priced by how many slips you send.</p>
<p><a class="s-btn" href="/#/signup" data-cta="permission-send">Send permission slips for signature</a></p>`),
      card(`<h2>What to put on the slip</h2>
${checklist(['The activity, date, and place', 'What the parent is agreeing to', 'Emergency contact and any medical note the organizer needs', 'A signature and date for the parent or guardian', 'A second signature line if the organizer requires both guardians'])}
<p>Schools and youth programs often have their own required form. Use that form. Do not replace a required district form with a homemade one.</p>`),
      card(`<h2>Photos of signed paper</h2>
<p>A photo of a signed paper slip is common and often accepted. It is harder to read, and it does not show when the parent signed. If the organizer accepts a signed PDF, sending the PDF is cleaner. If they require their portal or a wet signature, follow that instruction.</p>${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can I sign a permission slip on my phone?', 'Yes. Open the PDF in the free signer, add your signature with a finger, and download it.'],
      ['Can both parents sign?', 'Yes. If you are sending the slip, add each guardian as a signer.'],
      ['Is a photo of a signed slip the same as an e-signature?', 'A photo shows the paper. An e-signature request records who was sent the slip and when they signed. Follow whatever the school or organizer requires.']
    ]
  }),

  page({
    path: '/roommate-agreement-e-signature',
    title: 'Roommate Agreement E-Signature: Everyone Signs Online',
    description: 'Send a roommate agreement for e-signature. Each roommate signs on a phone, and everyone gets the signed PDF. Free template. First document free, then $1.',
    crumb: 'Roommate agreements', eyebrow: 'Use case',
    h1: 'Get the roommate agreement signed by everyone',
    lede: 'Rent, chores, guests, and move-out dates are easier to live with when they are written down and signed. Each roommate can sign the same PDF from their own phone.',
    body: [
      card(`<h2>What the agreement usually covers</h2>
${checklist(['Who lives there and the lease they are joining or sharing', 'Each person’s share of rent, deposit, and utilities', 'How bills are split and when each person pays', 'Guests, quiet hours, and shared spaces', 'What happens if someone moves out early'])}
<p>Download the free <a href="/templates/roommate-agreement.pdf">roommate agreement PDF</a>, fill in the blanks, then send it. The template is a starting point, not legal advice, and it does not replace the landlord’s lease.</p>`),
      card(`<h2>Why sign it electronically</h2>
<p>Roommates are rarely in the same room with a printer when the agreement is finally ready. Send one document to every roommate. Each person signs on their phone. When the last person signs, everyone gets the same PDF and an audit certificate showing who signed and when.</p>
<p>If the landlord also needs a signed lease or renewal, that is a separate document. See <a href="/leases">leases and rentals</a> and <a href="/landlord-e-signature">e-signature for landlords</a>.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}`),
      card(`<h2>Before you rely on it</h2>
<p>A roommate agreement is between the roommates. It does not change what the lease says about who is responsible to the landlord. If someone leaves, the lease and local rules still matter. Have the agreement reviewed if the amounts or the housing situation are complicated.</p>
${LEGAL_NOTE}
<p><a class="s-btn" href="/#/signup" data-cta="roommate">Send the roommate agreement</a></p>
${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can three or four roommates sign one agreement?', 'Yes. Add each roommate as a signer. One document uses one credit, however many people sign.'],
      ['Does the landlord have to sign?', 'Only if you want the landlord on this document. Many roommate agreements are only among the people sharing the home.'],
      ['Is the template free?', 'Yes. Download the PDF with no account. Sending it for signature uses the free first document, then credits.']
    ]
  }),

  page({
    path: '/sign-purchase-order',
    title: 'Sign a Purchase Order Online: Buyer and Seller Approval',
    description: 'Send a purchase order for e-signature so the buyer and seller approve the items, price, and delivery terms. Signers use a phone link. First document free.',
    crumb: 'Purchase orders', eyebrow: 'Use case',
    h1: 'Get a purchase order signed online',
    lede: 'A purchase order is the buyer’s written order: items, quantities, price, and delivery. When both sides need to approve it, send the PDF for signature instead of chasing a scanned copy.',
    body: [
      card(`<h2>When a signature on the PO matters</h2>
<p>Some purchase orders are internal approvals. Others are sent to a vendor who must accept the price and the delivery date. If the vendor’s acceptance is what you need on file, the signed PDF is the record. An email that says “looks good” is easier to lose and harder to match to the exact PO.</p>
${checklist(['Item list, quantities, and unit prices', 'Ship-to address and requested delivery date', 'Payment terms', 'Buyer approval signature', 'Vendor acceptance signature, when you need it'])}`),
      card(`<h2>How to send it</h2>
<ol class="steps">
<li>Export the purchase order as a PDF from your accounting or ordering system.</li>
<li>Upload it and place signature and date fields for the buyer, and for the vendor if they must accept.</li>
<li>Send the link. Each person signs in a browser.</li>
<li>Download the signed PO with the audit certificate and file it with the order.</li>
</ol>
<p>If the order changes after signing, send a revised PO or a change order rather than editing the signed file. See <a href="/change-order-e-signature">change orders</a>.</p>`),
      card(`<h2>Approvals inside the company</h2>
<p>A manager can sign the PO on a phone before it goes to the vendor. Use signing order if the manager must approve before the vendor sees it. Reminders help when the approval sits in an inbox.</p>
<p>Related: <a href="/invoice-e-signature">invoice e-signature</a> for approving the bill after the goods arrive.</p>`),
      card(`<h2>Pricing</h2>${PRICING_BLOCK}
<p><a class="s-btn" href="/#/signup" data-cta="po-send">Send a purchase order free</a></p>
${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can the vendor sign without an account?', 'Yes. They open the email link and sign in the browser.'],
      ['Can I require the manager to sign first?', 'Yes. Set a signing order so the vendor is invited after the internal approval.'],
      ['Does a signed PO replace a contract?', 'Not always. Some purchases are governed by separate terms. The signed PO is the approval record for that order.']
    ]
  }),

  page({
    path: '/landlord-e-signature',
    title: 'E-Signature for Landlords: Leases, Renewals, and Notices',
    description: 'Landlords can send leases, renewals, pet addenda, and house rules for e-signature. Tenants sign on a phone. First document free, then $1 or less.',
    crumb: 'Landlords', eyebrow: 'Use case',
    h1: 'E-signature for landlords',
    lede: 'Tenants should not have to print a lease to start a tenancy. Send the PDF, let each tenant sign on a phone, and keep the signed copy with the audit certificate.',
    body: [
      card(`<h2>Documents landlords send</h2>
${checklist(['Residential leases and lease renewals', 'Pet addenda and parking addenda', 'Move-in condition acknowledgments', 'House rules and lead-paint or disclosure acknowledgments you already use', 'Notices your process allows to be signed electronically'])}
<p>Start from your own lease. Free shells on <a href="/free-templates">free templates</a> include a <a href="/templates/lease-renewal-acknowledgment.pdf">lease renewal acknowledgment</a> and a <a href="/templates/pet-addendum-shell.pdf">pet addendum</a>. They are not state lease forms.</p>`),
      card(`<h2>A lease with more than one tenant</h2>
<p>Add every tenant, and a guarantor if the lease requires one. Choose signing order if you want tenants to sign before you countersign, or let everyone sign at once. Each person gets their own link. When the last signature is in, everyone receives the same PDF.</p>
<p>Roommates who want a separate agreement among themselves can use the <a href="/roommate-agreement-e-signature">roommate agreement</a> page. That agreement does not replace the lease.</p>`),
      card(`<h2>How it works</h2>${HOW_IT_WORKS}`),
      card(`<h2>Notices and local rules</h2>
<p>Some landlord notices have delivery rules that an e-signature link does not satisfy. Eviction, entry, and rent-increase notices can require a specific method. Use e-signature for agreements the parties can sign electronically, and follow local rules for notices.</p>
<p>More on leases: <a href="/leases">lease e-signature</a> and <a href="/blog/how-to-sign-a-lease-online">how to sign a lease online</a>. Property managers with many units: <a href="/e-signature-for-property-managers">property managers</a>.</p>
${LEGAL_NOTE}
<p><a class="s-btn" href="/#/signup" data-cta="landlord">Send a lease free</a></p>
${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Can tenants sign on a phone?', 'Yes. They open the link and sign in the browser, with no account.'],
      ['Can I countersign after the tenants?', 'Yes. Set the signing order so you sign last.'],
      ['Do you provide a state lease?', 'No. Upload the lease you already use. The free templates are general acknowledgments and shells.']
    ]
  }),

  page({
    path: '/sign-w-9-online',
    title: 'Sign a W-9 Online: Fill the Form and Add Your Signature',
    description: 'Fill and sign a W-9 PDF online in your browser. Type your information, add your signature and date, and download. The file stays on your device.',
    crumb: 'Sign a W-9', eyebrow: 'How-to',
    h1: 'Fill and sign a W-9 online',
    lede: 'A W-9 is usually a fillable PDF. You can type your information, sign it, and send it back without printing. Use the official form from the IRS, not a copy from an unknown site.',
    body: [
      card(`<h2>Use the official form</h2>
<p>Download Form W-9 from the IRS website. A W-9 asks for your name, tax classification, address, and taxpayer identification number, and it includes a signature certification. This page explains how to complete a PDF. It is not tax advice, and it does not tell you which tax classification to choose.</p>`),
      card(`<h2>Fill the fields, then sign</h2>
<ol class="steps">
<li>Open the official PDF in <a href="/fill-pdf-online">fill PDF online</a> if the form has fillable fields. Type your answers and download the filled copy.</li>
<li>Open that copy in the <a href="/sign-pdf-online">free PDF signer</a>.</li>
<li>Add your signature and the date on the certification line.</li>
<li>Download the signed PDF and send it only to the person who requested it.</li>
</ol>
<p>If the PDF has no fillable fields, place text boxes on the blanks with the PDF signer, then add the signature. Both tools run in your browser. The form is not uploaded to us.</p>`),
      card(`<h2>Treat the finished form carefully</h2>
${checklist(['A W-9 contains a taxpayer identification number. Send it only to the requester who needs it.', 'Do not post the signed form in a shared folder that other people can open.', 'Keep your own copy with your tax records.', 'If the requester uses their own secure portal, follow that portal’s instructions.'])}
<p>If you are the business collecting W-9s from contractors, you can send your request and receive the signed form by your usual secure method. For the contractor agreement itself, see <a href="/contractor-agreement-e-signature">contractor agreements</a>.</p>`),
      card(`<h2>Signing is not the same as filing</h2>
<p>A signed W-9 is given to the requester, such as a client who will pay you. It is not filed with the IRS by signing it here. If you are unsure what to enter, ask a tax professional.</p>
<p>Need the other person to sign a different form, with an audit trail? <a href="/#/signup" data-cta="w9-send">Send that document for signature</a>. The first document is free.</p>`)
    ],
    faqs: [
      ['Does the free signer upload my W-9?', 'No. Filling and signing happen in your browser. The PDF stays on your device.'],
      ['Can I sign a W-9 on my phone?', 'Yes. The fill and sign tools work in a mobile browser.'],
      ['Should I email a signed W-9?', 'Only if the requester asked for email and you accept that risk. The form includes a taxpayer identification number. A secure portal is often the better path.']
    ]
  }),

  page({
    path: '/in-person-e-signature',
    title: 'In-Person E-Signature: Sign Together on One Device',
    description: 'Collect an in-person e-signature on your phone, tablet, or computer. Hand over the device, let the other person sign, and keep the signed PDF with the audit record.',
    crumb: 'In-person signing', eyebrow: 'How-to',
    h1: 'Collect a signature in person, on your device',
    lede: 'Sometimes the other person is standing in front of you: a customer at the counter, a tenant at move-in, a client at the end of a meeting. They can sign on your phone or tablet without printing the agreement.',
    body: [
      card(`<h2>When in-person signing is simpler</h2>
<p>Email links are better when people are in different places. In-person signing is better when the person is already there and you want the signed copy before they leave. You open the document on your device, hand it over, and they sign with a finger.</p>
<p>This is useful for a waiver at check-in, a repair authorization, a delivery receipt, or a lease countersignature at the walkthrough.</p>`),
      card(`<h2>How to do it</h2>
<ol class="steps">
<li>Upload the PDF and add the signer. Choose in-person signing so the document opens on your device instead of only by email.</li>
<li>Place the signature, initials, and date fields.</li>
<li>Hand the phone or tablet to the signer. They review the document and sign.</li>
<li>Take the device back. The signed PDF and audit certificate are saved with the document.</li>
</ol>
<p>If several people are present, each person can sign in turn on the same device. If someone is not there, send that person an email link for the same document.</p>`),
      card(`<h2>What the signer should see</h2>
${checklist(['The full document, not only the signature line', 'Their own name on the request', 'A clear Sign action after they have reviewed the pages', 'A chance to decline if they do not agree'])}
<p>Do not sign for someone else. The person whose name is on the request should be the person who signs.</p>`),
      card(`<h2>After they sign</h2>
<p>Download the finished PDF and give the signer their copy, or let the completion email deliver it. The certificate records the signing event. For remote signers on the same document, the email link still works.</p>
<p><a class="s-btn" href="/#/signup" data-cta="in-person">Start an in-person signature</a></p>
${PRICING_BLOCK}`)
    ],
    faqs: [
      ['Does the signer need their own phone?', 'No. They can sign on your device. They can also sign later from their own phone if you send the email link instead.'],
      ['Can one document mix in-person and email signers?', 'Yes. People who are present can sign on the device, and people who are elsewhere can use the email link.'],
      ['Is an in-person e-signature valid?', 'In the US, an electronic signature is generally valid when the person intends to sign. In-person signing on a device is one way to capture that. This is not legal advice.']
    ]
  }),

  page({
    path: '/sign-nda-online',
    title: 'Sign an NDA Online: Send a Non-Disclosure Agreement',
    description: 'Send an NDA for e-signature. The other party signs on a phone, and both sides get the signed PDF with an audit certificate. First document free, then $1.',
    crumb: 'Sign an NDA', eyebrow: 'How-to',
    h1: 'Sign an NDA online',
    lede: 'An NDA only helps if both sides actually sign it before the conversation that shares confidential information. Sending a link is faster than waiting for a scan.',
    body: [
      card(`<h2>Before the first confidential meeting</h2>
<p>Send the NDA when the other party agrees to review it, and ask them to sign before you send the files or hold the detailed call. A signed NDA after the information was already shared is weaker than one signed first.</p>
<p>Use your own NDA. A free mutual NDA PDF is on the <a href="/free-templates">templates</a> page if you need a plain starting point. It is not a substitute for an agreement written for your situation. The existing <a href="/nda">NDA e-signature</a> page covers the use case; this page is the signing steps.</p>`),
      card(`<h2>Steps to get it signed</h2>
<ol class="steps">
<li>Save the NDA as a PDF.</li>
<li>Upload it and add each party as a signer.</li>
<li>Place signature, name, and date fields. Add a text field if a party must type their title or company.</li>
<li>Send the links. Each person signs in a browser, with no account.</li>
<li>Download the signed NDA and the audit certificate, and keep it with the project file.</li>
</ol>`),
      card(`<h2>Mutual and one-way NDAs</h2>
<p>A one-way NDA is signed by the party receiving the information, and often by the disclosing party too. A mutual NDA is signed by both sides because each may share confidential information. Add every person who must be bound. A company signature should be made by someone authorized to sign for that company.</p>`),
      card(`<h2>If they only need to sign their copy</h2>
<p>If someone emailed you an NDA and you are the only signer, you can sign it with the <a href="/sign-pdf-online">free PDF signer</a> and return the file. If you are the one who needs the other party’s signature on record, send it for e-signature so the certificate shows when they signed.</p>
<p><a class="s-btn" href="/#/signup" data-cta="nda-send">Send an NDA for signature</a></p>
${PRICING_BLOCK}
${LEGAL_NOTE}`)
    ],
    faqs: [
      ['Can the other party sign on a phone?', 'Yes. The link opens in a mobile browser.'],
      ['Should both parties sign?', 'If the NDA has signature lines for both parties, add both as signers.'],
      ['Is a free NDA template enough?', 'A template is a starting point. Confidentiality terms, duration, and exclusions should fit the actual disclosure. Ask a lawyer if the information is sensitive.']
    ]
  })
]
