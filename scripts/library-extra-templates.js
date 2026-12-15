// Library-only blank templates (nanny, catering, NDA, roommate). Built into seo/assets/templates by scripts/build-library-extra.js.
const note = 'General template from easydigitalsignatures.com. Not legal advice. Rules vary by state and situation; have a qualified professional review it before use.'

export const EXTRA_TEMPLATES = [
  { file: 'nanny-work-agreement.pdf', note, title: 'Nanny Work Agreement', parts: [
    ['p', 'Family name(s): ______________________________________________________________'],
    ['p', 'Nanny / caregiver: ___________________________________________________________'],
    ['p', 'Start date: ____________________   Work address: ___________________________________'],
    ['h', 'Schedule and pay'],
    ['p', 'Days and hours: _________________________________________________________________'],
    ['p', 'Pay: $____________ per hour / week   Pay day: ____________________   Overtime: ____________'],
    ['h', 'Duties'],
    ['p', 'Children cared for: ______________________________________________________________'],
    ['p', 'Duties: _________________________________________________________________________'],
    ['p', '_________________________________________________________________________________'],
    ['h', 'Time off and ending the job'],
    ['p', 'Paid time off: ____________ days   Sick days: ____________   Paid holidays: ________________'],
    ['p', 'Notice to end the job: ____________ days.   Other terms: _______________________________'],
    ['sig', ['Parent / guardian', 'Nanny / caregiver']]
  ] },
  { file: 'catering-contract.pdf', note, title: 'Catering Contract', parts: [
    ['p', 'Caterer: ___________________________________   Client: ______________________________'],
    ['p', 'Event date: ______________   Venue: __________________________   Guests: ____________'],
    ['p', 'Service start: ______________   Service end: ______________   Contact phone: ______________'],
    ['h', 'Menu and service'],
    ['p', '_________________________________________________________________________________'],
    ['p', '_________________________________________________________________________________'],
    ['p', 'Staff, rentals, and items included: ________________________________________________'],
    ['h', 'Price and payment'],
    ['p', 'Price per guest: $____________   Estimated total: $____________   Deposit: $____________'],
    ['p', 'Final headcount due by: ______________   Balance due by: ______________________________'],
    ['h', 'Cancellation'],
    ['p', 'Cancellation and refund terms: ____________________________________________________'],
    ['sig', ['Client', 'Caterer']]
  ] },
  { file: 'mutual-nda.pdf', note, title: 'Mutual Non-Disclosure Agreement', parts: [
    ['p', 'Party A: ___________________________________   Party B: ______________________________'],
    ['p', 'Effective date: ____________________'],
    ['h', 'Purpose'],
    ['p', 'The parties want to share information to explore: ___________________________________'],
    ['h', 'Confidential information'],
    ['p', 'Confidential information means non-public business, technical, or financial information that one party shares with the other and marks as confidential, or that a reasonable person would treat as confidential.'],
    ['p', 'It does not include information that is public, already known to the receiving party, received from someone else without a duty of confidence, or developed independently.'],
    ['h', 'Obligations'],
    ['p', 'Each party will use the other party\'s confidential information only for the purpose above, protect it with reasonable care, and share it only with people who need to know and are bound to keep it confidential.'],
    ['p', 'Confidentiality lasts for ____________ years after the effective date. These duties do not stop a party from disclosing information when the law requires it, after notice to the other party if allowed.'],
    ['sig', ['Party A', 'Party B']]
  ] },
  { file: 'roommate-agreement.pdf', note, title: 'Roommate Agreement', parts: [
    ['p', 'Address: ________________________________________________________________________'],
    ['p', 'Roommates: _____________________________________________________________________'],
    ['p', 'Start date: ____________________   Lease end date (if any): __________________________'],
    ['h', 'Rent and bills'],
    ['p', 'Total rent: $____________   Each person\'s share: ____________________________________'],
    ['p', 'Utilities and internet split: ______________________   Paid by day ____________ of each month'],
    ['p', 'Security deposit: $____________   Deposit split: ______________________________________'],
    ['h', 'House rules'],
    ['p', 'Guests, quiet hours, cleaning, pets, and shared spaces: _______________________________'],
    ['p', '_________________________________________________________________________________'],
    ['h', 'Moving out'],
    ['p', 'Notice before moving out: ____________ days.   Other terms: ___________________________'],
    ['sig', ['Roommate', 'Roommate', 'Roommate']]
  ] },
  { file: 'personal-loan-agreement.pdf', note, title: 'Personal Loan Agreement', parts: [
    ['p', 'Lender: ___________________________________   Borrower: ______________________________'],
    ['p', 'Lender address: ____________________________   Borrower address: _______________________'],
    ['p', 'Date of loan: ____________________'],
    ['h', 'Loan amount and repayment'],
    ['p', 'Amount lent: $____________   Date received: __________________________________________'],
    ['p', 'Interest: ____________ % per year, or none   Total to repay: $____________'],
    ['p', 'Payment schedule: ________________________________________________________________'],
    ['p', 'Payment method: __________________________________________________________________'],
    ['h', 'Late payment and early repayment'],
    ['p', 'Late fee (if any): $____________   Grace period: ____________ days'],
    ['p', 'The borrower may repay early without penalty.   Other terms: __________________________'],
    ['sig', ['Lender', 'Borrower']]
  ] },
  { file: 'child-travel-consent.pdf', note, title: 'Child Travel Consent Letter', parts: [
    ['p', 'Child name: ___________________________________   Date of birth: _______________________'],
    ['p', 'Traveling with: ________________________________   Relationship to child: ________________'],
    ['p', 'Destination(s): __________________________________________________________________'],
    ['p', 'Departure date: ______________   Return date: ______________   Airline / carrier: __________'],
    ['h', 'Consent'],
    ['p', 'I am the parent or legal guardian of the child named above and give permission for the'],
    ['p', 'child to travel as described.'],
    ['h', 'Parent or guardian contact'],
    ['p', 'Name: ___________________________________   Phone: _________________________________'],
    ['p', 'Email: ___________________________________   Emergency contact: _______________________'],
    ['sig', ['Parent / guardian']]
  ] },
  { file: 'tutoring-agreement.pdf', note, title: 'Tutoring Agreement', parts: [
    ['p', 'Tutor: ___________________________________   Parent / student: _________________________'],
    ['p', 'Student name: ____________________________   Subject(s) / grade: _______________________'],
    ['p', 'Start date: ____________________   Location or online: _________________________________'],
    ['h', 'Sessions and fees'],
    ['p', 'Days and times: _________________________________________________________________'],
    ['p', 'Session length: ____________   Rate: $____________ per hour / session'],
    ['p', 'Payment due: ____________________________________________________________________'],
    ['h', 'Cancellations'],
    ['p', 'Notice needed to cancel or reschedule: ____________ hours.   Missed session policy: ______'],
    ['p', 'Other terms: ____________________________________________________________________'],
    ['sig', ['Tutor', 'Parent / student']]
  ] }
]
