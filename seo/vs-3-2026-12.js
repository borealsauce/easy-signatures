import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 3 (2026-12-14). SignNow and SignWell pricing pages re-read on 2026-12-14.
export const VS_PAGES_3 = [
  vsPage({
    slug: 'signnow-vs-signwell', a: 'signnow', b: 'signwell',
    title: 'SignNow vs SignWell (2026): Prices, Limits, Which to Pick',
    description: 'SignNow vs SignWell compared on list price, document limits, and which features each plan includes, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'SignNow vs SignWell',
    lede: 'Both are low-cost DocuSign alternatives. SignNow charges per account with unlimited users but caps invites per year; SignWell charges per sender with unlimited documents on paid plans.',
    diffs: ['Entry price: SignNow Business is $8/month billed annually ($20 month to month). SignWell Light is $10/month billed yearly.', 'Volume: SignNow plans list 100 invites per year, with more available to buy. SignWell Light and Business list unlimited documents; SignWell Free allows 3 documents a month.', 'Users: SignNow lists free unlimited users on every plan. SignWell Light includes 1 sender ($10/month per extra sender, billed yearly) and Business includes 3 senders.', 'Bulk send: SignNow puts it on Business Premium ($18/month billed annually). SignWell includes it on Light.', 'Request attachments and in-person signing: SignWell lists both on Business ($30/month billed yearly).'],
    pickA: '<p><b>SignNow</b> fits a team where many people send a modest number of documents, since users are free and the plan is priced per account.</p>',
    pickB: '<p><b>SignWell</b> fits a solo sender or small team that sends a lot, because paid plans have no document cap, and its free plan covers 3 documents a month.</p>',
    faqs: [['Which is cheaper, SignNow or SignWell?', 'At the entry level, SignNow Business ($8/month billed annually) lists a lower price than SignWell Light ($10/month billed yearly), but SignNow caps invites at 100 a year while SignWell Light lists unlimited documents.'], ['Does either have a free plan?', 'SignWell lists a free plan with 3 documents a month and 1 template.'], ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each, or 20¢ each in a 50-pack, with no subscription. Bulk send, signing order, reminders, attachments, and in-person signing are included on every document.']]
  }),
  vsPage({
    slug: 'docusign-vs-signnow', a: 'docusign', b: 'signnow',
    title: 'DocuSign vs SignNow (2026): Prices, Envelope Limits, Which to Pick',
    description: 'DocuSign vs SignNow compared on list price, envelope or invite limits, and users, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'DocuSign vs SignNow',
    lede: 'SignNow lists a much lower price than DocuSign and free unlimited users. DocuSign has the bigger name and more integrations.',
    diffs: ['Entry price: DocuSign Personal is $11/month on an annual plan. SignNow Business is $8/month billed annually ($20 month to month).', 'Volume: DocuSign Personal allows 5 envelopes a month; Standard allows about 100 envelopes per user per year. SignNow plans list 100 invites per year.', 'Users: DocuSign Standard is $30 per user per month (annual). SignNow lists free unlimited users on every plan.', 'Bulk send: SignNow lists it on Business Premium ($18/month billed annually).'],
    pickA: '<p><b>DocuSign</b> fits if your counterparties expect it, or you need its integrations and admin controls.</p>',
    pickB: '<p><b>SignNow</b> fits a team that wants many users on one low-priced plan and sends about 100 documents a year or fewer.</p>',
    faqs: [['Is SignNow cheaper than DocuSign?', 'At list price, yes: SignNow Business is $8/month billed annually with unlimited users, while DocuSign Personal is $11/month for one user with 5 envelopes a month.'], ['How many documents can I send on SignNow?', 'SignNow’s pricing page lists 100 invites per year on its plans, with more available to buy.'], ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or 20¢ each in a 50-pack, with no subscription and no cap.']]
  })
]
