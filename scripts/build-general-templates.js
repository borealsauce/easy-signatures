// Generates general (non-real-estate) blank templates into seo/assets/templates (run: node scripts/build-general-templates.js).
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from './build-re-templates.js'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'seo', 'assets', 'templates')
const note = 'General template from easydigitalsignatures.com. Not legal advice. Rules vary by state and situation; have a qualified professional review it before use.'
const L = '_________________________________________________________________________________'

export const GEN_TEMPLATES = [
  { file: 'change-order-form.pdf', title: 'Change Order', note, parts: [
    ['p', 'Change order No. ______   Date: ______________'],
    ['p', 'Project / address: ______________________________________________________________'],
    ['p', 'Contractor: __________________________   Owner / client: __________________________'],
    ['p', 'Original contract dated: ______________   Original contract price: $____________'],
    ['h', 'Description of the change'], ['p', L], ['p', L], ['p', L],
    ['h', 'Price and schedule'],
    ['p', 'This change adds / deducts (circle one): $____________   New contract price: $____________'],
    ['p', 'Schedule change: ______ days added / removed.   New completion date: ______________'],
    ['p', 'All other terms of the original contract stay the same. Work on this change starts after both parties sign.'],
    ['sig', ['Owner / client', 'Contractor']]
  ] },
  { file: 'employee-handbook-acknowledgment.pdf', title: 'Employee Handbook Acknowledgment', note, parts: [
    ['p', 'Employee name: ______________________________   Employee ID (optional): ____________'],
    ['p', 'Company: ______________________________   Handbook version / date: ______________'],
    ['h', 'Acknowledgment'],
    ['p', 'I received a copy of the employee handbook named above, or access to it electronically, and I understand I am responsible for reading it and following its policies.'],
    ['p', 'I understand the company may change, add to, or remove policies, and will tell employees about changes. If I have questions, I will ask my manager or HR.'],
    ['p', 'I understand that this handbook is not a contract of employment and does not change the at-will nature of my employment, where that applies, unless a separate written agreement says otherwise.'],
    ['sig', ['Employee']]
  ] },
  { file: 'bill-of-sale.pdf', title: 'Bill of Sale', note: note + ' Many states require their own DMV form or a notarized signature for vehicles and boats; check before you use this.', parts: [
    ['p', 'Date of sale: ______________   Price: $____________   Payment method: ____________________'],
    ['p', 'Seller name and address: ______________________________________________________'],
    ['p', 'Buyer name and address: _______________________________________________________'],
    ['h', 'Item sold'],
    ['p', 'Description: _____________________________________________________________________'],
    ['p', 'For a vehicle: Year ______ Make ____________ Model ____________ VIN ____________________ Odometer ________'],
    ['p', 'Serial or ID number (other items): _______________________________________________'],
    ['h', 'Terms'],
    ['p', 'Seller confirms they own the item and have the right to sell it, free of liens except: ____________________. The item is sold as is, with no warranty unless written here: ________________________________'],
    ['sig', ['Seller', 'Buyer']]
  ] },
  { file: 'photo-release-form.pdf', title: 'Photo and Model Release', note, parts: [
    ['p', 'Photographer / business: __________________________   Shoot date: ______________'],
    ['p', 'Model name: ______________________________   Contact: ______________________________'],
    ['h', 'Permission'],
    ['p', 'I give the photographer permission to use photos and video of me from the shoot above for the uses checked below, without further payment unless written here: ____________________'],
    ['p', '[ ] Portfolio and website   [ ] Social media   [ ] Print and advertising   [ ] Other: ______________'],
    ['p', 'Limits (if any): __________________________________________________________________'],
    ['h', 'Minor model (under 18)'],
    ['p', 'Minor’s name: ______________________   Parent or legal guardian signs below for the minor.'],
    ['sig', ['Model or parent / guardian', 'Photographer']]
  ] },
  { file: 'simple-service-agreement.pdf', title: 'Simple Service Agreement', note, parts: [
    ['p', 'Provider: ______________________________   Client: ______________________________'],
    ['p', 'Start date: ______________   End date or "until complete": ______________'],
    ['h', '1. Services'], ['p', L], ['p', L],
    ['h', '2. Price and payment'],
    ['p', 'Fee: $____________ (fixed / hourly / per item).   Deposit: $____________   Payment due: ____________'],
    ['h', '3. Changes and cancellation'],
    ['p', 'Changes to the services or price must be in writing and signed by both parties. Either party may cancel with ______ days written notice; the client pays for work done up to cancellation.'],
    ['h', '4. Other terms'], ['p', L],
    ['sig', ['Client', 'Provider']]
  ] },
  { file: 'rental-application-acknowledgment.pdf', title: 'Rental Application Acknowledgment', note, parts: [
    ['p', 'Property address: ______________________________________________________________'],
    ['p', 'Applicant(s): ____________________________________   Date: ______________'],
    ['h', 'Acknowledgment'],
    ['p', 'I applied to rent the property above. I understand that submitting an application does not guarantee approval or hold the unit unless the landlord confirms in writing.'],
    ['p', 'I confirm the information in my application is true and complete. I authorize the landlord or manager to verify it, including employment, rental history, and credit, as permitted by law.'],
    ['p', 'Application fee paid: $____________   Screening fee, if any: $____________   Refundable? ____________'],
    ['p', 'Fees and screening rules vary by state; the landlord will give required notices separately.'],
    ['sig', ['Applicant', 'Applicant', 'Landlord / manager']]
  ] },
  { file: 'independent-contractor-agreement-shell.pdf', title: 'Independent Contractor Agreement (Shell)', note, parts: [
    ['p', 'Client: ______________________________   Contractor: ______________________________'],
    ['p', 'Start date: ______________   End date or "until complete": ______________'],
    ['h', '1. Work'], ['p', L], ['p', L],
    ['h', '2. Payment'],
    ['p', 'Rate: $____________ (fixed / hourly).   Invoices due within ______ days of receipt.'],
    ['h', '3. Independent contractor'],
    ['p', 'Contractor controls how and when the work is done, uses their own tools, and is responsible for their own taxes and insurance. Contractor is not an employee. Whether a worker is a contractor depends on the facts and your state’s rules.'],
    ['h', '4. Ownership and confidentiality'],
    ['p', 'Ownership of the finished work: ______________________________________________'],
    ['p', 'Contractor will keep the client’s non-public information confidential.'],
    ['sig', ['Client', 'Contractor']]
  ] },
  { file: 'invoice-approval-form.pdf', title: 'Invoice Approval', note, parts: [
    ['p', 'Invoice No.: ______________   Invoice date: ______________   Amount: $____________'],
    ['p', 'Vendor / contractor: ______________________________   Project: ______________________________'],
    ['h', 'Approval'],
    ['p', 'Work described on the invoice is complete and accepted:   [ ] Yes, in full   [ ] Yes, with adjustments below   [ ] No'],
    ['p', 'Approved amount: $____________   Adjustments or notes: ______________________________'],
    ['p', L],
    ['p', 'Approved for payment on or before: ______________'],
    ['sig', ['Approver', 'Vendor / contractor']]
  ] },
  { file: 'home-inspection-agreement-shell.pdf', title: 'Home Inspection Agreement (Shell)', note, parts: [
    ['p', 'Inspector / company: __________________________   License #: ____________'],
    ['p', 'Client: ______________________________   Property address: ______________________________'],
    ['p', 'Inspection date: ______________   Fee: $____________   Payable: ______________'],
    ['h', 'Scope'],
    ['p', 'The inspection is a visual review of the readily accessible areas of the property and its main systems on the inspection date. It does not include hidden or inaccessible areas, and is not a warranty or guarantee.'],
    ['p', 'Additional services requested (radon, pests, sewer, other): ______________________________'],
    ['h', 'Report and limits'],
    ['p', 'The written report will be delivered within ______ days. Liability limits and dispute terms: ______________________________'],
    ['p', 'Many states set inspector licensing, report standards, and limits on liability clauses; check yours before use.'],
    ['sig', ['Client', 'Inspector']]
  ] }
]
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const t of GEN_TEMPLATES) writeFileSync(join(out, t.file), await build(t))
  console.log('wrote', GEN_TEMPLATES.length, 'templates')
}
