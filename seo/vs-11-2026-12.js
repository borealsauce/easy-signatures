import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 11 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_11 = [
  vsPage({
    slug: 'adobe-sign-vs-pandadoc', a: 'adobe', b: 'pandadoc',
    title: 'Adobe Acrobat Sign vs PandaDoc (2026): Prices, Free Plan, Which to Pick',
    description: 'Adobe Acrobat Sign vs PandaDoc compared on list price, free plan, and features, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Adobe Acrobat Sign vs PandaDoc',
    lede: 'Adobe sells e-signatures as part of Acrobat, its PDF editor. PandaDoc combines proposals, documents, and e-signatures and charges per seat.',
    diffs: [
      'Free plan: PandaDoc lists a free plan with 5 documents per month. The Acrobat plans listed here start with paid Acrobat Standard.',
      'Entry paid price: Acrobat Standard is US$14.99/month on its annual plan and includes filling, signing, and requesting e-signatures. PandaDoc Starter is $19/seat/month billed annually ($35 monthly), with unlimited document uploads and e-signatures.',
      'Scope: Acrobat Pro is US$19.99/month on its annual plan and adds templates, bulk send, web forms, and branding. PandaDoc Business is $49/seat/month billed annually and adds proposal and workflow features.'
    ],
    pickA: '<p><b>Adobe Acrobat</b> fits people who already edit, convert, and organize PDFs and want signing built into the same app.</p>',
    pickB: '<p><b>PandaDoc</b> fits sales teams that build proposals and quotes and want documents, approvals, and signatures in one tool.</p>',
    faqs: [
      ['Does PandaDoc have a free plan?', 'Yes. PandaDoc lists a free plan with 5 documents per month.'],
      ['Which is cheaper?', 'At entry list prices paid yearly, Acrobat Standard (US$14.99/month) costs less than PandaDoc Starter ($19/seat/month).'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'zoho-sign-vs-jotform-sign', a: 'zoho', b: 'jotform',
    title: 'Zoho Sign vs Jotform Sign (2026): Prices, Free Plans, Which to Pick',
    description: 'Zoho Sign vs Jotform Sign compared on list price, free plans, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Zoho Sign vs Jotform Sign',
    lede: 'Zoho Sign is a standalone e-signature service with per-user pricing. Jotform Sign comes bundled with Jotform plans, which are built around online forms.',
    diffs: [
      'Free plans: Zoho Sign lists a free plan with 5 envelopes per month for one user. Jotform Sign lists a free Starter plan with 10 signed documents per month, and Jotform branding stays on the free plan.',
      'Entry paid price: Zoho Sign Standard is $10/user/month billed annually ($12 monthly), with 25 envelopes per user per month. Jotform Bronze is $39/month, or $34/month billed annually, with 100 signed documents per month.',
      'Unlimited envelopes: Zoho Sign Professional is $16/user/month billed annually ($20 monthly). Jotform Silver ($49/month, or $39/month billed annually) lists 250 signed documents per month.'
    ],
    pickA: '<p><b>Zoho Sign</b> fits senders who mainly need signatures at a low per-user price, or who already use Zoho CRM or Zoho Workplace.</p>',
    pickB: '<p><b>Jotform Sign</b> fits people who already build Jotform forms and want signatures on form submissions.</p>',
    faqs: [
      ['Which free plan allows more documents?', 'Jotform lists 10 signed documents per month on its free Starter plan, and Zoho Sign lists 5 envelopes per month for one user.'],
      ['Which is cheaper?', 'At entry list prices paid yearly, Zoho Sign Standard ($10/user/month) costs less than Jotform Bronze ($34/month), but Jotform plans also include form building.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
