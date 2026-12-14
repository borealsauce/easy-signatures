import { vsPage } from './vs-2026-12.js'

// Head-to-head batch 2 (2026-12-14). Only list prices and limits from COMPETITORS; DocuSign, Dropbox Sign, Adobe, PandaDoc, Jotform re-read Dec 14; Zoho read Nov 30.
export const VS_PAGES_2 = [
  vsPage({
    slug: 'dropbox-sign-vs-pandadoc', a: 'dropbox', b: 'pandadoc',
    title: 'Dropbox Sign vs PandaDoc (2026): Prices, Free Plan, Which to Pick',
    description: 'Dropbox Sign vs PandaDoc compared on list price, free plan, and per-seat cost, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'Dropbox Sign vs PandaDoc',
    lede: 'Dropbox Sign is a straightforward e-signature tool. PandaDoc adds proposals and quotes around e-signature, and has a small free plan.',
    diffs: ['Free plan: PandaDoc lists one with 5 documents a month. Dropbox Sign’s paid plans start at Essentials.', 'Entry paid price: Dropbox Sign Essentials is $10.05/month billed yearly ($15 month to month). PandaDoc Starter is $19/seat/month billed annually ($35 month to month).', 'Teams: Dropbox Sign Standard is $17.50/user/month billed yearly for 2 or more users; PandaDoc Business is $49/seat/month billed annually.', 'Focus: PandaDoc Business adds proposal and workflow features; Dropbox Sign focuses on sending and signing.'],
    pickA: '<p><b>Dropbox Sign</b> fits solo senders and small teams that mostly send finished documents and want a lower per-user price.</p>',
    pickB: '<p><b>PandaDoc</b> fits sales teams that build proposals and quotes in the same tool, or anyone whose volume fits its free plan.</p>',
    faqs: [['Which is cheaper, Dropbox Sign or PandaDoc?', 'At list price, Dropbox Sign Essentials ($10.05/month billed yearly) costs less than PandaDoc Starter ($19/seat/month billed annually). PandaDoc’s free plan covers 5 documents a month.'], ['Does either have a free plan?', 'PandaDoc lists a free plan with 5 documents a month.'], ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1, 10 for $5, or 50 for $10, with no subscription.']]
  }),
  vsPage({
    slug: 'adobe-sign-vs-dropbox-sign', a: 'adobe', b: 'dropbox',
    title: 'Adobe Acrobat Sign vs Dropbox Sign (2026): Prices and Which to Pick',
    description: 'Adobe Acrobat Sign vs Dropbox Sign compared on list price and what each plan includes, from each vendor’s pricing page. Plus a pay-per-document option.',
    h1: 'Adobe Acrobat Sign vs Dropbox Sign',
    lede: 'Adobe bundles e-signature requests into Acrobat, its PDF editor. Dropbox Sign is a dedicated e-signature tool. The right one depends on whether you also need a PDF editor.',
    diffs: ['Entry price: Acrobat Standard is US$14.99/month on an annual plan billed monthly. Dropbox Sign Essentials is $10.05/month billed yearly ($15 month to month).', 'What you get: Acrobat includes a full PDF editor along with sending documents for signature. Dropbox Sign is e-signature only.', 'Templates and bulk send: Adobe lists these on Acrobat Pro (US$19.99/month, annual).', 'Cancelling an Acrobat annual plan after 14 days carries a fee of up to half the remaining commitment, per Adobe’s pricing page.'],
    pickA: '<p><b>Adobe Acrobat</b> fits if you also edit and convert PDFs often, so signing comes along with a tool you’d pay for anyway.</p>',
    pickB: '<p><b>Dropbox Sign</b> fits if signing is the main job and you want the lower price, especially if you already use Dropbox.</p>',
    faqs: [['Which is cheaper?', 'For signing alone, Dropbox Sign Essentials is cheaper at list price. If you also need a PDF editor, Acrobat may be better value.'], ['Is there a cheaper way to sign occasional documents?', 'Yes. Easy Digital Signatures is free for your first document, then $1 or less each, with no subscription.']]
  }),
  vsPage({
    slug: 'docusign-vs-zoho-sign', a: 'docusign', b: 'zoho',
    title: 'DocuSign vs Zoho Sign (2026): Prices, Free Plan, Which to Pick',
    description: 'DocuSign vs Zoho Sign compared on list price, free plan, and envelope limits, from each vendor’s pricing page. Plus a pay-per-document option from $1.',
    h1: 'DocuSign vs Zoho Sign',
    lede: 'Zoho Sign costs less per user than DocuSign at list price and has a free plan. DocuSign has the bigger name and integration list.',
    diffs: ['Free plan: Zoho Sign lists one with 5 envelopes a month for a single user. DocuSign has no free sending plan.', 'Entry paid price: Zoho Sign Standard is $10/user/month billed annually ($12 month to month) with 25 envelopes per user per month. DocuSign Personal is $11/month on an annual plan with 5 envelopes a month.', 'Volume: Zoho Sign Professional is $16/user/month billed annually with unlimited envelopes; DocuSign Standard is $30/user/month (annual) with about 100 envelopes per user per year.', 'Both bill per user.'],
    pickA: '<p><b>DocuSign</b> fits if your counterparties expect it or you need its integrations and admin controls.</p>',
    pickB: '<p><b>Zoho Sign</b> fits if you already use Zoho apps, or want more envelopes per dollar and a free plan to start.</p>',
    faqs: [['Is Zoho Sign cheaper than DocuSign?', 'At list price, yes: Zoho Sign Standard is $10/user/month (billed annually) with 25 envelopes per month, while DocuSign Personal is $11/month with 5.'], ['Does Zoho Sign have a free plan?', 'Yes, 5 envelopes per month for a single user.'], ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1 each or less in packs, with no subscription.']]
  }),
  vsPage({
    slug: 'docusign-vs-jotform-sign', a: 'docusign', b: 'jotform',
    title: 'DocuSign vs Jotform Sign (2026): Prices, Free Plan, Which to Pick',
    description: 'DocuSign vs Jotform Sign compared on list price, free plan, and signed-document limits, from each vendor’s pricing page. Plus a pay-per-document option.',
    h1: 'DocuSign vs Jotform Sign',
    lede: 'Jotform Sign comes bundled with Jotform’s form builder, so it fits if you also collect data with forms. DocuSign is signing-first.',
    diffs: ['Free plan: Jotform’s Starter plan includes 10 signed documents a month, with Jotform branding. DocuSign has no free sending plan.', 'Entry paid price: Jotform Bronze is $34/month billed annually ($39 month to month) with 100 signed documents a month. DocuSign Personal is $11/month on an annual plan with 5 envelopes a month.', 'Bundled: Jotform plans include its form builder; DocuSign plans are e-signature only.', 'Jotform’s Bronze plan is a single user; DocuSign Standard and above price per user.'],
    pickA: '<p><b>DocuSign</b> fits if signing is the whole job and the people you work with already use it.</p>',
    pickB: '<p><b>Jotform Sign</b> fits if you also build forms and want signing on the same plan, or you only need 10 signed documents a month for free.</p>',
    faqs: [['Does Jotform Sign have a free plan?', 'Yes. The Starter plan includes 10 signed documents a month, and Jotform branding stays on.'], ['Which is cheaper for a few documents?', 'Jotform’s free plan covers 10 a month. DocuSign Personal is $11/month for 5 envelopes. For occasional use, paying per document can cost less than either subscription.'], ['What about paying per document?', 'Easy Digital Signatures is free for your first document, then $1, 10 for $5, or 50 for $10.']]
  })
]
