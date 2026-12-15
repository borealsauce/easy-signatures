import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 5 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_5 = [
  vsPage({
    slug: 'dropbox-sign-vs-zoho-sign', a: 'dropbox', b: 'zoho',
    title: 'Dropbox Sign vs Zoho Sign (2026): Prices, Free Plan, Which to Pick',
    description: 'Dropbox Sign vs Zoho Sign compared on list price, free plan, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Dropbox Sign vs Zoho Sign',
    lede: 'Dropbox Sign is priced per user with no listed envelope cap on its paid plans. Zoho Sign has a free plan and lower per-user prices, and fits well if you already use Zoho apps.',
    diffs: [
      'Free plan: Zoho Sign lists a free plan with 5 envelopes per month for one user. Dropbox Sign’s pricing listed here starts with paid Essentials.',
      'Entry paid price: Dropbox Sign Essentials is $10.05/month billed yearly ($15 month to month) for a single user. Zoho Sign Standard is $10/user/month billed annually ($12 monthly) with 25 envelopes per user per month.',
      'Unlimited sending: Zoho Sign lists unlimited envelopes on Professional at $16/user/month billed annually ($20 monthly). Dropbox Sign does not list an envelope cap on Essentials or Standard.'
    ],
    pickA: '<p><b>Dropbox Sign</b> fits a solo sender or small team that sends often and already stores files in Dropbox.</p>',
    pickB: '<p><b>Zoho Sign</b> fits people who already use Zoho CRM or Zoho Workplace, or who want a free plan for a few documents a month.</p>',
    faqs: [
      ['Does Dropbox Sign have a free plan?', 'The Dropbox Sign plans listed on this page start with paid Essentials. Zoho Sign lists a free plan with 5 envelopes a month for one user.'],
      ['Which is cheaper?', 'At entry list prices paid yearly, Zoho Sign Standard ($10/user/month) and Dropbox Sign Essentials ($10.05/month) are close, but Zoho Sign Standard lists 25 envelopes per user per month.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'pandadoc-vs-signnow', a: 'pandadoc', b: 'signnow',
    title: 'PandaDoc vs SignNow (2026): Prices, Limits, Which to Pick',
    description: 'PandaDoc vs SignNow compared on list price, document limits, and users, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'PandaDoc vs SignNow',
    lede: 'PandaDoc combines proposals, documents, and e-signatures and charges per seat. SignNow focuses on e-signatures, charges per account, and lists unlimited users.',
    diffs: [
      'Entry paid price: PandaDoc Starter is $19/seat/month billed annually ($35 monthly). SignNow Business is $8/month billed annually ($20 month to month).',
      'Free plan: PandaDoc lists a free plan with 5 documents per month. SignNow’s plans listed here start with paid Business.',
      'Volume and users: PandaDoc Starter lists unlimited document uploads and e-signatures. SignNow lists 100 invites per year, with more available to buy, and unlimited users.',
      'Scope: PandaDoc Business adds proposal and workflow features. SignNow Business Premium adds bulk send, signing links, and payments.'
    ],
    pickA: '<p><b>PandaDoc</b> fits teams that build proposals and quotes and want documents, approvals, and signatures in one tool.</p>',
    pickB: '<p><b>SignNow</b> fits a team that mainly needs signatures and wants many users on one lower-priced plan, if about 100 invites a year is enough.</p>',
    faqs: [
      ['Is SignNow cheaper than PandaDoc?', 'At entry list prices paid yearly, yes: SignNow Business is $8/month with unlimited users, while PandaDoc Starter is $19/seat/month.'],
      ['Does PandaDoc do more than signatures?', 'Yes. PandaDoc is built around proposals and documents, and its Business plan adds proposal and workflow features.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
