import { APP_LD, SITE, checklist } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'

const CSS = `<style>
.sfp{display:grid;gap:14px}
.sfp label{font-weight:600;font-size:14px;display:block;margin-bottom:6px}
.sfp input[type=text]{width:100%;font:16px Inter,system-ui,sans-serif;padding:12px 14px;border:1px solid #CBD5E1;border-radius:10px}
.sfp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
.sfp-card{border:1px solid #CBD5E1;background:repeating-conic-gradient(#E2E8F0 0 25%,#fff 0 50%) 0 0/16px 16px;border-radius:12px;padding:8px 8px 4px;cursor:pointer;text-align:left}
.sfp-card[aria-pressed="true"]{border-color:#14B8A6;box-shadow:0 0 0 3px rgba(20,184,166,.18)}
.sfp-label{display:block;font:600 12px Inter,system-ui,sans-serif;color:#475569;margin:0 4px 4px}
.sfp-card canvas{width:100%;height:88px;display:block}
.sfp-colors{display:flex;gap:8px;align-items:center}
.sfp-color{width:32px;height:32px;border-radius:50%;border:2px solid #fff;outline:1px solid #CBD5E1;cursor:pointer}
.sfp-color[aria-pressed="true"]{box-shadow:0 0 0 3px rgba(20,184,166,.18)}
.sfp-next{background:#F0FDFA;border:1px solid #99F6E4;border-radius:12px;padding:16px}
#sfp-msg{font-size:14px;color:#0F766E;min-height:20px;margin:0}
</style>`

export const FONT_PICKER_PAGE = {
  path: '/signature-font-picker',
  lastmod: '2026-12-30',
  title: 'Signature Font Picker: Compare Handwriting Styles, PNG',
  description: 'Compare signature fonts side by side, pick a handwriting style, and download a transparent PNG. Free, in your browser, and nothing is uploaded.',
  eyebrow: 'Free tool', crumb: 'Signature font picker',
  h1: 'Signature font picker',
  lede: 'Type your name once and see it in several handwriting styles at the same time. Pick the one that looks like you, then download a transparent PNG.',
  noHeroCta: true,
  head: `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Dancing+Script:wght@600&family=Caveat:wght@600&family=Allura&family=Sacramento&display=swap">${CSS}`,
  scripts: '<script src="/signature-font-picker.js" defer></script>',
  jsonld: [{
    '@context': 'https://schema.org', '@type': 'WebApplication',
    '@id': SITE + '/signature-font-picker#app',
    name: 'Signature Font Picker', url: SITE + '/signature-font-picker',
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': SITE + '/#organization' }
  }, APP_LD],
  body: `<section class="card"><div class="sfp">
<label for="sfp-name">Your name</label>
<input id="sfp-name" type="text" autocomplete="name" placeholder="Jordan Hale" maxlength="60">
<div class="sfp-grid" id="sfp-grid" role="listbox" aria-label="Signature styles"></div>
<div class="sfp-colors"><span style="font-weight:600;font-size:14px">Ink</span>
<button type="button" class="sfp-color" data-sfp-color="#0F172A" aria-pressed="true" aria-label="Black" style="background:#0F172A"></button>
<button type="button" class="sfp-color" data-sfp-color="#1E3A8A" aria-pressed="false" aria-label="Blue" style="background:#1E3A8A"></button>
<button type="button" class="sfp-color" data-sfp-color="#115E59" aria-pressed="false" aria-label="Teal" style="background:#115E59"></button>
</div>
<button type="button" class="s-btn big" id="sfp-download">Download selected style as PNG</button>
<p class="src" style="margin:0">By using this tool you agree to our <a href="/terms">Terms</a>.</p>
<p id="sfp-msg" role="status"></p>
<div class="sfp-next" id="sfp-next" hidden><b>Send this to someone else to sign?</b> A signature image is for your own paperwork. To get another person to sign, upload the PDF and email a signing link. Your first document is free, then $1, 10 for $5, or 50 for $10. <a href="/#/signup" data-cta="font-picker">Send a document for signature</a></div>
</div></section>
<section class="card"><div class="prose">
<h2>How to pick a signature font</h2>
<ol class="steps">
<li>Type your name. Every style updates together, so you can compare them without switching one at a time.</li>
<li>Click the style you want. The selected card is outlined.</li>
<li>Choose black, blue, or teal ink.</li>
<li>Download the selected style. The PNG is cropped and the background is transparent.</li>
</ol>
<h2>How this differs from the other signature tools</h2>
<p>The <a href="/signature-generator">signature generator</a> shows one style at a time and can also draw a signature by hand. The <a href="/transparent-signature-png">transparent PNG maker</a> adds a 2× download and a draw pad. This page is for comparing fonts. All three run in your browser and upload nothing.</p>
<h2>Where to use the PNG</h2>
${checklist(['Insert it into a Word document or a Google Doc', 'Place it on a PDF with the free PDF signer', 'Keep one style and reuse it on informal paperwork'])}
<p>A typed signature image is convenient. It is weak proof of who added it, because anyone with the file can paste it again. When another person must sign, send a signing link instead of a picture of your signature.</p>
<h2>When you need someone else to sign</h2>
${checklist(['First document free, then $1 each, 10 for $5, or 50 for $10', 'Signers don’t need an account', 'Audit certificate with timestamps and SHA-256 fingerprints'])}
<p><a class="s-btn" href="/#/signup" data-cta="font-picker-body">Send a document for signature</a></p>
<h2>Pricing when you send for signature</h2>
${PRICING_BLOCK}
</div></section>`,
  faqs: [
    ['Is the signature font picker free?', 'Yes. You can compare styles and download the PNG with no account.'],
    ['Can I draw a signature here?', 'This page compares typed handwriting styles. To draw with a finger or mouse, use the signature generator or the transparent PNG maker.'],
    ['Is the download transparent?', 'Yes. The checkered background is only a preview. The PNG has no white box around the name.'],
    ['Do you store the signature?', 'No. The preview and the download are made in your browser.']
  ]
}
