import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 10 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_10 = [
  vsPage({
    slug: 'adobe-sign-vs-signwell', a: 'adobe', b: 'signwell',
    title: 'Adobe Acrobat Sign vs SignWell (2026): Prices, Free Plan, Which to Pick',
    description: 'Adobe Acrobat Sign vs SignWell compared on list price, free plan, and features, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Adobe Acrobat Sign vs SignWell',
    lede: 'Adobe sells e-signatures as part of Acrobat, its PDF editor. SignWell is a smaller e-signature service with a free plan and flat monthly prices.',
    diffs: [
      'Free plan: SignWell lists a free plan with 3 documents a month and 1 template. The Acrobat plans listed here start with paid Acrobat Standard.',
      'Entry paid price: Acrobat Standard is US$14.99/month on its annual plan and includes filling, signing, and requesting e-signatures. SignWell Light is $10/month billed yearly, with unlimited documents and 1 sender.',
      'Higher tiers: Acrobat Pro is US$19.99/month on its annual plan and adds templates, bulk send, web forms, and branding. SignWell Business is $30/month billed yearly for 3 senders, and adds attachments, in-person signing, and branding.'
    ],
    pickA: '<p><b>Adobe Acrobat</b> fits people who already edit, convert, and organize PDFs and want signing built into the same app.</p>',
    pickB: '<p><b>SignWell</b> fits a solo sender or small team that mainly needs signatures, wants unlimited documents at a flat price, or wants a few free documents a month.</p>',
    faqs: [
      ['Does SignWell have a free plan?', 'Yes. SignWell lists a free plan with 3 documents a month and 1 template.'],
      ['Which is cheaper for one sender?', 'At list prices, SignWell Light ($10/month billed yearly) costs less than Acrobat Standard (US$14.99/month on its annual plan).'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'signnow-vs-jotform-sign', a: 'signnow', b: 'jotform',
    title: 'SignNow vs Jotform Sign (2026): Prices, Free Plan, Which to Pick',
    description: 'SignNow vs Jotform Sign compared on list price, free plan, users, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'SignNow vs Jotform Sign',
    lede: 'SignNow is a standalone e-signature service that charges per account with unlimited users. Jotform Sign comes bundled with Jotform plans, which are built around online forms.',
    diffs: [
      'Free plan: Jotform Sign lists a free Starter plan with 10 signed documents per month, and Jotform branding stays on the free plan. The SignNow plans listed here start with paid Business.',
      'Entry paid price: SignNow Business is $8/month billed annually ($20 month to month), with 100 invites per year and unlimited users. Jotform Bronze is $39/month, or $34/month billed annually, with 100 signed documents per month.',
      'Scope: SignNow focuses on sending documents for signature, and Business Premium adds bulk send, signing links, and payments. Jotform plans include form building, so signatures can be collected on form submissions.'
    ],
    pickA: '<p><b>SignNow</b> fits a team that mainly sends documents for signature and wants several users on one lower-priced plan.</p>',
    pickB: '<p><b>Jotform Sign</b> fits people who already build Jotform forms and want signatures on submissions, or who want a free plan for a few signed documents a month.</p>',
    faqs: [
      ['Does SignNow have a free plan?', 'The SignNow plans listed on this page start with paid Business. Jotform lists a free Starter plan with 10 signed documents per month.'],
      ['Which is cheaper?', 'At entry list prices paid yearly, SignNow Business ($8/month, unlimited users, 100 invites per year) costs less than Jotform Bronze ($34/month, 100 signed documents per month).'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
