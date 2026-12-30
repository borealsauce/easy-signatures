import { APP_LD } from './layout.js'
import { SIGN_PDF_CSS, SIGN_PDF_TOOL } from './sign-pdf-page.js'
import { TOOL_PAGE } from './tool-page.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const send = '<p><a class="s-btn" href="/#/signup" data-cta="es-send">Enviar el primer documento gratis</a></p>'
const price = '<p>El primer documento es gratis. Después, 1 documento cuesta $1, 10 cuestan $5 y 50 cuestan $10. Un crédito envía un documento, firmen una o varias personas. Los firmantes no necesitan una cuenta.</p>'

function esPage(p) {
  return {
    ...p,
    lang: 'es',
    lastmod: '2026-12-30',
    jsonld: p.jsonld || [APP_LD],
    cta: 'Empezar gratis: firmar un PDF',
    ctaNote: 'Primer documento gratis · después desde 20¢ por documento · sin suscripción',
    body: p.body
  }
}

const signerTool = SIGN_PDF_TOOL
  .replace('Free PDF signing tool', 'Herramienta gratuita para firmar PDF')
  .replace('Sign a PDF free, right here', 'Firme un PDF gratis, aquí mismo')
  .replace('Drop a PDF here, or choose one from your device.', 'Suelte un PDF aquí o elija uno de su dispositivo.')
  .replace('Choose a PDF to sign', 'Elegir un PDF para firmar')
  .replace('aria-label="Choose a PDF to sign"', 'aria-label="Elegir un PDF para firmar"')
  .replace('No account. No watermark. No email required.', 'Sin cuenta. Sin marca de agua. Sin correo.')
  .replace('Try a sample PDF', 'Probar un PDF de ejemplo')
  .replace('Your file stays on your device.', 'Su archivo se queda en su dispositivo.')
  .replace('The PDF is opened, signed, and saved in your browser. It is uploaded only if you ask us to email you the signed copy, and we do not keep that copy.', 'El PDF se abre, se firma y se guarda en su navegador. Solo se sube si pide que le enviemos la copia firmada, y no guardamos esa copia.')
  .replaceAll('Email me this signed PDF', 'Envíenme este PDF firmado')
  .replace('Optional. The signed PDF is uploaded only to send this one email. We do not keep a copy.', 'Opcional. El PDF firmado se sube solo para enviar este correo. No guardamos una copia.')
  .replace('Yes, email me this signed PDF once. Do not add me to a list.', 'Sí, envíenme este PDF firmado una vez. No me agreguen a una lista.')
  .replace('aria-label="Add to the PDF"', 'aria-label="Agregar al PDF"')
  .replace('Signature', 'Firma')
  .replace('Initials', 'Iniciales')
  .replace('Text', 'Texto')
  .replace('Date', 'Fecha')
  .replace('Check', 'Marca')
  .replace('New signature', 'Nueva firma')
  .replace('Download signed PDF', 'Descargar PDF firmado')
  .replace('Tap a button to add it, then drag it into place. Drag the green dot to resize.', 'Toque un botón para agregarlo y arrástrelo a su lugar. Arrastre el punto verde para cambiar el tamaño.')
  .replace('Use a different PDF', 'Usar otro PDF')
  .replace('Your signed PDF is downloaded.', 'Su PDF firmado se descargó.')
  .replace('Send this to someone else to sign?', '¿Enviar esto a otra persona para que firme?')
  .replace('They get a secure link and sign on any device, with no account. You get the finished PDF with an audit certificate.', 'La otra persona recibe un enlace seguro y firma en cualquier dispositivo, sin cuenta. Usted recibe el PDF final con un certificado de auditoría.')
  .replace('Your first document is free. After that it is $1, 10 for $5, or 50 for $10. No subscription.', 'El primer documento es gratis. Después cuesta $1, 10 por $5 o 50 por $10. Sin suscripción.')
  .replace('Send this to someone else to sign', 'Enviar esto a otra persona para firmar')
  .replace('Add your signature', 'Agregue su firma')
  .replace('>Draw<', '>Dibujar<')
  .replace('>Type<', '>Escribir<')
  .replace('>Upload<', '>Subir<')
  .replace('aria-label="Draw your signature here"', 'aria-label="Dibuje su firma aquí"')
  .replace('Sign here with your finger, mouse, or trackpad', 'Firme aquí con el dedo, el ratón o el panel táctil')
  .replace('>Undo<', '>Deshacer<')
  .replace('>Clear<', '>Borrar<')
  .replace('Your name', 'Su nombre')
  .replace('aria-label="Signature preview"', 'aria-label="Vista previa de la firma"')
  .replace('Upload a photo or scan of your signature on white paper. We’ll remove the background on your device.', 'Suba una foto o un escaneo de su firma en papel blanco. Quitaremos el fondo en su dispositivo.')
  .replace('aria-label="Signature image"', 'aria-label="Imagen de la firma"')
  .replace('alt="Your uploaded signature"', 'alt="Su firma subida"')
  .replace('>Ink<', '>Tinta<')
  .replace('aria-label="Black"', 'aria-label="Negro"')
  .replace('aria-label="Blue"', 'aria-label="Azul"')
  .replace('>Cancel<', '>Cancelar<')
  .replace('Add to PDF', 'Agregar al PDF')

const ES_PAGES_RAW = [
  esPage({
    path: '/es/',
    enPath: '/',
    breadcrumbs: [['Inicio', '/es/']],
    title: 'Easy Digital Signatures: firma electrónica gratis y luego $1',
    description: 'Envíe un PDF para firma electrónica. Coloque los campos, mande un enlace seguro y reciba el PDF firmado con certificado de auditoría. El primer documento es gratis.',
    crumb: 'Inicio', eyebrow: 'Firma electrónica',
    h1: 'Envíelo. Reciba la firma.',
    lede: 'Suba un PDF, coloque los campos de firma y envíe un enlace seguro. Quien firma no necesita una cuenta. El primer documento es gratis.',
    body: [
      card(`<h2>Cómo funciona</h2><ol class="steps"><li>Suba el PDF.</li><li>Coloque firma, fecha e iniciales para cada persona.</li><li>Envíe el enlace. Cada firmante abre el correo y firma en el navegador.</li><li>Todos reciben el PDF firmado y un certificado de auditoría.</li></ol>${send}`),
      card(`<h2>Precio</h2>${price}<p><a href="/es/e-signature-pricing">Ver precios</a> · <a href="/es/sign-pdf-online">Firmar un PDF gratis</a> · <a href="/es/why-eds">Por qué pagar por documento</a></p>`),
      card(`<h2>Para quién es</h2><p>Para quien envía contratos, arrendamientos, acuerdos de confidencialidad o formularios y no quiere pagar una suscripción mensual. Si solo necesita firmar su propio PDF, use el <a href="/es/sign-pdf-online">firmador gratuito</a>.</p>`)
    ].join('\n'),
    faqs: [
      ['¿El primer documento es gratis?', 'Sí. Después de verificar el correo, el primer documento que envía es gratis.'],
      ['¿Quien firma necesita una cuenta?', 'No. Abre el enlace del correo y firma en el navegador.'],
      ['¿Hay suscripción?', 'No. Después del documento gratis, paga solo cuando envía un documento.']
    ]
  }),
  esPage({
    path: '/es/sign-pdf-online',
    enPath: '/sign-pdf-online',
    title: 'Firmar PDF en línea gratis, sin crear una cuenta',
    description: 'Firme un PDF en línea gratis. Dibuje, escriba o suba su firma, agregue texto y fecha, y descargue el PDF. El archivo no sale de su navegador.',
    crumb: 'Firmar PDF', eyebrow: 'Herramienta gratis',
    h1: 'Firmar PDF en línea gratis',
    lede: 'Firme cualquier PDF en el navegador. Agregue su firma, iniciales, texto y fecha, y descargue el archivo. No hace falta registrarse.',
    noHeroCta: true,
    head: SIGN_PDF_CSS,
    scripts: '<script src="/sign-pdf.js" defer></script>',
    jsonld: [APP_LD, {
      '@context': 'https://schema.org', '@type': 'WebApplication',
      name: 'Firmador de PDF gratis', url: 'https://easydigitalsignatures.com/es/sign-pdf-online',
      applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser',
      isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
    }],
    body: [
      signerTool,
      card(`<h2>Cómo firmar un PDF</h2><ol class="steps"><li>Elija el PDF. Se abre en su dispositivo.</li><li>Toque Firma y dibuje, escriba o suba su firma.</li><li>Agregue texto, fecha, iniciales o una marca si el formulario lo pide.</li><li>Descargue el PDF firmado.</li></ol><p>Si otra persona también debe firmar, envíe el documento. El primer envío es gratis.</p>`),
      card(`<h2>El archivo se queda en su dispositivo</h2><p>Esta herramienta abre y firma el PDF en el navegador. No lo sube a nuestros servidores.</p>`)
    ].join('\n'),
    faqs: [
      ['¿Firmar un PDF aquí es gratis?', 'Sí. Firmar su propio PDF es gratis, sin cuenta y sin marca de agua.'],
      ['¿El PDF se sube a sus servidores?', 'No. El archivo se abre y se guarda en su dispositivo.'],
      ['¿Puedo firmar en el teléfono?', 'Sí. Funciona en el navegador del teléfono.']
    ]
  }),
  esPage({
    path: '/es/e-signature-pricing',
    enPath: '/e-signature-pricing',
    title: 'Precios de firma electrónica: $1 por documento, sin suscripción',
    description: 'Precios simples: el primer documento es gratis, luego $1 cada uno, 10 por $5 o 50 por $10. Sin plan mensual.',
    crumb: 'Precios', eyebrow: 'Precios',
    h1: 'Precios de firma electrónica: pague por documento',
    lede: 'El primer documento es gratis. Después, $1 cada uno, 10 por $5 o 50 por $10. Sin suscripción y sin límite de sobres.',
    body: [
      card(`<h2>Nuestros precios</h2>${price}${send}<p>Quien firma no paga y no necesita una cuenta. Si solo firma su propio PDF, el <a href="/es/sign-pdf-online">firmador gratuito</a> no usa un crédito.</p><p><a href="/es/why-eds">Por qué pagar por documento</a></p>`),
      card(`<h2>Qué cubre un crédito</h2><ul><li>Un documento enviado para firma, con todos los firmantes que necesite</li><li>El envío del enlace y los recordatorios</li><li>El PDF firmado y su certificado de auditoría</li></ul>`)
    ].join('\n'),
    faqs: [
      ['¿Hay una cuota mensual?', 'No. Compra créditos solo cuando los necesita.'],
      ['¿Cada firmante cuesta extra?', 'No. Un crédito cubre un documento, firmen una o varias personas.'],
      ['¿Cómo se paga?', 'Con tarjeta, Apple Pay o Google Pay en el pago de Stripe.']
    ]
  }),
  esPage({
    path: '/es/docusign-alternative',
    enPath: '/docusign-alternative',
    title: 'Alternativa a DocuSign: pago por documento, sin suscripción',
    description: 'Una alternativa a DocuSign para quien envía pocos documentos. El primer documento es gratis. Después, $1 por documento. Sin plan mensual.',
    crumb: 'Alternativa a DocuSign', eyebrow: 'Comparar',
    h1: 'Una alternativa a DocuSign si envía pocos documentos',
    lede: 'DocuSign es útil si su equipo envía documentos todo el tiempo. Si envía unos pocos al mes, pagar solo cuando envía suele costar menos.',
    body: [
      card(`<h2>Cuándo conviene comparar</h2><p>Compare el costo de un año según cuántos documentos envía, no solo el precio mensual. Un plan anual cobra también en los meses sin envíos. Los precios de lista cambian: revise la página de precios de DocuSign antes de decidir. Esta página no es una reseña pagada.</p>`),
      card(`<h2>Qué incluye Easy Digital Signatures</h2>${price}<p>Quien firma abre un enlace y firma en el teléfono o la computadora. El PDF final incluye un certificado con marcas de tiempo y huellas SHA-256.</p>${send}`),
      card(`<h2>Cuándo DocuSign puede ser mejor</h2><p>Si necesita administración de equipo, inicio de sesión único o integraciones que ya usa, un plan de DocuSign puede encajar mejor. Si solo necesita el PDF firmado, el pago por documento suele ser suficiente.</p><p><a href="/es/compare">Ver la comparación</a></p>`)
    ].join('\n'),
    faqs: [
      ['¿Easy Digital Signatures reemplaza todas las funciones de DocuSign?', 'No. Cubre el envío de un PDF para firma, el enlace seguro y el certificado. No incluye el catálogo completo de integraciones de DocuSign.'],
      ['¿Quien firma necesita una cuenta de DocuSign?', 'No. En Easy Digital Signatures, quien firma no necesita una cuenta.'],
      ['¿Puedo probarlo gratis?', 'Sí. El primer documento es gratis después de verificar el correo.']
    ]
  }),
  esPage({
    path: '/es/compare',
    enPath: '/compare',
    title: 'Comparar herramientas de firma electrónica y sus precios',
    description: 'Compare el pago por documento con planes mensuales de firma electrónica. Revise el precio de lista y la fecha en que se consultó.',
    crumb: 'Comparar', eyebrow: 'Comparar',
    h1: 'Comparar herramientas de firma electrónica',
    lede: 'El precio mensual no es el costo de un año. Compare según cuántos documentos envía y si quien firma necesita una cuenta.',
    body: [
      card(`<h2>Qué comparar</h2><ul><li>El costo de un año según su volumen real</li><li>Si el precio es por usuario</li><li>Si hay un límite de sobres o envíos</li><li>Si quien firma debe crear una cuenta</li><li>Qué pasa en un mes sin envíos</li></ul><p>Los precios de lista de otros productos están en la <a href="/compare">página de comparación en inglés</a>, con la fecha en que se revisaron. Confirme el precio actual en el sitio de cada empresa.</p>`),
      card(`<h2>Nuestro precio</h2>${price}${send}`)
    ].join('\n'),
    faqs: [
      ['¿Cuál es la opción más barata?', 'Depende del volumen. Si envía pocos documentos, pagar por documento suele costar menos que un plan mensual. Si envía muchos, un plan puede convenir.'],
      ['¿Los precios de otros productos están actualizados?', 'La tabla en inglés muestra la fecha de revisión. Los planes cambian; confirme el precio en el sitio del proveedor.'],
      ['¿Quien firma paga?', 'En Easy Digital Signatures, no.']
    ]
  }),
  esPage({
    path: '/es/free-templates',
    enPath: '/free-templates',
    title: 'Plantillas gratis para firmar: contrato, pagaré y más',
    description: 'Descargue plantillas PDF gratis, sin cuenta. Complete los espacios y envíelas para firma. El primer envío es gratis.',
    crumb: 'Plantillas', eyebrow: 'Plantillas gratis',
    h1: 'Plantillas gratis para descargar o firmar',
    lede: 'Puntos de partida en PDF. Descárguelas sin cuenta, complete los espacios y fírmelas usted o envíelas para firma.',
    body: [
      card(`<h2>Plantillas disponibles</h2><p>Las plantillas están en inglés y son generales, no formularios oficiales de un estado. Revise el documento con un profesional antes de usarlo para algo importante.</p><ul><li><a href="/rental-agreement-template">Contrato de arrendamiento</a></li><li><a href="/nda-template">Acuerdo de confidencialidad</a></li><li><a href="/invoice-template">Aprobación de factura</a></li><li><a href="/independent-contractor-agreement-template">Contrato de contratista independiente</a></li><li><a href="/photo-release-template">Autorización de fotos</a></li><li><a href="/bill-of-sale-template">Contrato de compraventa</a></li></ul><p><a href="/free-templates">Ver todas las plantillas</a></p>`),
      card(`<h2>Cómo usar una plantilla</h2><ol class="steps"><li>Descargue el PDF y complete los espacios.</li><li>Súbalo y coloque los campos de firma.</li><li>Envíelo. Cada persona firma desde el enlace.</li></ol>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Las plantillas son gratis?', 'Sí. Puede descargar el PDF sin cuenta y sin marca de agua.'],
      ['¿Son asesoría legal?', 'No. Son plantillas generales. Las reglas cambian según el estado y el caso.'],
      ['¿Puedo enviarlas para firma?', 'Sí. El primer documento es gratis.']
    ]
  }),
  esPage({
    path: '/es/signature-generator',
    enPath: '/signature-generator',
    title: 'Generador de firmas: cree una firma y descargue el PNG',
    description: 'Escriba su nombre, elija un estilo de firma y descargue la imagen. Gratis y en el navegador.',
    crumb: 'Generador de firmas', eyebrow: 'Herramienta gratis',
    h1: 'Generador de firmas',
    lede: 'Escriba su nombre, elija un estilo y descargue la firma. Luego puede colocarla en un PDF.',
    noHeroCta: true,
    head: TOOL_PAGE.head,
    scripts: TOOL_PAGE.scripts,
    jsonld: TOOL_PAGE.jsonld,
    body: [
      TOOL_PAGE.body.split('<section class="card"><div class="prose">')[0].replaceAll('Your name', 'Su nombre').replaceAll('>Type<', '>Escribir<').replaceAll('>Draw<', '>Dibujar<').replaceAll('Download PNG', 'Descargar PNG').replaceAll('Undo', 'Deshacer').replaceAll('Clear', 'Borrar').replaceAll('>Style<', '>Estilo<').replaceAll('>Ink<', '>Tinta<').replaceAll('Your Name', 'Su nombre').replaceAll('By using this tool you agree to our <a href="/terms">Terms</a>.', 'Al usar esta herramienta acepta los <a href="/terms">Términos</a>.'),
      card(`<h2>Crear la firma</h2><p>Escriba su nombre, compare los estilos y descargue la imagen. La herramienta funciona en el navegador.</p><p>Para firmar un PDF, use <a href="/es/sign-pdf-online">firmar PDF en línea</a>. Si otra persona debe firmar, envíe el documento.</p>${send}`),
      card(`<h2>Cuide la imagen de su firma</h2><p>Quien tenga la imagen puede pegarla en un documento. Si necesita un registro de quién firmó y cuándo, envíe una solicitud de firma en lugar de compartir la imagen.</p>`)
    ].join('\n'),
    faqs: [
      ['¿El generador es gratis?', 'Sí. No necesita una cuenta para crear y descargar la firma.'],
      ['¿Puedo usar la firma en un PDF?', 'Sí. Descargue la imagen y colóquela en el PDF, o dibuje la firma directamente en el firmador.'],
      ['¿La imagen prueba quién firmó?', 'No por sí sola. Una solicitud de firma con certificado registra el correo y la hora.']
    ]
  }),
  esPage({
    path: '/es/free-tools',
    enPath: '/free-tools',
    title: 'Herramientas PDF gratis: firmar, completar y unir',
    description: 'Herramientas gratis en el navegador: firmar un PDF, completar formularios, unir archivos y crear una firma. Sin registro.',
    crumb: 'Herramientas', eyebrow: 'Herramientas gratis',
    h1: 'Herramientas PDF y de firma gratis',
    lede: 'Sin cuenta y sin marca de agua. Los archivos se quedan en su dispositivo. Si otra persona debe firmar, el primer envío es gratis.',
    body: [
      card(`<h2>Herramientas</h2><ul><li><a href="/es/sign-pdf-online">Firmar PDF en línea</a></li><li><a href="/es/fill-pdf-online">Completar formularios PDF</a></li><li><a href="/es/merge-pdf">Unir PDF</a></li><li><a href="/es/rotate-pdf">Rotar páginas PDF</a></li><li><a href="/es/reorder-pdf-pages">Reordenar páginas PDF</a></li><li><a href="/es/signature-generator">Generador de firmas</a></li><li><a href="/es/add-text-and-date-to-pdf">Agregar texto y fecha a un PDF</a></li><li><a href="/es/split-pdf">Dividir PDF</a></li><li><a href="/es/jpg-to-pdf">JPG a PDF</a></li></ul><p><a href="/es/glossary">Glosario de firma electrónica</a> · <a href="/es/e-signature-for-law-offices">Despachos de abogados</a> · <a href="/es/e-signature-for-cpas">Contadores CPA</a> · <a href="/es/guides/sign-a-pdf">Cómo firmar un PDF</a> · <a href="/es/why-eds">Por qué pagar por documento</a></p>`),
      card(`<h2>Cuando otras personas deben firmar</h2>${price}${send}`)
    ].join('\n'),
    faqs: [
      ['¿Las herramientas son gratis?', 'Sí. No piden cuenta y no ponen marca de agua.'],
      ['¿Se suben mis archivos?', 'No. Las herramientas trabajan en su navegador.'],
      ['¿Funcionan en el teléfono?', 'Sí, en el navegador del teléfono.']
    ]
  }),
  esPage({
    path: '/es/send-document-for-signature',
    enPath: '/send-document-for-signature',
    title: 'Enviar un documento para firma electrónica',
    description: 'Envíe un PDF para firma. Cada persona recibe un enlace, firma en el navegador y todos reciben el PDF firmado. El primer documento es gratis.',
    crumb: 'Enviar para firma', eyebrow: 'Cómo enviar',
    h1: 'Enviar un documento para firma',
    lede: 'Suba el PDF, agregue a quienes deben firmar y envíe el enlace. Nadie más necesita una cuenta.',
    body: [
      card(`<h2>Pasos</h2><ol class="steps"><li>Suba el PDF final, no un borrador.</li><li>Agregue a cada firmante con el correo que sí revisa.</li><li>Coloque firma, fecha e iniciales en las líneas correctas.</li><li>Envíe. Cuando todos firmen, descargue el PDF y el certificado.</li></ol>${send}`),
      card(`<h2>Antes de enviar</h2><p>Revise nombres, fechas y precio. No edite el PDF después de que alguien firme. Si cambian los términos, envíe un documento nuevo.</p>${price}`)
    ].join('\n'),
    faqs: [
      ['¿Quien firma necesita una cuenta?', 'No. Firma desde el enlace del correo.'],
      ['¿Puedo enviar el documento a varias personas?', 'Sí. Un crédito cubre el documento, firmen una o varias personas.'],
      ['¿Qué guardo al final?', 'El PDF firmado y el certificado de auditoría.']
    ]
  }),
  esPage({
    path: '/es/electronic-signature-laws-by-state',
    enPath: '/electronic-signature-laws-by-state',
    title: '¿Es legal la firma electrónica en mi estado?',
    description: 'En Estados Unidos, la ley federal ESIGN y las leyes estatales UETA reconocen la firma electrónica en la mayoría de los documentos. Esto no es asesoría legal.',
    crumb: 'Leyes de firma electrónica', eyebrow: 'Información general',
    h1: '¿Es legal la firma electrónica en mi estado?',
    lede: 'En general, sí, para la mayoría de los acuerdos cotidianos. La ley federal ESIGN y la ley estatal UETA, o la ley propia de Nueva York, reconocen las firmas electrónicas. Esto no es asesoría legal.',
    body: [
      card(`<h2>Dos niveles de ley</h2><p>La ley federal ESIGN, 15 U.S.C. sección 7001 y siguientes, dice que una firma o un contrato no pierde efecto legal solo por ser electrónico, en transacciones de comercio interestatal. Casi todos los estados adoptaron UETA. Nueva York usa su propia ley, la Electronic Signatures and Records Act.</p><p>Las partes deben aceptar hacer negocios por medios electrónicos. Nadie está obligado a firmar electrónicamente.</p>`),
      card(`<h2>Documentos que suelen quedar fuera</h2><p>Los testamentos, algunos asuntos de familia, las órdenes judiciales y ciertos avisos sobre una vivienda principal suelen tener reglas distintas. Un documento que debe notarizarse o registrarse sigue esas reglas. Consulte a un abogado sobre su caso.</p><p><a href="/electronic-signature-laws-by-state">Ver la guía en inglés, con citas por estado</a></p>`),
      card(`<h2>Firmar en línea</h2><p>Easy Digital Signatures pide a cada firmante que acepte firmar electrónicamente y agrega un certificado al PDF final.</p>${send}`)
    ].join('\n'),
    faqs: [
      ['¿La firma electrónica es legal en todos los estados?', 'Para la mayoría de los acuerdos, sí. Algunos documentos están excluidos. Esto no es asesoría legal.'],
      ['¿Se necesita un programa especial?', 'No. Importan la intención de firmar, el acuerdo para usar medios electrónicos y un registro que se pueda conservar.'],
      ['¿Puedo firmar un testamento en línea?', 'Los testamentos suelen estar excluidos de ESIGN y UETA. Consulte la ley de su estado y a un abogado.']
    ]
  }),
  esPage({
    path: '/es/real-estate-agents',
    enPath: '/real-estate-agents',
    title: 'Firma electrónica para agentes de bienes raíces',
    description: 'Envíe ofertas, divulgaciones y anexos para firma. Compradores y vendedores firman en el teléfono. El primer documento es gratis.',
    crumb: 'Bienes raíces', eyebrow: 'Bienes raíces',
    h1: 'Firma electrónica para agentes de bienes raíces',
    lede: 'Envíe una oferta, una divulgación o un anexo y reciba la firma sin imprimir. Use los formularios que exige su estado o su asociación.',
    body: [
      card(`<h2>Documentos habituales</h2><ul><li>Ofertas y contraofertas</li><li>Divulgaciones del vendedor</li><li>Acuerdos de listado</li><li>Anexos de inspección</li></ul><p>Los formularios de la asociación o del estado siguen mandando. Envíe ese PDF para firma.</p>${send}`),
      card(`<h2>Precio</h2>${price}<p>Un crédito cubre el documento, aunque firmen el comprador y el vendedor.</p>`)
    ].join('\n'),
    faqs: [
      ['¿Un cliente puede firmar una oferta en el teléfono?', 'Sí. Abre el enlace del correo y firma en el navegador, sin crear una cuenta.'],
      ['¿Debo usar el formulario de mi asociación?', 'Sí, cuando su estado o su correduría lo exige. Esta página no reemplaza ese formulario.'],
      ['¿El primer documento es gratis?', 'Sí. Después de verificar el correo, el primer documento es gratis.']
    ]
  })
]

export const ES_PAGES = ES_PAGES_RAW.map((page, i, all) => ({
  ...page,
  related: {
    name: 'Español',
    links: all.map((_, n) => all[(i + n + 1) % all.length]).filter(item => item.path !== page.path).slice(0, 6).map(item => [item.path, item.crumb || item.h1])
  }
}))
