import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 4 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_4 = [
  vsPage({
    slug: 'dropbox-sign-vs-signnow', a: 'dropbox', b: 'signnow',
    title: 'Dropbox Sign vs SignNow (2026): Prices, Limits, Which to Pick',
    description: 'Dropbox Sign vs SignNow compared on list price, users, and sending limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Dropbox Sign vs SignNow',
    lede: 'Dropbox Sign prices per user and is popular with solo senders and Dropbox users. SignNow prices per account with unlimited users, but lists a yearly invite cap.',
    diffs: [
      'Entry price: Dropbox Sign Essentials is $10.05/month billed yearly ($15 month to month). SignNow Business is $8/month billed annually ($20 month to month).',
      'Users: Dropbox Sign Essentials is for a single user; Standard is $17.50/user/month billed yearly for teams of 2 or more. SignNow plans list unlimited users.',
      'Volume: Dropbox Sign does not list an envelope cap on these plans. SignNow lists 100 invites per year, with more available to buy.'
    ],
    pickA: '<p><b>Dropbox Sign</b> fits a solo sender or small team that sends often and wants no listed document cap, especially if you already store files in Dropbox.</p>',
    pickB: '<p><b>SignNow</b> fits a team with many senders that sends a modest number of documents a year, since users are free and the plan is priced per account.</p>',
    faqs: [
      ['Is SignNow cheaper than Dropbox Sign?', 'At entry list prices paid yearly, SignNow Business ($8/month) is slightly lower than Dropbox Sign Essentials ($10.05/month), but SignNow lists 100 invites a year while Dropbox Sign does not list an envelope cap.'],
      ['Which is better for a team?', 'If many people send a few documents each, SignNow’s unlimited users can cost less. If a few people send many documents, Dropbox Sign’s per-user plans may fit better.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'zoho-sign-vs-signwell', a: 'zoho', b: 'signwell',
    title: 'Zoho Sign vs SignWell (2026): Prices, Free Plans, Which to Pick',
    description: 'Zoho Sign vs SignWell compared on list price, free plans, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Zoho Sign vs SignWell',
    lede: 'Both have a free plan and low-cost paid plans. Zoho Sign fits well if you already use Zoho apps; SignWell keeps pricing simple with unlimited documents on paid plans.',
    diffs: [
      'Free plan: Zoho Sign lists 5 envelopes per month for one user. SignWell lists 3 documents a month and 1 template.',
      'Entry paid price: Zoho Sign Standard is $10/user/month billed annually ($12 monthly) with 25 envelopes per user per month. SignWell Light is $10/month billed yearly with unlimited documents and 1 sender.',
      'Unlimited sending: Zoho Sign Professional is $16/user/month billed annually ($20 monthly). SignWell Business is $30/month billed yearly for 3 senders and adds attachments, in-person signing, and branding.'
    ],
    pickA: '<p><b>Zoho Sign</b> fits people who already use Zoho CRM or Zoho Workplace, or who want a free plan with a few envelopes a month.</p>',
    pickB: '<p><b>SignWell</b> fits a solo sender who sends many documents, since Light lists unlimited documents at $10/month billed yearly.</p>',
    faqs: [
      ['Which has the better free plan?', 'Zoho Sign’s free plan lists 5 envelopes a month; SignWell’s lists 3 documents a month and 1 template. Both are for light use.'],
      ['Which is cheaper for unlimited documents?', 'SignWell Light lists unlimited documents for $10/month billed yearly. Zoho Sign lists unlimited envelopes on Professional at $16/user/month billed annually.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
