import { APP_LD, SITE, checklist, howToLd } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'

const CSS = `<style>
.ph{display:grid;gap:14px}
.ph label{font-weight:600;font-size:14px;display:block;margin-bottom:6px}
.ph-stage{border:1.5px dashed #94A3B8;border-radius:12px;overflow:hidden;background:repeating-conic-gradient(#E2E8F0 0 25%,#fff 0 50%) 0 0/18px 18px}
.ph canvas{width:100%;height:220px;display:block}
.ph-next{background:#F0FDFA;border:1px solid #99F6E4;border-radius:12px;padding:16px}
#ph-msg{font-size:14px;color:#0F766E;min-height:20px;margin:0}
</style>`

export const PHOTO_SIGNATURE_PAGE = {
  path: '/signature-from-photo',
  lastmod: '2026-12-30',
  title: 'Signature from Photo: Clean a Signature into a Transparent PNG',
  description: 'Upload a photo of your signature on paper and download a transparent PNG. The background is removed in your browser, and the photo is not uploaded.',
  eyebrow: 'Free tool', crumb: 'Signature from photo',
  h1: 'Turn a photo of your signature into a transparent PNG',
  lede: 'Sign a sheet of paper, photograph it, and download a cropped PNG with the paper removed. The cleanup runs in your browser.',
  noHeroCta: true,
  head: CSS,
  scripts: '<script src="/signature-from-photo.js" defer></script>',
  jsonld: [howToLd({
    name: 'Turn a photo of your signature into a transparent PNG',
    path: '/signature-from-photo',
    steps: ['Sign white paper with a dark pen.', 'Photograph the signature in even light.', 'Upload the photo and adjust the cleanup if the paper is still visible.', 'Download the transparent PNG.']
  }), {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    '@id': SITE + '/signature-from-photo#app',
    name: 'Signature from Photo', url: SITE + '/signature-from-photo',
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': SITE + '/#organization' }
  }, APP_LD],
  body: `<section class="card"><div class="ph">
<label for="ph-file">Photo of your signature</label>
<input id="ph-file" type="file" accept="image/*">
<label for="ph-threshold">Cleanup <span id="ph-threshold-val">210</span></label>
<input id="ph-threshold" type="range" min="150" max="245" value="210">
<div class="ph-stage"><canvas id="ph-preview" aria-label="Cleaned signature preview"></canvas></div>
<button type="button" class="s-btn big" id="ph-download" disabled>Download transparent PNG</button>
<p class="src" style="margin:0">By using this tool you agree to our <a href="/terms">Terms</a>.</p>
<p id="ph-msg" role="status"></p>
<div class="ph-next" id="ph-next" hidden><b>Send this to someone else to sign?</b> A signature image is for your own copy. Upload the PDF and email a signing link. Your first document is free, then $1, 10 for $5, or 50 for $10. <a href="/#/signup" data-cta="photo-signature">Send this to someone else to sign</a></div>
</div></section>
<section class="card"><div class="prose">
<h2>How to clean up a signature photo</h2>
<ol class="steps">
<li>Sign white paper with a dark pen. Leave space around the signature.</li>
<li>Photograph it from above, in even light, so the paper looks white rather than gray.</li>
<li>Choose the photo. The tool removes light paper and keeps the ink.</li>
<li>If paper remains, raise Cleanup. If thin strokes disappear, lower it.</li>
<li>Download the PNG. The checkered preview is only on this page; the file has a transparent background.</li>
</ol>
<h2>When a photo works better than a typed signature</h2>
<p>A photo keeps your real handwriting. Use it when a form asks for a signature that looks like the one on your ID. For a typed signature, use the <a href="/signature-font-picker">signature font picker</a>. To draw with a finger, use the <a href="/transparent-signature-png">transparent PNG maker</a>.</p>
<h2>Private by design</h2>
<p>The photo is read on your device. We don’t upload, store, or see it.</p>
<h2>When someone else needs to sign</h2>
${checklist(['First document free, then $1 each, 10 for $5, or 50 for $10', 'Signers don’t need an account', 'Audit certificate with timestamps and SHA-256 fingerprints'])}
<p><a class="s-btn" href="/#/signup" data-cta="photo-signature-body">Send a document for signature</a></p>
${PRICING_BLOCK}
</div></section>`,
  faqs: [
    ['Is this free?', 'Yes. There is no account and no watermark.'],
    ['Is the photo uploaded?', 'No. The cleanup runs in your browser.'],
    ['What photo works best?', 'Dark ink on white paper, photographed straight on, with no heavy shadow.'],
    ['Can I place the PNG on a PDF?', 'Yes. Download it, then add it with the free PDF signer, or insert it into a Word document.']
  ]
}
