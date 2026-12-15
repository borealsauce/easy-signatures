import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 7 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_7 = [
  vsPage({
    slug: 'adobe-sign-vs-zoho-sign', a: 'adobe', b: 'zoho',
    title: 'Adobe Acrobat Sign vs Zoho Sign (2026): Prices, Free Plan, Which to Pick',
    description: 'Adobe Acrobat Sign vs Zoho Sign compared on list price, free plan, and features, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Adobe Acrobat Sign vs Zoho Sign',
    lede: 'Adobe sells e-signatures as part of Acrobat, its PDF editor. Zoho Sign is a standalone e-signature service with a free plan and per-user pricing.',
    diffs: [
      'Free plan: Zoho Sign lists a free plan with 5 envelopes per month for one user. The Acrobat plans listed here start with paid Acrobat Standard.',
      'Entry paid price: Acrobat Standard is US$14.99/month on its annual plan and includes filling, signing, and requesting e-signatures. Zoho Sign Standard is $10/user/month billed annually ($12 monthly), with 25 envelopes per user per month.',
      'Higher tiers: Acrobat Pro is US$19.99/month on its annual plan and adds templates, bulk send, web forms, and branding. Zoho Sign Professional is $16/user/month billed annually with unlimited envelopes.'
    ],
    pickA: '<p><b>Adobe Acrobat</b> fits people who already edit, convert, and organize PDFs and want signing built into the same app.</p>',
    pickB: '<p><b>Zoho Sign</b> fits senders who mainly need signatures, want a free plan for a few documents a month, or already use Zoho apps.</p>',
    faqs: [
      ['Is Adobe Sign included with Acrobat?', 'Yes. The Acrobat Standard and Acrobat Pro plans listed here include requesting e-signatures.'],
      ['Which is cheaper?', 'At entry list prices paid yearly, Zoho Sign Standard ($10/user/month) costs less than Acrobat Standard (US$14.99/month), but Zoho Sign Standard lists 25 envelopes per user per month.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'dropbox-sign-vs-signwell', a: 'dropbox', b: 'signwell',
    title: 'Dropbox Sign vs SignWell (2026): Prices, Free Plan, Which to Pick',
    description: 'Dropbox Sign vs SignWell compared on list price, free plan, and senders, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Dropbox Sign vs SignWell',
    lede: 'Dropbox Sign is part of the Dropbox family and prices per user. SignWell is a smaller e-signature service with a free plan and flat monthly prices.',
    diffs: [
      'Free plan: SignWell lists a free plan with 3 documents a month and 1 template. The Dropbox Sign plans listed here start with paid Essentials.',
      'Entry paid price: Dropbox Sign Essentials is $15/month on monthly billing, or $10.05/month billed yearly, for a single user. SignWell Light is $10/month billed yearly, with unlimited documents and 1 sender.',
      'Teams: Dropbox Sign Standard is $25/user/month on monthly billing, or $17.50/user/month billed yearly, for teams of 2 or more. SignWell Business is $30/month billed yearly for 3 senders.'
    ],
    pickA: '<p><b>Dropbox Sign</b> fits people and teams that already store files in Dropbox and want signing tied to those files.</p>',
    pickB: '<p><b>SignWell</b> fits a solo sender who wants unlimited documents at a flat price, or a few free documents a month.</p>',
    faqs: [
      ['Does Dropbox Sign have a free plan?', 'The Dropbox Sign plans listed on this page start with paid Essentials. SignWell lists a free plan with 3 documents a month.'],
      ['Which is cheaper for a team of 3?', 'At list prices billed yearly, SignWell Business is $30/month for 3 senders, while Dropbox Sign Standard is $17.50 per user per month, so about $52.50 for 3 users.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
