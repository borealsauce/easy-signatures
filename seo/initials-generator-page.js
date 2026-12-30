import { APP_LD, SITE, checklist } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'

const CSS = `<style>
.ini-tool{display:grid;gap:14px}
.ini-tool label{font-weight:600;font-size:14px;display:block;margin-bottom:6px}
.ini-tool input[type=text]{width:100%;font:16px Inter,system-ui,sans-serif;padding:12px 14px;border:1px solid #CBD5E1;border-radius:10px}
.ini-fonts{display:flex;flex-wrap:wrap;gap:8px}
.ini-font{border:1px solid #CBD5E1;background:#fff;border-radius:10px;padding:6px 14px;font-size:22px;cursor:pointer;color:#0F172A}
.ini-font[aria-pressed="true"],.ini-color[aria-pressed="true"]{border-color:#14B8A6;box-shadow:0 0 0 3px rgba(20,184,166,.18)}
.ini-colors{display:flex;gap:8px;align-items:center}
.ini-color{width:32px;height:32px;border-radius:50%;border:2px solid #fff;outline:1px solid #CBD5E1;cursor:pointer}
.ini-stage{border:1.5px dashed #94A3B8;border-radius:12px;overflow:hidden;background:repeating-conic-gradient(#E2E8F0 0 25%,#fff 0 50%) 0 0/18px 18px}
.ini-tool canvas{width:100%;height:180px;display:block}
.ini-next{background:#F0FDFA;border:1px solid #99F6E4;border-radius:12px;padding:16px}
#ini-msg{font-size:14px;color:#0F766E;min-height:20px;margin:0}
</style>`

export const INITIALS_PAGE = {
  path: '/initials-generator',
  lastmod: '2026-12-30',
  title: 'Free Initials Generator: Make Initials as a Transparent PNG',
  description: 'Turn your name into initials and download a transparent PNG. Pick a handwriting style and ink color. The image is made in your browser and nothing is uploaded.',
  eyebrow: 'Free tool', crumb: 'Initials generator',
  h1: 'Free initials generator',
  lede: 'Type your name, and the tool makes your initials in a handwriting style. Download a transparent PNG to place on a PDF, a form, or a contract.',
  noHeroCta: true,
  head: `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Dancing+Script:wght@600&family=Caveat:wght@600&family=Allura&family=Sacramento&display=swap">${CSS}`,
  scripts: '<script src="/initials-generator.js" defer></script>',
  jsonld: [{
    '@context': 'https://schema.org', '@type': 'WebApplication',
    '@id': SITE + '/initials-generator#app',
    name: 'Free Initials Generator', url: SITE + '/initials-generator',
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': SITE + '/#organization' }
  }, APP_LD],
  body: `<section class="card"><div class="ini-tool">
<label for="ini-name">Your name or initials</label>
<input id="ini-name" type="text" autocomplete="name" placeholder="Jordan Hale" maxlength="60">
<p style="margin:0;font-size:14px;color:#475569">Initials: <b id="ini-out">—</b></p>
<div><span style="font-weight:600;font-size:14px">Style</span><div class="ini-fonts" id="ini-fonts" style="margin-top:6px"></div></div>
<div class="ini-stage"><canvas id="ini-preview" aria-label="Initials preview on a transparent background"></canvas></div>
<div class="ini-colors"><span style="font-weight:600;font-size:14px">Ink</span>
<button type="button" class="ini-color" data-ini-color="#0F172A" aria-pressed="true" aria-label="Black" style="background:#0F172A"></button>
<button type="button" class="ini-color" data-ini-color="#1E3A8A" aria-pressed="false" aria-label="Blue" style="background:#1E3A8A"></button>
<button type="button" class="ini-color" data-ini-color="#115E59" aria-pressed="false" aria-label="Teal" style="background:#115E59"></button>
</div>
<button type="button" class="s-btn big" id="ini-download">Download transparent PNG</button>
<p class="src" style="margin:0">By using this tool you agree to our <a href="/terms">Terms</a>.</p>
<p id="ini-msg" role="status"></p>
<div class="ini-next" id="ini-next" hidden><b>Send this to someone else to sign?</b> An initials image is for your own copy. To collect another person’s initials, upload the PDF and email a signing link. Your first document is free, then $1, 10 for $5, or 50 for $10. <a href="/#/signup" data-cta="initials-tool">Send a document for signature</a></div>
</div></section>
<section class="card"><div class="prose">
<h2>How to make initials</h2>
<ol class="steps">
<li>Type your full name. The tool uses the first letter of each word, up to four letters.</li>
<li>Or type the initials yourself, in capital letters, if you use a short form such as JH.</li>
<li>Pick a handwriting style and an ink color. The checkered preview means the download will have no background.</li>
<li>Click <b>Download transparent PNG</b>. Place the image on a PDF with the <a href="/sign-pdf-online">free PDF signer</a>, or insert it into a Word document.</li>
</ol>
<h2>Initials and a full signature are different marks</h2>
<p>A signature is usually the full name, used once at the end. Initials are a short mark for each page, a change, or a clause the other side wants acknowledged. Use this tool for the short mark. Use the <a href="/signature-generator">signature generator</a> or the <a href="/signature-font-picker">signature font picker</a> for the full name.</p>
<p>How to place initials on each page of a PDF: <a href="/add-initials-to-pdf">add initials to a PDF</a>.</p>
<h2>Private by design</h2>
<p>The initials are drawn on this page. We don’t upload, store, or see them.</p>
<h2>When someone else needs to initial the document</h2>
<p>A PNG is for your own copy. When a tenant, client, or coworker must initial the pages, send the PDF for e-signature. Each person gets a link, and the finished file includes an audit certificate.</p>
${checklist(['First document free, then $1 each, 10 for $5, or 50 for $10', 'Signers don’t need an account', 'Initials fields can be placed on every page'])}
<p><a class="s-btn" href="/#/signup" data-cta="initials-body">Send a document for signature</a></p>
<h2>Pricing when you send for signature</h2>
${PRICING_BLOCK}
</div></section>`,
  faqs: [
    ['Is the initials generator free?', 'Yes. There is no account and no limit on downloads.'],
    ['How are the initials chosen?', 'The tool takes the first letter of each word in the name, up to four letters. You can also type the initials yourself in capital letters.'],
    ['Is the PNG transparent?', 'Yes. The checkered preview is only on the page. The downloaded file has a transparent background.'],
    ['Do you keep my initials?', 'No. The image is made in your browser and is not uploaded.']
  ]
}
