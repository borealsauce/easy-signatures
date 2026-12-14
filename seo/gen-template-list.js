// Metadata for general templates built by scripts/build-general-templates.js.
export const GEN_TEMPLATE_LIST = [
  { file: 'change-order-form.pdf', title: 'Change order', blurb: 'Describe a change, its price, and schedule impact; owner and contractor sign.' },
  { file: 'employee-handbook-acknowledgment.pdf', title: 'Employee handbook acknowledgment', blurb: 'New hire confirms they received the handbook and will follow it.' },
  { file: 'bill-of-sale.pdf', title: 'Bill of sale', blurb: 'Buyer, seller, item or vehicle details, price, and as-is terms.' },
  { file: 'photo-release-form.pdf', title: 'Photo and model release', blurb: 'Permission to use photos, with checkboxes for uses and a minor section.' },
  { file: 'simple-service-agreement.pdf', title: 'Simple service agreement', blurb: 'Services, price, payment, and cancellation for small jobs.' },
  { file: 'rental-application-acknowledgment.pdf', title: 'Rental application acknowledgment', blurb: 'Applicant confirms the application is true and authorizes verification.' },
  { file: 'independent-contractor-agreement-shell.pdf', title: 'Independent contractor agreement shell', blurb: 'Work, payment, independent status, and ownership for a contractor.' },
  { file: 'invoice-approval-form.pdf', title: 'Invoice approval', blurb: 'Approver accepts the work and approves an invoice for payment.' },
  { file: 'home-inspection-agreement-shell.pdf', title: 'Home inspection agreement shell', blurb: 'Scope, fee, report timing, and limits for a home inspection.' }
]
export const tplLink = f => { const t = GEN_TEMPLATE_LIST.find(x => x.file === f); return '<a href="/templates/' + t.file + '" download data-cta="gen-template">' + t.title + ' template (PDF)</a>' }
