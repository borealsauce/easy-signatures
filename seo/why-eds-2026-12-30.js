import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK } from './shared-blocks.js'
import { PRICING_WIDGET } from './pricing-widget-html.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`

export const WHY_EDS_PAGE = {
  path: '/why-eds',
  title: 'Why Easy Digital Signatures: Pay per Document',
  description: 'Why pay per document instead of a subscription. First document free, then $1, 10 for $5, or 50 for $10. Compare a year of cost with the widget.',
  crumb: 'Why EDS',
  eyebrow: 'Why EDS',
  h1: 'Why pay per document instead of a subscription',
  lede: 'A subscription charges every month, including months when you send nothing. Pay per document charges when you send.',
  lastmod: '2026-12-30',
  scripts: '<script defer src="/pricing-widget.js"></script>',
  jsonld: [APP_LD],
  body: [
    card(`<h2>What you pay for</h2>${PRICING_BLOCK}${checklist(['The first document is free after you verify your email.', 'One credit sends one document, however many people sign it.', 'Signers do not pay and do not need an account.', 'A month with no sends costs nothing.'])}<p><a class="s-btn" href="/#/signup" data-cta="why-eds">Send your first document free</a></p>`),
    card(`<h2>Compare a year of cost</h2><p>Enter how many documents you send in a month. The widget uses list prices read on December 14, 2026. Check each vendor’s page before you decide.</p>${PRICING_WIDGET}`),
    card(`<h2>When a subscription can still fit</h2><p>A monthly plan can cost less if several people send documents every day and you need admin controls or integrations that a pay-per-document tool does not offer. Compare the yearly cost at your real volume, not only the monthly headline.</p><p>More detail: <a href="/e-signature-pricing">pricing</a>, <a href="/esignature-cost-calculator">cost calculator</a>, and <a href="/blog/when-to-use-pay-per-document-e-signature">when to use pay per document</a>.</p>`),
    card(`<h2>What a completed document includes</h2>${checklist(['A signing link for each person', 'Reminders while a signature is waiting', 'A sealed PDF and an audit certificate when everyone has signed'])}<p>If you only need to sign your own PDF, the <a href="/sign-pdf-online">free PDF signer</a> does not use a credit.</p>`)
  ].join('\n'),
  faqs: [
    ['Why not charge a monthly fee?', 'Pay per document fits uneven volume. You pay when you send, and a quiet month costs nothing.'],
    ['What does the cost widget compare?', 'It estimates a year of Easy Digital Signatures, DocuSign, and Dropbox Sign from list prices read on December 14, 2026.'],
    ['Do signers pay?', 'No. The sender pays. Signers open an email link and do not need an account.']
  ]
}
