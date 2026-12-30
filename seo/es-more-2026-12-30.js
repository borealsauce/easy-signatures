import { APP_LD, SITE } from './layout.js'
import { SIGN_PDF_CSS, SIGN_PDF_TOOL } from './sign-pdf-page.js'
import { TOOL_PAGE } from './tool-page.js'
import { SIGNATURE_PNG_PAGE } from './signature-png-page.js'
import { INITIALS_PAGE } from './initials-generator-page.js'
import { FONT_PICKER_PAGE } from './signature-font-picker-page.js'
import { PHOTO_SIGNATURE_PAGE } from './signature-from-photo-page.js'
import { ADD_TEXT_PAGE } from './add-text-page.js'

const card = inner => `<section class="card"><div class="prose">${inner}</div></section>`
const send = '<p><a class="s-btn" href="/#/signup" data-cta="es-send">Enviar el primer documento gratis</a></p>'
const price = '<p>El primer documento es gratis. Después, $1 cada uno, 10 por $5 o 50 por $10. Quien firma no necesita una cuenta.</p>'
const CSS = '<style>.pt{display:grid;gap:14px}.pt label{display:block;font-weight:600;font-size:14px}.pt input[type=text],.pt input[type=number],.pt select{display:block;width:100%;margin-top:6px;font:16px Inter,system-ui,sans-serif;padding:10px 12px;border:1px solid #CBD5E1;border-radius:10px}.pt .pt-check{display:flex;gap:8px;align-items:center;font-weight:500}.pt-fields{display:grid;gap:12px;max-height:480px;overflow:auto}.pt-drop{border:1.5px dashed #94A3B8;border-radius:12px;padding:22px;text-align:center;background:#F8FAFC}.pt-list{list-style:none;padding:0;margin:0;display:grid;gap:6px}.pt-list li{display:flex;gap:6px;align-items:center;border:1px solid #E2E8F0;border-radius:8px;padding:6px 10px}.pt-list li span{flex:1}.pt-pages li.del span{text-decoration:line-through;color:#94A3B8}.pt-list button{border:1px solid #CBD5E1;background:#fff;border-radius:6px;padding:4px 8px;cursor:pointer}.pt-msg{font-size:14px;color:#0F766E;min-height:20px;margin:0}.pt-next{background:#F0FDFA;border:1px solid #99F6E4;border-radius:12px;padding:16px}</style>'
const NEXT = '<div class="pt-next" hidden><b>¿Enviar esto a otra persona para que firme?</b> Suba el PDF, coloque los campos y envíe un enlace. El primer documento es gratis. Después cuesta $1, 10 por $5 o 50 por $10.<p style="margin:10px 0 0"><a class="s-btn" href="/#/signup" data-cta="tool-next">Enviar esto a otra persona para firmar</a></p></div>'
const PRIV = '<p class="src">Funciona en su navegador. Los archivos no se suben a nuestros servidores. Sin cuenta y sin marca de agua.</p>'

function es(p) {
  return {
    ...p,
    lang: 'es',
    lastmod: '2026-12-30',
    jsonld: p.jsonld || [APP_LD],
    cta: 'Empezar gratis: firmar un PDF',
    ctaNote: 'Primer documento gratis · después desde 20¢ por documento · sin suscripción'
  }
}

function pdfTool({ path, enPath, name, title, description, crumb, h1, lede, ui, about, faqs }) {
  return es({
    path, enPath, title, description, crumb, h1, lede,
    eyebrow: 'Herramienta gratis',
    noHeroCta: true,
    head: CSS,
    scripts: '<script src="/pdf-tools.js" defer></script>',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name, url: SITE + path, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': SITE + '/#organization' } }, APP_LD],
    body: [card(ui + '<p class="pt-msg" role="status"></p>' + NEXT + PRIV), about, card(`<h2>Cuando otras personas deben firmar</h2>${price}${send}`)].join('\n'),
    faqs: [...faqs, ['¿Es gratis?', 'Sí. La herramienta es gratis, sin cuenta y sin marca de agua. Cobramos solo cuando envía un documento para que otras personas firmen.'], ['¿Se suben mis archivos?', 'No. Todo ocurre en su navegador. Los archivos se quedan en su dispositivo.']]
  })
}

const addTextTool = SIGN_PDF_TOOL
  .replace(/Sign a PDF free, right here/g, 'Agregue texto y fecha a un PDF')
  .replace(/Choose a PDF to sign/g, 'Elegir un PDF')
  .replace(/Download signed PDF/g, 'Descargar PDF')

function widgetPage(src, path, enPath, title, description, crumb, h1, lede, about, faqs) {
  return es({
    path, enPath, title, description, crumb, h1, lede,
    eyebrow: 'Herramienta gratis',
    noHeroCta: true,
    head: src.head,
    scripts: src.scripts,
    jsonld: src.jsonld,
    body: String(src.body).split('<section class="card"><div class="prose">')[0]
      .replaceAll('Your name', 'Su nombre')
      .replaceAll('Your Name', 'Su nombre')
      .replaceAll('>Style<', '>Estilo<')
      .replaceAll('>Ink<', '>Tinta<')
      .replaceAll('By using this tool you agree to our <a href="/terms">Terms</a>.', 'Al usar esta herramienta acepta los <a href="/terms">Términos</a>.')
      .replaceAll('>Type<', '>Escribir<')
      .replaceAll('>Draw<', '>Dibujar<')
      .replaceAll('Download PNG', 'Descargar PNG')
      .replaceAll('Undo', 'Deshacer')
      .replaceAll('Clear', 'Borrar')
      .replaceAll('Send this to someone else to sign', 'Enviar esto a otra persona para firmar')
      + about,
    faqs
  })
}

const ES_MORE_RAW = [
  es({
    path: '/es/add-text-and-date-to-pdf',
    enPath: '/add-text-and-date-to-pdf',
    title: 'Agregar texto y fecha a un PDF gratis',
    description: 'Agregue texto y la fecha de hoy a un PDF gratis. Escriba en la página y descargue. El archivo se queda en su navegador.',
    crumb: 'Texto y fecha en PDF', eyebrow: 'Herramienta gratis',
    h1: 'Agregar texto y fecha a un PDF',
    lede: 'Escriba en un PDF, agregue la fecha de hoy y descargue el archivo. No se sube a nuestros servidores.',
    noHeroCta: true,
    head: SIGN_PDF_CSS,
    scripts: '<script src="/sign-pdf.js" defer></script>',
    jsonld: ADD_TEXT_PAGE.jsonld,
    body: [addTextTool, card('<h2>Cómo agregar texto y fecha</h2><ol class="steps"><li>Elija el PDF. Se abre en su dispositivo.</li><li>Toque Texto y escriba lo que va en el espacio.</li><li>Toque Fecha y arrastre la fecha a la línea.</li><li>Descargue el PDF.</li></ol><p>Si otra persona debe firmar, envíe el documento. El primer envío es gratis.</p>')].join('\n'),
    faqs: [
      ['¿Puedo agregar texto sin subir el PDF?', 'Sí. La herramienta abre y guarda el PDF en su dispositivo.'],
      ['¿Puedo agregar la fecha de hoy?', 'Sí. Toque Fecha y arrástrela a la línea.'],
      ['¿Es gratis?', 'Sí. Agregar texto y fecha es gratis y no pide cuenta.']
    ]
  }),
  pdfTool({
    path: '/es/fill-pdf-online', enPath: '/fill-pdf-online', name: 'Completar PDF',
    title: 'Completar formularios PDF en línea gratis',
    description: 'Complete un formulario PDF en el navegador, bloquee las respuestas si quiere y descargue. Sin cuenta y sin subir el archivo.',
    crumb: 'Completar PDF', h1: 'Completar formularios PDF, gratis',
    lede: 'Abra un PDF con campos, escriba las respuestas y descargue la copia. El archivo se queda en su dispositivo.',
    ui: '<div class="pt" data-pdf-tool="fill"><div class="pt-drop"><label for="pt-file">Elegir un PDF con campos</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><div class="pt-fields"></div><label class="pt-check"><input type="checkbox" class="pt-flatten"> Bloquear las respuestas para que no se puedan editar</label><button type="button" class="s-btn big pt-go" hidden>Descargar PDF completado</button></div>',
    about: card('<h2>Cómo completar un formulario</h2><ol class="steps"><li>Elija el PDF. La herramienta muestra los campos que encuentra.</li><li>Escriba las respuestas y marque las casillas.</li><li>Descargue el PDF.</li></ol><p>Si el PDF no tiene campos, use <a href="/es/sign-pdf-online">firmar PDF</a> para escribir en cualquier parte.</p>'),
    faqs: [['¿Por qué no aparecen campos?', 'Solo los PDF con campos de formulario se completan así. En un PDF plano o escaneado, use el firmador gratuito.'], ['¿Puedo firmar después?', 'Sí. Descargue el PDF y fírmelo, o envíelo para firma.']]
  }),
  pdfTool({
    path: '/es/merge-pdf', enPath: '/merge-pdf', name: 'Unir PDF',
    title: 'Unir PDF gratis en el navegador',
    description: 'Una varios PDF o fotos JPG y PNG en un solo archivo. Ordénelos y descargue. Nada se sube.',
    crumb: 'Unir PDF', h1: 'Unir archivos PDF, gratis',
    lede: 'Combine varios PDF, fotos o escaneos en un solo PDF, en el orden que elija.',
    ui: '<div class="pt" data-pdf-tool="merge"><div class="pt-drop"><label for="pt-file">Agregar PDF, JPG o PNG</label><input id="pt-file" class="pt-file" type="file" multiple accept="application/pdf,.pdf,image/jpeg,image/png"></div><ul class="pt-list"></ul><button type="button" class="s-btn big pt-go" hidden>Unir y descargar</button></div>',
    about: card('<h2>Cómo unir PDF</h2><ol class="steps"><li>Agregue los archivos.</li><li>Use las flechas para ordenarlos, o ✕ para quitar uno.</li><li>Pulse Unir y descargar.</li></ol>'),
    faqs: [['¿Hay un límite de archivos?', 'No hay un límite fijo. Los archivos muy grandes dependen de la memoria del dispositivo.'], ['¿Puedo unir fotos de páginas firmadas?', 'Sí. Las fotos JPG o PNG se convierten en páginas del PDF.']]
  }),
  pdfTool({
    path: '/es/jpg-to-pdf', enPath: '/jpg-to-pdf', name: 'JPG a PDF',
    title: 'Convertir JPG a PDF gratis',
    description: 'Convierta fotos JPG y PNG en un PDF. Ordénelas y descargue un solo archivo. Las fotos se quedan en su dispositivo.',
    crumb: 'JPG a PDF', h1: 'Convertir JPG a PDF, gratis',
    lede: 'Pase fotos de una página firmada, recibos o documentos a un solo PDF.',
    ui: '<div class="pt" data-pdf-tool="merge"><div class="pt-drop"><label for="pt-file">Agregar fotos JPG o PNG</label><input id="pt-file" class="pt-file" type="file" multiple accept="image/jpeg,image/png,application/pdf,.pdf"></div><ul class="pt-list"></ul><button type="button" class="s-btn big pt-go" hidden>Crear PDF y descargar</button></div>',
    about: card('<h2>Cómo convertir fotos a PDF</h2><ol class="steps"><li>Agregue las fotos.</li><li>Ordénelas con las flechas.</li><li>Descargue. Cada foto se convierte en una página.</li></ol><p>Las fotos HEIC del iPhone deben guardarse primero como JPG.</p>'),
    faqs: [['¿Cuántas fotos puedo agregar?', 'No hay un límite fijo. Un lote muy grande depende de la memoria del dispositivo.'], ['¿Baja la calidad?', 'No. La foto se coloca a su resolución original, ajustada a la página.']]
  }),
  pdfTool({
    path: '/es/split-pdf', enPath: '/split-pdf', name: 'Dividir PDF',
    title: 'Dividir PDF o extraer páginas gratis',
    description: 'Extraiga páginas de un PDF, por ejemplo 1-3 y 5, y descargue el resultado. El archivo no se sube.',
    crumb: 'Dividir PDF', h1: 'Dividir un PDF o extraer páginas',
    lede: 'Saque solo las páginas que necesita. El archivo se queda en su dispositivo.',
    ui: '<div class="pt" data-pdf-tool="split"><div class="pt-drop"><label for="pt-file">Elegir un PDF</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><label>Páginas a extraer<input type="text" class="pt-ranges" placeholder="1-3, 5, 8-end" autocomplete="off"></label><label class="pt-check"><input type="checkbox" class="pt-each"> Guardar cada rango como su propio PDF</label><button type="button" class="s-btn big pt-go" hidden>Extraer y descargar</button></div>',
    about: card('<h2>Cómo dividir un PDF</h2><ol class="steps"><li>Elija el PDF.</li><li>Escriba las páginas, por ejemplo 1-3, 5.</li><li>Descargue un PDF o un archivo por rango.</li></ol>'),
    faqs: [['¿Puedo guardar cada página por separado?', 'Sí. Escriba 1, 2, 3 y marque la casilla para un PDF por rango.'], ['¿Se conservan los campos del formulario?', 'El contenido de la página se copia. Algunos campos interactivos pueden no pasar.']]
  }),
  pdfTool({
    path: '/es/rotate-pdf', enPath: '/rotate-pdf', name: 'Rotar PDF',
    title: 'Rotar y reordenar páginas PDF gratis',
    description: 'Gire páginas PDF, cambie el orden o borre páginas, y descargue el archivo. Nada se sube.',
    crumb: 'Rotar PDF', h1: 'Rotar, reordenar o borrar páginas PDF',
    lede: 'Corrija escaneos de lado, ordene las páginas y quite las páginas en blanco.',
    ui: '<div class="pt" data-pdf-tool="rotate"><div class="pt-drop"><label for="pt-file">Elegir un PDF</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><p style="margin:0"><button type="button" class="pt-all" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:6px 12px;cursor:pointer">↻ Girar todas las páginas 90°</button></p><ul class="pt-list pt-pages"></ul><button type="button" class="s-btn big pt-go" hidden>Descargar PDF</button></div>',
    about: card('<h2>Cómo rotar o reordenar</h2><ol class="steps"><li>Elija el PDF. Cada página tiene una fila.</li><li>Use ↑ y ↓ para el orden, ↻ para girar, o ✕ para borrar.</li><li>Descargue el PDF.</li></ol><p>Para solo cambiar el orden, vea <a href="/es/reorder-pdf-pages">reordenar páginas PDF</a>.</p>'),
    faqs: [['¿El giro es permanente?', 'Sí. El PDF descargado se abre con la nueva orientación y el nuevo orden.'], ['¿Puedo deshacer un borrado?', 'Antes de descargar, pulse Conservar en esa página. El archivo original no cambia.']]
  }),
  pdfTool({
    path: '/es/reorder-pdf-pages', enPath: '/reorder-pdf-pages', name: 'Reordenar páginas PDF',
    title: 'Reordenar páginas PDF gratis',
    description: 'Mueva las páginas de un PDF hacia arriba o abajo y descargue el nuevo orden. El archivo no se sube.',
    crumb: 'Reordenar PDF', h1: 'Reordenar páginas PDF, gratis',
    lede: 'Ponga un paquete escaneado en orden antes de firmarlo o enviarlo.',
    ui: '<div class="pt" data-pdf-tool="rotate"><div class="pt-drop"><label for="pt-file">Elegir un PDF</label><input id="pt-file" class="pt-file" type="file" accept="application/pdf,.pdf"></div><p style="margin:0"><button type="button" class="pt-all" style="border:1px solid #CBD5E1;background:#fff;border-radius:8px;padding:6px 12px;cursor:pointer">↻ Girar todas las páginas 90°</button></p><ul class="pt-list pt-pages"></ul><button type="button" class="s-btn big pt-go" hidden>Descargar PDF</button></div>',
    about: card('<h2>Cómo reordenar páginas</h2><ol class="steps"><li>Elija el PDF.</li><li>Pulse ↑ o ↓ para mover una página.</li><li>Descargue. El PDF sigue el orden de la lista.</li></ol><p>Para unir archivos separados, use <a href="/es/merge-pdf">unir PDF</a>.</p>'),
    faqs: [['¿Cambia el archivo original?', 'No. Se descarga un PDF nuevo en el orden que eligió.'], ['¿Puedo reordenar y girar a la vez?', 'Sí. Mueva las páginas, gire las que estén de lado y descargue una vez.']]
  }),
  pdfTool({
    path: '/es/make-pdf-signable', enPath: '/make-pdf-signable', name: 'Hacer un PDF firmable',
    title: 'Agregar una página de firmas a un PDF gratis',
    description: 'Agregue una página con líneas de firma, nombre y fecha para hasta 4 personas. Gratis y sin subir el archivo.',
    crumb: 'PDF firmable', h1: 'Hacer firmable un PDF o una imagen',
    lede: 'Agregue una página de firmas a un PDF, o convierta fotos en un PDF con líneas para firmar.',
    ui: '<div class="pt" data-pdf-tool="signable"><div class="pt-drop"><label for="pt-file">Elegir un PDF o imágenes JPG/PNG</label><input id="pt-file" class="pt-file" type="file" multiple accept="application/pdf,.pdf,image/jpeg,image/png"></div><label>Título de la página de firmas<input type="text" class="pt-title" value="Firmas" maxlength="80"></label><label>Número de firmantes<select class="pt-signers"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label><button type="button" class="s-btn big pt-go" hidden>Crear PDF firmable</button></div>',
    about: card('<h2>Qué hace</h2><ul><li>Convierte fotos JPG o PNG en páginas PDF.</li><li>Agrega una página final con firma, nombre y fecha para cada persona.</li><li>Todo se queda en su dispositivo.</li></ul><p>Para un registro de quién firmó y cuándo, envíe el PDF para firma.</p>'),
    faqs: [['¿Bastan las líneas de firma?', 'Sirven para imprimir y firmar a mano. Para firma electrónica, envíe el documento y conserve el certificado.'], ['¿Puedo poner la firma dentro de la página?', 'Sí. Suba el PDF a Easy Digital Signatures y coloque los campos donde hagan falta.']]
  }),
  widgetPage(SIGNATURE_PNG_PAGE, '/es/transparent-signature-png', '/transparent-signature-png', 'PNG de firma transparente gratis', 'Cree un PNG de firma con fondo transparente. Escriba o dibuje y descargue. Nada se sube.', 'PNG de firma', 'Crear un PNG de firma transparente', 'Escriba o dibuje la firma y descargue un PNG recortado, sin fondo.', card('<h2>Para qué sirve</h2><p>El PNG se puede colocar en un documento propio. No prueba por sí solo quién firmó. Para eso, envíe una solicitud de firma.</p>'), [['¿El fondo es transparente?', 'Sí. El PNG descargado no lleva el fondo blanco del lienzo.'], ['¿Funciona en el teléfono?', 'Sí, en el navegador del teléfono.'], ['¿Es gratis?', 'Sí. No pide cuenta y el PNG se descarga en su dispositivo.']]),
  widgetPage(INITIALS_PAGE, '/es/initials-generator', '/initials-generator', 'Generador de iniciales gratis', 'Convierta un nombre en iniciales y descargue un PNG transparente. Nada se sube.', 'Iniciales', 'Generador de iniciales', 'Escriba su nombre y descargue las iniciales como imagen transparente.', card('<h2>Cuándo usar iniciales</h2><p>Las iniciales marcan que revisó una página o un cambio. No sustituyen la firma que pide el documento.</p>'), [['¿Puedo elegir el estilo?', 'Sí. Escriba el nombre y compare los estilos antes de descargar.'], ['¿El archivo se sube?', 'No. Las iniciales se crean en su navegador.'], ['¿Es gratis?', 'Sí. No pide cuenta y no pone marca de agua.']]),
  widgetPage(FONT_PICKER_PAGE, '/es/signature-font-picker', '/signature-font-picker', 'Elegir una fuente de firma gratis', 'Compare estilos de firma lado a lado y descargue el que elija. Nada se sube.', 'Fuentes de firma', 'Elegir una fuente para su firma', 'Escriba su nombre, compare los estilos y descargue la firma.', card('<h2>Después de elegir</h2><p>Descargue la imagen o firme el PDF directamente en el firmador gratuito.</p>'), [['¿Cuántos estilos hay?', 'La herramienta muestra varios estilos de letra manuscrita para comparar.'], ['¿Puedo usarla en un PDF?', 'Sí. Descargue la imagen o dibuje la firma en el firmador de PDF.'], ['¿Es gratis?', 'Sí. Comparar estilos y descargar la firma no pide cuenta.']]),
  widgetPage(PHOTO_SIGNATURE_PAGE, '/es/signature-from-photo', '/signature-from-photo', 'Firma desde una foto, fondo transparente', 'Quite el papel de la foto de una firma y descargue un PNG transparente. Nada se sube.', 'Firma desde foto', 'Crear una firma desde una foto', 'Suba una foto de su firma en papel blanco. El fondo se quita en su dispositivo.', card('<h2>Consejo</h2><p>Firme con tinta oscura sobre papel blanco y fotografíe la firma de frente, con buena luz.</p>'), [['¿Qué foto funciona mejor?', 'Una firma oscura sobre papel blanco, sin sombras fuertes.'], ['¿La foto se sube?', 'No. El fondo se quita en su navegador.'], ['¿Es gratis?', 'Sí. Puede crear la firma sin cuenta.']]),
  es({
    path: '/es/esignature-cost-calculator',
    enPath: '/esignature-cost-calculator',
    title: 'Calculadora de costo de firma electrónica',
    description: 'Compare un año de pago por documento con planes de DocuSign, Dropbox Sign, Adobe y PandaDoc. Los precios de lista tienen fecha de revisión.',
    crumb: 'Calculadora de costo', eyebrow: 'Calculadora',
    h1: 'Calculadora de costo de firma electrónica',
    lede: 'Indique cuántos documentos envía al mes y compare el costo de un año. Confirme siempre el precio actual en el sitio de cada empresa.',
    body: [
      card(`<h2>Cómo comparar</h2><p>Un plan mensual se paga también en los meses sin envíos. El pago por documento cobra solo cuando envía. El primer documento de Easy Digital Signatures es gratis. Después, $1 cada uno, 10 por $5 o 50 por $10.</p><p>La calculadora interactiva y los precios de lista, con la fecha en que se revisaron, están en la <a href="/esignature-cost-calculator">página en inglés</a>. Los precios cambian.</p>${send}`),
      card(`<h2>Nuestro precio</h2>${price}`)
    ].join('\n'),
    faqs: [
      ['¿Qué opción es más barata?', 'Depende del volumen. Si envía pocos documentos, pagar por documento suele costar menos que un plan mensual.'],
      ['¿Los precios de otras empresas están al día?', 'La página en inglés muestra la fecha de revisión. Confirme el precio en el sitio del proveedor.'],
      ['¿Quien firma paga?', 'En Easy Digital Signatures, no.']
    ]
  }),

  es({
    path: '/es/blog/alternativas-docusign-pequena-empresa',
    enPath: '/blog/docusign-alternatives-for-small-business',
    title: 'Alternativas a DocuSign para una pequeña empresa',
    description: 'Cómo comparar alternativas a DocuSign: costo de un año, cuentas de quien firma, límites de sobres y cuándo basta pagar por documento.',
    crumb: 'Alternativas a DocuSign', eyebrow: 'Guía',
    h1: 'Alternativas a DocuSign para una pequeña empresa',
    lede: 'Una pequeña empresa no suele enviar contratos todos los días. Compare el costo del año, no solo el precio mensual.',
    body: [
      card('<h2>Empiece por el volumen real</h2><p>Cuente los documentos que envió el año pasado. Si el número es bajo, un plan anual cobra también los meses quietos. Un plan puede seguir siendo la mejor opción si necesita integraciones, inicio de sesión único o administración de muchos usuarios.</p><p>Esta guía es información general. No es una reseña pagada y no incluye calificaciones.</p>'),
      card('<h2>Qué comparar</h2><ul><li>El costo de 12 meses al volumen real</li><li>Si el precio es por usuario</li><li>Si hay un límite de sobres o envíos</li><li>Si quien firma debe crear una cuenta</li><li>Qué ocurre en un mes sin envíos</li></ul><p>Los precios de lista están en <a href="/es/docusign-alternative">la alternativa a DocuSign</a> y en <a href="/docusign-alternatives">la comparación en inglés</a>. Confirme el precio actual en el sitio de cada empresa.</p>'),
      card(`<h2>Cuándo pagar por documento</h2>${price}<p>El pago por documento encaja cuando el volumen es irregular. Un plan de equipo puede costar menos si varias personas envían documentos todos los días.</p>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Qué debo comparar además del precio mensual?', 'El costo del año, si quien firma necesita cuenta, los límites de envío y si paga en un mes sin envíos.'],
      ['¿Un plan gratis basta?', 'A veces, si su volumen cabe en el límite mensual. Revise el límite actual en la página de precios del proveedor.']
    ]
  }),
  es({
    path: '/es/blog/cuanto-cuesta-la-firma-electronica',
    enPath: '/blog/how-much-does-e-signature-software-cost',
    title: 'Cuánto cuesta un programa de firma electrónica',
    description: 'El costo depende del plan, del número de usuarios y de cuántos documentos envía. Compare un año completo, no solo el precio del mes.',
    crumb: 'Costo de la firma electrónica', eyebrow: 'Guía',
    h1: 'Cuánto cuesta la firma electrónica',
    lede: 'Dos herramientas con un precio mensual parecido pueden costar distinto en un año. Multiplique el plan real por 12 y por las personas que envían.',
    body: [
      card('<h2>Qué cambia el precio</h2><p>Algunos planes se cobran por usuario. Otros limitan los sobres al mes o al año. Un plan anual suele mostrar un precio mensual más bajo, pero se paga el año. Los impuestos y los complementos, como la verificación de identidad, pueden ir aparte.</p>'),
      card(`<h2>Pago por documento</h2>${price}<p>Quien firma no paga. Si solo firma su propio PDF, el firmador gratuito no usa un crédito.</p><p><a href="/es/esignature-cost-calculator">Ver la calculadora</a> · <a href="/es/e-signature-pricing">Ver precios</a></p>`),
      card('<h2>Antes de comprar</h2><p>Lea la página de precios del proveedor el día que decida. Los planes cambian. Esta página no es una cotización.</p>')
    ].join('\n'),
    faqs: [
      ['¿Por qué dos planes parecidos cuestan distinto?', 'Uno puede cobrarse al año, limitar los sobres o cobrarse por usuario.'],
      ['¿Paga quien firma?', 'En Easy Digital Signatures, no. Paga quien envía.']
    ]
  }),
  es({
    path: '/es/blog/enviar-pdf-para-firma-gratis',
    enPath: '/blog/how-to-send-a-pdf-for-signature-for-free',
    title: 'Cómo enviar un PDF para firma gratis',
    description: 'El primer documento es gratis después de verificar el correo. Suba el PDF, coloque los campos y envíe un enlace. Quien firma no necesita cuenta.',
    crumb: 'Enviar un PDF gratis', eyebrow: 'Guía',
    h1: 'Enviar un PDF para firma, con el primer documento gratis',
    lede: 'Firmar su propio PDF es gratis y no pide cuenta. Enviar el primer documento a otra persona también es gratis después de verificar el correo.',
    body: [
      card('<h2>Si solo usted firma</h2><p>Use <a href="/es/sign-pdf-online">firmar PDF en línea</a>. El archivo se queda en su navegador. Descargue el PDF firmado y envíelo usted.</p>'),
      card(`<h2>Si otra persona debe firmar</h2><ol class="steps"><li>Cree una cuenta y verifique el correo.</li><li>Suba el PDF final.</li><li>Agregue a cada firmante y coloque firma, fecha e iniciales.</li><li>Envíe. Cada persona abre el enlace y firma en el navegador.</li></ol>${send}`),
      card(`<h2>Después del documento gratis</h2>${price}`)
    ].join('\n'),
    faqs: [
      ['¿Puedo enviar un PDF para firma gratis?', 'El primer documento es gratis después de verificar el correo. Firmar su propio PDF no usa ese documento.'],
      ['¿La otra persona necesita una cuenta?', 'No. Abre el enlace del correo y firma en el navegador.']
    ]
  }),
  es({
    path: '/es/blog/firmar-un-contrato-en-linea',
    enPath: '/blog/how-to-get-a-contract-signed-online',
    title: 'Cómo conseguir que firmen un contrato en línea',
    description: 'Revise nombres, fechas y precio, envíe el PDF final y pida a cada parte que firme desde un enlace. Guarde el PDF firmado y el certificado.',
    crumb: 'Firmar un contrato en línea', eyebrow: 'Guía',
    h1: 'Cómo conseguir que un contrato se firme en línea',
    lede: 'Envíe el PDF final, no un borrador. Cada parte firma desde su enlace y todos reciben la misma copia.',
    body: [
      card('<h2>Antes de enviar</h2><p>Revise nombres, fechas, precio y las líneas de firma. Si el contrato todavía cambia, espere. Un documento firmado no se edita: si cambian los términos, envíe uno nuevo.</p>'),
      card(`<h2>Pasos</h2><ol class="steps"><li>Suba el PDF final.</li><li>Agregue a cada parte con el correo que sí revisa.</li><li>Coloque firma, fecha e iniciales.</li><li>Active el orden de firma si usted debe firmar al final.</li><li>Cuando todos firmen, guarde el PDF y el certificado.</li></ol>${send}`),
      card('<h2>Si alguien no firma</h2><p>Puede enviar un recordatorio. Si el enlace vence, envíe una solicitud nueva. No pida que le reenvíen una foto de la firma si necesita un registro.</p>')
    ].join('\n'),
    faqs: [
      ['¿Qué reviso antes de enviar?', 'Nombres, fechas, precio y líneas de firma. Envíe el PDF final.'],
      ['¿Qué guardo al terminar?', 'El PDF firmado y el certificado de auditoría, junto con el contrato.']
    ]
  }),
  es({
    path: '/es/blog/conservar-registros-de-firma',
    enPath: '/blog/electronic-signature-record-keeping',
    title: 'Cómo conservar registros de firma electrónica',
    description: 'Guarde el PDF firmado y el certificado de auditoría. No edite el PDF firmado. El tiempo que debe conservar un registro depende del documento.',
    crumb: 'Conservar registros', eyebrow: 'Guía',
    h1: 'Conservar los registros de una firma electrónica',
    lede: 'El PDF firmado muestra el documento. El certificado muestra quién firmó y cuándo. Guarde los dos.',
    body: [
      card('<h2>Qué guardar</h2><p>Guarde el PDF firmado y el certificado en la misma carpeta del contrato. El certificado incluye correos, horas y huellas del archivo. Puede comprobar un PDF en la página de verificación.</p>'),
      card('<h2>No edite el archivo firmado</h2><p>Si cambia el texto después de firmar, el archivo ya no es el que se firmó. Envíe un documento nuevo.</p>'),
      card('<h2>Cuánto tiempo guardarlo</h2><p>Depende del tipo de documento y de la ley que aplique. Esta guía no es asesoría legal. Pregunte a un profesional cuánto tiempo debe conservar su caso.</p>')
    ].join('\n'),
    faqs: [
      ['¿Qué debo guardar después de firmar?', 'El PDF firmado y el certificado de auditoría.'],
      ['¿Puedo editar un PDF firmado?', 'No. Si cambian los términos, envíe un documento nuevo para una firma nueva.']
    ]
  }),
  es({
    path: '/es/blog/pago-por-documento-o-suscripcion',
    enPath: '/blog/when-to-use-pay-per-document-e-signature',
    title: 'Cuándo conviene pagar por documento y no una suscripción',
    description: 'El pago por documento encaja si el volumen es irregular. Una suscripción puede convenir si varias personas envían documentos todos los días.',
    crumb: 'Pago por documento', eyebrow: 'Guía',
    h1: 'Cuándo usar firma electrónica de pago por documento',
    lede: 'Un mes sin envíos no cuesta nada si paga por documento. Una suscripción se paga igual.',
    body: [
      card(`<h2>Cuándo encaja</h2>${price}<p>Encaja si envía contratos, arrendamientos o acuerdos solo cuando hay un trato, y no quiere una cuota mensual.</p>`),
      card('<h2>Cuándo un plan puede ser mejor</h2><p>Si varias personas envían documentos todos los días y necesita controles de administración o integraciones, un plan de un proveedor más grande puede encajar mejor. Compare el costo del año.</p>'),
      card(`<h2>Probar con un documento</h2><p>El primer documento es gratis. Puede enviar una muestra a su propio correo y ver el enlace de firma.</p>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Cuándo no conviene pagar por documento?', 'Si varias personas envían documentos todos los días y necesita administración de equipo o integraciones.'],
      ['¿Cuánto cuesta un mes sin envíos?', 'Con pago por documento, un mes sin envíos no cuesta nada.']
    ]
  }),

  es({
    path: '/es/firmar-pdf-sin-imprimir',
    enPath: '/how-to-sign-a-pdf-without-printing',
    title: 'Cómo firmar un PDF sin imprimirlo',
    description: 'Firme un PDF sin imprimir. Ábralo en el navegador, agregue la firma y descargue. Si otra persona debe firmar, envíe un enlace.',
    crumb: 'Firmar sin imprimir', eyebrow: 'Guía',
    h1: 'Firmar un PDF sin imprimirlo',
    lede: 'No hace falta imprimir, firmar y escanear. Abra el PDF, agregue la firma y descargue el archivo.',
    body: [
      card('<h2>Pasos</h2><ol class="steps"><li>Abra <a href="/es/sign-pdf-online">firmar PDF en línea</a>.</li><li>Elija el PDF. Se abre en su dispositivo.</li><li>Agregue su firma, la fecha o las iniciales.</li><li>Descargue el PDF firmado.</li></ol>'),
      card(`<h2>Si otra persona también firma</h2><p>No envíe el PDF de ida y vuelta. Súbalo, coloque los campos y envíe un enlace a cada persona.</p>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Necesito una impresora?', 'No. Puede firmar en el navegador del teléfono o de la computadora.'],
      ['¿El PDF se sube?', 'No, si usa el firmador gratuito. El archivo se queda en su dispositivo.'],
      ['¿Sirve para un contrato con otra persona?', 'Para su propia copia, sí. Si la otra parte debe firmar, envíe una solicitud de firma.']
    ]
  }),
  es({
    path: '/es/firmar-un-contrato-en-linea',
    enPath: '/how-to-sign-a-contract-online',
    title: 'Cómo firmar un contrato en línea',
    description: 'Firme un contrato en línea desde el enlace del correo o con el firmador gratuito. Lea el documento antes de firmar.',
    crumb: 'Firmar un contrato', eyebrow: 'Guía',
    h1: 'Firmar un contrato en línea',
    lede: 'Lea el contrato completo, firme en el lugar indicado y guarde la copia final.',
    body: [
      card('<h2>Si le enviaron un enlace</h2><ol class="steps"><li>Abra el enlace del correo.</li><li>Lea todas las páginas.</li><li>Agregue su firma, iniciales y fecha donde se lo pidan.</li><li>Termine. Recibirá el PDF firmado.</li></ol>'),
      card('<h2>Si solo usted firma su copia</h2><p>Use <a href="/es/sign-pdf-online">firmar PDF</a>, descargue el archivo y devuélvalo a quien se lo pidió.</p>'),
      card(`<h2>Si usted envía el contrato</h2>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Necesito instalar un programa?', 'No. El enlace y el firmador funcionan en el navegador.'],
      ['¿Debo leer el contrato antes de firmar?', 'Sí. Firme solo después de leer todas las páginas y los anexos.'],
      ['¿Qué copia guardo?', 'El PDF firmado. Si lo envió para firma, guarde también el certificado.']
    ]
  }),
  es({
    path: '/es/pedir-a-un-cliente-que-firme',
    enPath: '/how-to-get-a-client-to-sign-a-document',
    title: 'Cómo pedir a un cliente que firme un documento',
    description: 'Envíe el documento final, use el correo que el cliente sí revisa y pida la firma con un enlace. Un recordatorio ayuda si no responde.',
    crumb: 'Pedir una firma', eyebrow: 'Guía',
    h1: 'Pedir a un cliente que firme un documento',
    lede: 'Envíe el PDF final y un enlace. El cliente firma en el teléfono, sin crear una cuenta.',
    body: [
      card('<h2>Antes de enviar</h2><p>Confirme el nombre, el correo y que el documento ya no va a cambiar. Diga en una frase qué debe firmar y para cuándo.</p>'),
      card(`<h2>Pasos</h2><ol class="steps"><li>Suba el PDF.</li><li>Agregue al cliente como firmante.</li><li>Coloque firma y fecha.</li><li>Envíe el enlace.</li><li>Si no responde, envíe un recordatorio.</li></ol>${send}`),
      card('<h2>Si el cliente no puede abrir el enlace</h2><p>Pida que revise spam y que use el mismo correo al que envió la solicitud. No envíe la firma como imagen si necesita un registro.</p>')
    ].join('\n'),
    faqs: [
      ['¿El cliente necesita una cuenta?', 'No. Abre el enlace y firma en el navegador.'],
      ['¿Puedo firmar yo también?', 'Sí. Agréguese como firmante, al principio o al final.'],
      ['¿Qué hago si no firma?', 'Envíe un recordatorio. Si el enlace venció, envíe una solicitud nueva.']
    ]
  }),
  es({
    path: '/es/crear-una-firma-electronica',
    enPath: '/how-to-create-an-electronic-signature',
    title: 'Cómo crear una firma electrónica',
    description: 'Cree una firma electrónica dibujándola, escribiendo su nombre o usando una foto. Luego colóquela en el PDF o envíe el documento para firma.',
    crumb: 'Crear una firma electrónica', eyebrow: 'Guía',
    h1: 'Crear una firma electrónica',
    lede: 'Puede dibujar la firma, escribir su nombre o partir de una foto. La intención de firmar importa más que el dibujo.',
    body: [
      card('<h2>Tres formas</h2><ul><li>Dibujar la firma con el dedo, el ratón o el lápiz.</li><li>Escribir el nombre y elegir un estilo en el <a href="/es/signature-generator">generador de firmas</a>.</li><li>Firmar en papel, fotografiar la firma y quitar el fondo.</li></ul>'),
      card('<h2>Dónde usarla</h2><p>Para su propia copia, coloque la firma en <a href="/es/sign-pdf-online">firmar PDF</a>. Si otras personas deben firmar, envíe el documento. Una imagen compartida no registra quién la pegó.</p>'),
      card('<h2>Esto no es asesoría legal</h2><p>En Estados Unidos, la ley ESIGN y las leyes estatales suelen reconocer la firma electrónica en muchos contratos, con excepciones. Consulte a un abogado sobre su documento.</p>')
    ].join('\n'),
    faqs: [
      ['¿Una firma escrita con el teclado es válida?', 'Puede serlo si la persona tuvo la intención de firmar. Las reglas dependen del documento. Esto no es asesoría legal.'],
      ['¿Debo guardar la imagen de mi firma?', 'Guárdela en un lugar privado. Quien tenga la imagen puede pegarla en otro documento.'],
      ['¿Puedo crear la firma en el teléfono?', 'Sí. Puede dibujarla o escribirla en el navegador del teléfono.']
    ]
  }),
  es({
    path: '/es/agregar-firma-a-un-pdf',
    enPath: '/how-to-add-a-signature-to-a-pdf',
    title: 'Cómo agregar una firma a un PDF',
    description: 'Agregue una firma a un PDF en el navegador. Dibuje, escriba o suba la firma, colóquela en la línea y descargue el archivo.',
    crumb: 'Agregar firma a un PDF', eyebrow: 'Guía',
    h1: 'Agregar una firma a un PDF',
    lede: 'Abra el PDF, agregue la firma y colóquela en la línea. Descargue el archivo firmado.',
    body: [
      card('<h2>Pasos</h2><ol class="steps"><li>Abra <a href="/es/sign-pdf-online">firmar PDF en línea</a>.</li><li>Elija el PDF.</li><li>Toque Firma y dibuje, escriba o suba su firma.</li><li>Arrastre la firma a la línea y cambie el tamaño si hace falta.</li><li>Descargue el PDF.</li></ol>'),
      card('<h2>Fecha e iniciales</h2><p>Si el formulario lo pide, agregue la fecha y las iniciales en la misma sesión, antes de descargar.</p>'),
      card(`<h2>Si el PDF lo debe firmar otra persona</h2>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Puedo mover la firma después de colocarla?', 'Sí, antes de descargar. Después, la firma queda en el PDF.'],
      ['¿Funciona con un PDF escaneado?', 'Sí. La firma se coloca encima de la página.'],
      ['¿Necesito Adobe?', 'No. El firmador funciona en el navegador.']
    ]
  }),
  es({
    path: '/es/firma-electronica-para-arrendadores',
    enPath: '/free-e-signature-for-landlords',
    title: 'Firma electrónica gratis para arrendadores',
    description: 'Envíe un contrato de arrendamiento, una renovación o un anexo para firma. El primer documento es gratis. Use el formulario que exige su estado.',
    crumb: 'Arrendadores', eyebrow: 'Arrendadores',
    h1: 'Firma electrónica para arrendadores',
    lede: 'Envíe el contrato o la renovación y reciba la firma sin imprimir. Cada inquilino firma desde su enlace.',
    body: [
      card('<h2>Documentos habituales</h2><ul><li>Contrato de arrendamiento</li><li>Renovación</li><li>Anexos de mascotas, estacionamiento o servicios</li><li>Aviso de cambio de renta, cuando la ley permite enviarlo así</li></ul><p>Algunos avisos de una vivienda principal tienen reglas distintas. Esto no es asesoría legal.</p>'),
      card(`<h2>Cómo enviarlo</h2><p>Use el formulario que exige su estado o su ciudad. Súbalo, agregue a cada inquilino y envíe.</p>${price}${send}`),
      card('<h2>Plantilla general</h2><p>Hay una <a href="/rental-agreement-template">plantilla de arrendamiento</a> en inglés. No reemplaza el formulario oficial de su estado.</p>')
    ].join('\n'),
    faqs: [
      ['¿Cada inquilino puede firmar por separado?', 'Sí. Cada persona recibe su enlace. El documento se completa cuando todos firman.'],
      ['¿El primer documento es gratis?', 'Sí, después de verificar el correo.'],
      ['¿Puedo enviar avisos de desalojo por este medio?', 'Algunos avisos están excluidos de la entrega electrónica. Consulte la ley de su estado.']
    ]
  }),
  es({
    path: '/es/firma-electronica-para-contratistas',
    enPath: '/free-e-signature-for-contractors',
    title: 'Firma electrónica gratis para contratistas',
    description: 'Envíe presupuestos, órdenes de cambio y contratos de contratista para firma. El primer documento es gratis.',
    crumb: 'Contratistas', eyebrow: 'Contratistas',
    h1: 'Firma electrónica para contratistas',
    lede: 'El cliente firma el presupuesto o la orden de cambio desde el teléfono, antes de empezar el trabajo.',
    body: [
      card('<h2>Documentos habituales</h2><ul><li>Presupuesto o propuesta</li><li>Contrato de obra</li><li>Orden de cambio</li><li>Acta de terminación</li></ul>'),
      card(`<h2>Precio</h2>${price}<p>Un crédito cubre el documento, aunque firmen el cliente y el contratista.</p>${send}`),
      card('<h2>Orden de cambio</h2><p>Si el precio o el alcance cambian, envíe la orden de cambio para firma antes de hacer el trabajo extra. No edite el contrato ya firmado.</p>')
    ].join('\n'),
    faqs: [
      ['¿El cliente necesita una cuenta?', 'No. Firma desde el enlace del correo.'],
      ['¿Puedo enviar una orden de cambio?', 'Sí. Súbala como un documento nuevo y pida la firma.'],
      ['¿El primer documento es gratis?', 'Sí. Después de verificar el correo, el primer documento es gratis.']
    ]
  }),
  es({
    path: '/es/firma-electronica-para-pequenas-empresas',
    enPath: '/free-e-signature-for-small-business',
    title: 'Firma electrónica gratis para pequeñas empresas',
    description: 'Envíe contratos, acuerdos de confidencialidad y propuestas para firma. El primer documento es gratis. Sin suscripción.',
    crumb: 'Pequeñas empresas', eyebrow: 'Pequeñas empresas',
    h1: 'Firma electrónica para pequeñas empresas',
    lede: 'Envíe el documento cuando el trato está listo y pague solo cuando envía.',
    body: [
      card('<h2>Documentos habituales</h2><ul><li>Contratos de servicio</li><li>Acuerdos de confidencialidad</li><li>Propuestas y aprobaciones</li><li>Cartas de oferta</li></ul>'),
      card(`<h2>Precio</h2>${price}${send}`),
      card('<h2>Cuando un plan mensual puede convenir</h2><p>Si varias personas envían documentos todos los días y necesitan integraciones o administración de equipo, compare un plan de otro proveedor. Vea <a href="/es/blog/alternativas-docusign-pequena-empresa">alternativas a DocuSign</a>.</p>')
    ].join('\n'),
    faqs: [
      ['¿Hay una cuota mensual?', 'No. Después del documento gratis, paga solo cuando envía.'],
      ['¿Quien firma necesita una cuenta?', 'No. Abre el enlace del correo y firma en el navegador.'],
      ['¿Puedo guardar plantillas?', 'Sí. Puede guardar un documento con los campos ya colocados y reutilizarlo.']
    ]
  }),
  es({
    path: '/es/firmar-renovacion-de-arrendamiento',
    enPath: '/e-sign-a-lease-renewal',
    title: 'Firmar una renovación de arrendamiento en línea',
    description: 'Envíe la renovación del contrato para firma. Cada inquilino firma desde su enlace. Guarde el PDF firmado y el certificado.',
    crumb: 'Renovación de arrendamiento', eyebrow: 'Arrendamiento',
    h1: 'Firmar una renovación de arrendamiento',
    lede: 'Envíe la renovación final, no un borrador. Cada inquilino firma desde su enlace.',
    body: [
      card('<h2>Antes de enviar</h2><p>Revise la renta nueva, las fechas y los nombres. Use el formulario que exige su estado si hay uno. Algunos avisos de vivienda tienen reglas propias. Esto no es asesoría legal.</p>'),
      card(`<h2>Pasos</h2><ol class="steps"><li>Suba la renovación.</li><li>Agregue a cada inquilino y al arrendador.</li><li>Coloque firma y fecha.</li><li>Envíe y guarde el PDF firmado con el certificado.</li></ol>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Todos los inquilinos deben firmar?', 'Si el contrato lo exige, agregue a cada uno. El documento se completa cuando firman todos.'],
      ['¿Puedo cambiar la renta después de firmar?', 'No edite el PDF firmado. Envíe un documento nuevo.'],
      ['¿El primer documento es gratis?', 'Sí. Después de verificar el correo, el primer documento es gratis.']
    ]
  }),
  es({
    path: '/es/firmar-un-w-9',
    enPath: '/e-sign-a-w-9',
    title: 'Firmar un formulario W-9 en línea',
    description: 'Firme un W-9 en el navegador o envíelo para firma. Use el formulario oficial del IRS. Esto no es asesoría fiscal.',
    crumb: 'Firmar un W-9', eyebrow: 'Formularios',
    h1: 'Firmar un formulario W-9',
    lede: 'Descargue el W-9 oficial, complételo y fírmelo. Si otra persona debe firmarlo, envíelo para firma.',
    body: [
      card('<h2>Use el formulario oficial</h2><p>El W-9 lo publica el IRS. Descargue la versión vigente del sitio del IRS. Esta página no reemplaza ese formulario y no es asesoría fiscal.</p>'),
      card('<h2>Si usted firma su propio W-9</h2><p>Complete el PDF y fírmelo con <a href="/es/sign-pdf-online">firmar PDF</a>. Devuelva el archivo a quien se lo pidió, por el medio que esa persona indicó.</p>'),
      card(`<h2>Si usted pide el W-9</h2><p>Envíe el formulario en blanco para firma, o pida que se lo devuelvan firmado. Guarde el PDF firmado con sus registros.</p>${send}`)
    ].join('\n'),
    faqs: [
      ['¿Puedo firmar un W-9 electrónicamente?', 'Muchas empresas aceptan un W-9 firmado electrónicamente. Quien lo pide puede exigir su propio proceso. Confirme con esa empresa.'],
      ['¿Esta página es asesoría fiscal?', 'No. Use el formulario oficial y pregunte a un profesional si tiene dudas.'],
      ['¿El firmador sube el W-9?', 'No. El firmador gratuito abre el PDF en su dispositivo.']
    ]
  })
]

export const ES_MORE = ES_MORE_RAW.map((page, i, all) => ({
  ...page,
  related: {
    name: 'Español',
    links: [1, 2, 3, 4, 5, 6].map(n => all[(i + n) % all.length]).map(item => [item.path, item.crumb || item.h1])
  }
}))
