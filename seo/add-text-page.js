import { APP_LD, SITE } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'
import { SIGN_PDF_CSS, SIGN_PDF_TOOL } from './sign-pdf-page.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const tool = SIGN_PDF_TOOL
  .replace('Free PDF signing tool', 'Add text and a date to a PDF')
  .replace('Sign a PDF free, right here', 'Add text and a date to a PDF')
  .replace('Choose a PDF to sign', 'Choose a PDF')
  .replace('aria-label="Choose a PDF to sign"', 'aria-label="Choose a PDF"')
  .replace('Download signed PDF', 'Download PDF')
  .replace('Your signed PDF is downloaded.', 'Your PDF is downloaded.')

export const ADD_TEXT_PAGE = {
  path: '/add-text-and-date-to-pdf',
  title: 'Add Text and Date to a PDF Free, in Your Browser',
  description: 'Add text and today’s date to a PDF for free. Type into the page, place the date, and download. No account, and the file stays in your browser.',
  eyebrow: 'Free tool', crumb: 'Add text and date to a PDF',
  h1: 'Add text and a date to a PDF',
  lede: 'Type into a PDF, add today’s date, and download the file. It runs in your browser, so the PDF is not uploaded.',
  noHeroCta: true,
  lastmod: '2026-12-30',
  head: SIGN_PDF_CSS,
  scripts: '<script src="/sign-pdf.js" defer></script>',
  jsonld: [{
    '@context': 'https://schema.org', '@type': 'WebApplication', '@id': SITE + '/add-text-and-date-to-pdf#app',
    name: 'Add Text and Date to a PDF', url: SITE + '/add-text-and-date-to-pdf',
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': SITE + '/#organization' }
  }, APP_LD],
  body: [
    tool,
    card(`<h2>How to add text and a date</h2><ol class="steps"><li>Choose the PDF. It opens on your device.</li><li>Tap <b>Text</b> and type the words that belong in the blank.</li><li>Tap <b>Date</b> to add today’s date, then drag it onto the date line.</li><li>Download the PDF. The text and date are saved into the file.</li></ol><p>You can also add a signature, initials, or a check mark if the form needs them. To sign a PDF as the main task, use <a href="/sign-pdf-online">Sign PDF online</a>.</p>`),
    card(`<h2>When someone else needs to sign</h2><p>This tool fills in your own copy. If another person must sign, send the PDF for signature. After you download, the page offers that next step. The first document is free.</p>${PRICING_BLOCK}`)
  ].join('\n'),
  faqs: [
    ['Can I add text to a PDF without uploading it?', 'Yes. The tool runs in your browser. The PDF is opened and saved on your device.'],
    ['Can I add today’s date?', 'Yes. Tap Date, then drag the date onto the line.'],
    ['Is it free?', 'Yes. Adding text and a date is free and does not require an account. Sending the PDF for someone else to sign uses the normal document pricing after the free first document.']
  ]
}
