import { APP_LD, checklist } from './layout.js'
import { PRICING_BLOCK, competitorTable, LEGAL_NOTE } from './shared-blocks.js'

// Head-to-head pages (2026-12-14). Only list prices and limits from COMPETITORS (read on vendor pricing pages).
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const wide = inner => '<section class="card">' + inner + '</section>'

export function vsPage({ slug, a, b, title, description, h1, lede, diffs, pickA, pickB, faqs }) {
  return {
    path: '/' + slug, title, description, h1, lede, eyebrow: 'Compare', crumb: h1,
    breadcrumbs: [['Home', '/'], ['Compare', '/compare'], [h1, '/' + slug]],
    jsonld: [APP_LD],
    body: [
      wide('<h2>Prices side by side</h2>' + competitorTable([a, b])),
      card('<h2>Key differences</h2>' + checklist(diffs)),
      card('<h2>Which should you pick?</h2>' + pickA + pickB + '<p><b>Sending only a few documents a month?</b> Neither plan may be worth it. Easy Digital Signatures charges per document: first one free, then $1, or 20¢ each in a 50-pack, with signature fields, reminders, signing order, and an audit certificate. Run your numbers in the <a href="/esignature-cost-calculator">cost calculator</a>.</p>'),
      card('<h2>Our pricing</h2>' + PRICING_BLOCK + '<p>See every tool we’ve compared on the <a href="/compare">comparison page</a>.</p>'),
      card(LEGAL_NOTE)
    ].join('\n'),
    faqs
  }
}

export const VS_PAGES = [
  vsPage({
    slug: 'docusign-vs-dropbox-sign', a: 'docusign', b: 'dropbox',
    title: 'DocuSign vs Dropbox Sign (2026): Prices, Limits, Which to Pick',
    description: 'DocuSign vs Dropbox Sign compared on list price, envelope limits, and team pricing, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'DocuSign vs Dropbox Sign',
    lede: 'Both are mature e-signature tools. The biggest differences are price per user and how many documents each plan lets you send.',
    diffs: ['Entry price: DocuSign Personal is $11/month on an annual plan; Dropbox Sign Essentials is $10.05/month billed yearly ($15 month to month).', 'Volume: DocuSign Personal caps you at 5 envelopes a month, and Standard at about 100 envelopes per user per year. Dropbox Sign doesn’t list an envelope cap on Essentials.', 'Teams: DocuSign Standard is $30/user/month (annual); Dropbox Sign Standard is $17.50/user/month billed yearly, for 2 or more users.', 'Both bill per user, so costs grow with each person who sends.'],
    pickA: '<p><b>DocuSign</b> fits if your clients, brokerage, or company already expect it, or you need its larger ecosystem of integrations and admin controls.</p>',
    pickB: '<p><b>Dropbox Sign</b> fits a solo sender or small team that sends often and wants a lower per-user price, especially if you already use Dropbox.</p>',
    faqs: [['Is Dropbox Sign cheaper than DocuSign?', 'At list prices, yes for most solo senders and teams: Dropbox Sign Essentials is $10.05/month billed yearly with no listed envelope cap, while DocuSign Personal is $11/month with 5 envelopes a month.'], ['Is HelloSign the same as Dropbox Sign?', 'Yes. HelloSign was renamed Dropbox Sign after Dropbox acquired it.'], ['What if I only send a few documents a month?', 'A pay-per-document service usually costs less. Easy Digital Signatures is free for your first document, then $1 each or less in packs.']]
  }),
  vsPage({
    slug: 'docusign-vs-adobe-sign', a: 'docusign', b: 'adobe',
    title: 'DocuSign vs Adobe Acrobat Sign (2026): Prices and Which to Pick',
    description: 'DocuSign vs Adobe Acrobat Sign compared on list price and what each plan includes, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'DocuSign vs Adobe Acrobat Sign',
    lede: 'DocuSign sells e-signatures on their own. Adobe bundles e-signature requests into Acrobat, its PDF editor. That shapes which one is better value for you.',
    diffs: ['Entry price: DocuSign Personal is $11/month on an annual plan (5 envelopes a month). Acrobat Standard is US$14.99/month on an annual plan billed monthly.', 'What you get: Acrobat plans include a full PDF editor (edit, convert, combine) along with sending documents for signature. DocuSign plans are e-signature only.', 'Templates and bulk send: Adobe lists these on Acrobat Pro (US$19.99/month, annual). DocuSign lists templates on its plans and bulk send on Business Pro ($45/user/month, annual).', 'Cancelling Acrobat’s annual plan after 14 days carries a fee of up to half the remaining commitment, per Adobe’s pricing page.'],
    pickA: '<p><b>DocuSign</b> fits if signing is the main job and the people you work with already use it.</p>',
    pickB: '<p><b>Adobe Acrobat</b> fits if you also edit and convert PDFs every week, so the e-signature feature rides along with a tool you’d pay for anyway.</p>',
    faqs: [['Is Adobe Sign included with Acrobat?', 'Acrobat Standard and Pro include requesting e-signatures, according to Adobe’s pricing page. Larger business plans are sold separately.'], ['Which is cheaper?', 'For e-signatures alone, DocuSign Personal is cheaper at list price but limited to 5 envelopes a month. If you need a PDF editor too, Acrobat may be better value.'], ['Is there a cheaper option for occasional use?', 'Yes. Easy Digital Signatures charges per document: first free, then $1 or less, with no subscription.']]
  }),
  vsPage({
    slug: 'docusign-vs-pandadoc', a: 'docusign', b: 'pandadoc',
    title: 'DocuSign vs PandaDoc (2026): Prices, Free Plan, Which to Pick',
    description: 'DocuSign vs PandaDoc compared on list price, free plan, and per-seat pricing, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'DocuSign vs PandaDoc',
    lede: 'DocuSign is built around signing documents you already have. PandaDoc is built around creating proposals and quotes, with e-signature included.',
    diffs: ['Free plan: PandaDoc has one with 5 documents a month. DocuSign doesn’t have a free sending plan.', 'Entry paid price: DocuSign Personal is $11/month on an annual plan (5 envelopes a month). PandaDoc Starter is $19/seat/month billed annually ($35 month to month) with unlimited e-signatures.', 'Focus: PandaDoc’s Business plan ($49/seat/month, annual) adds proposal and workflow features; DocuSign focuses on signing and agreement workflows.', 'Both price per user or seat.'],
    pickA: '<p><b>DocuSign</b> fits if you send finished contracts and forms and want the name your counterparties recognize.</p>',
    pickB: '<p><b>PandaDoc</b> fits sales teams that build proposals and quotes from templates and want signing in the same tool. Its free plan covers very light use.</p>',
    faqs: [['Does PandaDoc have a free plan?', 'Yes. PandaDoc lists a free plan with 5 documents a month.'], ['Which is cheaper for one person?', 'At list price, DocuSign Personal ($11/month, annual) costs less than PandaDoc Starter ($19/seat/month, annual), but it caps you at 5 envelopes a month. PandaDoc’s free plan also covers 5 documents a month.'], ['What about paying per document?', 'Easy Digital Signatures charges per document with no subscription: first free, then $1, 10 for $5, or 50 for $10.']]
  })
]
