import { PRICING_BLOCK } from './shared-blocks.js'

const art = (inner) => `<article class="card"><div class="prose"><p class="byline">By the Easy Digital Signatures team · Published December 30, 2026</p>${inner}<p class="src">This article is general information, not legal advice. Laws change and differ by state and document type; ask a lawyer about your situation.</p></div></article>`

export const IN_DEPTH_FAQS = {
  'docusign-alternatives-for-small-business': [
    ['What should a small business compare besides the monthly price?', 'Compare the yearly cost at your real volume, whether signers need an account, envelope or invite limits, and whether you pay in a month when you send nothing.'],
    ['Is a free plan enough for a small business?', 'Sometimes. A free plan with a monthly document cap can work if you stay under the cap. Check the current limit on the vendor’s pricing page before you rely on it.']
  ],
  'how-much-does-e-signature-software-cost': [
    ['Why do two tools with similar monthly prices cost different amounts?', 'One plan may be billed annually, capped by envelopes, or priced per user. Multiply the real plan by 12 and by the number of people who send.'],
    ['Does the signer pay?', 'On Easy Digital Signatures, no. The sender pays. Signers do not need an account.']
  ],
  'how-to-send-a-pdf-for-signature-for-free': [
    ['Can I send a PDF for signature for free?', 'On Easy Digital Signatures, the first document is free after you verify your email. Signing a PDF yourself is free and does not require an account.'],
    ['Does the other person need an account?', 'No. They open the email link and sign in the browser.']
  ],
  'how-to-get-a-contract-signed-online': [
    ['What should I check before I send a contract?', 'Read the names, dates, price, and signature lines. Send the final PDF, not a draft that is still changing.'],
    ['What do I keep after everyone signs?', 'Keep the signed PDF and the audit certificate with the contract file.']
  ],
  'electronic-signature-record-keeping': [
    ['What should I save after a document is signed?', 'Save the signed PDF and the audit certificate. Together they show the document and the signing events.'],
    ['Can I edit a signed PDF?', 'Do not edit it. If the terms change, send a new document for a new signature.']
  ],
  'when-to-use-pay-per-document-e-signature': [
    ['When is pay per document a poor fit?', 'If several people send documents every day and you need admin controls or integrations, a team plan from a larger provider may fit better.'],
    ['What does a quiet month cost?', 'With pay per document, a month with no sends costs nothing.']
  ]
}

export const IN_DEPTH_POSTS = [
  {
    slug: 'docusign-alternatives-for-small-business',
    published: '2026-12-30',
    title: 'DocuSign Alternatives for Small Business',
    h1: 'DocuSign alternatives for a small business',
    description: 'How a small business can compare DocuSign alternatives: yearly cost, signer accounts, envelope limits, and when pay per document is enough.',
    summary: 'A practical way for a small business to compare DocuSign alternatives without getting stuck on the monthly headline price.',
    body: art(`<p>A small business usually does not send contracts every day. The owner sends a lease, an NDA, a contractor agreement, or an offer letter when a deal is ready, then sends nothing for a few weeks. A monthly e-signature plan charges for those quiet weeks. That is why many small businesses look for a DocuSign alternative: not because DocuSign cannot collect a signature, but because the plan is built for steady volume.</p>
<p>This guide is a way to compare options. It is not a ranking, and it is not legal advice. Prices change. Check each vendor’s current pricing page before you buy.</p>
<h2>Start with how many documents you actually send</h2>
<p>Count the documents you sent in the last three months, then divide by three. Include leases, NDAs, proposals, offer letters, and change orders. Do not count PDFs you only signed yourself. Signing your own PDF is a different job from sending a document for someone else to sign.</p>
<p>If the average is a handful of documents a month, a plan with a monthly envelope allowance may be more than you need. If several people send documents every day, a team plan can be the better fit even when the monthly price is higher. The right comparison is the yearly cost at your real volume, not the lowest number on a pricing page.</p>
<h2>What “alternative” should mean</h2>
<p>An alternative is useful if it does the job you actually have. For most small businesses that job is:</p>
<ul>
<li>Upload a PDF the business already uses.</li>
<li>Place signature, date, and initial fields for each person.</li>
<li>Email a link the other person can open on a phone.</li>
<li>Get back one signed PDF that both sides can keep.</li>
</ul>
<p>Extra features matter only if you will use them. Templates help if you send the same agreement often. Signing order helps if one person must sign before another. An audit certificate helps if you may later need to show who signed and when. A large integration catalog helps if your CRM is the place the contract starts. If you do not use those things, paying for them does not make the signed PDF more complete.</p>
<h2>Questions that change the yearly cost</h2>
<p>Ask these before you compare logos:</p>
<ul>
<li><b>Is the listed price monthly or annual?</b> Many vendors show the lower annual-plan price. The month-to-month price can be higher.</li>
<li><b>Is the price per user?</b> A per-user plan multiplies when a second person needs to send.</li>
<li><b>Is there an envelope or invite cap?</b> A low monthly price can stop being low when you pass the cap.</li>
<li><b>Do signers need an account?</b> If the customer has to create an account, some of them will stall.</li>
<li><b>What happens in a month with no sends?</b> A subscription still bills. Pay per document does not.</li>
</ul>
<p>Write the answers down for each tool you are considering. The tool with the friendliest homepage is not always the tool with the lower yearly cost.</p>
<h2>Where DocuSign fits, and where it may not</h2>
<p>DocuSign is a widely used e-signature product. A business that already lives in DocuSign, needs its admin controls, or sends a steady volume may have no reason to switch. The public plans we recorded on December 14, 2026 included Personal at $11 a month on an annual plan, with 5 envelopes a month, and Standard at $30 per user per month on an annual plan, with 100 envelopes per user per year. Those figures are list prices before tax. Confirm them on DocuSign’s pricing page, because plans change.</p>
<p>A small business that sends two or three documents a month can still use DocuSign. The question is whether the yearly bill matches that volume. Five envelopes a month is enough for some businesses and tight for others. A month with a lease, a renewal, and two vendor forms can use the allowance quickly.</p>
<h2>Other subscription tools</h2>
<p>Dropbox Sign, Adobe Acrobat Sign, PandaDoc, SignNow, and similar products also sell plans. Some include a free tier with a monthly cap. A free tier is worth using if the cap covers your volume and the product does what you need. Read the current limit. A free plan that allowed a certain number of documents last year may not allow the same number now.</p>
<p>Adobe’s signing features are often sold with Acrobat. That can be a good deal if you already pay for Acrobat to edit PDFs. It is a weaker deal if you only need signatures. PandaDoc’s plans include document-building features that some sales teams want and some small businesses never open.</p>
<p>We keep a comparison table of listed prices on the <a href="/compare">compare page</a>, with the date we checked each vendor. Use that as a starting point, then open the vendor’s own page.</p>
<h2>Pay per document</h2>
<p>Easy Digital Signatures charges per document, not per month. The first document is free after email verification. After that, one document is $1, 10 are $5, and 50 are $10. One credit sends one document, however many people sign it. Signers do not need an account. A month with no sends costs nothing.</p>
${PRICING_BLOCK}
<p>Pay per document is a poor fit if you need enterprise admin, single sign-on, or a large set of integrations. It is a reasonable fit if you send agreements occasionally and want the signed PDF with an audit certificate.</p>
<h2>A simple comparison for a small business</h2>
<p>Take your monthly volume and write three yearly numbers:</p>
<ol class="steps">
<li>The subscription you would actually buy, including every user who sends, using the billing period you would choose.</li>
<li>The cost of a free plan, if the monthly cap covers that volume.</li>
<li>The pay-per-document cost for the same number of documents, after any free first document.</li>
</ol>
<p>Then check the non-price items: signer accounts, audit certificate, templates, and whether the other party can sign on a phone. The cheapest option that fails one of those checks is not cheaper in practice, because someone will print the PDF anyway.</p>
<h2>What not to optimize for</h2>
<p>Do not choose a tool because a comparison page says it is the best. Do not choose a tool because the first month is discounted, unless you have written down the price after the discount. Do not assume a signature image pasted into a PDF is the same as a signing request. A pasted image can be enough for some everyday forms. When the other person must sign, and you want a record of that signature, send a signing request and keep the certificate.</p>
<p>If you want the arithmetic done for a specific volume, use the <a href="/esignature-cost-calculator">cost calculator</a>. If you want the product difference in one place, read <a href="/easy-digital-signatures-vs-docusign">Easy Digital Signatures vs DocuSign</a>.</p>
<h2>A note on switching</h2>
<p>Switching tools does not require moving every old signed PDF into the new product. Keep the signed files you already have. Start the new tool with the next document you need to send. If you have reusable templates, recreate the ones you still use and leave the rest. A switch is finished when the next customer can sign, not when every historical file has been imported.</p>
<p>Tell the people who send documents which tool to use, and stop paying for the old plan only after you have confirmed the renewal date. Canceling on the wrong day can leave you paying for a month you did not need, or losing access before the new process is ready.</p>
<p><a class="s-btn" href="/#/signup" data-cta="blog-smb-alternatives">Send your first document free</a></p>`)
  },
  {
    slug: 'how-much-does-e-signature-software-cost',
    published: '2026-12-30',
    title: 'How Much Does E-Signature Software Cost?',
    h1: 'How much does e-signature software cost?',
    description: 'How much e-signature software costs: monthly plans, per-user pricing, envelope limits, and pay-per-document pricing, with the questions that change the yearly bill.',
    summary: 'The monthly price is only the start. Here is how to turn e-signature plan prices into a yearly cost.',
    body: art(`<p>E-signature software is priced in a few different ways, and the number on the pricing page is rarely the number you pay for a year. One product charges per user per month. Another charges a flat monthly fee with a cap on documents. Another charges only when you send a document. Comparing those numbers without converting them to the same period will point you at the wrong tool.</p>
<p>This article explains the pricing models and how to estimate a year of cost. The vendor prices mentioned here are the US list prices we recorded from public pricing pages on December 14, 2026. They are not quotes. Check the vendor’s page before you decide.</p>
<h2>The three common pricing models</h2>
<p><b>Per user, per month.</b> Each person who sends documents needs a seat. The seat may include a yearly envelope allowance. If two people send, you pay for two seats. This model is common on team plans.</p>
<p><b>Flat plan with a limit.</b> One monthly price covers a set number of envelopes or signature requests. The limit may be monthly or yearly. Going over the limit can mean an upgrade, an overage, or a blocked send, depending on the vendor.</p>
<p><b>Pay per document.</b> You buy credits and spend one when you send a document. A month with no sends costs nothing. The unit price usually falls when you buy a larger pack.</p>
<p>A free plan is a fourth case. It costs nothing only while you stay inside its limit and its feature set. Treat the limit as part of the price.</p>
<h2>Listed prices we have recorded</h2>
<p>These are examples, not a complete market survey:</p>
<ul>
<li>DocuSign Personal: $11 a month on an annual plan, with 5 envelopes a month.</li>
<li>DocuSign Standard: $30 per user per month on an annual plan, with 100 envelopes per user per year.</li>
<li>Dropbox Sign Essentials: $10.05 a month billed yearly, which the pricing page listed with unlimited signature requests.</li>
<li>Adobe Acrobat Standard: US$14.99 a month on an annual plan, including e-signature requests.</li>
<li>PandaDoc Starter: $19 per seat per month billed annually. PandaDoc also listed a free plan with 5 documents a month.</li>
<li>Easy Digital Signatures: first document free, then $1 each, 10 for $5, or 50 for $10. No monthly plan.</li>
</ul>
<p>Annual billing lowers the monthly figure and commits you for the year. If you might stop sending after a busy season, include that in the comparison. A cheaper annual plan is not cheaper if you only needed it for two months.</p>
<h2>Turn a monthly price into a yearly cost</h2>
<p>Use the billing period you would actually choose. If you would pay month to month, use the month-to-month price, not the annual price. Then:</p>
<ol class="steps">
<li>Multiply the monthly price by 12.</li>
<li>Multiply again by the number of users who need to send.</li>
<li>Add the cost of going over any envelope cap, if the vendor charges for that.</li>
<li>Add tax if you are comparing against a price that already includes it. Most list prices do not.</li>
</ol>
<p>For a per-document product, estimate the documents you will send in a year and price the cheapest mix of packs. On Easy Digital Signatures, 12 documents after the free first document is not 12 dollars if a 10-pack covers most of them. The <a href="/esignature-cost-calculator">cost calculator</a> does that mix for a monthly volume you enter.</p>
<h2>Worked examples</h2>
<p>These examples use the list prices above and one sender. They are illustrations of the arithmetic, not a promise about your bill.</p>
<p><b>12 documents a year.</b> DocuSign Personal at $11 a month on an annual plan is $132 for the year, and 12 documents fits inside 5 envelopes a month. Easy Digital Signatures, after the free first document, can cover the remaining documents with one 10-pack and one $1 credit. The subscription costs more in this example because it bills every month.</p>
<p><b>60 documents a year.</b> Sixty envelopes is 5 a month, which is the Personal allowance if the sends are spread evenly. A busy month can still exceed a monthly cap even when the yearly total fits. Check whether the cap is monthly or yearly before you assume the lower plan covers you.</p>
<p><b>A team of three senders.</b> A per-user plan is multiplied by three. A pay-per-document account is not multiplied by the number of signers, and on Easy Digital Signatures one credit still covers one document. If three people each send, count every document they send, not the number of people.</p>
<h2>Costs that do not show up as the plan price</h2>
<p>The plan price is not the only cost. Count these if they apply to you:</p>
<ul>
<li>Time spent chasing a signer who could not open the link or did not want to create an account.</li>
<li>A second tool for PDF editing, if the e-signature plan does not include the editing you need.</li>
<li>Overage or a forced upgrade when a monthly cap is too small.</li>
<li>The cost of keeping a subscription through months when nobody sends anything.</li>
</ul>
<p>Also count what you do not need. If you will never use a CRM integration, do not pay extra for a tier that exists mainly to include it.</p>
<h2>What signers pay</h2>
<p>On the products discussed here, the sender pays. The signer should not be asked to buy a plan in order to sign. On Easy Digital Signatures, signers do not pay and do not need an account. If a tool requires the signer to register, include the drop-off in your decision even though it does not appear on the invoice.</p>
<h2>When a higher price is the better buy</h2>
<p>A higher yearly cost can be the right choice. If your team sends documents every day, needs shared templates, admin roles, or an integration with the system where the contract is created, a larger plan can save staff time. Pay per document is not automatically better. It is better when the subscription’s extra features would sit unused and the monthly bill would continue through quiet months.</p>
<p>For the current Easy Digital Signatures prices, see <a href="/e-signature-pricing">pricing</a>. For a side-by-side of listed vendor prices, see the <a href="/blog/e-signature-cost-comparison">cost comparison</a>.</p>
<h2>How to read a pricing page</h2>
<p>Open the pricing page and look for the billing toggle first. Many pages open on annual billing. Switch to monthly if that is how you would pay, and write down both numbers. Then look for the words envelope, invite, document, or seat. Those words tell you what the price is counting. A plan that says unlimited users can still limit documents. A plan that says unlimited documents can still charge per user.</p>
<p>Look for a free trial separately from a free plan. A trial ends. A free plan continues, usually with a cap. If you are comparing a trial with a free first document, compare what happens after the free period, not the free period itself.</p>
<p>Finally, check whether the price on the page is the price at checkout. Taxes, currency, and regional pricing can change the amount. The list prices in this article are US list prices before tax, recorded on one date. They are a starting point for the arithmetic, not a checkout total.</p>
<h2>Recheck the cost when your volume changes</h2>
<p>A tool that was cheap at 3 documents a month can be the wrong tool at 40. Recheck when you hire someone who will send documents, when a busy season starts, or when a plan renews. The comparison takes a few minutes if you already know your volume. Doing it once a year is enough for most small businesses.</p>
${PRICING_BLOCK}
<p><a class="s-btn" href="/#/signup" data-cta="blog-cost">Send your first document free</a></p>`)
  },
  {
    slug: 'how-to-send-a-pdf-for-signature-for-free',
    published: '2026-12-30',
    title: 'How to Send a PDF for Signature for Free',
    h1: 'How to send a PDF for signature for free',
    description: 'How to send a PDF for signature for free: prepare the file, place the fields, email a signing link, and keep the signed PDF. The first document is free.',
    summary: 'Send a PDF for signature without printing it, and use the free first document when someone else needs to sign.',
    body: art(`<p>Sending a PDF for signature is different from signing a PDF yourself. If you are the only person who needs to sign, a free browser signer is enough. If a customer, tenant, or contractor must sign, you need a way to send the file, collect that person’s signature, and keep a record of it. This guide covers that second job, including how to do the first send free on Easy Digital Signatures.</p>
<h2>Decide whether you need a signing request</h2>
<p>Use a signing request when another person must sign, or when you want a record of who signed and when. Use the free PDF signer when only you need to sign and you will send the finished file back yourself.</p>
<p>A signature image pasted into a PDF can be enough for some everyday forms. It is a weak record if the other person later says they did not sign. A signing request records the email, the consent, and the time of signing on an audit certificate. Choose the method that matches the risk of the document.</p>
<h2>Prepare the PDF</h2>
<p>Start from the final version. If the file is still a Word document or a Google Doc, export a PDF first. A PDF keeps the layout fixed, so the signature stays on the line you chose.</p>
<ul>
<li>Check the names, dates, price, and any blanks the other person must fill.</li>
<li>Remove comments and tracked changes before you export.</li>
<li>If the PDF is a scan, make sure the text is readable. A signature on an unreadable page is hard to rely on later.</li>
<li>Name the file so the signer knows what they are opening.</li>
</ul>
<p>Do not send a draft and plan to “fix it after they sign.” A signed PDF should be the version both sides agreed to.</p>
<h2>Create the account and upload the file</h2>
<p>On Easy Digital Signatures, create an account and verify the email. The first document you send is free after that verification. Upload the PDF. If you upload a Word file, it is converted to a PDF for signing.</p>
<p>Add each person who must sign. Use the email address they actually read. A signing link sent to an old address is the most common reason a document sits unsigned.</p>
<h2>Place the fields</h2>
<p>Place a signature field where each person should sign. Add a date field if the form has a date line. Add initials on pages that ask for them. Add a text field if the signer must fill in a name, title, or other blank.</p>
<p>Put the fields on the lines, not in the margin. A signer on a phone should be able to see what they are signing without hunting for the field. If two people sign, give each person their own fields so one signature does not land on the other person’s line.</p>
<h2>Send the link</h2>
<p>Send the document. Each signer gets an email with a link. They open it in the browser, consent to sign electronically, and sign. They do not need an account.</p>
<p>Tell the signer what the document is and whether there is a deadline. A link with no context looks like spam. If the document is holding up a start date, say so in the message.</p>
<ol class="steps">
<li>Upload the final PDF.</li>
<li>Add the signers and place the fields.</li>
<li>Send the signing links.</li>
<li>Wait for every required signature.</li>
<li>Download the signed PDF and the audit certificate.</li>
</ol>
<h2>What “free” covers</h2>
<p>The first document is free. After that, one document is $1, 10 are $5, and 50 are $10. One credit covers one document, however many people sign it. Signing a PDF yourself in the <a href="/sign-pdf-online">free PDF signer</a> does not use a credit and does not require an account.</p>
${PRICING_BLOCK}
<p>Free does not mean the other person can skip reading the document. Ask them to read it before they sign. An electronic signature is still their agreement to the terms on the page.</p>
<h2>If the signer does not respond</h2>
<p>Send a reminder from the document. Check that the email address is correct and that the message did not land in spam. If the deadline has passed, send a new document rather than asking the person to sign an expired offer.</p>
<p>Do not mark the document complete yourself. Wait until every required signer has finished. The signed PDF is the copy to keep.</p>
<h2>What to keep</h2>
<p>Keep the signed PDF and the audit certificate with the related invoice, lease, or customer file. The certificate records signing events, including timestamps. Anyone can compare the file fingerprints on the <a href="/verify">verify page</a>.</p>
<p>If the terms change after signing, send a new document. Do not edit the signed PDF. An edited file is no longer the file that was signed.</p>
<h2>When the free first send is the wrong tool</h2>
<p>Some documents need a notary, a witness, or a wet signature. Wills, some court documents, and some recorded documents are common examples. An e-signature service does not replace those requirements. See <a href="/electronic-signature-laws-by-state">e-signature laws by state</a> and <a href="/notarization-vs-e-signature">notarization vs e-signature</a>.</p>
<p>More sending steps: <a href="/send-document-for-signature">send a document for signature</a> and <a href="/how-to-get-a-client-to-sign-a-document">how to get a client to sign</a>.</p>
<h2>Sending from a phone</h2>
<p>You can prepare the PDF on a computer and send it from a phone, or do both on the phone if the file is already in your email or cloud storage. The signer can also sign on a phone. Check the fields on a small screen before you send. A signature field that looks fine on a laptop can sit on top of a sentence on a phone if it was placed carelessly.</p>
<p>If the PDF is a photo of a paper form, retake the photo in good light before you upload it. A dark or cropped photo makes the blanks hard to read, and the signer may miss a field.</p>
<h2>After the free first document</h2>
<p>If the first send goes well and you expect to send more, buy a pack that matches the next few documents rather than buying one credit at a time. Ten documents for $5 is 50 cents each. Fifty documents for $10 is 20 cents each. Buy the pack when you need it. There is no monthly renewal to remember.</p>
<p>If you only send once, stop after the free document. You do not need a pack for a single lease or a single NDA.</p>
<h2>A checklist before you press send</h2>
<p>Confirm the PDF is the final version, every signer is listed, every signature line has a field, and the email message names the document. Then send. After sending, watch for the first signer to open the link. If nobody opens it within a day, check the address and send a reminder. Keep the completed PDF when the last required person finishes.</p>
<p><a class="s-btn" href="/#/signup" data-cta="blog-send-free">Send your first document free</a></p>`)
  },
  {
    slug: 'how-to-get-a-contract-signed-online',
    published: '2026-12-30',
    title: 'How to Get a Contract Signed Online',
    h1: 'How to get a contract signed online',
    description: 'How to get a contract signed online: finalize the PDF, add every signer, place the fields, send the links, and keep the signed copy.',
    summary: 'A practical sequence for getting a contract signed online, from the final PDF to the signed file you keep.',
    body: art(`<p>Getting a contract signed online is mostly preparation. The signing itself is short. The delays come from a draft that was not final, a missing signer, a field on the wrong line, or an email the other person never opened. This guide walks through the sequence that avoids those delays.</p>
<h2>Finish the contract before you send it</h2>
<p>Read the contract as the other person will read it. Check the legal names, the dates, the price, the scope, and the signature block. If a blank is still open, fill it or turn it into a field the signer must complete. Do not send a contract that says “price to be agreed.”</p>
<p>Export a PDF. If you negotiated in Word or Google Docs, accept the changes and export the clean file. A signer should not see comments, tracked changes, or an old exhibit.</p>
<p>If the other side sent their own contract, read that file. You can sign it and return it, or ask them to send it through a signing link. Do not retype their contract into a new document unless both sides agree to the new version.</p>
<h2>List every person who must sign</h2>
<p>A contract is not signed because one person signed it, if the signature block names two people. List every required signer. For a company, that may be the person with authority to bind the company, not the person who negotiated the deal. If you are unsure who must sign, ask before you send.</p>
<p>Add each signer with the email they use. If two people share a household inbox, still list them separately when both signatures are required. Each person should sign as themselves.</p>
<h2>Choose the signing order if it matters</h2>
<p>Some contracts should be signed in order. A customer may need to sign before you countersign. A landlord may want every tenant to sign before the landlord signs. Set that order when you send. If order does not matter, either person can sign first.</p>
<p>Set an expiration if the offer expires. An open-ended link on an expired quote creates confusion. Match the expiration to the deadline in the contract.</p>
<h2>Place fields the signer can find</h2>
<p>Place the signature and date on the signature lines. Add initials where the contract asks for initials. If the signer must fill in a title or an address, add a text field on that blank.</p>
<p>Open the preview if the tool has one. Check the last page, because that is where signature blocks usually sit, and check any exhibit that also needs a signature. A field on the wrong page is a common reason a signer stops.</p>
<h2>Send a message the signer understands</h2>
<p>The email should say what the contract is, who sent it, and whether there is a deadline. “Please sign” is not enough if the person receives several requests. Name the document the way the signer knows it: the lease for the Oak Street unit, the proposal for the March project, the NDA before the files are shared.</p>
<p>Send the link. The signer opens it in a browser, consents to sign electronically, and signs. On Easy Digital Signatures, the signer does not need an account.</p>
<ol class="steps">
<li>Finalize the contract and export a PDF.</li>
<li>Add every required signer.</li>
<li>Place signature, date, initial, and text fields.</li>
<li>Send the links, with a clear message and any deadline.</li>
<li>Remind anyone who has not signed.</li>
<li>Save the signed PDF and the audit certificate.</li>
</ol>
<h2>Follow up without rewriting the deal</h2>
<p>If a signer has not opened the link, send a reminder. If they ask for a change, do not edit the PDF after someone has signed. Update the contract and send the new version for signature. A signed file and a later edited file are not the same record.</p>
<p>If one signer declines, read the reason. A decline is useful information. Fix the issue if it is a mistake in the document, then send a corrected version.</p>
<h2>Countersign and file the result</h2>
<p>When every required person has signed, download the signed PDF and the audit certificate. Send or confirm that the other side received the same signed copy. File both with the contract record.</p>
<p>The certificate is part of the record. It shows signing events, including timestamps. Keep it with the PDF rather than in a separate folder you will not find later.</p>
<h2>Contracts that should not be signed this way</h2>
<p>Some documents need a notary, witnesses, or wet ink. A deed that will be recorded is a common example. Court filings follow the court’s rules. If the contract or the receiving office says a specific signing method is required, follow that method. An online signature does not override it.</p>
<p>For ordinary business contracts, leases, NDAs, and proposals, an electronic signature is commonly used in the United States under the ESIGN Act and state electronic-transaction laws. That is general information, not a conclusion about your contract. See <a href="/blog/are-electronic-signatures-legal">are electronic signatures legal?</a></p>
<h2>Cost</h2>
<p>On Easy Digital Signatures, the first document is free. After that, one document is $1, 10 are $5, and 50 are $10. One credit covers the contract, however many people sign it.</p>
${PRICING_BLOCK}
<p>Related guides: <a href="/sign-contract-online">sign a contract online</a> and <a href="/how-to-sign-a-contract-online">how to sign a contract online</a>.</p>
<h2>If the other side uses a different tool</h2>
<p>Sometimes the customer sends a signing link from their own e-signature product. Use that link if they require it. You do not need to move their contract into your tool just to be consistent. If they sent a PDF and asked you to sign and return it, you can sign the PDF and send it back, or ask whether they will accept a signing link from you. Agree on the method before anyone signs.</p>
<p>If both sides sign in different tools, keep the copy that contains every required signature. Two half-signed PDFs are not a completed contract.</p>
<h2>Common delays</h2>
<p>The usual delays are a wrong email address, a signer who cannot find the field, and a contract that changed after it was sent. Fix the address and resend. Move the field onto the signature line. If the terms changed, send a new PDF. Chasing a signature on an outdated draft wastes the signer’s time and yours.</p>
<h2>Keep the signed contract where the work lives</h2>
<p>Save the completed PDF with the customer, tenant, or project record. Include the certificate. If the contract refers to an exhibit, save the signed exhibit with it. When the work starts, the person doing the work should be able to open the signed scope without asking someone to search an inbox. If a later amendment is signed, store it next to the original contract so the current terms are obvious. A contract that lives only in the sender’s email is easy to lose when that person is away. Put the signed copy where the business already looks for customer records.</p>
<p><a class="s-btn" href="/#/signup" data-cta="blog-contract-online">Send a contract free</a></p>`)
  },
  {
    slug: 'electronic-signature-record-keeping',
    published: '2026-12-30',
    title: 'What to Keep After a Document Is E-Signed',
    h1: 'What to keep after a document is e-signed',
    description: 'What to keep after an electronic signature: the signed PDF, the audit certificate, and a file name you can find later. Do not edit the signed file.',
    summary: 'The signed PDF is only part of the record. Here is what to save, where to save it, and what not to change.',
    body: art(`<p>An electronic signature is useful later only if you can still find the signed document and show what was signed. Many people download the PDF and leave the certificate behind, or they save the file under a name like “final-final-2.” Months later, nobody can tell which copy was signed. This guide is a simple record-keeping habit for signed documents.</p>
<h2>Keep the signed PDF, not the draft</h2>
<p>The record is the signed PDF, after every required person has signed. The draft you uploaded is not the record. A PDF that one person signed, when two signatures were required, is not the completed record either.</p>
<p>Download the completed file from the signing service. Open it and check that the signatures are on the page and that the names match the people who were supposed to sign. If a signature is missing, the document is not finished.</p>
<h2>Keep the audit certificate</h2>
<p>Easy Digital Signatures adds a certificate page to the completed PDF. The certificate records signing events, including timestamps, and includes SHA-256 fingerprints of the file. Keep that certificate with the PDF. On this product, the certificate is part of the completed file, so saving the completed PDF keeps both.</p>
<p>If you use another service, download whatever completion record that service provides. A signature without a record of when it happened is harder to explain later.</p>
<p>You can compare a file’s fingerprints on the <a href="/verify">verify page</a> without uploading the document to a public gallery. The check is for your own copy.</p>
<h2>Name the file so you can find it</h2>
<p>Use a name that includes the document type, the other party, and the date. For example, “Lease renewal - Oak Street - 2026-12-30” is easier to find than “scan.” Put the file in the folder for that customer, tenant, employee, or job.</p>
<p>If your business already has a filing system, use it. The point is consistency. A signed contract in someone’s downloads folder is easy to lose when that person changes computers.</p>
<h2>Do not edit the signed file</h2>
<p>After a document is signed, do not change the text, the price, or the dates. If the deal changes, write a new document, such as an amendment or a change order, and send that for signature. Keep the original signed file and the new signed file.</p>
<p>Printing the signed PDF and scanning it again usually makes the record worse. The scan is a picture of the signed file, not the signed file. Keep the original completed PDF.</p>
<h2>Keep related documents together</h2>
<p>A signed contract often belongs with other papers:</p>
<ul>
<li>The proposal or statement of work the contract refers to.</li>
<li>A change order that modified the price.</li>
<li>The invoice that followed the signed work.</li>
<li>A renewal that extended a lease.</li>
</ul>
<p>Store them in the same folder or the same customer record. When someone asks what was agreed, you should be able to open the signed contract and the later signed changes without searching three inboxes.</p>
<h2>Email is not the archive</h2>
<p>The completion email is a notice, not the archive. Mailboxes get cleaned up, and a forwarded copy can be an older version. Save the completed PDF to the place your business keeps records. If you use cloud storage, use the folder for that customer rather than a general “signed” folder with no names.</p>
<p>If several people need the signed copy, send them the completed PDF. Do not send a new unsigned copy and call it the signed agreement.</p>
<h2>How long to keep it</h2>
<p>Keep a signed business record at least as long as the contract can still matter, and longer if a tax, employment, or industry rule requires it. Retention periods vary. This article does not set a retention period for your business. Ask your accountant or lawyer if a specific rule applies.</p>
<p>Do not delete the only copy because the project ended. A dispute, a warranty claim, or a tax question can arrive after the work is done.</p>
<h2>What the record can and cannot show</h2>
<p>A signed PDF and an audit certificate can show the document that was signed and the signing events that were recorded. They do not prove that the signer read every clause, and they do not replace a notary when a notary is required. They are still the records most businesses need for an ordinary contract.</p>
<p>If a signature is ever questioned, the useful materials are the completed PDF, the certificate, and the emails that show the document was sent to the right person. Keep those together.</p>
<h2>A short checklist</h2>
<ol class="steps">
<li>Confirm every required person signed.</li>
<li>Download the completed PDF, including the certificate.</li>
<li>Open it and check the signatures.</li>
<li>Name the file with the document, the party, and the date.</li>
<li>Save it with the related contract papers.</li>
<li>Do not edit it. Send a new document if the terms change.</li>
</ol>
<p>More on the certificate: <a href="/e-signature-audit-trail">e-signature audit trail</a> and <a href="/court-evidence">court evidence and records</a>.</p>
<h2>Who should have access</h2>
<p>Give the signed file to the people who need it for the work: the owner, the bookkeeper, the property manager, or the project lead. Do not leave the only copy in one person’s personal inbox. If that person is unavailable, the business should still be able to open the signed contract.</p>
<p>Limit editing rights on the stored file if your storage tool allows it. The signed PDF should be readable by the people who need it and hard to overwrite by accident.</p>
<h2>Backups</h2>
<p>Keep a backup of signed records the same way you back up invoices and tax files. A laptop failure should not be the end of the only signed copy. The backup should include the completed PDF, not only the unsigned draft.</p>
<p>If you delete a draft after sending, keep the completed file. The draft is replaceable. The signed file is the record.</p>
<h2>When someone asks for the signed copy</h2>
<p>Send the completed PDF, not a screenshot and not the unsigned draft. If they need to confirm the file has not changed, they can compare the fingerprints on the verify page. Tell them which file you sent, using the same file name you stored. A clear file name prevents the other person from signing or filing the wrong copy.</p>
<p>If you cannot find the signed file, check the completion email and the document list in the account that sent it before you ask everyone to sign again. Re-signing creates a second record and confuses which copy controls.</p>
<p>If two copies exist, keep both and label the later one as the replacement only if the parties signed that later copy. Do not overwrite the earlier signed file. The history of what was signed, and when, is part of the record.</p>
<p>A simple habit is enough: when a document completes, save it the same day, in the folder for that party, under a name that includes the date. Waiting until the end of the month is how signed files end up missing. If two people handle the same customer, agree on that folder so each person is not keeping a private copy with a different name. The signed file should be the copy everyone opens.</p>
<p><a class="s-btn" href="/#/signup" data-cta="blog-records">Send your first document free</a></p>`)
  },
  {
    slug: 'when-to-use-pay-per-document-e-signature',
    published: '2026-12-30',
    title: 'When to Use Pay-Per-Document E-Signature',
    h1: 'When to use pay-per-document e-signature',
    description: 'When pay-per-document e-signature fits: occasional sending, uneven volume, and no monthly bill. And when a subscription is the better choice.',
    summary: 'Pay per document fits some senders and not others. Here is how to tell which side you are on.',
    body: art(`<p>Pay-per-document e-signature means you pay when you send a document, not every month. That sounds cheaper, and for some senders it is. For others, a subscription is the better tool. The difference is volume, who sends, and which features you will actually use.</p>
<h2>Pay per document fits occasional sending</h2>
<p>If you send a few documents a month, or none in some months, a monthly plan charges you for time when the product is idle. A landlord who renews a handful of leases a year, a freelancer who sends a statement of work when a project starts, and a small shop that sends an NDA now and then are typical examples.</p>
<p>On Easy Digital Signatures, the first document is free. After that, one document is $1, 10 are $5, and 50 are $10. A month with no sends costs nothing. Credits stay available for the next document.</p>
${PRICING_BLOCK}
<h2>Uneven volume is a reason to avoid a monthly cap</h2>
<p>Some months are quiet. Other months have a lease, two renewals, and a vendor agreement. A plan with a monthly envelope cap can be enough on average and still fail in the busy month. Pay per document follows the busy month without forcing you onto a higher plan for the rest of the year.</p>
<p>Look at your busiest month, not only your average. If the busy month exceeds a plan’s monthly cap, the average will mislead you.</p>
<h2>One sender, or several signers</h2>
<p>Pay per document is easy to reason about when one person sends. It can still fit when several people sign the same document. On Easy Digital Signatures, one credit covers one document, however many people sign it. A lease with two tenants and a landlord is still one document.</p>
<p>If several employees each send their own documents, count all of those documents. Pay per document still works, but the yearly total is what you should compare with a team plan, not the cost of a single send.</p>
<h2>When a subscription is the better fit</h2>
<p>Choose a subscription when the monthly price buys something you use every week:</p>
<ul>
<li>Several people send documents every day.</li>
<li>You need admin roles, shared team templates, or approval flows.</li>
<li>The contract starts in a CRM or another system, and the integration saves real time.</li>
<li>You need identity checks or compliance features that a simple signing request does not include.</li>
</ul>
<p>In those cases, the subscription can cost less than the staff time a lighter tool would consume. Price is not the only input.</p>
<h2>When a free plan is enough</h2>
<p>Some vendors offer a free plan with a monthly document limit. If that limit covers your volume and the product lets signers finish without friction, the free plan can be the right choice. Read the current limit and the current feature list. Do not assume a free plan includes sending, reminders, or an audit certificate.</p>
<p>Signing your own PDF is separate. The <a href="/sign-pdf-online">free PDF signer</a> is free and does not require an account. Use it when nobody else needs to sign.</p>
<h2>How to decide in ten minutes</h2>
<ol class="steps">
<li>Count the documents you sent in the last three months.</li>
<li>Note the busiest month in that period.</li>
<li>Write down the yearly cost of the subscription you would buy, including every sender.</li>
<li>Write down the pay-per-document cost for the same yearly volume.</li>
<li>Cross off any option that cannot do a requirement you actually have, such as an integration or a signer who must not create an account.</li>
</ol>
<p>If the remaining options all do the job, pick the lower yearly cost. If one option is slightly more expensive and saves repeated manual work, the higher price can still be rational. Write down which reason decided it, so you can revisit the choice when your volume changes.</p>
<h2>What pay per document does not change</h2>
<p>The pricing model does not change the signing itself. The other person still needs a clear document, a working email link, and time to read what they are signing. An audit certificate still matters if you may need to show who signed. A document that requires a notary still requires a notary.</p>
<p>Pay per document also does not mean every send is free. After the free first document, each send uses a credit. The advantage is that you are not billed in a month when you send nothing.</p>
<h2>A note on comparing prices</h2>
<p>Vendor prices change, and annual billing changes the monthly figure. The list prices on our <a href="/compare">compare page</a> include the date we checked them. Use those as a starting point, then confirm the current price on the vendor’s site. Do not compare an annual price with a month-to-month price and call the difference savings.</p>
<p>For the arithmetic at a volume you choose, use the <a href="/esignature-cost-calculator">cost calculator</a>. For the difference between a subscription and paying per document, see <a href="/pay-per-document-e-signature">pay-per-document e-signature</a>.</p>
<h2>Signs you should revisit the choice</h2>
<p>Revisit pay per document if you start sending every week, if a second person needs to send, or if you keep running out of a small pack and buying another. Those are signs your volume changed. Revisit a subscription if you notice months with no sends, or if you are paying for seats that nobody uses.</p>
<p>The pricing model should match the way you send now, not the way you sent when you first signed up. A short recheck is cheaper than another year on the wrong plan.</p>
<h2>What to tell the signer</h2>
<p>Whatever you pay, the signer’s experience should stay simple. Tell them the document name, that they can sign on a phone, and that they do not need to create an account if that is true for the tool you chose. A clear message gets the document signed. The pricing model is your decision, not theirs.</p>
<h2>Examples of a good fit</h2>
<p>Pay per document is often a good fit for a landlord with a few units, a consultant who sends a statement of work at the start of each project, a photographer who sends a contract before each session, and a small nonprofit that collects volunteer forms a few times a year. In each case the sending is real, but it is not daily. A monthly plan would bill through the quiet stretches.</p>
<p>It is often a poor fit for a sales team that sends proposals every day, or for an operations team that routes the same form through several approvers. Those teams should price the subscription that matches that workflow, including the seats they need, and compare that yearly cost with pay per document only after the workflow requirements are met.</p>
<p>If you are between the two, start with pay per document for a month and count the sends. If the count stays low, stay there. If the count climbs and the missing features start to cost time, price the subscription again with the new volume. The choice can change without being a mistake the first time.</p>
<p><a class="s-btn" href="/#/signup" data-cta="blog-paygo">Send your first document free</a></p>`)
  }
]
