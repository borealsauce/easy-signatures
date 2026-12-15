import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 9 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_9 = [
  vsPage({
    slug: 'dropbox-sign-vs-jotform-sign', a: 'dropbox', b: 'jotform',
    title: 'Dropbox Sign vs Jotform Sign (2026): Prices, Free Plan, Which to Pick',
    description: 'Dropbox Sign vs Jotform Sign compared on list price, free plan, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Dropbox Sign vs Jotform Sign',
    lede: 'Dropbox Sign is a dedicated e-signature service priced per user. Jotform Sign comes bundled with Jotform plans, which are built around online forms.',
    diffs: [
      'Free plan: Jotform Sign lists a free Starter plan with 10 signed documents per month, and Jotform branding stays on the free plan. The Dropbox Sign plans listed here start with paid Essentials.',
      'Entry paid price: Dropbox Sign Essentials is $15/month on monthly billing, or $10.05/month billed yearly, for a single user. Jotform Bronze is $39/month, or $34/month billed annually, with 100 signed documents per month.',
      'Volume: Jotform Silver ($49/month, or $39/month billed annually) lists 250 signed documents per month. Dropbox Sign does not list an envelope cap on Essentials or Standard.'
    ],
    pickA: '<p><b>Dropbox Sign</b> fits people who mainly send documents for signature, especially if they already store files in Dropbox.</p>',
    pickB: '<p><b>Jotform Sign</b> fits people who already build Jotform forms and want signatures on form submissions, or who want a free plan for a few signed documents a month.</p>',
    faqs: [
      ['Does Jotform Sign have a free plan?', 'Yes. Jotform lists a free Starter plan with 10 signed documents per month, and Jotform branding stays on the free plan.'],
      ['Which is cheaper for signing documents?', 'At entry list prices paid yearly, Dropbox Sign Essentials ($10.05/month) costs less than Jotform Bronze ($34/month), but Jotform plans also include form building.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'pandadoc-vs-signwell', a: 'pandadoc', b: 'signwell',
    title: 'PandaDoc vs SignWell (2026): Prices, Free Plans, Which to Pick',
    description: 'PandaDoc vs SignWell compared on list price, free plans, and senders, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'PandaDoc vs SignWell',
    lede: 'PandaDoc combines proposals, documents, and e-signatures and charges per seat. SignWell is a smaller e-signature service with flat monthly prices.',
    diffs: [
      'Free plans: PandaDoc lists a free plan with 5 documents per month. SignWell lists a free plan with 3 documents a month and 1 template.',
      'Entry paid price: PandaDoc Starter is $19/seat/month billed annually ($35 monthly), with unlimited document uploads and e-signatures. SignWell Light is $10/month billed yearly, with unlimited documents and 1 sender.',
      'Teams: PandaDoc charges per seat. SignWell Business is $30/month billed yearly for 3 senders, and adds attachments, in-person signing, and branding.'
    ],
    pickA: '<p><b>PandaDoc</b> fits teams that build proposals and quotes and want documents, approvals, and signatures in one tool.</p>',
    pickB: '<p><b>SignWell</b> fits a solo sender or a team of up to 3 senders that mainly needs signatures at a flat price.</p>',
    faqs: [
      ['Which free plan allows more documents?', 'PandaDoc lists 5 documents per month on its free plan, and SignWell lists 3 documents a month.'],
      ['Which is cheaper for one sender?', 'At list prices billed yearly, SignWell Light ($10/month, unlimited documents) costs less than PandaDoc Starter ($19/seat/month).'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
