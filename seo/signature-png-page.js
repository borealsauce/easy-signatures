import { APP_LD, SITE, checklist } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'

const CSS = `<style>
.png-tool{display:grid;gap:14px}
.png-tabs{justify-self:start;display:inline-flex;background:#F1F5F9;border-radius:999px;padding:4px;gap:4px}
.png-tabs button{border:0;background:transparent;padding:8px 18px;border-radius:999px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;color:#334155}
.png-tabs button[aria-selected="true"]{background:#fff;color:#0F172A;box-shadow:0 1px 3px rgba(15,23,42,.12)}
.png-tool label{font-weight:600;font-size:14px;display:block;margin-bottom:6px}
.png-tool input[type=text]{width:100%;font:16px Inter,system-ui,sans-serif;padding:12px 14px;border:1px solid #CBD5E1;border-radius:10px}
.png-fonts{display:flex;flex-wrap:wrap;gap:8px}
.png-font{border:1px solid #CBD5E1;background:#fff;border-radius:10px;padding:6px 14px;font-size:22px;cursor:pointer;color:#0F172A}
.png-font[aria-pressed="true"],.png-color[aria-pressed="true"],.png-size[aria-pressed="true"]{border-color:#14B8A6;box-shadow:0 0 0 3px rgba(20,184,166,.18)}
.png-colors,.png-sizes{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.png-color{width:32px;height:32px;border-radius:50%;border:2px solid #fff;outline:1px solid #CBD5E1;cursor:pointer}
.png-size{border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:7px 12px;cursor:pointer;font:500 14px Inter,system-ui,sans-serif}
.png-stage{position:relative;border:1.5px dashed #94A3B8;border-radius:12px;overflow:hidden;background:repeating-conic-gradient(#E2E8F0 0 25%,#fff 0 50%) 0 0/18px 18px}
.png-tool canvas{width:100%;height:220px;display:block;background:transparent}
#png-draw{touch-action:none;cursor:crosshair}
#png-draw-hint{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#64748B;pointer-events:none;font-size:15px;text-align:center;padding:10px;background:rgba(255,255,255,.55)}
.png-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.png-row button.mini{border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:7px 12px;cursor:pointer;font:500 14px Inter,system-ui,sans-serif}
#png-msg{font-size:14px;color:#0F766E;min-height:20px;margin:0}
.png-next{background:#F0FDFA;border:1px solid #99F6E4;border-radius:12px;padding:16px}
.png-legend{font-size:13px;color:#475569;margin:0}
</style>`

export const SIGNATURE_PNG_PAGE = {
  path: '/transparent-signature-png',
  title: 'Transparent Signature PNG Maker: Draw or Type, Download Free',
  description: 'Create a transparent signature PNG in your browser. Type or draw your signature, then download a cropped PNG with no background. Nothing is uploaded.',
  eyebrow: 'Free tool', crumb: 'Transparent signature PNG',
  h1: 'Free transparent signature PNG maker',
  lede: 'Type your name or draw your signature, then download a cropped PNG with a transparent background. It runs in your browser, and nothing is uploaded.',
  noHeroCta: true,
  head: `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Dancing+Script:wght@600&family=Caveat:wght@600&family=Allura&family=Sacramento&display=swap">${CSS}`,
  scripts: '<script src="/signature-png.js" defer></script>',
  jsonld: [{
    '@context': 'https://schema.org', '@type': 'WebApplication',
    '@id': SITE + '/transparent-signature-png#app',
    name: 'Transparent Signature PNG Maker', url: SITE + '/transparent-signature-png',
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': SITE + '/#organization' }
  }, APP_LD],
  body: `<section class="card"><div class="png-tool">
<div class="png-tabs" role="tablist"><button type="button" role="tab" data-mode="type" aria-selected="true">Type</button><button type="button" role="tab" data-mode="draw" aria-selected="false">Draw</button></div>
<div id="png-type"><label for="png-name">Your name</label><input id="png-name" type="text" autocomplete="name" placeholder="Jordan Hale" maxlength="60">
<div style="height:12px"></div><label>Style</label><div class="png-fonts" id="png-fonts"></div>
<div style="height:12px"></div>
<div class="png-stage"><canvas id="png-type-canvas" aria-label="Signature preview on a transparent background"></canvas></div></div>
<div id="png-draw" hidden><div class="png-stage"><canvas id="png-draw-canvas" aria-label="Draw your signature here"></canvas><div id="png-draw-hint">Sign here with your mouse, trackpad, or finger. The checkered background shows transparency.</div></div>
<div class="png-row" style="margin-top:10px"><button type="button" class="mini" id="png-undo">Undo</button><button type="button" class="mini" id="png-clear">Clear</button><label for="png-width" style="margin:0 0 0 8px">Pen</label><input id="png-width" type="range" min="1.5" max="6" step="0.5" value="3"></div></div>
<div class="png-row"><span style="font-weight:600;font-size:14px">Ink</span><div class="png-colors">
<button type="button" class="png-color" data-color="#0F172A" aria-pressed="true" aria-label="Black" style="background:#0F172A"></button>
<button type="button" class="png-color" data-color="#1E3A8A" aria-pressed="false" aria-label="Blue" style="background:#1E3A8A"></button>
<button type="button" class="png-color" data-color="#115E59" aria-pressed="false" aria-label="Teal" style="background:#115E59"></button>
</div></div>
<div class="png-row"><span style="font-weight:600;font-size:14px">Download size</span><div class="png-sizes">
<button type="button" class="png-size" data-scale="1" aria-pressed="false">Standard</button>
<button type="button" class="png-size" data-scale="2" aria-pressed="true">High resolution (2×)</button>
</div></div>
<p class="png-legend">The checkered pattern is only a preview. Your download is a PNG with a transparent background, cropped to the ink.</p>
<div class="png-row"><button type="button" class="s-btn big" id="png-download">Download transparent PNG</button></div>
<p class="src" style="margin:0">By using this tool you agree to our <a href="/terms">Terms</a>.</p>
<p id="png-msg" role="status"></p>
<div class="png-next" id="png-next" hidden><b>Send this to someone else to sign?</b> A signature image is for your own paperwork. To get a client, tenant, or colleague to sign, upload the PDF, place the fields, and email a signing link. Your first document is free, then $1, 10 for $5, or 50 for $10. <a href="/#/signup" data-cta="png-tool">Send this to someone else to sign</a></div>
</div></section>
<section class="card"><div class="prose">
<h2>How to make a transparent signature PNG</h2>
<ol class="steps">
<li>Type your name and pick a handwriting style, or switch to <b>Draw</b> and sign with your mouse or finger.</li>
<li>Choose black, blue, or teal ink. The checkered preview shows that the background will be transparent.</li>
<li>Pick standard or 2× resolution, then click <b>Download transparent PNG</b>. The file is cropped to your signature with a small transparent pad.</li>
<li>Drop the PNG into a Word document, Google Doc, PDF, or email. Because the background is transparent, it sits cleanly on the page.</li>
</ol>
<h2>Private by design</h2>
<p>Your signature is drawn on this page with the browser’s canvas. We don’t upload, store, or see it. That’s the same approach as our <a href="/signature-generator">signature generator</a> and the <a href="/sign-pdf-online">free Sign PDF tool</a>.</p>
<h2>When you need someone else to sign</h2>
<p>A transparent PNG is useful when you are the one signing. It is not a substitute for a signing link when another person has to sign, or when you want proof of who signed and when. Easy Digital Signatures emails each signer a secure link and returns a flattened PDF with an audit certificate.</p>
${checklist(['First document free, then $1 each, 10 for $5, or 50 for $10', 'Signers don’t need an account', 'Audit certificate with timestamps, IP addresses, and SHA-256 fingerprints'])}
<p><a class="s-btn" href="/#/signup" data-cta="png-body">Send a document for signature</a></p>
<p>Related: <a href="/signature-generator">signature generator</a> · <a href="/sign-pdf-online">sign a PDF free</a> · <a href="/sign-google-doc">sign a Google Doc</a> · <a href="/sign-word-document-online">sign a Word document</a>.</p>
<h2>Our pricing when you send for signature</h2>
${PRICING_BLOCK}
</div></section>`,
  faqs: [
    ['Is this transparent PNG maker free?', 'Yes. It’s free with no sign-up, and you can download as many images as you like.'],
    ['Is the PNG really transparent?', 'Yes. The preview uses a checkered background so you can see the empty pixels. The downloaded file has no white box around the ink.'],
    ['Is a signature image legally binding?', 'Under US law, an electronic signature is any electronic symbol or process adopted with intent to sign, so an image can count. A pasted image alone gives little proof of who added it. For agreements with other people, an e-signature service with an audit trail is stronger evidence. This isn’t legal advice.'],
    ['Do you keep a copy of my signature?', 'No. The image is generated in your browser and never sent to our servers.'],
    ['What’s the difference between this and the signature generator?', 'Both make a transparent PNG in your browser. This page is built around a transparent preview and a 2× download. The <a href="/signature-generator">signature generator</a> is the original type-or-draw tool. Use either; nothing is uploaded.']
  ]
}
