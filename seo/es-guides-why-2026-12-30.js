import { APP_LD } from './layout.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const shot = (file, alt) => `<p><img src="/guides/${file}" alt="${alt}" width="1280" height="860" loading="lazy" style="width:100%;height:auto;border:1px solid #E2E8F0;border-radius:12px"></p>`
const relatedGuides = '<p><a href="/es/guides/sign-a-pdf">Firmar un PDF</a> · <a href="/es/guides/send-for-signature">Enviar para firma</a> · <a href="/es/guides/multiple-signers">Varios firmantes</a> · <a href="/es/guides/signing-order">Orden de firma</a> · <a href="/es/guides/download-audit-trail">Descargar el registro de auditoría</a></p>'

const WIDGET_ES = `<div id="price-widget" class="price-widget">
<label for="price-widget-n">Documentos que envía al mes</label>
<input id="price-widget-n" type="number" min="0" max="500" step="1" value="4" inputmode="numeric">
<div id="price-widget-out" aria-live="polite"></div>
<p class="src">Estimado anual con precios de lista leídos el 14 de diciembre de 2026. DocuSign: Personal a $11 al mes en un plan anual, hasta 5 sobres al mes; por encima, Standard a $30 por usuario al mes en un plan anual. Dropbox Sign Essentials: $10.05 al mes, facturado al año. Easy Digital Signatures: el primer documento es gratis; después, la combinación más barata de $1, 10 por $5 y 50 por $10. Sin impuestos. Revise la página de cada proveedor antes de decidir.</p>
</div>`

function guide({ path, enPath, title, description, crumb, h1, lede, image, alt, steps, faqs }) {
  return {
    path, enPath, lang: 'es', title, description, crumb, h1, lede,
    eyebrow: 'Guía paso a paso',
    lastmod: '2026-12-30',
    cta: 'Empezar gratis: firmar un PDF',
    ctaNote: 'Primer documento gratis · después desde 20¢ por documento · sin suscripción',
    jsonld: [APP_LD, { '@context': 'https://schema.org', '@type': 'HowTo', name: h1, step: steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })) }],
    body: [
      card(`<h2>Pasos</h2><ol class="steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol>${shot(image, alt)}<p class="src">Captura de la aplicación Easy Digital Signatures, tomada con una cuenta de prueba. No se muestra ningún documento real de un cliente. La interfaz de la captura está en inglés.</p>`),
      card(`<h2>Otras guías</h2>${relatedGuides}<p><a href="/es/why-eds">Por qué pagar por documento</a></p>`)
    ].join('\n'),
    faqs
  }
}

export const ES_GUIDES_WHY = [
  guide({
    path: '/es/guides/sign-a-pdf', enPath: '/guides/sign-a-pdf',
    title: 'Cómo firmar un PDF: guía con captura de pantalla',
    description: 'Firme un PDF en el navegador: abra el firmador gratis, agregue su firma y descargue. Pasos con captura de la herramienta real. Sin cuenta.',
    crumb: 'Firmar un PDF', h1: 'Cómo firmar un PDF, paso a paso',
    lede: 'Abra el firmador gratis, agregue su firma y descargue el PDF. La captura es de la herramienta real.',
    image: 'sign-pdf.png', alt: 'Firmador de PDF con una firma escrita sobre un acuerdo de muestra',
    steps: ['Abra el firmador de PDF y elija un archivo, o pruebe la muestra.', 'Pulse Signature, escriba o dibuje su nombre y agréguelo a la página.', 'Arrastre la firma hasta la línea de firma.', 'Descargue el PDF firmado.'],
    faqs: [['¿Necesito una cuenta para firmar mi propio PDF?', 'No. El firmador gratis funciona en el navegador y no pide una cuenta.'], ['¿A dónde va el archivo firmado?', 'Se descarga en su dispositivo. También puede pedir que le envíen esa copia por correo.'], ['¿La captura es de la herramienta real?', 'Sí. Se tomó del firmador gratis con un PDF de muestra.']]
  }),
  guide({
    path: '/es/guides/send-for-signature', enPath: '/guides/send-for-signature',
    title: 'Cómo enviar un documento para firma: guía con captura',
    description: 'Envíe un PDF para firma: suba el archivo, agregue al firmante, coloque los campos y pulse Send. Captura de la aplicación real.',
    crumb: 'Enviar para firma', h1: 'Cómo enviar un documento para firma',
    lede: 'Suba el PDF, agregue al firmante, coloque los campos y envíe. La captura es del editor real.',
    image: 'send-document.png', alt: 'Editor de documentos con un acuerdo de muestra y el botón Send',
    steps: ['Cree una cuenta y abra New document.', 'Suba el PDF, o parta del acuerdo de muestra.', 'Agregue el nombre y el correo del firmante.', 'Coloque los campos de firma y fecha, y pulse Send.'],
    faqs: [['¿El firmante necesita una cuenta?', 'No. Abre el enlace del correo y firma en el navegador.'], ['¿Cuánto cuesta un envío?', 'El primer documento es gratis después de verificar el correo y el teléfono. Después, $1 cada uno, 10 por $5 o 50 por $10.'], ['¿La captura es de la aplicación real?', 'Sí. Muestra el editor con un acuerdo de muestra y una cuenta de prueba.']]
  }),
  guide({
    path: '/es/guides/multiple-signers', enPath: '/guides/multiple-signers',
    title: 'Cómo agregar varios firmantes: guía con captura',
    description: 'Agregue más de un firmante a un documento. Cada persona recibe su propio enlace. Captura del editor real.',
    crumb: 'Varios firmantes', h1: 'Cómo agregar varios firmantes',
    lede: 'Agregue a cada persona con nombre y correo. Cada firmante recibe un enlace distinto.',
    image: 'multiple-signers.png', alt: 'Editor con dos firmantes, Alex Signer y Blair Signer',
    steps: ['Abra el documento en el editor.', 'Pulse Add recipient.', 'Escriba el nombre y el correo de cada firmante.', 'Coloque los campos de cada firmante y envíe.'],
    faqs: [['¿Cada firmante recibe un enlace distinto?', 'Sí. Cada persona abre el enlace de su propio correo.'], ['¿Un segundo firmante cuesta más?', 'No. Un documento usa un crédito, sin importar cuántas personas firmen.'], ['¿La captura es de la aplicación real?', 'Sí. Muestra dos firmantes de prueba en el editor.']]
  }),
  guide({
    path: '/es/guides/signing-order', enPath: '/guides/signing-order',
    title: 'Cómo fijar el orden de firma: guía con captura',
    description: 'Active Sign in order para que cada persona firme después de la anterior. Captura del editor real.',
    crumb: 'Orden de firma', h1: 'Cómo fijar el orden de firma',
    lede: 'Active Sign in order cuando la segunda persona deba esperar la primera firma.',
    image: 'signing-order.png', alt: 'Editor con Sign in order marcado y dos firmantes numerados',
    steps: ['Agregue a todos los firmantes.', 'Marque Sign in order.', 'Ponga a los firmantes en el orden que quiera.', 'Envíe. La siguiente persona recibe el correo cuando la anterior termina.'],
    faqs: [['¿Qué pasa si el orden de firma está apagado?', 'Todos pueden firmar al mismo tiempo.'], ['¿Puedo cambiar el orden?', 'Sí. Use la flecha junto a un firmante antes de enviar.'], ['¿La captura es de la aplicación real?', 'Sí. Sign in order está marcado y los firmantes están numerados.']]
  }),
  guide({
    path: '/es/guides/download-audit-trail', enPath: '/guides/download-audit-trail',
    title: 'Cómo descargar el registro de auditoría: guía con captura',
    description: 'Cuando todos firman, abra el documento completado y descargue el PDF sellado o el certificado. Captura de la aplicación real.',
    crumb: 'Descargar el registro', h1: 'Cómo descargar el registro de auditoría',
    lede: 'Cuando todos hayan firmado, abra el documento completado y descargue el certificado.',
    image: 'audit-trail.png', alt: 'Certificado de finalización con botones para descargar el PDF sellado y el certificado',
    steps: ['Espere a que cada firmante termine.', 'Abra el documento completado desde el panel.', 'Descargue el PDF sellado o el certificado.', 'Guarde ambos con sus registros.'],
    faqs: [['¿Qué incluye el certificado?', 'El certificado indica el documento, la hora de finalización, las huellas y cada firmante.'], ['¿Puedo descargar el registro antes de que todos firmen?', 'El certificado completado está disponible cuando el documento termina.'], ['¿La captura es de la aplicación real?', 'Sí. Muestra un documento de prueba completado con correos example.com.']]
  }),
  {
    path: '/es/why-eds', enPath: '/why-eds', lang: 'es', lastmod: '2026-12-30',
    title: 'Por qué pagar por documento y no una suscripción',
    description: 'Por qué pagar por documento en lugar de una suscripción. El primer documento es gratis; después, $1, 10 por $5 o 50 por $10. Compare el costo anual.',
    crumb: 'Por qué EDS', eyebrow: 'Por qué EDS',
    h1: 'Por qué pagar por documento y no una suscripción',
    lede: 'Una suscripción cobra cada mes, también cuando no envía nada. Pagar por documento cobra cuando envía.',
    cta: 'Empezar gratis: firmar un PDF',
    ctaNote: 'Primer documento gratis · después desde 20¢ por documento · sin suscripción',
    scripts: '<script defer src="/pricing-widget.js"></script>',
    jsonld: [APP_LD],
    body: [
      card(`<h2>Qué paga</h2><p>El primer documento es gratis. Después, $1 cada uno, 10 por $5 o 50 por $10. Quien firma no paga y no necesita una cuenta. Un mes sin envíos no cuesta nada.</p><p><a class="s-btn" href="/#/signup" data-cta="why-eds-es">Enviar el primer documento gratis</a></p>`),
      card(`<h2>Compare el costo de un año</h2><p>Indique cuántos documentos envía al mes. El cálculo usa precios de lista leídos el 14 de diciembre de 2026. Revise la página de cada proveedor antes de decidir.</p>${WIDGET_ES}`),
      card(`<h2>Cuándo una suscripción todavía puede servir</h2><p>Un plan mensual puede costar menos si varias personas envían documentos todos los días y usted necesita controles o integraciones que una herramienta de pago por documento no ofrece. Compare el costo anual según su volumen real.</p><p>Más detalle: <a href="/es/e-signature-pricing">precios</a> y <a href="/es/esignature-cost-calculator">calculadora de costo</a>.</p>`),
      card(`<h2>Qué incluye un documento completado</h2><p>Un enlace de firma para cada persona, recordatorios mientras falta una firma, y un PDF sellado con certificado de auditoría cuando todos han firmado.</p><p>Si solo necesita firmar su propio PDF, el <a href="/es/sign-pdf-online">firmador gratis</a> no usa un crédito.</p>`)
    ].join('\n'),
    faqs: [
      ['¿Por qué no cobrar una cuota mensual?', 'Pagar por documento sirve cuando el volumen es irregular. Paga cuando envía, y un mes tranquilo no cuesta nada.'],
      ['¿Qué compara el cálculo de costo?', 'Estima un año de Easy Digital Signatures, DocuSign y Dropbox Sign con precios de lista leídos el 14 de diciembre de 2026.'],
      ['¿Quien firma paga?', 'No. Paga quien envía. Quien firma abre un enlace del correo y no necesita una cuenta.']
    ]
  }
]
