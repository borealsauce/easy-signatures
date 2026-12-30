import { tplLink } from './gen-template-list.js'

// Round S: add a free-template card to existing pages that did not have one.
const MAP = {
  '/rental-application-e-signature': ['rental-application-acknowledgment.pdf', 'Applicants can confirm their application is true and authorize verification on the same signed page.'],
  '/invoice-e-signature': ['invoice-approval-form.pdf', 'Use it when a client or manager has to approve an invoice before it is paid.'],
  '/contractor-agreement-e-signature': ['independent-contractor-agreement-shell.pdf', 'A starting point only. Classification rules vary, so have it reviewed.'],
  '/consulting-agreement-e-signature': ['independent-contractor-agreement-shell.pdf', 'A starting point only. Have it reviewed for your situation.'],
  '/e-signature-for-property-managers': ['rental-application-acknowledgment.pdf', 'Applicants confirm the application is true and authorize verification.'],
  '/contractors': ['change-order-form.pdf', 'Use it when the price or scope changes and both sides need to sign.'],
  '/hr-onboarding': ['employee-handbook-acknowledgment.pdf', 'A new hire confirms they received the handbook.'],
  '/e-signature-for-insurance-agents': ['simple-service-agreement.pdf', 'A starting point for an agency service agreement. Carrier forms still control applications.']
}
export function attachTemplateCards(pages) {
  for (const p of pages) {
    const m = MAP[p.path]
    if (m && !p.body.includes('/templates/' + m[0])) {
      p.body += '\n<section class="card"><div class="prose"><h2>Free template</h2><p>' + tplLink(m[0]) + '. ' + m[1] + ' Download it, fill in the blanks, then upload it here and place signature fields.</p></div></section>'
    }
  }
}
