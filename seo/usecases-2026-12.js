import { useCase } from './pages.js'
import { checklist } from './layout.js'
import { tplLink } from './gen-template-list.js'

// Round G use-case pages (2026-12-14), each with a free blank template.
const card = inner => '<section class="card"><div class="prose">' + inner + '</div></section>'
const tplCard = (f, extra) => card('<h2>Free template</h2><p>' + tplLink(f) + '. Download it, fill in the blanks, then upload it here and place signature fields, or print it.</p>' + (extra || ''))

export const USECASE_PAGES_6 = [
  useCase({
    slug: 'change-order-e-signature', crumb: 'Change orders',
    title: 'Change Order E-Signature: Get Change Orders Signed Same Day',
    description: 'Send change orders for e-signature so extra work is approved before you start. Free change order template. First document free, then $1 or less.',
    h1: 'Get change orders signed before the work starts',
    lede: 'A client says “go ahead” on site; a signed change order is what gets you paid. Send it from your phone and have it back before you leave the driveway.',
    docs: ['Change orders for added or removed work', 'Price and schedule adjustments', 'Material or finish substitutions', 'Estimate and bid approvals', 'Final walkthrough and completion sign-offs', 'Lien waivers you’re allowed to use'],
    why: '<p>Unsigned change orders are one of the most common reasons contractors don’t get paid for extra work. A written, signed change with a price and schedule impact settles it before the work is done.</p><p>Save your change order as a template with the price and description fields in place. Each one costs a credit, not a monthly seat: about 20¢ in a 50-pack.</p>',
    extra: tplCard('change-order-form.pdf', checklist(['Number each change order and reference the original contract date.', 'State the price change and the new contract total.', 'State the schedule change in days.', 'Get both signatures before starting the changed work.'])),
    caution: '<p>Change orders can generally be signed electronically under the ESIGN Act and state UETA laws. Some states have specific rules for home improvement contracts and changes to them, and statutory lien waiver forms in some states must follow exact wording.</p>',
    faqs: [['Can a homeowner sign a change order on their phone?', 'Yes. They get a link by email and sign in the browser, no app.'], ['Is the change order template free?', 'Yes. Download the PDF with no account.']]
  }),
  useCase({
    slug: 'employee-handbook-acknowledgment', crumb: 'Handbook acknowledgments',
    title: 'Employee Handbook Acknowledgment: Free Form and E-Signature',
    description: 'Collect signed employee handbook acknowledgments from every employee. Free acknowledgment form PDF, bulk send to a CSV list, from 20¢ per signature.',
    h1: 'Employee handbook acknowledgments, signed online',
    lede: 'Send the acknowledgment with your handbook, get a timestamped signature from every employee, and keep the record with the audit certificate.',
    docs: ['Handbook receipt acknowledgments', 'Updated policy acknowledgments', 'Remote work and equipment policies', 'Confidentiality and code-of-conduct acknowledgments', 'Safety training sign-offs', 'PTO and timekeeping policy acknowledgments'],
    why: '<p>When the handbook changes, everyone has to sign again. Make a one-signer template from the acknowledgment and use <a href="/bulk-send-documents-for-signature">bulk send</a> with a CSV of names and emails: each employee gets their own copy, and you see who hasn’t signed.</p><p>Each completed acknowledgment includes a certificate page with the employee’s email, timestamps, and a fingerprint of the file, which is useful if the acknowledgment is ever questioned.</p>',
    extra: tplCard('employee-handbook-acknowledgment.pdf'),
    caution: '<p>Electronic acknowledgments are generally valid under the ESIGN Act and state UETA laws. Some states have specific rules about which employment notices must be provided and how, and at-will language depends on your state and any employment agreements. Have counsel review your handbook and acknowledgment.</p>',
    faqs: [['Can I send the acknowledgment to all employees at once?', 'Yes. With a one-signer template, bulk send emails each employee their own copy. Each copy uses one credit.'], ['Do employees need an account?', 'No. They sign from a link in any browser.']]
  }),
  useCase({
    slug: 'bill-of-sale-e-signature', crumb: 'Bill of sale',
    title: 'Bill of Sale E-Signature: Free Template, Sign Online',
    description: 'Sign a bill of sale online with the buyer, even if you’re not in the same place. Free bill of sale template for vehicles and items. First document free.',
    h1: 'Sign a bill of sale online',
    lede: 'Selling a car, boat, trailer, or equipment? Fill in a bill of sale and have the buyer sign from their phone. Check your state’s DMV rules first.',
    docs: ['Vehicle bills of sale', 'Boat and trailer bills of sale', 'Equipment and tool sales', 'Furniture and personal property sales', 'Business asset sales', 'Livestock or animal sales'],
    why: '<p>Private sales often happen between people who meet once. A signed bill of sale records the price, the item, the date, and the as-is terms. With e-signature, the buyer can sign before pickup and both of you get the same signed PDF.</p>',
    extra: tplCard('bill-of-sale.pdf'),
    caution: '<p>Many state DMVs require their own bill of sale or title transfer form, and some require a notarized signature for vehicles or boats; an e-signature may not be accepted for those. The title itself is usually signed on the paper title or through the state’s own electronic system. Use this for private records and for items where your state accepts it.</p>',
    faqs: [['Is an e-signed bill of sale valid?', 'For most private sales, an electronic signature is valid under the ESIGN Act and state UETA laws. Your DMV may still require its own form or a notary for registration.'], ['Does the buyer need an account?', 'No. They sign from a link.']]
  })
]
