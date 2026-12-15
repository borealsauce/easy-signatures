import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 8 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_8 = [
  vsPage({
    slug: 'adobe-sign-vs-signnow', a: 'adobe', b: 'signnow',
    title: 'Adobe Acrobat Sign vs SignNow (2026): Prices, Limits, Which to Pick',
    description: 'Adobe Acrobat Sign vs SignNow compared on list price, users, and features, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Adobe Acrobat Sign vs SignNow',
    lede: 'Adobe sells e-signatures as part of Acrobat, its PDF editor. SignNow is a standalone e-signature service that charges per account and lists unlimited users.',
    diffs: [
      'Entry paid price: Acrobat Standard is US$14.99/month on its annual plan and includes filling, signing, and requesting e-signatures. SignNow Business is $8/month billed annually ($20 month to month), with 100 invites per year.',
      'Users: Acrobat plans are priced per person. SignNow lists unlimited users on its plans.',
      'Higher tiers: Acrobat Pro is US$19.99/month on its annual plan and adds templates, bulk send, web forms, and branding. SignNow Business Premium is $18/month billed annually ($30 month to month) and adds bulk send, signing links, and payments.'
    ],
    pickA: '<p><b>Adobe Acrobat</b> fits people who already edit and organize PDFs and want signing in the same app.</p>',
    pickB: '<p><b>SignNow</b> fits a team with several people who send, where unlimited users on one lower-priced plan matters and about 100 invites a year is enough.</p>',
    faqs: [
      ['Is SignNow cheaper than Adobe Acrobat?', 'At entry list prices paid yearly, yes: SignNow Business is $8/month, while Acrobat Standard is US$14.99/month. SignNow Business lists 100 invites per year.'],
      ['Does SignNow include unlimited users?', 'Yes. SignNow lists unlimited users on its plans.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'pandadoc-vs-zoho-sign', a: 'pandadoc', b: 'zoho',
    title: 'PandaDoc vs Zoho Sign (2026): Prices, Free Plans, Which to Pick',
    description: 'PandaDoc vs Zoho Sign compared on list price, free plans, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'PandaDoc vs Zoho Sign',
    lede: 'PandaDoc combines proposals, documents, and e-signatures and charges per seat. Zoho Sign is a standalone e-signature service with per-user pricing that fits well if you already use Zoho apps.',
    diffs: [
      'Free plans: PandaDoc lists a free plan with 5 documents per month. Zoho Sign lists a free plan with 5 envelopes per month for one user.',
      'Entry paid price: PandaDoc Starter is $19/seat/month billed annually ($35 monthly), with unlimited document uploads and e-signatures. Zoho Sign Standard is $10/user/month billed annually ($12 monthly), with 25 envelopes per user per month.',
      'Scope: PandaDoc Business ($49/seat/month billed annually) adds proposal and workflow features. Zoho Sign Professional is $16/user/month billed annually with unlimited envelopes.'
    ],
    pickA: '<p><b>PandaDoc</b> fits teams that build proposals and quotes and want documents, approvals, and signatures in one tool, with unlimited documents on paid plans.</p>',
    pickB: '<p><b>Zoho Sign</b> fits senders who mainly need signatures at a lower per-user price, or who already use Zoho CRM or Zoho Workplace.</p>',
    faqs: [
      ['Do PandaDoc and Zoho Sign have free plans?', 'Yes. PandaDoc lists a free plan with 5 documents a month, and Zoho Sign lists a free plan with 5 envelopes a month for one user.'],
      ['Which is cheaper?', 'At entry list prices paid yearly, Zoho Sign Standard ($10/user/month, 25 envelopes per user per month) costs less than PandaDoc Starter ($19/seat/month, unlimited documents).'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
