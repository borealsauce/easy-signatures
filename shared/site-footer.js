import { logoMarkSvg, WORDMARK, BRAND_NAME } from './logo.js'
// Site-wide footer with internal links. Used by the homepage (marketing.js, in the browser
// and when the server prerenders it) and by every SEO page (seo/layout.js).
export const FOOTER_GROUPS = [
  ['Product', [
    ['/', 'Home'],
    ['/e-signature-pricing', 'Pricing'],
    ['/why-eds', 'Why pay per document'],
    ['/e-signature-pricing', 'E-signature pricing'],
    ['/free-electronic-signature', 'Free electronic signature'],
    ['/sign-pdf-online', 'Sign PDF free (no sign-up)'],
    ['/sign-document-online-free', 'Sign documents online free'],
    ['/send-document-for-signature', 'Send for signature'],
    ['/fill-and-sign-pdf', 'Fill and sign PDF'],
    ['/sign-word-document-online', 'Sign Word files online'],
    ['/pay-per-document-e-signature', 'Pay per document'],
    ['/bulk-send-documents-for-signature', 'Bulk send'],
    ['/e-signature-templates', 'Templates and signing links'],
    ['/developers', 'API, webhooks, and embedding'],
    ['/free-tools', 'All free tools'],
    ['/free-templates', 'Free templates'],
    ['/real-estate-templates', 'Real estate templates'],
    ['/jpg-to-pdf', 'JPG to PDF'],
    ['/split-pdf', 'Split PDF'],
    ['/rotate-pdf', 'Rotate PDF'],
    ['/signature-generator', 'Free signature generator'],
    ['/transparent-signature-png', 'Transparent signature PNG'],
    ['/initials-generator', 'Initials generator'],
    ['/signature-font-picker', 'Signature font picker'],
    ['/signature-from-photo', 'Signature from photo'],
    ['/contact', 'Contact']
  ]],
  ['Compare', [
    ['/compare', 'All comparisons'],
    ['/docusign-vs-dropbox-sign', 'DocuSign vs Dropbox Sign'],
    ['/docusign-pricing', 'DocuSign pricing explained'],
    ['/best-free-e-signature-software', 'Best free e-signature software'],
    ['/free-docusign-alternative', 'Free DocuSign alternatives'],
    ['/signnow-alternative', 'SignNow alternative'],
    ['/smallpdf-sign-alternative', 'Smallpdf / iLovePDF Sign alternative'],
    ['/formswift-alternative', 'FormSwift alternative'],
    ['/easy-digital-signatures-vs-docusign', 'Vs DocuSign'],
    ['/easy-digital-signatures-vs-dropbox-sign', 'Vs Dropbox Sign'],
    ['/easy-digital-signatures-vs-adobe-sign', 'Vs Adobe Acrobat Sign'],
    ['/docusign-alternative', 'DocuSign alternative'],
    ['/docusign-alternatives', 'DocuSign alternatives'],
    ['/adobe-sign-alternatives', 'Adobe Sign alternatives'],
    ['/pandadoc-alternatives', 'PandaDoc alternatives'],
    ['/hellosign-alternatives', 'HelloSign alternatives'],
    ['/cheap-docusign-alternative', 'Cheap DocuSign alternative'],
    ['/adobe-sign-pricing', 'Adobe Sign pricing'],
    ['/dropbox-sign-pricing', 'Dropbox Sign pricing'],
    ['/subscription-free-e-signature', 'No subscription'],
    ['/pandadoc-pricing', 'PandaDoc pricing'],
    ['/signnow-pricing', 'SignNow pricing'],
    ['/dropbox-sign-alternative', 'Dropbox Sign alternative'],
    ['/adobe-sign-alternative', 'Adobe Sign alternative'],
    ['/pandadoc-alternative', 'PandaDoc alternative'],
    ['/jotform-sign-alternative', 'Jotform Sign alternative'],
    ['/zoho-sign-alternative', 'Zoho Sign alternative']
  ]],
  ['Use cases', [
    ['/real-estate', 'Real estate'],
    ['/leases', 'Leases and rentals'],
    ['/contractors', 'Contractors'],
    ['/hr-onboarding', 'HR onboarding'],
    ['/nda', 'NDAs'],
    ['/contractor-agreement-e-signature', 'Contractor agreements'],
    ['/waiver-e-signature', 'Waivers and consent forms'],
    ['/get-document-signed-by-email', 'Get a document signed by email'],
    ['/e-signature-for-freelancers', 'Freelancers'],
    ['/e-signature-for-small-business', 'Small business'],
    ['/sign-google-doc', 'Sign a Google Doc'],
    ['/invoice-e-signature', 'Invoices'],
    ['/rental-application-e-signature', 'Rental applications'],
    ['/offer-letter-e-signature', 'Offer letters'],
    ['/e-signature-for-nonprofits', 'Nonprofits'],
    ['/e-signature-for-property-managers', 'Property managers'],
    ['/e-signature-for-insurance-agents', 'Insurance agents'],
    ['/e-signature-for-mobile-home-parks', 'Mobile home and RV parks'],
    ['/e-signature-for-staffing-agencies', 'Staffing agencies'],
    ['/e-signature-for-healthcare-intake', 'Clinic intake acknowledgments'],
    ['/e-signature-for-auto-dealers', 'Auto dealers'],
    ['/e-signature-for-law-offices', 'Law offices'],
    ['/e-signature-for-cpas', 'CPAs'],
    ['/e-signature-for-event-planners', 'Event planners'],
    ['/e-signature-for-landscapers', 'Landscapers'],
    ['/e-signature-for-cleaning-services', 'Cleaning services'],
    ['/e-signature-for-gyms', 'Gyms and fitness'],
    ['/e-signature-for-pta', 'PTA permission slips'],
    ['/e-signature-for-volunteer-forms', 'Volunteer forms'],
    ['/e-signature-for-agencies', 'Agencies and SOWs'],
    ['/e-signature-for-it-providers', 'IT and MSP'],
    ['/e-signature-for-property-inspectors', 'Property inspectors'],
    ['/e-signature-for-movers', 'Movers'],
    ['/e-signature-for-tutors', 'Tutors'],
    ['/e-signature-for-salons', 'Salons'],
    ['/e-signature-for-photography-studios', 'Photography studios'],
    ['/e-signature-for-photographers', 'Photographers'],
    ['/free-e-signature-for-realtors', 'Free e-signature for realtors'],
    ['/free-e-signature-for-landlords', 'Free e-signature for landlords'],
    ['/free-e-signature-for-contractors', 'Free e-signature for contractors'],
    ['/free-e-signature-for-schools', 'Free e-signature for schools'],
    ['/free-e-signature-for-churches', 'Free e-signature for churches'],
    ['/free-e-signature-for-hr', 'Free e-signature for HR'],
    ['/esignature-for-accountants', 'Accountants'],
    ['/consulting-agreement-e-signature', 'Consulting agreements'],
    ['/change-order-e-signature', 'Change orders'],
    ['/employee-handbook-acknowledgment', 'Handbook acknowledgments'],
    ['/bill-of-sale-e-signature', 'Bill of sale'],
    ['/e-signature-for-loan-officers', 'Loan officers'],
    ['/auto-repair-authorization-e-signature', 'Auto repair'],
    ['/daycare-enrollment-e-signature', 'Daycare enrollment'],
    ['/cleaning-service-agreement-e-signature', 'Cleaning services'],
    ['/event-vendor-contract-e-signature', 'Event vendors']
  ]],
  ['Guides', [
    ['/blog', 'Blog'],
    ['/guides', 'Guides by topic'],
    ['/changelog', 'What’s new'],
    ['/faq', 'FAQ'],
    ['/glossary', 'E-signature glossary'],
    ['/sign-hebrew-documents', 'Hebrew documents'],
    ['/blog/are-electronic-signatures-legal', 'Are e-signatures legal?'],
    ['/electronic-signature-laws-by-state', 'E-signature laws by state'],
    ['/notarization-vs-e-signature', 'Notarization vs e-signature'],
    ['/sign-pdf-on-iphone', 'Sign a PDF on iPhone'],
    ['/sign-pdf-on-android', 'Sign a PDF on Android'],
    ['/sign-pdf-on-mac', 'Sign a PDF on a Mac'],
    ['/sign-pdf-on-windows', 'Sign a PDF on Windows'],
    ['/sign-pdf-without-adobe', 'Sign a PDF without Adobe'],
    ['/sign-pdf-from-gmail', 'Sign a PDF from Gmail'],
    ['/sign-pdf-from-outlook', 'Sign a PDF from Outlook'],
    ['/sign-pdf-from-google-drive', 'Sign a PDF from Google Drive'],
    ['/sign-pdf-from-dropbox', 'Sign a PDF from Dropbox'],
    ['/sign-pdf-on-chromebook', 'Sign a PDF on a Chromebook'],
    ['/sign-pdf-on-ipad', 'Sign a PDF on an iPad'],
    ['/sign-pdf-from-text-message', 'Sign a PDF from a text'],
    ['/blog/how-to-sign-a-pdf', 'How to sign a PDF'],
    ['/blog/how-to-electronically-sign-a-document', 'How to e-sign a document'],
    ['/blog/how-to-sign-a-pdf-on-iphone-or-android', 'Sign a PDF on your phone'],
    ['/blog/how-to-sign-a-word-document', 'Sign a Word document'],
    ['/blog/how-to-sign-a-google-doc', 'Sign a Google Doc'],
    ['/blog/how-to-sign-a-lease-online', 'How to sign a lease online'],
    ['/blog/electronic-signature-vs-digital-signature', 'E-signature vs digital signature'],
    ['/blog/e-signature-cost-comparison', 'E-signature cost comparison'],
    ['/blog/pay-per-document-vs-subscription', 'Pay per document vs subscription'],
    ['/sign-pdf-without-an-account', 'Sign a PDF without an account'],
    ['/e-signature-audit-trail', 'E-signature audit trail'],
    ['/landlord-e-signature', 'Landlords'],
    ['/sign-lease-on-iphone', 'Sign a lease on an iPhone'],
    ['/sign-contract-on-mac', 'Sign a contract on a Mac'],
    ['/statement-of-work-e-signature', 'Statements of work'],
    ['/how-to-add-a-signature-to-a-pdf', 'Add a signature to a PDF'],
    ['/how-to-add-a-signature-to-a-word-document', 'Add a signature to Word'],
    ['/how-to-add-a-signature-to-google-docs', 'Add a signature to Google Docs'],
    ['/how-to-sign-a-pdf-without-printing', 'Sign a PDF without printing'],
    ['/how-to-create-an-electronic-signature', 'Create an electronic signature'],
    ['/how-to-sign-a-contract-online', 'Sign a contract online'],
    ['/how-to-get-a-client-to-sign-a-document', 'Get a client to sign'],
    ['/rental-agreement-template', 'Rental agreement template'],
    ['/nda-template', 'NDA template'],
    ['/invoice-template', 'Invoice template'],
    ['/independent-contractor-agreement-template', 'Contractor agreement template'],
    ['/photo-release-template', 'Photo release template'],
    ['/bill-of-sale-template', 'Bill of sale template']
  ]]
]

export const FOOTER_CSS = `footer.site-foot{background:#06141E;color:rgba(226,232,240,.78);font:14px/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;padding:56px 0 28px;margin-top:0}
.site-foot .sf-wrap{width:min(1120px,calc(100% - 32px));margin:0 auto}
.site-foot .sf-grid{display:grid;grid-template-columns:1.3fr repeat(4,1fr);gap:28px}
.site-foot .sf-brand{display:flex;align-items:center;gap:10px;color:#F8FAFC;font-weight:600;font-size:15px;text-decoration:none}
.site-foot .sf-tag{margin:12px 0 0;max-width:260px;font-size:13.5px;color:rgba(226,232,240,.65)}
.site-foot .sf-grid h2{font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:#5EEAD4;margin:0 0 12px;font-weight:650;font-family:inherit}
.site-foot ul{list-style:none;margin:0;padding:0}
.site-foot li{margin:0 0 8px}
.site-foot a{color:rgba(226,232,240,.82);text-decoration:none}
.site-foot a:hover{color:#fff;text-decoration:underline}
.site-foot .sf-base{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;border-top:1px solid rgba(255,255,255,.1);margin-top:36px;padding-top:20px;font-size:12.5px;color:rgba(226,232,240,.55)}
@media (max-width:860px){.site-foot .sf-grid{grid-template-columns:1fr 1fr}.site-foot .sf-about{grid-column:1/-1}}`

const ES_FOOTER = [
  ['Producto', [['/es/', 'Inicio'], ['/es/e-signature-pricing', 'Precios'], ['/es/sign-pdf-online', 'Firmar PDF gratis'], ['/es/send-document-for-signature', 'Enviar para firma'], ['/es/free-tools', 'Herramientas gratis'], ['/es/free-templates', 'Plantillas gratis'], ['/es/signature-generator', 'Generador de firmas'], ['/es/real-estate-agents', 'Bienes raíces']]],
  ['Comparar', [['/es/compare', 'Comparar herramientas'], ['/es/docusign-alternative', 'Alternativa a DocuSign'], ['/es/electronic-signature-laws-by-state', 'Leyes de firma electrónica']]],
  ['Idioma', [['/', 'English'], ['/privacy', 'Privacidad'], ['/terms', 'Términos'], ['/contact', 'Contacto']]]
]

export function siteFooterHtml(lang = 'en') {
  const es = lang === 'es'
  const groups = es ? ES_FOOTER : FOOTER_GROUPS
  const cols = groups.map(([title, links]) => `<nav aria-label="${title}"><h2>${title}</h2><ul>${links.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul></nav>`).join('')
  const tag = es ? 'Envíe PDF para firma electrónica. El primer documento es gratis. Después, $1 cada uno, 10 por $5 o 50 por $10. Sin suscripción.' : 'Send PDFs for e-signature. First document free, then $1 each, 10 for $5, or 50 for $10. No subscription.'
  const legal = es
    ? `<span><a href="/privacy">Privacidad</a> · <a href="/terms">Términos</a> · <a href="/contact">Contacto</a> · <a href="/" hreflang="en">English</a></span><span>El uso de este sitio implica la aceptación de los <a href="/terms" style="text-decoration:underline">Términos</a>. La información es general y no es asesoría legal.</span>`
    : `<span><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/acceptable-use">Acceptable use</a> · <a href="/security">Security</a> · <a href="/court-evidence">Court evidence</a> · <a href="/verify">Verify a PDF</a> · <a href="/accessibility">Accessibility</a> · <a href="/legal">Legal</a> · <a href="/contact">Contact</a> · <a href="/es/" hreflang="es">Español</a></span><span>Use of this site constitutes acceptance of our <a href="/terms" style="text-decoration:underline">Terms</a>. Information on this site is general and is not legal advice.</span>`
  const copy = es ? `© ${new Date().getFullYear()} Boreal MT LLC. Easy Digital Signatures es operado por Boreal MT LLC.` : `© ${new Date().getFullYear()} Boreal MT LLC. Easy Digital Signatures is operated by Boreal MT LLC.`
  return `<style>${FOOTER_CSS}</style><footer class="site-foot"><div class="sf-wrap"><div class="sf-grid"><div class="sf-about"><a class="sf-brand" href="${es ? '/es/' : '/'}" aria-label="${BRAND_NAME}">${logoMarkSvg({ size: 26 })} ${WORDMARK}</a><p class="sf-tag">${tag}</p></div>${cols}</div><div class="sf-base"><span>${copy}</span>${legal}</div></div></footer>`
}
