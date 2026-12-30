import { APP_LD, SITE, checklist } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'

// Free in-browser PDF tools (2026-12-14) and the e-signature cost calculator.
const CALC_CHECKED = 'December 14, 2026'
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const CSS = '<style>.pt{display:grid;gap:14px}.pt label{display:block;font-weight:600;font-size:14px}.pt input[type=text],.pt input[type=number],.pt select{display:block;width:100%;margin-top:6px;font:16px Inter,system-ui,sans-serif;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px}.pt .pt-check{display:flex;gap:8px;align-items:center;font-weight:500}.pt-fields{display:grid;gap:12px;max-height:480px;overflow:auto}.pt-drop{border:1.5px dashed #94A3B8;border-radius:12px;padding:22px;text-align:center;background:#F8FAFC}.pt-list{list-style:none;padding:0;margin:0;display:grid;gap:6px}.pt-list li{display:flex;gap:6px;align-items:center;border:1px solid #E2E8F0;border-radius:8px;padding:6px 10px}.pt-list li span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.calc-mail{display:grid;gap:10px;margin-top:18px;padding:16px;border:1px solid #E2E8F0;border-radius:12px;background:#F8FAFC;max-width:520px}.calc-mail input[type=email]{font:16px Inter,system-ui,sans-serif;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px}.pt-pages li.del span{text-decoration:line-through;color:#94A3B8}.pt-list button{border:1px solid #CBD5E1;background:#fff;border-radius:6px;padding:4px 8px;cursor:pointer}.pt-msg{font-size:14px;color:#0F766E;min-height:20px;margin:0}.pt-next{background:#F0FDFA;border:1px solid #99F6E4;border-radius:12px;padding:16px}.calc-presets{display:flex;gap:8px;flex-wrap:wrap}.calc-presets button{border:1px solid #CBD5E1;background:#fff;border-radius:999px;padding:6px 14px;cursor:pointer;font:500 14px Inter,system-ui,sans-serif}.calc-sum{font-size:17px}</style>'
const NEXT = '<div class="pt-next" hidden><b>Send this to someone else to sign?</b> Upload the PDF, place signature fields, and email a secure link. Your first document is free. After that it is $1, 10 for $5, or 50 for $10.<p style="margin:10px 0 0"><a class="s-btn" href="/#/signup" data-cta="tool-next">Send this to someone else to sign</a></p></div>'
const PRIV = '<p class="src">Runs entirely in your browser. Your files are never uploaded to our servers. No account, no watermark.</p>'
const appLd = (path, name) => ({ '@context': 'https://schema.org', '@type': 'WebApplication', '@id': SITE + path + '#app', name, url: SITE + path, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': SITE + '/#organization' } })
const tool = ({ path, name, title, description, h1, lede, crumb, ui, about, faqs }) => ({
  path, title, description, h1, lede, crumb, eyebrow: 'Free tool', noHeroCta: true,
  head: CSS, scripts: '<script src="/pdf-tools.js" defer><\/script>',
  jsonld: [appLd(path, name), APP_LD],
  body: [card(ui + '<p class="pt-msg" role="status"></p>' + NEXT + PRIV), about, card('<h2>When others need to sign</h2>' + PRICING_BLOCK + '<p>More free tools: <a href="/sign-pdf-online">sign PDF</a> · <a href="/fill-pdf-online">fill PDF</a> · <a href="/merge-pdf">merge PDF</a> · <a href="/split-pdf">split PDF</a> · <a href="/rotate-pdf">rotate PDF</a> · <a href="/reorder-pdf-pages">reorder PDF pages</a> · <a href="/make-pdf-signable">make a PDF signable</a> · <a href="/transparent-signature-png">signature PNG</a> · <a href="/esignature-cost-calculator">e-signature cost calculator</a>.</p>')].join('\n'),
  faqs: [...faqs, ['Is it really free?', 'Yes. The tool is free with no account and no watermark. We charge only when you send a document for other people to sign: first one free, then $1, or 20¢ each in a 50-pack.'], ['Are my files uploaded?', 'No. Everything happens in your browser with pdf-lib. Your files stay on your device.']]
})

export const TOOL_PAGES_4 = [
  tool({
    path: '/fill-pdf-online', name: 'Fill PDF Online', crumb: 'Fill PDF online',
    title: 'Fill PDF Online Free: Type Into PDF Forms, No Upload',
    description: 'Fill out PDF forms online for free. Type into the form’s fields in your browser, flatten if you like, and download. No account, no watermark, no upload.',
    h1: 'Fill PDF forms online, free',
    lede: 'Open a fillable PDF, type into its fields, and download the filled copy. It runs in your browser, so the file never leaves your device.',
    ui: '<div class="pt" data-pdf-tool="fill"><div class="pt-drop"><label for="pt-file">Choose a fillable PDF</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><div class="pt-fields"></div><label class="pt-check"><input type="checkbox" class="pt-flatten"> Flatten (lock the answers so they can’t be edited)</label><button type="button" class="s-btn big pt-go" hidden>Download filled PDF</button></div>',
    about: card('<h2>How to fill a PDF form</h2><ol class="steps"><li>Choose the PDF. The tool lists every fillable field it finds.</li><li>Type your answers, tick check boxes, and pick options.</li><li>Choose whether to flatten, then download.</li></ol><p>If your PDF has no form fields (a scan or a flat file), use the <a href="/sign-pdf-online">free PDF signer</a> to type text, dates, and check marks anywhere on the page.</p>'),
    faqs: [['Why doesn’t my PDF show any fields?', 'Only PDFs with built-in form fields can be filled this way. For a flat or scanned PDF, use our free PDF signer to add text anywhere.'], ['Can I sign after filling?', 'Yes. Download the filled PDF, then sign it with the free PDF signer, or send it to others for e-signature.']]
  }),
  tool({
    path: '/merge-pdf', name: 'Merge PDF', crumb: 'Merge PDF',
    title: 'Merge PDFs Free: Combine PDF Files in Your Browser',
    description: 'Merge PDFs and JPG or PNG images into one PDF for free. Reorder files, merge, and download. Runs in your browser; nothing is uploaded.',
    h1: 'Merge PDFs free',
    lede: 'Combine several PDFs, photos, or scans into a single PDF, in the order you choose. Nothing is uploaded.',
    ui: '<div class="pt" data-pdf-tool="merge"><div class="pt-drop"><label for="pt-file">Add PDFs, JPGs, or PNGs</label><input id="pt-file" class="pt-file" type="file" multiple accept="application/pdf,.pdf,image/jpeg,image/png"></div><ul class="pt-list"></ul><button type="button" class="s-btn big pt-go" hidden>Merge and download</button></div>',
    about: card('<h2>How to merge PDFs</h2><ol class="steps"><li>Add your files. You can add more in several batches.</li><li>Use the arrows to put them in order, or ✕ to remove one.</li><li>Click Merge and download.</li></ol><p>Photos are placed one per letter-size page. Password-protected PDFs may not merge; remove the password first.</p>'),
    faqs: [['Is there a file limit?', 'No fixed limit. Very large files depend on your device’s memory, since everything happens in the browser.'], ['Can I merge photos of signed pages?', 'Yes. Add JPG or PNG photos and they become pages in the PDF.']]
  }),
  tool({
    path: '/make-pdf-signable', name: 'Make a PDF Signable', crumb: 'Make a PDF signable',
    title: 'Make a PDF Signable Free: Add a Signature Page to Any File',
    description: 'Turn a PDF or photo into a signable document: add a signature page with signature, printed name, and date lines for up to 4 signers. Free, no upload.',
    h1: 'Make any PDF or image signable',
    lede: 'Add a signature page to a PDF, or turn photos of a document into a PDF with signature lines. Then sign it yourself, print it, or send it for e-signature.',
    ui: '<div class="pt" data-pdf-tool="signable"><div class="pt-drop"><label for="pt-file">Choose a PDF or JPG/PNG images</label><input id="pt-file" class="pt-file" type="file" multiple accept="application/pdf,.pdf,image/jpeg,image/png"></div><label>Signature page title<input type="text" class="pt-title" value="Signatures" maxlength="80"></label><label>Number of signers<select class="pt-signers"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label><button type="button" class="s-btn big pt-go" hidden>Build signable PDF</button></div>',
    about: card('<h2>What this does</h2>' + checklist(['Converts JPG or PNG photos into PDF pages.', 'Adds a final page with signature, printed name, and date lines for each signer.', 'Keeps everything on your device.']) + '<p>For a legally stronger signature with an audit trail, upload the result to Easy Digital Signatures and place signature fields on those lines. Each signer gets a secure link.</p>'),
    faqs: [['Is a PDF with signature lines enough?', 'It’s fine for printing and wet signatures. For e-signatures, send it through an e-signature service so there’s a record of who signed and when.'], ['Can I add signature lines inside the page instead?', 'Yes: upload the PDF to Easy Digital Signatures and drag signature fields anywhere on any page.']]
  }),
  {
    path: '/esignature-cost-calculator',
    title: 'E-Signature Cost Calculator: DocuSign vs Dropbox Sign vs Adobe',
    description: 'Enter documents per month and compare a year of DocuSign, Dropbox Sign, Adobe Acrobat Sign, and PandaDoc with pay-per-document e-signatures. Prices checked Dec 2026.',
    eyebrow: 'Free calculator', crumb: 'E-signature cost calculator',
    h1: 'E-signature cost calculator',
    lede: 'How much would a year of e-signatures cost you? Enter how many documents you send a month and compare plans side by side.',
    noHeroCta: true, head: CSS, scripts: '<script src="/cost-calculator.js" defer><\/script>',
    jsonld: [appLd('/esignature-cost-calculator', 'E-Signature Cost Calculator'), APP_LD],
    body: [
      card('<div id="calc" class="pt"><label for="calc-n">Documents you send per month<input id="calc-n" type="number" min="0" max="500" step="1" value="10" inputmode="numeric"></label><div class="calc-presets"><button type="button" data-n="1">1</button><button type="button" data-n="4">4</button><button type="button" data-n="10">10</button><button type="button" data-n="25">25</button><button type="button" data-n="50">50</button></div><div id="calc-out" aria-live="polite"></div><form id="calc-mail" class="calc-mail" novalidate><b>Email me this result</b><input id="calc-email" type="email" autocomplete="email" placeholder="you@example.com" aria-label="Your email"><label class="pt-check"><input type="checkbox" id="calc-consent"> Yes, send me this one-time email. I understand I won’t be added to a mailing list.</label><input type="text" name="company" id="calc-hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><button type="submit" class="s-btn">Email it to me</button><span id="calc-mail-msg" role="status"></span></form><p style="margin-top:14px"><a class="s-btn big" href="/#/signup" data-cta="calc-signup">Send your first document free</a></p></div>'),
      card('<h2>How we calculate</h2>' + checklist(['Prices are each vendor’s listed US price on its public pricing page on ' + CALC_CHECKED + ', using annual billing where offered. Taxes excluded.', 'DocuSign: Personal ($11/month on an annual plan, 5 envelopes a month) up to 5 a month; above that, Standard ($30/user/month on an annual plan) with one user per 100 envelopes a year.', 'Dropbox Sign: Essentials at $10.05/month billed yearly ($120.60), which its page lists with unlimited signature requests. At high volumes it can cost less than paying per document.', 'Adobe: Acrobat Standard at US$14.99/month on an annual plan (US$179.88/year), which includes requesting e-signatures.', 'PandaDoc: Free (5 documents a month) up to 5 a month; above that, Starter at $19/seat/month billed annually.', 'Easy Digital Signatures: first document free, then the cheapest mix of $1 singles, 10 for $5, and 50 for $10.']) + '<p class="src">Sources: <a href="https://ecom.docusign.com/plans-and-pricing/esignature" rel="nofollow noopener" target="_blank">DocuSign</a>, <a href="https://sign.dropbox.com/products/dropbox-sign/pricing" rel="nofollow noopener" target="_blank">Dropbox Sign</a>, <a href="https://www.adobe.com/acrobat/pricing.html" rel="nofollow noopener" target="_blank">Adobe Acrobat</a>, <a href="https://www.pandadoc.com/pricing/" rel="nofollow noopener" target="_blank">PandaDoc</a>, read ' + CALC_CHECKED + '. Plans change often and limits differ in detail; check the vendor’s page before you decide. Trademarks belong to their owners; we’re not affiliated.</p>'),
      card('<h2>Our pricing</h2>' + PRICING_BLOCK + '<p>Compare in detail: <a href="/docusign-alternative">DocuSign alternative</a> · <a href="/dropbox-sign-alternative">Dropbox Sign alternative</a> · <a href="/adobe-sign-alternative">Adobe Sign alternative</a> · <a href="/pandadoc-alternative">PandaDoc alternative</a>. Or sign your own PDF with the <a href="/sign-pdf-online">free PDF signer</a>.</p>')
    ].join('\n'),
    faqs: [
      ['Why is pay per document cheaper for most people?', 'Subscriptions charge every month whether you send or not. If you send a few documents a month, paying per document usually costs less.'],
      ['When is a subscription cheaper?', 'If you send hundreds of documents a month or need team features, integrations, or compliance programs, a subscription can make more sense.'],
      ['Does the calculator include taxes?', 'No. It uses listed prices before tax.'],
      ['Do my signers pay anything?', 'No. Signers never pay and don’t need an account.']
    ]
  }
]

export const TOOL_PAGES_5 = [
  tool({
    path: '/split-pdf', name: 'Split PDF', crumb: 'Split PDF',
    title: 'Split PDF Free: Extract Pages From a PDF, No Upload',
    description: 'Split a PDF or extract pages for free. Type page ranges like 1-3, 5 and download one PDF or one file per range. Runs in your browser; nothing is uploaded.',
    h1: 'Split a PDF or extract pages, free',
    lede: 'Pull out the pages you need, like just the signature pages or one section of a contract. It runs in your browser, so the file stays on your device.',
    ui: '<div class="pt" data-pdf-tool="split"><div class="pt-drop"><label for="pt-file">Choose a PDF</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><label>Pages to extract<input type="text" class="pt-ranges" placeholder="1-3, 5, 8-end" autocomplete="off"></label><label class="pt-check"><input type="checkbox" class="pt-each"> Save each range as its own PDF</label><button type="button" class="s-btn big pt-go" hidden>Extract and download</button></div>',
    about: card('<h2>How to split a PDF</h2><ol class="steps"><li>Choose the PDF. The tool shows how many pages it has.</li><li>Type the pages you want: single pages, ranges, or “8-end”, separated by commas.</li><li>Download one PDF with those pages, or tick the box for one file per range.</li></ol><p>Need pages in a different order or rotated? Use <a href="/rotate-pdf">rotate and delete PDF pages</a> or <a href="/merge-pdf">merge PDF</a>.</p>'),
    faqs: [['Can I split every page into its own file?', 'Yes. Type each page separated by commas, like 1, 2, 3, and tick “Save each range as its own PDF.” Your browser may ask once to allow several downloads.'], ['Does splitting keep form fields and links?', 'Page content is copied as is. Some interactive form fields may not carry over; flatten the form first with the fill PDF tool if that matters.']]
  }),
  tool({
    path: '/rotate-pdf', name: 'Rotate, Reorder, and Delete PDF Pages', crumb: 'Rotate PDF',
    title: 'Rotate and Reorder PDF Pages Free: No Upload',
    description: 'Rotate PDF pages, move them into a new order, or delete pages you don’t need, then download the fixed PDF. Free, no account, and nothing is uploaded.',
    h1: 'Rotate, reorder, or delete PDF pages, free',
    lede: 'Fix sideways scans, put pages in the right order, and remove blank pages before you sign or send. It runs in your browser, so the file stays on your device.',
    ui: '<div class="pt" data-pdf-tool="rotate"><div class="pt-drop"><label for="pt-file">Choose a PDF</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><p style="margin:0"><button type="button" class="pt-all" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:6px 12px;cursor:pointer">↻ Rotate all pages 90°</button></p><ul class="pt-list pt-pages"></ul><button type="button" class="s-btn big pt-go" hidden>Download PDF</button></div>',
    about: card('<h2>How to rotate or reorder PDF pages</h2><ol class="steps"><li>Choose the PDF. Each page gets a row.</li><li>Use ↑ and ↓ to change the order, ↻ to turn a page 90° clockwise, or ✕ to delete it. “Rotate all” turns every page.</li><li>Download the fixed PDF.</li></ol><p>To keep only some pages, you can also <a href="/split-pdf">extract pages</a>. To change page order only, see <a href="/reorder-pdf-pages">reorder PDF pages</a>.</p>'),
    faqs: [['Is the rotation permanent?', 'Yes. The downloaded PDF opens with the new orientation and page order in any viewer.'], ['Can I undo a delete?', 'Before you download, click Keep on that page. After downloading, your original file is unchanged.'], ['Can I move a page to the front?', 'Yes. Use the up arrow until that page is first. The downloaded PDF uses the order shown in the list.']]
  })
]

TOOL_PAGES_5.push(tool({
  path: '/reorder-pdf-pages', name: 'Reorder PDF Pages', crumb: 'Reorder PDF pages',
  title: 'Reorder PDF Pages Free: Change Page Order, No Upload',
  description: 'Reorder PDF pages in your browser. Move pages up or down, rotate or delete a page if needed, and download the new PDF. Free, no account, nothing uploaded.',
  h1: 'Reorder PDF pages, free',
  lede: 'Put a scanned packet back in order before you sign or send it. Move pages up or down, then download. The file stays on your device.',
  ui: '<div class="pt" data-pdf-tool="rotate"><div class="pt-drop"><label for="pt-file">Choose a PDF</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><p style="margin:0"><button type="button" class="pt-all" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:6px 12px;cursor:pointer">↻ Rotate all pages 90°</button></p><ul class="pt-list pt-pages"></ul><button type="button" class="s-btn big pt-go" hidden>Download PDF</button></div>',
  about: card('<h2>How to reorder PDF pages</h2><ol class="steps"><li>Choose the PDF. Each page gets a row, in the current order.</li><li>Click ↑ or ↓ to move a page. You can also rotate or delete a page from the same row.</li><li>Download. The new PDF follows the order in the list.</li></ol><p>Need to combine separate files first? Use <a href="/merge-pdf">merge PDF</a>. To turn pages only, see <a href="/rotate-pdf">rotate PDF</a>.</p>'),
  faqs: [['Does reordering change the original file?', 'No. Your original file stays as it was. The tool downloads a new PDF in the order you chose.'], ['Can I reorder and rotate in the same download?', 'Yes. Move pages, rotate any that are sideways, and download once.'], ['Is there a page limit?', 'No fixed limit. Very large PDFs depend on your device’s memory, since the work happens in the browser.']]
}))
TOOL_PAGES_5.find(p => p.path === '/reorder-pdf-pages').lastmod = '2026-12-30'

TOOL_PAGES_5.push(tool({
  path: '/jpg-to-pdf', name: 'JPG to PDF', crumb: 'JPG to PDF',
  title: 'JPG to PDF Free: Turn Photos Into One PDF, No Upload',
  description: 'Convert JPG and PNG photos to a PDF for free. Add several photos, put them in order, and download one PDF. Runs in your browser; nothing is uploaded.',
  h1: 'Convert JPG to PDF, free',
  lede: 'Turn photos of a signed page, receipts, or ID documents into one PDF, in the order you choose. Your photos stay on your device.',
  ui: '<div class="pt" data-pdf-tool="merge"><div class="pt-drop"><label for="pt-file">Add JPG or PNG photos (or PDFs)</label><input id="pt-file" class="pt-file" type="file" multiple accept="image/jpeg,image/png,application/pdf,.pdf"></div><ul class="pt-list"></ul><button type="button" class="s-btn big pt-go" hidden>Make PDF and download</button></div>',
  about: card('<h2>How to convert photos to PDF</h2><ol class="steps"><li>Add your photos. On a phone, you can pick them from your photo library.</li><li>Use the arrows to set the page order, or ✕ to remove one.</li><li>Download. Each photo becomes a letter-size page, scaled to fit with a margin.</li></ol><p>iPhone photos in HEIC format need to be JPG first: in iOS Settings → Camera → Formats, choose Most Compatible, or share the photo as JPG. When you send a document for signature, our app converts HEIC for you.</p>'),
  faqs: [['How many photos can I add?', 'There’s no fixed limit; very large batches depend on your device’s memory.'], ['Does it reduce photo quality?', 'No. Photos are placed in the PDF at their original resolution, scaled to fit the page.']]
}))
