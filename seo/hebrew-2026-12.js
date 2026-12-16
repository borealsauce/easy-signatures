import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'

// English guide for sending Hebrew and other right-to-left PDFs. The Hebrew phrases below
// are the statute’s own terms, not a translated marketing page.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const he = term => '<bdi lang="he">' + term + '</bdi>'
const LAW = '<a href="https://www.btl.gov.il/Laws1/00_0132_000000.pdf" rel="nofollow noopener" target="_blank">Electronic Signature Law, 5761-2001</a>'
const NOTE = '<a href="https://www.gov.il/BlobFolder/generalpage/electronic_signature_about/he/Electronic%20signature%20background%20document.pdf" rel="nofollow noopener" target="_blank">Ministry of Justice background note (July 2019)</a>'

export const HEBREW_PAGES = [{
  path: '/sign-hebrew-documents',
  title: 'Send Hebrew Documents for E-Signature, Right to Left',
  description: 'Upload a Hebrew PDF and send it for signature. Hebrew you type is written right to left on the signed file and the certificate. Not an Israeli certified e-signature.',
  eyebrow: 'Hebrew and right-to-left',
  crumb: 'Hebrew documents',
  h1: 'Send a Hebrew document for signature',
  lede: 'Upload the PDF you already wrote. Hebrew you or a signer type into a field is written right to left on the signed copy, and a Hebrew name stays on the certificate.',
  jsonld: [APP_LD],
  body: [
    card(`<h2>What happens to the Hebrew in the file</h2>
<p>The pages you upload are kept as they are. We do not retype the document, so Hebrew, Arabic, or any other language that is already in the PDF stays in the PDF, with the fonts that file already uses.</p>
<p>Text that someone types on top of those pages is different. A text field, a signer’s name, and the certificate of completion are drawn by us. Hebrew in those places is set in a Hebrew font and ordered right to left. A number inside a Hebrew phrase, such as an ID number or an amount, stays in numerical order. A line that starts in English and then switches to Hebrew keeps the English on the left and the Hebrew reading right to left.</p>
${checklist(['Type a Hebrew name in the recipient box. The field runs right to left.', 'Type Hebrew in a text field on the signing page. The field runs right to left.', 'A signature typed from a Hebrew name is drawn right to left. Drawing or uploading a signature works the same as in any other language.', 'The finished PDF and the certificate keep the Hebrew instead of replacing it with question marks.'])}`),
    card(`<h2>How to send one</h2>
<ol class="steps">
<li><b>Create a free account</b> and confirm your email. The first document is free.</li>
<li><b>Upload your PDF</b> (or a Word file, which is converted to PDF). Files can be up to 25 MB.</li>
<li><b>Add each signer</b> with the name they should see, in Hebrew or any other language, and an email address.</li>
<li><b>Place signature, date, and text fields</b> where each person should sign or fill in a blank.</li>
<li><b>Send.</b> Each person gets a link, signs in the browser, and does not need an account. You can set the email subject yourself, including a Hebrew subject.</li>
<li><b>Download the signed PDF.</b> Everyone receives the same file, with the certificate of completion after the signed pages.</li>
</ol>
<p>The same steps are on <a href="/send-document-for-signature">send a document for signature</a>. If you send the same agreement often, save it as a template and reuse the fields.</p>`),
    card(`<h2>What this signature is, in Israel</h2>
<p>Israel’s ${LAW} describes three kinds of electronic signature. A ${NOTE} explains the same three levels. This is a short account of that statute, not legal advice, and not a reason to sign a particular document this way.</p>
<ul>
<li>An electronic signature (${he('חתימה אלקטרונית')}) is electronic information, or a mark, attached to an electronic message. A signature is not refused as evidence only because it is electronic.</li>
<li>A secure electronic signature (${he('חתימה אלקטרונית מאובטחת')}) is unique to the holder, can identify the holder on its face, is produced by a means under the holder’s sole control, and makes a later change to the message detectable.</li>
<li>A certified electronic signature (${he('חתימה אלקטרונית מאושרת')}) is a secure signature for which a certification authority registered with the Ministry of Justice has issued a certified certificate.</li>
</ul>
<p>Where a statute requires a person’s signature, the law says that requirement can be met with a certified electronic signature, or with another electronic signature if the purposes of the requirement are met with enough certainty in the circumstances. The law’s schedule lists document types that cannot be signed electronically, or that can be signed only in a specified way. Where one party designed how the other party signs a contract, that party has the burden of proving the other party signed, unless the signature is certified.</p>
<p>Easy Digital Signatures does not issue a certified electronic signature, and it is not a certification authority. It emails a private link, records the consent to sign electronically, and stores the time, IP address, and SHA-256 fingerprints of the file. You can check a completed file on the <a href="/verify">verify page</a>. Whether that record is enough for a power of attorney, a family agreement, a filing, or a land record is a question for the lawyer on the matter. Some of those documents still need a notary or a certified signature.</p>
<p>The service is operated by Boreal MT LLC in the United States. The certificate describes the signing record. It is not a determination under Israeli law, and it is not a substitute for advice on the document you are sending.</p>`),
    card(`<h2>Pricing</h2><p>The first document on an account is free. After that, one send uses one credit, however many people sign it.</p>${PRICING_BLOCK}`)
  ].join('\n'),
  faqs: [
    ['Will the Hebrew in my PDF stay Hebrew?', 'Yes. The pages you upload are not retyped. Hebrew, Arabic, or any other language already in the file stays in the file.'],
    ['Can a signer type Hebrew into a field?', 'Yes. Text fields and names accept Hebrew, and the signed PDF writes that text right to left. A number inside the Hebrew stays in order.'],
    ['Is this an Israeli certified electronic signature?', 'No. A certified electronic signature under the Electronic Signature Law, 5761-2001, requires a certificate from a certification authority registered with the Ministry of Justice. Easy Digital Signatures does not issue that certificate.'],
    ['Can I use this for a power of attorney?', 'Sometimes a private agreement can be signed electronically, and sometimes a power of attorney or a land record still needs a notary or a certified signature. The lawyer handling the matter decides. This page is not that advice.']
  ]
}]
