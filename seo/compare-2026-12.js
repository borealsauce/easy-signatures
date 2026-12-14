import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, HOW_IT_WORKS, FEATURES } from './shared-blocks.js'

// Fourth batch (2026-12-14): SignWell, DocuSeal, BoldSign, Yousign, Signeasy.
// Every competitor fact below was read on the vendor's own public pricing page on CHECKED_4. Re-check before editing.
const CHECKED_4 = 'December 14, 2026'
const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const wide = inner => `<section class="card">${inner}</section>`
const ext = (href, text) => `<a href="${href}" rel="nofollow noopener" target="_blank">${text}</a>`
const table = (head, rows, us = 0) => `<div class="tbl-wrap"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr${i < us ? ' class="us"' : ''}>${r.map((c, j) => `<td>${i < us && j === 0 ? `<b>${c}</b>` : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const TOOL_LINK = '<a href="/sign-pdf-online">free PDF signer</a>'
const US = ['Easy Digital Signatures', 'First document free, then $1 each, 10 for $5, or 50 for $10', 'No subscription, no monthly cap, credits don’t reset each month']
const SIGNER_FAQ = ['Do my signers need an account?', 'No. Each signer gets a secure link by email and signs in any browser on a phone, tablet, or computer.']
const PRICE_FAQ = ['What’s the cheapest way to send a few documents for signature?', 'If you send only now and then, paying per document avoids a monthly or yearly plan. With Easy Digital Signatures the first document is free, then $1 each, 10 for $5, or 50 for $10.']

function comparePage({ key, name, url, path, title, description, h1, lede, rows, glance, better, cost, faqs, related }) {
  return {
    path, title, description,
    eyebrow: name + ' alternative', crumb: name + ' alternative',
    h1, lede, jsonld: [APP_LD],
    body: [
      card(`<h2>${name} at a glance</h2>${checklist(glance)}<p class="src">Source: ${ext(url, name + ' pricing')}, read ${CHECKED_4}. Prices and limits change often, so check the vendor’s page before you decide. Trademarks belong to their owners; we’re not affiliated with them.</p>`),
      wide(`<h2>Plans side by side</h2>${table(['Service / plan', 'Price', 'Sending limit'], [US, ...rows], 1)}`),
      cost ? wide(`<h2>What a year of light use costs</h2><p>Annual cost at small volumes, using only listed prices.</p>${table(['Documents per year', name, 'Easy Digital Signatures'], cost)}`) : '',
      card(`<h2>When ${name} is the better fit</h2>${checklist(better)}<h3>When Easy Digital Signatures fits better</h3>${checklist(['You send a few documents a month, or in bursts, and don’t want a subscription.', 'You want each signer to finish in the browser with no account, and get a sealed PDF plus an audit certificate.', 'You just need to sign something yourself: our ' + TOOL_LINK + ' is free, needs no account, and never uploads your file.'])}`),
      card(`<h2>What you get with us</h2>${FEATURES}<h3>How it works</h3>${HOW_IT_WORKS}`),
      card(`<h2>Our pricing</h2>${PRICING_BLOCK}<p>Compare more: ${related.map(([h, t]) => `<a href="${h}">${t}</a>`).join(', ')}.</p>`)
    ].filter(Boolean).join('\n'),
    faqs: [...faqs, PRICE_FAQ, SIGNER_FAQ]
  }
}

const REL = [['/best-free-e-signature-software', 'best free e-signature software'], ['/docusign-alternative', 'DocuSign alternative'], ['/free-docusign-alternative', 'free DocuSign alternatives']]

export const COMPARE_PAGES_4 = [
  comparePage({
    name: 'SignWell', url: 'https://www.signwell.com/pricing/', path: '/signwell-alternative',
    title: 'SignWell Alternative: Pay Per Document Instead of a Plan',
    description: 'SignWell’s free plan allows 3 documents a month; paid plans start at $10/month billed yearly. Compare a pay-per-document option: first free, then $1.',
    h1: 'A SignWell alternative when you don’t want another subscription',
    lede: 'SignWell is a clean, popular e-signature tool with a small free plan. If you outgrow 3 documents in a busy month but don’t send every month, paying per document can cost less.',
    glance: ['Free plan: 3 documents a month, 1 sender, 1 template.', 'Light: $10/month billed yearly, unlimited documents, 5 templates per sender, bulk send.', 'Business: $30/month billed yearly, 3 senders included, unlimited templates, in-person signing.', 'Extra senders: $10/month (Light) or $12/month (Business), billed yearly.'],
    rows: [['SignWell Free', '$0', '3 documents a month'], ['SignWell Light', '$10/month billed yearly', 'Unlimited documents, 1 sender'], ['SignWell Business', '$30/month billed yearly', 'Unlimited documents, 3 senders']],
    cost: [['3 in one busy month', '$120 on Light for the year, or wait for next month on Free', '$1 (first free + 2 × $1)'], ['11', '$120 (Light, yearly)', '$5 (first free + a 10-pack)'], ['51', '$120 (Light, yearly)', '$10 (first free + a 50-pack)']],
    better: ['You send more than about 50 documents a month every month.', 'You want its integrations, API, or team features on one plan.', 'You need in-person signing and redirect-on-completion bundled with a team plan.'],
    faqs: [['Is SignWell free?', 'SignWell’s pricing page lists a free plan with 3 documents a month and 1 template (checked December 14, 2026).'], ['How much is SignWell Light?', 'Light was listed at $10 per month billed yearly, with unlimited documents for one sender.']],
    related: [['/dropbox-sign-alternative', 'Dropbox Sign alternative'], ...REL]
  }),
  comparePage({
    name: 'DocuSeal', url: 'https://www.docuseal.com/pricing', path: '/docuseal-alternative',
    title: 'DocuSeal Alternative: Hosted E-Signatures From $1, No Setup',
    description: 'DocuSeal’s free cloud plan sends 10 signature request emails a month; Pro is $20/user/month. Compare hosted pay-per-document e-sign: first free, then $1.',
    h1: 'A DocuSeal alternative with nothing to host',
    lede: 'DocuSeal is open source and great if you want to run your own server. If you’d rather not, and you send a handful of documents, a hosted pay-per-document service is simpler.',
    glance: ['Open source edition you can self-host.', 'Cloud Free: $0, 10 signature request emails a month.', 'Cloud Pro: $20 per user per month, or $200 a year, with unlimited request emails, user roles and teams.', 'API and embedded signing: $0.20 per completed document on Pro.'],
    rows: [['DocuSeal Free (cloud)', '$0', '10 request emails a month'], ['DocuSeal Pro (cloud)', '$20/user/month or $200/year', 'Unlimited request emails']],
    cost: [['11', '$200 (Pro, yearly) if you go past the free 10 emails in a month', '$5 (first free + a 10-pack)'], ['51', '$200 (Pro, yearly)', '$10 (first free + a 50-pack)']],
    better: ['You want to self-host and keep every file on your own servers.', 'You’re a developer embedding signing into your own app.', 'You send more than 10 requests a month, every month, and want a flat price.'],
    faqs: [['Is DocuSeal free?', 'DocuSeal has an open source edition you can host yourself, and its cloud Free plan included 10 signature request emails a month when we checked on December 14, 2026.'], ['How much is DocuSeal Pro?', 'Its pricing page listed Pro at $20 per user per month, or $200 a year.']],
    related: [['/signwell-alternative', 'SignWell alternative'], ...REL]
  }),
  comparePage({
    name: 'BoldSign', url: 'https://boldsign.com/electronic-signature-pricing/', path: '/boldsign-alternative',
    title: 'BoldSign Alternative: E-Signatures Without a Per-User Plan',
    description: 'BoldSign’s free plan limits personal-email signups to 5 envelopes a month until business details are verified. Compare pay-per-document e-sign from $1.',
    h1: 'A BoldSign alternative for individuals and occasional senders',
    lede: 'BoldSign has a generous free plan for verified businesses. If you sign up with a personal email, or you just send now and then, pay-per-document may be simpler.',
    glance: ['Essential (free): 25 envelopes a month, no additional users. Personal-email signups are limited to 5 envelopes a month until business details are verified.', 'Growth: $5 per user per month billed yearly ($15 on monthly billing), 50 envelopes per user per month.', 'Business: $15 per user per month billed yearly, unlimited envelopes.', 'Premium: $99 per month billed yearly for unlimited users, 250 envelopes a month, then $0.50 per extra envelope.', 'Add-ons such as SMS delivery ($0.20 per SMS) and ID verification ($2) cost extra.'],
    rows: [['BoldSign Essential', '$0', '25 envelopes a month (5 for personal-email signups until verified)'], ['BoldSign Growth', '$5/user/month billed yearly', '50 envelopes per user per month'], ['BoldSign Business', '$15/user/month billed yearly', 'Unlimited envelopes']],
    cost: null,
    better: ['You’re a verified business sending up to 25 envelopes a month: the free plan covers that.', 'You need SMS or WhatsApp delivery, KBA, or ID verification add-ons.', 'You want unlimited envelopes for a team on one plan.'],
    faqs: [['Is BoldSign free?', 'BoldSign’s Essential plan was $0 with 25 envelopes a month when we checked on December 14, 2026, but signups with a personal email were limited to 5 envelopes a month until business details were verified.'], ['Is an envelope the same as a document?', 'On BoldSign one envelope can include several documents, signers, and fields. With us, each send is one credit, and a send can have several signers.']],
    related: [['/docuseal-alternative', 'DocuSeal alternative'], ...REL]
  }),
  comparePage({
    name: 'Yousign', url: 'https://yousign.com/pricing', path: '/yousign-alternative',
    title: 'Yousign Alternative: Pay Per Document, No Monthly Request Cap',
    description: 'Yousign’s free plan allows 2 signature requests a month; One is €108/year for 10 a month. Compare pay-per-document e-sign: first free, then $1.',
    h1: 'A Yousign alternative without a monthly request cap',
    lede: 'Yousign is a European e-signature service with plans capped by signature requests per month. If your volume is uneven, credits that don’t reset every month can be a better fit.',
    glance: ['Free: 2 signature requests a month, 1 user, unlimited self-signature.', 'One: €108 a year on yearly billing (excl. VAT), 10 signature requests a month, 1 user.', 'Plus: €276 per user per year on yearly billing, with advanced electronic signatures and verification features.', 'Pro: €456 per user per year on yearly billing, adds document collection and SSO.'],
    rows: [['Yousign Free', '€0', '2 signature requests a month'], ['Yousign One', '€108/year (yearly billing, excl. VAT)', '10 signature requests a month'], ['Yousign Plus', '€276/user/year (yearly billing, excl. VAT)', 'See Yousign’s page']],
    cost: [['3 in one month', 'Free covers 2; the third needs a paid plan', '$1 (first free + 2 × $1)'], ['11', '€108 (One, yearly)', '$5 (first free + a 10-pack)'], ['51', 'At least €108 (One, yearly), if no month goes over 10', '$10 (first free + a 50-pack)']],
    better: ['You need EU advanced or qualified electronic signatures (AES/QES).', 'You want identity, company, or bank-account verification built in.', 'Your team works mainly in Europe and wants EU-based support and invoicing in euros.'],
    faqs: [['Is Yousign free?', 'Yousign’s pricing page listed a Free plan with 2 signature requests a month and unlimited self-signature when we checked on December 14, 2026.'], ['Does Easy Digital Signatures offer qualified (QES) signatures?', 'No. We provide simple electronic signatures with an audit certificate, which suit most everyday US business documents. If you need QES under eIDAS, use a qualified provider.']],
    related: [['/boldsign-alternative', 'BoldSign alternative'], ...REL]
  }),
  comparePage({
    name: 'Signeasy', url: 'https://signeasy.com/pricing', path: '/signeasy-alternative',
    title: 'Signeasy Alternative: No Trial Clock, First Document Free',
    description: 'Signeasy has a 14-day trial; Personal is $7/month billed yearly for 5 envelopes a month. Compare pay-per-document e-sign: first free, then $1 or less.',
    h1: 'A Signeasy alternative without a trial clock',
    lede: 'Signeasy starts with a 14-day trial and then a paid plan. If you only need a few signatures, you can skip the trial and pay per document.',
    glance: ['No free plan: a 14-day free trial, then a paid plan.', 'Personal: $7/month billed yearly ($10 on monthly billing), 1 seat, 5 envelopes a month.', 'Business: $14 per seat per month billed yearly ($20 monthly), unlimited envelopes.', 'Business Pro: $18 per seat per month billed yearly ($30 monthly), adds approval workflows.'],
    rows: [['Signeasy Personal', '$7/month billed yearly, or $10 monthly', '5 envelopes a month, 1 seat'], ['Signeasy Business', '$14/seat/month billed yearly, or $20 monthly', 'Unlimited envelopes'], ['Signeasy Business Pro', '$18/seat/month billed yearly, or $30 monthly', 'Unlimited envelopes']],
    cost: [['1', '$84 (Personal, yearly), or $10 for one month', 'Free (your first document)'], ['11', '$84 (Personal, yearly)', '$5 (first free + a 10-pack)'], ['51', '$168 (Business, yearly) if any month goes over 5', '$10 (first free + a 50-pack)']],
    better: ['You want native iPhone, iPad, and Android apps for signing on the go.', 'You need approval workflows or life-sciences (21 CFR Part 11) features.', 'You send many documents every month as a team.'],
    faqs: [['Is Signeasy free?', 'Signeasy’s pricing page described a 14-day free trial, after which you choose a paid plan (checked December 14, 2026).'], ['How much is Signeasy per month?', 'Personal was listed at $7/month billed yearly or $10 billed monthly, with 5 envelopes a month.']],
    related: [['/signnow-alternative', 'SignNow alternative'], ...REL]
  })
]
