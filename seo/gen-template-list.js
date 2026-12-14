// Metadata for general templates built by scripts/build-general-templates.js.
export const GEN_TEMPLATE_LIST = [
  { file: 'change-order-form.pdf', title: 'Change order', blurb: 'Describe a change, its price, and schedule impact; owner and contractor sign.' },
  { file: 'employee-handbook-acknowledgment.pdf', title: 'Employee handbook acknowledgment', blurb: 'New hire confirms they received the handbook and will follow it.' },
  { file: 'bill-of-sale.pdf', title: 'Bill of sale', blurb: 'Buyer, seller, item or vehicle details, price, and as-is terms.' },
  { file: 'photo-release-form.pdf', title: 'Photo and model release', blurb: 'Permission to use photos, with checkboxes for uses and a minor section.' },
  { file: 'simple-service-agreement.pdf', title: 'Simple service agreement', blurb: 'Services, price, payment, and cancellation for small jobs.' }
]
export const tplLink = f => { const t = GEN_TEMPLATE_LIST.find(x => x.file === f); return '<a href="/templates/' + t.file + '" download data-cta="gen-template">' + t.title + ' template (PDF)</a>' }
