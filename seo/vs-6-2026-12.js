import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 6 (2026-12-14). Prices come from the COMPETITORS table, read on vendor pricing pages.
export const VS_PAGES_6 = [
  vsPage({
    slug: 'docusign-vs-signwell', a: 'docusign', b: 'signwell',
    title: 'DocuSign vs SignWell (2026): Prices, Free Plan, Which to Pick',
    description: 'DocuSign vs SignWell compared on list price, free plan, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'DocuSign vs SignWell',
    lede: 'DocuSign is the best-known e-signature service and prices by user and envelopes. SignWell is a smaller service with a free plan and a flat monthly price for unlimited documents.',
    diffs: [
      'Free plan: SignWell lists a free plan with 3 documents a month and 1 template. The DocuSign plans listed here start with paid Personal.',
      'Entry paid price: DocuSign Personal is $11/month on its annual plan, with 5 envelopes per month. SignWell Light is $10/month billed yearly, with unlimited documents and 1 sender.',
      'Teams: DocuSign Standard is $30/user/month on its annual plan, with 100 envelopes per user per year. SignWell Business is $30/month billed yearly for 3 senders, and adds attachments, in-person signing, and branding.'
    ],
    pickA: '<p><b>DocuSign</b> fits businesses that want a widely recognized signing service, advanced features, and integrations, and send enough to justify per-user plans.</p>',
    pickB: '<p><b>SignWell</b> fits a solo sender or small team that wants unlimited documents at a flat price, or a few free documents a month.</p>',
    faqs: [
      ['Does SignWell have a free plan?', 'Yes. SignWell lists a free plan with 3 documents a month and 1 template.'],
      ['Which is cheaper for one sender?', 'At list prices, SignWell Light ($10/month billed yearly, unlimited documents) is close to DocuSign Personal ($11/month on its annual plan, 5 envelopes a month).'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  }),
  vsPage({
    slug: 'signnow-vs-zoho-sign', a: 'signnow', b: 'zoho',
    title: 'SignNow vs Zoho Sign (2026): Prices, Limits, Which to Pick',
    description: 'SignNow vs Zoho Sign compared on list price, free plan, users, and document limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'SignNow vs Zoho Sign',
    lede: 'SignNow charges per account with unlimited users. Zoho Sign charges per user, has a free plan, and fits well if you already use Zoho apps.',
    diffs: [
      'Free plan: Zoho Sign lists a free plan with 5 envelopes per month for one user. The SignNow plans listed here start with paid Business.',
      'Entry paid price: SignNow Business is $8/month billed annually ($20 month to month), with 100 invites per year and unlimited users. Zoho Sign Standard is $10/user/month billed annually ($12 monthly), with 25 envelopes per user per month.',
      'Unlimited envelopes: Zoho Sign Professional is $16/user/month billed annually ($20 monthly). SignNow’s Enterprise plan ($30/month billed annually) adds branding, SMS, and signer authentication.'
    ],
    pickA: '<p><b>SignNow</b> fits a team with several people who send, where unlimited users on one plan matters and about 100 invites a year is enough.</p>',
    pickB: '<p><b>Zoho Sign</b> fits one or a few senders, people who want a free plan, and businesses already using Zoho CRM or Zoho Workplace.</p>',
    faqs: [
      ['Does SignNow include unlimited users?', 'Yes. SignNow Business lists unlimited users, with 100 invites per year.'],
      ['Is Zoho Sign cheaper than SignNow?', 'It depends on users and volume. For one sender, Zoho Sign Standard is $10/user/month billed annually with 25 envelopes a month, and SignNow Business is $8/month billed annually with 100 invites a year.'],
      ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription.']
    ]
  })
]
