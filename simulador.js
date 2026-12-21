/* ═══════════════════════════════════════════════════════════════════
   SimulaTuIsapre — SIMULADOR (un solo archivo para todo el sitio)
   Lo usan la portada (/) y Compara isapres (/comparar-isapres/).
   Lo que se arregla aquí queda arreglado en las dos páginas.
   Cada página solo pone marcadores donde va cada pieza:
     <div data-sti="ficha"></div>        → formulario de 4 pasos
     <div data-sti="resultados"></div>   → planes que calzan
     <div data-sti="asesoria"></div>     → pedir el informe gratis
   Requiere cargar antes /planes_data.js y /simulador.css.
   ═══════════════════════════════════════════════════════════════════ */

/* ── Piezas del simulador (HTML) ── */
const STI_PIEZAS = {
 "ficha": "<div class=\"ficha\" id=\"simulador\">\n    <div class=\"ficha-head\">\n      <div class=\"t\">Simula tu plan</div>\n      <div class=\"folio\" id=\"folio\">FICHA Nº —</div>\n    </div>\n    <div class=\"aviso-informe\" style=\"background:#DCEEF8;color:var(--tinta);font-size:13.5px;line-height:1.45;padding:10px 22px;border-bottom:1px solid var(--linea)\">Simula en 4 pasos, elige tu plan y recibe tu <b>informe gratis</b> por WhatsApp o correo.</div>\n    <div class=\"pasos\" aria-hidden=\"true\">\n      <div class=\"paso-dot on\" data-p=\"1\"></div><div class=\"paso-dot\" data-p=\"2\"></div><div class=\"paso-dot\" data-p=\"3\"></div><div class=\"paso-dot\" data-p=\"4\"></div>\n    </div>\n\n    <!-- Paso 1: renta -->\n    <div class=\"ficha-body paso\" data-paso=\"1\">\n      <p class=\"paso-num\" style=\"font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--gris);margin:0 0 4px\">Paso 1 de 4</p>\n      <h2>¿Cuál es tu sueldo?</h2>\n      <p class=\"ayuda\">El sueldo antes de descuentos: el imponible de tu liquidación.</p>\n      <label class=\"campo\" for=\"renta\">Sueldo imponible mensual (antes de descuentos)</label>\n      <div class=\"monto-input\"><span class=\"peso\">$</span><input type=\"text\" id=\"renta\" inputmode=\"numeric\" placeholder=\"Ej.: 1.758.244\" autocomplete=\"off\"></div>\n      <div class=\"calc-7\" id=\"calc7\">Tu 7% para salud: <b>—</b></div>\n      <div class=\"nav-pasos\"><button class=\"btn btn-verde\" onclick=\"irPaso(2)\">Continuar →</button></div>\n      <p class=\"mini-nota\">Tu 7% aparece al momento.</p>\n    </div>\n\n    <!-- Paso 2: edad y cargas -->\n    <div class=\"ficha-body paso oculto\" data-paso=\"2\">\n      <p class=\"paso-num\" style=\"font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--gris);margin:0 0 4px\">Paso 2 de 4</p>\n      <h2>¿Quiénes entran al plan?</h2>\n      <p class=\"ayuda\">El precio depende de la edad de cada persona. <b>No te preguntamos tu sexo:</b> desde 2020 no influye en el precio.</p>\n      <label class=\"campo\" for=\"edadTit\">Tu edad</label>\n      <input type=\"text\" id=\"edadTit\" class=\"edad-input\" inputmode=\"numeric\" maxlength=\"2\" placeholder=\"Ej: 38\" autocomplete=\"off\">\n      <label class=\"campo\">Cargas <span class=\"opc\">(opcional: cónyuge, hijos u otras personas)</span></label>\n      <div class=\"cargas-lista\" id=\"cargasLista\"></div>\n      <button class=\"btn btn-fantasma\" type=\"button\" style=\"margin-top:10px\" onclick=\"agregarCarga()\">+ Agregar carga</button>\n      <p class=\"err\" id=\"err2\" role=\"alert\"></p>\n      <div class=\"nav-pasos\"><button class=\"btn btn-fantasma\" onclick=\"irPaso(1)\">← Volver</button><button class=\"btn btn-verde\" onclick=\"irPaso(3)\">Continuar →</button></div>\n      <p class=\"mini-nota\">Precio con la tabla oficial de factores por edad.</p>\n    </div>\n\n    <!-- Paso 3: región -->\n    <div class=\"ficha-body paso oculto\" data-paso=\"3\">\n      <p class=\"paso-num\" style=\"font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--gris);margin:0 0 4px\">Paso 3 de 4</p>\n      <h2>¿En qué región vives?</h2>\n      <p class=\"ayuda\">Mostramos solo planes disponibles en tu región según lo declarado por cada isapre.</p>\n      <label class=\"campo\" for=\"region\">Región</label>\n      <select id=\"region\"></select>\n      <label class=\"campo\">Hoy estás en <span class=\"opc\">(opcional)</span></label>\n      <div class=\"chips\" id=\"prevision\">\n        <button type=\"button\" class=\"chip\" data-v=\"Fonasa\">Fonasa</button>\n        <button type=\"button\" class=\"chip\" data-v=\"Isapre\">Isapre</button>\n        <button type=\"button\" class=\"chip\" data-v=\"No sé\">No sé</button>\n      </div>\n      <div class=\"nav-pasos\"><button class=\"btn btn-fantasma\" onclick=\"irPaso(2)\">← Volver</button><button class=\"btn btn-verde\" onclick=\"irPaso(4)\">Continuar →</button></div>\n      <p class=\"mini-nota\">Datos oficiales y actualizados.</p>\n    </div>\n\n    <!-- Paso 4: prioridad -->\n    <div class=\"ficha-body paso oculto\" data-paso=\"4\">\n      <p class=\"paso-num\" style=\"font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--gris);margin:0 0 4px\">Paso 4 de 4</p>\n      <h2>¿Qué te importa más?</h2>\n      <p class=\"ayuda\">Con esto ordenamos los planes que calzan con tu presupuesto.</p>\n      <div class=\"chips\" id=\"prioridad\">\n        <button class=\"chip on\" data-v=\"hosp\">Mejor cobertura hospitalaria</button>\n        <button class=\"chip\" data-v=\"amb\">Mejor cobertura ambulatoria</button>\n        <button class=\"chip\" data-v=\"precio\">Pagar lo menos posible</button>\n        <button class=\"chip\" data-v=\"libre\">Libre elección de médicos</button>\n      </div>\n      <p class=\"prio-exp\" id=\"prioExp\" aria-live=\"polite\">Que el plan me cubra más si me hospitalizan o me operan.</p>\n      <div class=\"nav-pasos\"><button class=\"btn btn-fantasma\" onclick=\"irPaso(3)\">← Volver</button><button class=\"btn btn-verde\" id=\"btnCalcular\" onclick=\"calcular()\">Ver mis planes →</button></div>\n      <p class=\"mini-nota\">Elige un plan y pide tu informe gratis.</p>\n    </div>\n  </div>",
 "resultados": "<!-- Resultados -->\n<section id=\"resultados\" aria-live=\"polite\">\n  <div class=\"res-head\">\n    <h2>Tus mejores opciones</h2>\n    <p id=\"resSub\"></p>\n    <div class=\"res-meta\" id=\"resMeta\"></div>\n  </div>\n  <div class=\"tickets\" id=\"ticketsWrap\"></div>\n  <div id=\"buscarBox\"></div>\n</section>",
 "asesoria": "<section class=\"asesoria\" id=\"asesoria\">\n  <div class=\"asesoria-card\">\n    <div>\n      <h2>Tu informe gratis, preparado por una persona.</h2>\n      <p>Revisamos el plan que elegiste y te lo enviamos por WhatsApp.</p>\n      <ul>\n        <li>Comparamos las 7 isapres, no trabajamos para ninguna</li>\n        <li>Te decimos también si te conviene quedarte donde estás</li>\n      </ul>\n    </div>\n    <form class=\"lead-form\" id=\"leadForm\" novalidate>\n      <h3>Te enviamos tu informe gratis</h3>\n      <p class=\"sub-f\">Respondemos dentro del día hábil.</p>\n      <div class=\"sin-sim\" id=\"sinSim\">\n        <b>Primero haz tu simulación (1 minuto)</b>\n        Tu informe se prepara con tu renta, tus edades y el plan que elijas.\n        <button type=\"button\" class=\"btn-sim\" id=\"btnSimPrimero\">Simular ahora →</button>\n      </div>\n      <div id=\"leadCampos\" hidden>\n      <div class=\"plan-sel\" id=\"planSel\" hidden></div>\n      <label class=\"campo\" for=\"leadNombre\">Nombre</label>\n      <input type=\"text\" id=\"leadNombre\" autocomplete=\"name\" required>\n      <label class=\"campo\" for=\"leadFono\">WhatsApp</label>\n      <input type=\"tel\" id=\"leadFono\" inputmode=\"tel\" placeholder=\"9 1234 5678\" autocomplete=\"tel\" required>\n      <label class=\"campo\" for=\"leadMail\">Correo (opcional)</label>\n      <input type=\"email\" id=\"leadMail\" autocomplete=\"email\">\n      <label class=\"campo\" for=\"leadClinica\">¿Tienes una clínica de preferencia? <span class=\"opc\">(opcional)</span></label>\n      <input type=\"text\" id=\"leadClinica\" list=\"listaClinicas\" autocomplete=\"off\" placeholder=\"Ej: Clínica Indisa\">\n      <datalist id=\"listaClinicas\"><option value=\"Clínica Alemana\"><option value=\"Clínica Las Condes\"><option value=\"Clínica Santa María\"><option value=\"Clínica Dávila\"><option value=\"Clínica Indisa\"><option value=\"RedSalud\"><option value=\"UC Christus\"><option value=\"Clínica Bupa Santiago\"><option value=\"Clínica Meds\"><option value=\"Clínica Tabancura\"><option value=\"Clínica Vespucio\"><option value=\"Integramédica\"></datalist>\n      <p class=\"ayuda-clinica\">Te decimos si este plan te cubre en esa clínica.</p>\n      <input type=\"text\" id=\"leadWeb\" class=\"hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\">\n      <p class=\"falta-poco\" id=\"faltaPoco\" hidden style=\"cursor:pointer;font-weight:600;text-align:center;background:#FFF4CF;color:var(--tinta);border-radius:10px;padding:10px 14px;font-size:14px;line-height:1.4;margin:16px 0 0\">Solo falta pedir tu informe gratis ↓</p>\n      <div style=\"margin-top:16px\"><button type=\"submit\" class=\"btn btn-verde btn-pedir\">Pedir mi informe gratis</button></div>\n      <p class=\"mini-nota\">Una persona del Equipo SimulaTuIsapre revisa tu informe antes de enviártelo.</p>\n      <p class=\"priv\">Al pedir tu informe, aceptas nuestra <a href=\"/privacidad.html\">política de privacidad</a>.</p>\n      </div>\n    </form>\n    <div class=\"lead-form\" id=\"leadDone\" hidden>\n      <h3 id=\"doneTitulo\">¡Listo!</h3>\n      <p class=\"sub-f\">Este es el folio de tu solicitud:</p>\n      <div class=\"folio-box\" id=\"doneFolio\"></div>\n      <p class=\"done-txt\" id=\"doneCuando\"></p>\n      <button type=\"button\" class=\"btn btn-verde\" onclick=\"enviarWhatsApp()\">¿No se envió? Reintentar por WhatsApp</button>\n      <button type=\"button\" class=\"btn-link\" onclick=\"volverASimular()\">← Volver a simular</button>\n    </div>\n  </div>\n</section>",
 "cookies": "<div class=\"cookies\" id=\"avisoCookies\" hidden role=\"region\" aria-label=\"Aviso de cookies\">\n  <span>Usamos cookies para medir nuestros anuncios. <a href=\"/privacidad.html#cookies\">Más info</a></span>\n  <span><button type=\"button\" class=\"ck-no\" id=\"ckNo\">Rechazar</button> <button type=\"button\" class=\"ck-si\" id=\"ckSi\">Aceptar</button></span>\n</div>"
};
document.querySelectorAll('[data-sti]').forEach(el=>{ if(STI_PIEZAS[el.dataset.sti]) el.outerHTML = STI_PIEZAS[el.dataset.sti]; });
if(!document.getElementById('avisoCookies')) document.body.insertAdjacentHTML('beforeend', STI_PIEZAS.cookies);

/* ═══════════ CONFIGURACIÓN (edita esto) ═══════════ */
const CONFIG = {
  whatsapp: '56926485029',            // número de contacto para leads (editable cuando quieras)
  planillaUrl: 'https://script.google.com/macros/s/AKfycbyv1vZ50G99h6P3a2FfSap5G3fardmihDAujknDFUxMpAY5gTJyWJpmasytmPT6d9Vw/exec',                   // ← dirección de tu planilla (Apps Script, termina en /exec)
  metaPixelId: '1097095299905633',                   // ← ID del píxel de Meta; vacío = sin píxel ni aviso de cookies
  clarityId: 'zf4hucjy3c',            // ← ID de Microsoft Clarity (grabaciones y mapas de clics); vacío = sin Clarity
  formspreeId: '',                    // ← opcional: ID de Formspree para respaldo por correo
  ufFallback: 40844.79            // UF Banco Central al 11-07-2026; solo se usa si ambas APIs fallan
};
/* ══════════════════════════════════════════════════ */

/* Tabla Única de Factores — Circular IF/N°343, Superintendencia de Salud */
const TFU = [
  {max:20, cot:0.6, car:0.6},
  {max:25, cot:0.9, car:0.7},
  {max:35, cot:1.0, car:0.7},
  {max:45, cot:1.3, car:0.9},
  {max:55, cot:1.4, car:1.0},
  {max:65, cot:2.0, car:1.4},
  {max:999,cot:2.4, car:2.2}
];
const TRAMOS = ['Menos de 20','20 a 24','25 a 34','35 a 44','45 a 54','55 a 64','65 o más'];
const REGIONES = [
  {i:15,n:'Arica y Parinacota'},{i:1,n:'Tarapacá'},{i:2,n:'Antofagasta'},{i:3,n:'Atacama'},
  {i:4,n:'Coquimbo'},{i:5,n:'Valparaíso'},{i:13,n:'Metropolitana'},{i:6,n:"O'Higgins"},
  {i:7,n:'Maule'},{i:16,n:'Ñuble'},{i:8,n:'Biobío'},{i:9,n:'Araucanía'},
  {i:14,n:'Los Ríos'},{i:10,n:'Los Lagos'},{i:11,n:'Aysén'},{i:12,n:'Magallanes'}
];

/* Prima GES por persona (UF/mes) — verificada por la Superintendencia de Salud, vigente desde enero 2026 (GES 90).
   Revisar cuando la Superintendencia publique nuevos valores. */
const GES = {'Banmédica':0.778,'Colmena':1.036,'Consalud':0.731,'Cruz Blanca':0.971,'Nueva Masvida':0.854,'Vida Tres':0.712,'Esencial':0.910};
/* Tope imponible para salud: 90 UF → cotización legal máxima 6,3 UF. Revisar cada año. */
const TOPE_IMPONIBLE_UF = 90;
const PRIO = {hosp:'Mejor cobertura hospitalaria', amb:'Mejor cobertura ambulatoria', precio:'Pagar lo menos posible', libre:'Libre elección de médicos'};

/* ═══════════ REDES Y BENEFICIOS POR ISAPRE (por ser afiliado, no por plan) ═══════════
   Fuente: sitios oficiales de cada isapre, revisados el 18-12-2026. Solo lo que la isapre declara.
   red.rm = clínicas de su red en Santiago · red.reg = clínicas por región (código de región del simulador).
   Las isapres pueden cambiar sus beneficios: revisar cada 3 meses. */
const INFO_REVISADA = 'diciembre de 2026';
const ISAPRES_INFO = {
  'Banmédica': {
    red:{rm:['Clínica Santa María','Clínica Dávila','Clínica Dávila Vespucio','Clínica Indisa','Red UC Christus','Clínica U. de los Andes','Clínica Alemana','Vidaintegra'], reg:{9:['Clínica Alemana de Temuco']}},
    destaca:{t:'Suma a 2 familiares que están en Fonasa a la Red Dávila', d:'Consulta médica gratis 1 vez al año, descuentos en exámenes, urgencias y cirugías, y chequeos preventivos. Para personas desde 25 años en Fonasa tramo B, C o D.'},
    lista:[['Descuentos en Salcobrand','Permanentes y mensuales, con tu RUT.'],['Chequeos preventivos gratis','Para ti y tus cargas.'],['Descuento en ópticas','Beneficio exclusivo para afiliados.'],['Club Más Beneficios','Club de descuentos exclusivo de Banmédica.'],['App Medy','Gestiona tu salud y la de tu familia desde el celular.']]},
  'Vida Tres': {
    red:{rm:['Clínica Santa María','Clínica Dávila','Clínica Indisa','Red UC Christus','Clínica U. de los Andes','Clínica Alemana','Vidaintegra'], reg:{}},
    destaca:{t:'Suma a 2 familiares que están en Fonasa a la Red Dávila', d:'Consulta médica gratis 1 vez al año, descuentos en exámenes, urgencias y cirugías, y chequeos preventivos. Para personas desde 25 años en Fonasa tramo B, C o D.'},
    lista:[['Club Prefiero Más','Club de descuentos de Vida Tres.'],['Ópticas','Beneficios en GMO, Place Vendôme, Econópticas y Ray-Ban.'],['Descuentos en Salcobrand','Permanentes y mensuales, con tu RUT.'],['Chequeos preventivos gratis','Para ti y tus cargas.'],['App Medy','Gestiona tu salud y la de tu familia desde el celular.']]},
  'Colmena': {
    red:{rm:['Clínica Indisa','Red UC Christus','Clínica Santa María','Clínica Dávila','Clínica MEDS','Clínica U. de los Andes'], reg:{2:['Clínica Bupa Antofagasta'],7:['Interclínica'],9:['Clínica Alemana de Temuco']}},
    destaca:{t:'Bono Costo Cero', d:'Exámenes con copago $0 en prestadores en convenio.'},
    destacaBlue:{t:'Plan Blue con Clínica Indisa: accidentes cubiertos al 100%', d:'Convenio de accidentes de origen traumático incluido gratis hasta los 64 años, vigente hasta el 31 de marzo de 2027. Además, cirugías a valor conocido.'},
    lista:[['Exámenes preventivos','Para embarazadas, niños y niñas hasta 4 años y mayores de 15 años.'],['Descuentos en Salcobrand','Exclusivos para afiliados Colmena.'],['Beneficios en UC Christus','En los centros médicos de la red UC Christus.'],['Club de Beneficios','Descuentos y promociones saludables.'],['Vitrina Emprendedores','Descuentos de emprendedores afiliados a Colmena.']]},
  'Consalud': {
    red:{rm:['RedSalud Providencia','RedSalud Santiago','RedSalud Vitacura','Clínica Dávila','Clínica Indisa','Clínica Santa María','Red UC Christus','Hospital Clínico U. de Chile','Clínica MEDS','Clínica Alemana','Clínica Las Condes'], reg:{4:['RedSalud Elqui'],5:['RedSalud Valparaíso'],6:['RedSalud Rancagua'],8:['Sanatorio Alemán'],9:['RedSalud Mayor','Clínica Alemana de Temuco'],10:['Clínica Alemana de Osorno'],12:['RedSalud Magallanes'],14:['Clínica Alemana de Valdivia']}},
    destaca:{t:'Prepaga tu Cirugía', d:'Más de 60 cirugías a valor conocido, incluidos parto y cesárea, con orientación de una asesora.'},
    lista:[['Exámenes de laboratorio a $0','Bonos costo cero y copago máximo en imágenes en prestadores en convenio.'],['PET-CT con copago máximo de $200.000','En Oncocenter (Santiago, Talca y Concepción).'],['Óptica Rotter & Krauss','Descuentos para afiliados.'],['Descuentos en Salcobrand','Para todos los afiliados.'],['Reembolso Running y Bike','Beneficio deportivo para afiliados.'],['Beneficios dentales','Para todos los afiliados.']]},
  'Cruz Blanca': {
    red:{rm:['Clínica Bupa Santiago','IntegraMédica'], reg:{5:['Clínica Bupa Reñaca']}},
    destaca:{t:'3 urgencias a $0 en Clínica Bupa', d:'En Clínica Bupa Santiago y Reñaca, durante tus primeros 6 meses como nuevo afiliado.'},
    lista:[['Exámenes e imágenes a $0 en IntegraMédica','Laboratorio e imágenes sin costo en su red.'],['Dental en IntegraMédica','Copago $0 en 1 consulta y 1 limpieza al año por beneficiario, con radiografías.'],['Urgencias 24/7, estés donde estés','Asesoría médica y atención de urgencias todos los días.'],['Exámenes preventivos sin costo','Para ti y tus beneficiarios.'],['Descuentos en Salcobrand','Sin trámites, para todos los afiliados.']]},
  'Nueva Masvida': {
    red:{rm:['Clínica Bupa Santiago','Clínica Indisa','Clínica Las Condes','Clínica U. de los Andes'], reg:{15:['Clínica San José'],2:['Clínica Antofagasta','Clínica La Portada'],3:['Clínica Atacama'],5:['Clínica Reñaca','Hospital Clínico Viña del Mar'],7:['Clínica Lircay'],8:['Hospital Clínico del Sur'],10:['Clínica Puerto Montt','Clínica Puerto Varas']}},
    destaca:{t:'La única isapre con descuentos en Farmacias Ahumada', d:'Descuentos especiales solo dictando tu RUT en caja.'},
    lista:[['Cirugías a costo conocido','En clínicas de Santiago y regiones: conoces tu copago antes de operarte.'],['Exámenes de laboratorio a $0','Bonos costo cero en prestadores de primer nivel.'],['Orientación médica 24/7','Sin costo para afiliados.'],['Asesoría en caso de cesantía','Sin costo para afiliados.'],['Club de Beneficios','Descuentos en comercios en convenio y clínicas dentales.']]},
  'Esencial': {
    red:{rm:['Clínica Alemana','Clínica Santa María','Clínica Indisa','Clínica Dávila','Red UC Christus'], reg:{9:['Clínica Alemana de Temuco','Andes Salud Temuco'],10:['Clínica Alemana de Osorno'],14:['Clínica Alemana de Valdivia','Andes Salud Valdivia']}},
    destaca:{t:'Vínculo preferente con Clínica Alemana', d:'Nutricionista sin límite de veces en Clínica Alemana y telemedicina con especialistas de la Alemana con 10% extra de cobertura sobre tu plan.'},
    lista:[['40% de descuento en Alemana Sport','Evaluación deportiva, masajes y planes de entrenamiento.'],['Reembolso en canchas deportivas','Con Easycancha.'],['Ópticas','Beneficios en Schilling, Place Vendôme, GMO, Econópticas y Ray-Ban.'],['Dental','Descuentos en Clínica Everest, RedSalud Dental y EOC.'],['Descuentos en Salcobrand','Permanentes, en todo el país.']]}
};
/* Texto corto del destacado para la tarjeta (el completo va en la ventana de beneficios) */
const DESTACA_CORTO = {'Banmédica':'Consulta gratis al año, descuentos y chequeos para ellos.','Vida Tres':'Consulta gratis al año, descuentos y chequeos para ellos.',
  'Colmena':'Exámenes con copago $0 en convenio.','Consalud':'Más de 60 cirugías a valor conocido, incluidos parto y cesárea.',
  'Cruz Blanca':'En Santiago y Reñaca, tus primeros 6 meses como nuevo afiliado.','Nueva Masvida':'Con tu RUT en caja.','Esencial':'Nutricionista sin límite y telemedicina con 10% extra.'};
Object.entries(DESTACA_CORTO).forEach(([i,c])=>{ if(ISAPRES_INFO[i]) ISAPRES_INFO[i].destaca.c = c; });
if(ISAPRES_INFO['Colmena'] && ISAPRES_INFO['Colmena'].destacaBlue) ISAPRES_INFO['Colmena'].destacaBlue.c = 'Accidentes traumáticos gratis hasta los 64 años (vigente al 31-03-2027).';
/* Clínicas de la red de una isapre para la región elegida: primero las de su región, luego las de Santiago */
function redDe(isapre, region){
  const r = (ISAPRES_INFO[isapre]||{}).red || {rm:[],reg:{}};
  return {region: region === 13 ? r.rm : (r.reg[region] || []), rm: r.rm};
}

let UF = CONFIG.ufFallback, estado = {renta:0, edadTit:null, region:13, prio:'hosp', prevision:''}, mostrados = 3, ranking = [];

const $ = s => document.querySelector(s);
const fmt = n => '$' + Math.round(n).toLocaleString('es-CL');

/* Fecha y hora del día, en vivo (hora de Chile) */
const angosto = window.matchMedia('(max-width:520px)');
function tick(){
  const ahora = new Date(), corto = angosto.matches;
  const f = new Intl.DateTimeFormat('es-CL',{...(corto?{}:{weekday:'short'}),day:'numeric',month:'short',year:'numeric',timeZone:'America/Santiago'}).format(ahora);
  const h = new Intl.DateTimeFormat('es-CL',{hour:'2-digit',minute:'2-digit',...(corto?{}:{second:'2-digit'}),timeZone:'America/Santiago',hour12:false}).format(ahora);
  const el = $('#fechaHoy'); if(el) el.textContent = `${f} · ${h} h`;
}
tick(); setInterval(tick, 1000);

/* UF del día — doble fuente con respaldo */
function pintarUF(fecha){
  if($('#ufValor')) $('#ufValor').textContent = fmt(UF) + (fecha ? '' : ' (ref.)');
  if(fecha && $('#ufLabel')){ const [y,m,d] = fecha.split('-'); $('#ufLabel').textContent = `UF al ${d}-${m}-${y}`; }
  if($('#topeHoy')) $('#topeHoy').innerHTML = `${angosto.matches ? 'Tope' : 'Tope imponible'} ${TOPE_IMPONIBLE_UF} UF · <b>${fmt(TOPE_IMPONIBLE_UF*UF)}</b>`;
  document.dispatchEvent(new CustomEvent('sti-uf', {detail:UF}));  // otras partes de la página pueden usar la UF del día
  if(ranking.length) render();  // si ya había resultados, recalcula con la UF real
}
(async function cargarUF(){
  try{
    const d = await (await fetch('https://mindicador.cl/api/uf')).json();
    if(d?.serie?.[0]?.valor > 10000){ UF = d.serie[0].valor; pintarUF(d.serie[0].fecha.slice(0,10)); return; }
  }catch(e){}
  try{
    const d = await (await fetch('https://api.gael.cloud/general/public/monedas/UF')).json();
    const v = parseFloat(String(d.Valor).replace(/\./g,'').replace(',','.'));
    if(v > 10000){ UF = v; pintarUF(d.Fecha ? d.Fecha.slice(0,10) : null); return; }
  }catch(e){}
  pintarUF(null);
})();

/* Folio de la solicitud: STI-AAMM-XXXX. No revela cuántas solicitudes hay; es el mismo en la página, el WhatsApp y el informe. */
const FOLIO = (()=>{
  const d = new Date(), abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let r = ''; for(let i=0;i<4;i++) r += abc[Math.floor(Math.random()*abc.length)];
  return `STI-${String(d.getFullYear()).slice(2)}${String(d.getMonth()+1).padStart(2,'0')}-${r}`;
})();
$('#folio').textContent = 'FOLIO ' + FOLIO;

/* Nº de planes dinámico */
document.addEventListener('DOMContentLoaded', ()=>{
  const n = PLANES_DATA.planes.length.toLocaleString('es-CL');
  ['#nPlanes','#nPlanes2'].forEach(id=>{ if($(id)) $(id).textContent = n; });
  if(PLANES_DATA.total && $('#txtTotal')) $('#txtTotal').textContent = `De los ${PLANES_DATA.total.toLocaleString('es-CL')} planes registrados`;
  document.querySelectorAll('.periodo-dyn').forEach(el=>el.textContent = PLANES_DATA.periodo);
  const ISAPRES = [...new Set(PLANES_DATA.planes.map(p=>p.i))].sort();
  document.querySelectorAll('.total-dyn').forEach(el=>el.textContent = PLANES_DATA.planes.length.toLocaleString('es-CL'));
  document.querySelectorAll('.isapres-dyn').forEach(el=>el.textContent = ISAPRES.length);
  document.querySelectorAll('.isapres-lista').forEach(ul=>{ ul.innerHTML = ISAPRES.map(n=>`<li style="border:1px solid var(--linea);border-radius:999px;padding:7px 14px;font-size:14px;font-weight:600;color:var(--txt2)">${n}</li>`).join(''); });
});

/* Renta con puntos de miles */
$('#renta').addEventListener('input', e=>{
  const v = e.target.value.replace(/\D/g,'');
  e.target.value = v ? Number(v).toLocaleString('es-CL') : '';
  estado.renta = Number(v)||0;
  $('#calc7').innerHTML = estado.renta
    ? `Tu 7% para salud: <b>${fmt(siete())}</b> mensuales para salud` + (estado.renta > TOPE_IMPONIBLE_UF*UF ? ' (tope legal: 6,3 UF)' : '')
    : 'Tu 7% para salud: <b>—</b>';
  hojaInforme();
});

/* Edad: solo números */
const soloDigitos = el => el.addEventListener('input', ()=>{ el.value = el.value.replace(/\D/g,'').slice(0,2); $('#err2').textContent=''; });
soloDigitos($('#edadTit'));

/* Cargas: parentesco + edad */
function agregarCarga(){
  const row = document.createElement('div'); row.className='carga-row';
  const sel = document.createElement('select'); sel.setAttribute('aria-label','Parentesco de la carga');
  ['Cónyuge','Hijo/a','Otra carga'].forEach(t=>{ const o=document.createElement('option'); o.textContent=t; sel.appendChild(o); });
  const ed = document.createElement('input'); ed.type='text'; ed.inputMode='numeric'; ed.maxLength=2; ed.placeholder='Edad'; ed.setAttribute('aria-label','Edad de la carga');
  soloDigitos(ed);
  const del = document.createElement('button'); del.type='button'; del.textContent='×'; del.setAttribute('aria-label','Quitar carga');
  del.onclick = ()=> row.remove();
  row.append(sel, ed, del);
  $('#cargasLista').appendChild(row);
  if(document.querySelectorAll('#cargasLista .carga-row').length > 1) sel.selectedIndex = 1;  // desde la 2ª carga sugiere "Hijo o hija"
  ed.focus();
}

/* Regiones */
REGIONES.forEach(r=>{ const o=document.createElement('option'); o.value=r.i; o.textContent=r.n; if(r.i===13)o.selected=true; $('#region').appendChild(o); });
$('#region').addEventListener('change', ()=>hojaInforme());

/* Selección de un solo chip (prioridad obligatoria; previsión opcional y se puede desmarcar) */
function chipsUnicos(id, clave, opcional){
  $(id).addEventListener('click', e=>{
    const b = e.target.closest('.chip'); if(!b) return;
    const yaEstaba = b.classList.contains('on');
    [...$(id).children].forEach(c=>c.classList.remove('on'));
    if(opcional && yaEstaba){ estado[clave] = ''; return; }
    b.classList.add('on'); estado[clave] = b.dataset.v;
  });
}
chipsUnicos('#prioridad','prio',false);
/* Frase corta que explica la prioridad elegida (cambia al pinchar cada opción) */
const PRIO_EXP = {
  hosp:   'Que el plan me cubra más si me hospitalizan o me operan.',
  amb:    'Que cubra más mis consultas, exámenes e imágenes, sin hospitalización.',
  precio: 'Que el plan quepa en mi 7%, o que pida el menor adicional.',
  libre:  'Poder atenderme con el médico o la clínica que yo prefiera.'
};
$('#prioridad').addEventListener('click', e=>{
  if(!e.target.closest('.chip')) return;
  const el = $('#prioExp'); const t = PRIO_EXP[estado.prio];
  if(!el || !t) return;
  el.textContent = t;
  el.classList.remove('anim'); void el.offsetWidth; el.classList.add('anim');
});
chipsUnicos('#prevision','prevision',true);
(()=>{ const p = new URLSearchParams(location.search).get('prioridad');
  if(['hosp','amb','precio','libre'].includes(p)) document.querySelector(`#prioridad .chip[data-v="${p}"]`).click(); })();

/* Tarjetas de prioridad fuera del simulador: eligen la prioridad y llevan al formulario */
function elegirPrioridad(p){
  const chip = document.querySelector(`#prioridad .chip[data-v="${p}"]`);
  if(chip && !chip.classList.contains('on')) chip.click();
  $('#simulador').scrollIntoView({behavior:'smooth', block:'start'});
  if(!estado.renta) setTimeout(()=>$('#renta').focus({preventScroll:true}), 450);
}
/* Si se llega con /#simulador, baja al formulario (se dibuja con este archivo) */
if(location.hash === '#simulador') window.addEventListener('load', ()=> $('#simulador').scrollIntoView());

/* De dónde viene el lead: la página donde lo pidió y cómo llegó al sitio (Google, anuncio, LinkedIn…) */
const ORIGEN = (()=>{
  const pag = location.pathname.replace(/index\.html$/,'');
  const pagina = pag === '/' ? 'Portada' : pag.includes('comparar-isapres') ? 'Comparar isapres' : pag;
  let llegada = '';
  try{ llegada = sessionStorage.getItem('sti_llegada') || ''; }catch(e){}
  if(!llegada){
    const q = new URLSearchParams(location.search);
    const utm = [q.get('utm_source'), q.get('utm_campaign')].filter(Boolean).join(' / ');
    let ref = ''; try{ ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./,'') : ''; }catch(e){}
    if(ref.endsWith('simulatuisapre.cl')) ref = '';
    // Links antiguos sin código: se reconoce la red por la dirección de origen o por la app desde donde se abrió
    const ua = navigator.userAgent || '';
    let red = '';
    if(/(^|\.)(linkedin\.com|lnkd\.in)$/.test(ref) || /LinkedInApp/i.test(ua)) red = 'linkedin';
    else if(/Instagram/i.test(ua) || /(^|\.)instagram\.com$/.test(ref)) red = 'instagram';
    else if(/FBAN|FBAV|FB_IAB/i.test(ua) || /(^|\.)(facebook\.com|fb\.com)$/.test(ref)) red = 'facebook';
    llegada = utm ? 'campaña: ' + utm : red ? 'red: ' + red + ' (link sin código)' : ref ? 'desde ' + ref : 'directo';
    try{ sessionStorage.setItem('sti_llegada', llegada); }catch(e){}
  }
  return `${pagina} · ${llegada}`;
})();


/* Tabla de factores */
const tramoDe = e => TFU.findIndex(t => e < t.max);
const factorDe = (e, carga) => TFU[tramoDe(e)][carga ? 'car' : 'cot'];
const coma = n => n.toFixed(1).replace('.', ',');

/* Personas del plan: titular + cargas */
function grupo(){
  const g = [{rol:'Titular', edad:estado.edadTit, carga:false}];
  document.querySelectorAll('#cargasLista .carga-row').forEach(r=>{
    g.push({rol:r.querySelector('select').value, edad:parseInt(r.querySelector('input').value,10), carga:true});
  });
  g.forEach(p=>{ p.f = factorDe(p.edad, p.carga); });
  return g;
}
const factorGrupo = () => grupo().reduce((a,p)=>a+p.f, 0);
const siete = () => Math.min(estado.renta, TOPE_IMPONIBLE_UF*UF) * 0.07;

/* Navegación con validación */
function irPaso(n){
  if(n===2 && (!estado.renta || estado.renta < 100000)){ $('#renta').focus(); $('#calc7').innerHTML='Ingresa tu renta para continuar (mínimo $100.000)'; return; }
  if(n===3){
    const e = parseInt($('#edadTit').value,10);
    if(!(e>=16 && e<=99)){ $('#err2').textContent='Ingresa tu edad (entre 16 y 99 años).'; $('#edadTit').focus(); return; }
    const vacia = [...document.querySelectorAll('#cargasLista input')].find(i=>!(parseInt(i.value,10)>=0 && parseInt(i.value,10)<=99) || i.value==='');
    if(vacia){ $('#err2').textContent='Ingresa la edad de cada carga (si es menor de 1 año, escribe 0).'; vacia.focus(); return; }
    $('#err2').textContent=''; estado.edadTit = e;
  }
  pasoMax = Math.max(pasoMax, n);
  marca('paso_'+n);
  document.querySelectorAll('.paso').forEach(p=>p.classList.toggle('oculto', p.dataset.paso != n));
  document.querySelectorAll('.paso-dot').forEach(d=>d.classList.toggle('on', +d.dataset.p <= n));
  hojaInforme();
}

/* Motor de comparación: precio total = plan (base × factores) + GES (prima × personas) */
function calcular(){
  estado.region = +$('#region').value;
  const g = grupo(), f = g.reduce((a,p)=>a+p.f,0), n = g.length, tope7 = siete();
  const pos = estado.region - 1;
  const enRegion = PLANES_DATA.planes
    .filter(p => p.r[pos]==='S')
    .map(p => {
      const plan = p.pb * f * UF, ges = (GES[p.i]||0) * n * UF, clp = plan + ges;
      return {...p, plan, ges, clp, dentro: clp <= tope7};
    });
  // Planes hasta 60% sobre el 7%; si son pocos, se completan con los más económicos para que siempre haya con qué comparar
  let lista = enRegion.filter(p => p.clp <= tope7*1.6);
  if(lista.length < 12) lista = [...enRegion].sort((a,b)=>a.clp-b.clp).slice(0,12);

  const norm = (v,min,max)=> max>min ? (v-min)/(max-min) : 0;
  // Lo que el cliente paga sobre su 7% (por ley nunca paga menos que su 7%)
  const adic = p => Math.max(0, p.clp - tope7), aMax = Math.max(...lista.map(adic));
  lista.forEach(p=>{
    let s = 0;
    if(estado.prio==='hosp')   s = p.ch*1.2 + p.ca*0.5;
    if(estado.prio==='amb')    s = p.ca*1.2 + p.ch*0.5;
    // Pagar lo menos posible: si cabe en su 7%, todos le cuestan lo mismo → mejor cobertura; si no, el menor adicional
    if(estado.prio==='precio') s = p.dentro ? 150 + (p.ch+p.ca)*0.5 : (1-norm(adic(p),0,aMax))*120 + (p.ch+p.ca)*0.1;
    if(estado.prio==='libre')  s = (p.m==='L'?60:0) + p.ch*0.7 + p.ca*0.5;
    s += p.dentro ? 18 : 0;
    s += Math.min(Math.log10((p.z||0)+1)*6, 18);      // señal social: cotizantes vigentes reales
    s -= norm(adic(p),0,aMax)*12;                     // solo castiga lo que pagaría sobre su 7%
    p.score = s;
  });
  // Los 3 primeros: el mejor plan de 3 isapres distintas (mismo orden por puntaje, sin favorecer a ninguna).
  // Después siguen los demás planes en su orden normal ("Ver más").
  const orden = lista.sort((a,b)=>b.score-a.score), vistas = new Set();
  // Candidatos: el mejor plan de cada isapre, en orden de puntaje.
  // Si la prioridad es libre elección, primero los de libre elección (si existen); si faltan, se completa con el resto.
  const calzaPrio = p => estado.prio !== 'libre' || p.m === 'L';
  const porIsapre = []; for(const p of orden){ if(!vistas.has(p.i)){ vistas.add(p.i); porIsapre.push(p); } }
  const cand = [...porIsapre.filter(calzaPrio), ...porIsapre.filter(p=>!calzaPrio(p))];
  // Los 3 que se muestran: el n.º 1 siempre es el de mayor puntaje. Para el 2 y el 3 se toman los siguientes en orden,
  // pero cuidando que cada uno de los 3 gane al menos una prioridad (que ninguna tarjeta diga "Gana 0").
  let primeros = cand.slice(0,3);
  const t7 = siete();
  buscar: for(let a=1; a<cand.length; a++) for(let b=a+1; b<cand.length; b++){
    const trio = [cand[0], cand[a], cand[b]];
    if(calcularGanadas(trio, t7).every(x=>x.n >= 1)){ primeros = trio; break buscar; }
  }
  // Orden de las 3 tarjetas en escala: primero la que gana más de tus prioridades (la que elegiste cuenta medio punto extra);
  // si empatan, manda el puntaje. Así el n.º 1 nunca gana menos que el 2 o el 3.
  // Si hay menos de 3 isapres con planes en rango, se completa con los siguientes planes por puntaje
  for(const p of orden){ if(primeros.length >= 3) break; if(!primeros.includes(p)) primeros.push(p); }
  const gT = calcularGanadas(primeros, t7);
  const clave = i => gT[i].n + (gT[i].lista.find(x=>x.k===estado.prio && x.si) ? .5 : 0);
  primeros = primeros.map((p,i)=>({p, k:clave(i), i})).sort((a,b)=> b.k-a.k || a.i-b.i).map(x=>x.p);
  ranking = [...primeros, ...orden.filter(p=>!primeros.includes(p))];
  mostrados = 3; planInteres = null; $('#planSel').hidden = true; PEDIDO = 'Formulario directo'; prepararForm('informe');
  marca('vio_resultados');
  render();
  $('#resultados').style.display='block';
  $('#resultados').scrollIntoView({behavior:'smooth'});
}
const modalidad = p => p.m==='L' ? 'Libre elección' : p.m==='C' ? 'Plan cerrado' : 'Prestador preferente';
let simuloYa = false;
function render(){
  $('#sinSim').hidden = true; $('#leadCampos').hidden = false;
  if(!simuloYa){ simuloYa = true; if(window.fbq) fbq('trackCustom', 'Simulacion'); }
  const w = $('#ticketsWrap'); w.innerHTML='';
  const tope7 = siete(), g = grupo(), f = g.reduce((a,p)=>a+p.f,0);
  // Si cambió la UF, recalcula montos manteniendo el orden
  ranking.forEach(p=>{ p.plan = p.pb*f*UF; p.ges = (GES[p.i]||0)*g.length*UF; p.clp = p.plan+p.ges; p.dentro = p.clp <= tope7; });
  const nCaben = ranking.filter(p=>p.dentro).length;
  $('#resSub').textContent = nCaben
    ? `Con una renta de ${fmt(estado.renta)} tu 7% para salud es ${fmt(tope7)}. ${nCaben.toLocaleString('es-CL')} planes caben en tu 7% en tu región; te mostramos los mejor evaluados según tu prioridad. Por ley, si un plan cuesta menos que tu 7%, igual pagas tu 7% y la diferencia se usa para mejorar el plan.`
    : `Con una renta de ${fmt(estado.renta)} tu 7% para salud es ${fmt(tope7)}. Para tu grupo familiar ningún plan de tu región cabe solo con el 7%: te mostramos los más convenientes y cuánto adicional requieren. Un asesor puede ayudarte a evaluar si te conviene una isapre o Fonasa con seguro complementario.`;
  $('#resMeta').textContent = `${g.length} ${g.length===1?'persona':'personas'} · factor ${coma(f)} (Tabla Única de Factores) · UF ${fmt(UF)} · Precios con prima GES incluida · Fuente: Superintendencia de Salud, ${PLANES_DATA.periodo}`;
  const tres = ranking.slice(0,3);
  const gana = calcularGanadas(tres, tope7);
  ranking.slice(0,mostrados).forEach((p,ix)=>{
    const t = document.createElement('article');
    const G = gana[ix] || {lista:[], n:0, nombre:''};
    t.className = 'ticket' + (ix===0?' destacado':'');
    const info = ISAPRES_INFO[p.i] || {};
    const red = redDe(p.i, estado.region);
    const destaca = (p.i==='Colmena' && /BLUE/i.test(p.n) && info.destacaBlue) ? info.destacaBlue : info.destaca;
    const nBenef = (info.lista||[]).length + (destaca ? 1 : 0);
    const nomReg = (REGIONES.find(r=>r.i===estado.region)||{}).n || '';
    let dondeTit, dondeSub;
    if(estado.region === 13){
      dondeTit = p.m==='L' ? 'En la clínica que tú elijas' : red.rm.slice(0,2).join(' · ');
      const resto = red.rm.slice(p.m==='L'?0:2, p.m==='L'?4:5);
      const enReg = [].concat(...Object.values((info.red||{}).reg||{}));
      dondeSub = resto.length ? `Red ${p.i}: ${resto.join(' · ')}` : (enReg.length ? `También en regiones: ${enReg.slice(0,2).join(' · ')}` : '');
    } else if(red.region.length){
      dondeTit = `En ${nomReg}: ${red.region.join(' · ')}`;
      dondeSub = red.rm.length ? `Y en Santiago: ${red.rm.slice(0,3).join(' · ')}` : '';
    } else {
      dondeTit = p.m==='L' ? 'En la clínica que tú elijas' : `En Santiago: ${red.rm.slice(0,2).join(' · ')}`;
      dondeSub = red.rm.length ? `Red ${p.i}: ${red.rm.slice(p.m==='L'?0:2, p.m==='L'?4:5).join(' · ')}` : '';
    }
    const icoSi = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#0B2545"/><path d="M4.5 8.2l2.2 2.2 4.8-4.8" stroke="#fff" stroke-width="1.8" fill="none"/></svg>';
    const icoNo = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="#3A5478" stroke-width="1.4" fill="none"/></svg>';
    const icoNeutro = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3.5" fill="#3A5478"/></svg>';
    const ROT = ['Tu mejor plan', 'Segunda opción', 'Tercera opción'];
    const badge = ix < 3 ? `<div class="badge-top badge-${ix+1}${ix===0?' badge-mejor':''}"><span class="bnum">${ix+1}</span>${ROT[ix]}${G.nombre ? ' · ' + G.nombre : ''}</div>` : '';
    t.innerHTML = `
      ${badge}
      <div class="tk-head">
        <div class="tk-isapre">${p.i}</div>
        <div class="tk-plan">${p.n}</div>
        <div class="tk-cod">Código Superintendencia: ${p.c}</div>
      </div>
      <div class="tk-precio">
        <div class="clp">${fmt(p.clp)}<small> /mes aprox.</small></div>
        <div class="desglose">Plan <b>${fmt(p.plan)}</b> + GES <b>${fmt(p.ges)}</b></div>
        <span class="tag-7 ${p.dentro?'dentro':'excede'}">${p.dentro ? 'Cabe en tu 7%: pagas ' + fmt(tope7) : 'Requiere adicional de ' + fmt(p.clp - tope7)}</span>
      </div>
      <div class="tk-sec">
        <p class="tk-lbl">${G.n ? `Gana ${G.n} de tus 4 prioridades` : 'Tus 4 prioridades en este plan'}</p>
        <div class="tk-prio">${G.lista.map(x=>`<div class="${x.si?'si':'no'}">${x.si?icoSi:(G.n?icoNo:icoNeutro)}${x.txt}</div>`).join('')}</div>
      </div>
      <div class="tk-sec tk-donde">
        <p class="tk-lbl">Dónde te atiendes</p>
        <div class="tk-donde-t">${dondeTit}</div>
        ${dondeSub ? `<div class="tk-donde-s">${dondeSub}</div>` : ''}
        <button type="button" class="tk-link" onclick="pedir(${ix},'clinicas')">Ver más clínicas →</button>
      </div>
      ${destaca ? `<div class="tk-sec">
        <p class="tk-lbl">Lo que destaca de ${p.i}</p>
        <div class="tk-destaca"><b>${destaca.t}.</b> ${destaca.c || destaca.d}</div>
        <button type="button" class="tk-benef" onclick="abrirBeneficios(${ix})"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="7" width="15" height="10.5" rx="1.5" fill="none" stroke="#0B2545" stroke-width="1.6"/><path d="M2.5 10.5h15M10 7v10.5M10 7c-1.5-3.5-5.5-3.5-5 0M10 7c1.5-3.5 5.5-3.5 5 0" fill="none" stroke="#0B2545" stroke-width="1.6"/></svg><span>Ver los ${nBenef} beneficios de ${p.i}</span><span class="flecha">›</span></button>
      </div>` : ''}
      <div class="tk-datos2"><span>Tope anual <b>${p.t ? p.t.toLocaleString('es-CL')+' UF' : 'sin tope'}</b></span>${p.z>20 ? `<span><b>${p.z.toLocaleString('es-CL')}</b> personas lo tienen</span>` : ''}</div>
      <div class="tk-cta">
        <button class="btn btn-borde" onclick="pedir(${ix},'quiero')">Quiero este plan</button>
        <button class="btn btn-verde" onclick="pedir(${ix},'informe')">Pedir mi informe gratis</button>
      </div>`;
    w.appendChild(t);
  });
  const bb = $('#buscarBox');
  if(bb) bb.innerHTML = ranking.length ? `<div class="buscar-box"><div><div class="bb-t">¿Ya tienes una clínica favorita?</div><div class="bb-s">${nCaben ? `Entre los ${nCaben.toLocaleString('es-CL')} planes que caben en tu 7%, te buscamos` : 'Revisamos los planes de tu región y te buscamos'} los mejores para atenderte ahí, y te los enviamos en tu informe gratis.</div></div><button type="button" class="bb-btn" onclick="buscarPorClinica()">Buscar por mi clínica →</button></div>` : '';
  if(!ranking.length){
    w.innerHTML = '<p style="color:var(--gris)">Con ese presupuesto no encontramos planes individuales en tu región dentro de un rango razonable. Fonasa más un seguro complementario puede ser tu mejor opción — pide la asesoría gratuita y lo vemos contigo, sin costo.</p>';
  }
  if(planInteres) mostrarPlanSel();
  hojaInforme();
}
function verMas(){ mostrados += 3; render(); marca('ver_mas'); }


/* ── Hoja "Así se ve tu informe" (columna derecha en computador): se completa con cada paso ── */
function clinicasEn(region){
  const s = new Set();
  Object.keys(ISAPRES_INFO).forEach(i=>{ const r = redDe(i, region); (region===13 ? r.rm : r.region).forEach(c=>s.add(c)); });
  return s.size;
}
function hojaInforme(){
  const h = $('#hojaInforme'); if(!h) return;
  $('#hojaFolio').textContent = FOLIO;
  let n = 0;
  const parte = (k, lista, html)=>{
    const li = h.querySelector(`[data-parte="${k}"]`); if(!li) return;
    const v = li.querySelector('.hp-v');
    if(li.dataset.pend === undefined) li.dataset.pend = v.textContent;
    li.classList.toggle('lista', !!lista);
    if(lista){ v.innerHTML = html; n++; } else v.textContent = li.dataset.pend;
  };
  const hay = ranking.length > 0, caben = ranking.filter(p=>p.dentro).length;
  parte('plan', estado.renta >= 100000,
    `Tu 7%: <strong>${fmt(siete())}</strong> al mes` + (hay && caben ? ` · <strong>${caben.toLocaleString('es-CL')}</strong> planes caben en tu 7%` : ''));
  const reg = +($('#region') ? $('#region').value : 13), nomReg = (REGIONES.find(r=>r.i===reg)||{}).n || '';
  const nc = clinicasEn(reg), nRM = clinicasEn(13);
  parte('donde', pasoMax >= 4,
    reg === 13 ? `Región Metropolitana: <strong>${nRM} clínicas</strong> en la red de las isapres`
    : nc ? `${nomReg}: <strong>${nc} ${nc===1?'clínica':'clínicas'}</strong> en la red de las isapres, y ${nRM} más en Santiago`
    : `${nomReg}: te mostramos la red de cada isapre, con <strong>${nRM} clínicas</strong> en Santiago`);
  const isas = [...new Set(ranking.slice(0,3).map(p=>p.i))];
  const nb = isas.reduce((a,i)=> a + ((ISAPRES_INFO[i]||{}).lista||[]).length + 1, 0);
  parte('benef', hay, `De ${isas.join(isas.length>2 ? ', ' : ' y ').replace(/, ([^,]*)$/, ' y $1')}: <strong>${nb} beneficios</strong> por ser afiliado`);
  parte('firmar', hay, 'Desde cuándo te cubre y qué poner en tu declaración de salud');
  $('#hojaBarra').style.width = (n*25) + '%';
  $('#hojaEstado').textContent = n === 0 ? 'Se completa mientras simulas' : n < 4 ? `${n} de 4 partes listas` : 'Listo: elige tu plan y pídelo gratis';
  $('#hojaCta').hidden = n < 4;
}

/* Prioridades que gana cada una de las 3 tarjetas (comparando solo entre esas 3) y su nombre */
function calcularGanadas(tres, tope7){
  if(!tres.length) return [];
  const maxH = Math.max(...tres.map(p=>p.ch)), maxA = Math.max(...tres.map(p=>p.ca));
  const adic = p => Math.max(0, p.clp - tope7), minAd = Math.min(...tres.map(adic));
  const res = tres.map(p=>{
    const libre = p.m==='L', cabe = adic(p) === 0, menor = adic(p) === minAd;
    const l = [
      {k:'hosp',   si: p.ch === maxH, txt:`Hospitalización ${p.ch}%`},
      {k:'amb',    si: p.ca === maxA, txt:`Consultas ${p.ca}%`},
      {k:'precio', si: cabe || menor,  txt: cabe ? 'Solo tu 7%' : 'Menor adicional'},
      {k:'libre',  si: libre,          txt: libre ? 'Libre elección' : (p.m==='C' ? 'Plan cerrado' : 'Red preferente')}
    ];
    return {lista:l, n:l.filter(x=>x.si).length};
  });
  const NOMBRES = {hosp:'Máximo respaldo', amb:'Para el día a día', precio:'Solo tu 7%', libre:'Tú eliges dónde'};
  const maxN = Math.max(...res.map(r=>r.n)), usados = new Set();
  const orden = [estado.prio, 'hosp', 'amb', 'libre', 'precio'];
  res.forEach((r,i)=>{
    if(r.n >= 3 && r.n === maxN && !usados.has('completo')){ r.nombre = 'El más completo'; usados.add('completo'); return; }
    const k = orden.find(k=> r.lista.find(x=>x.k===k && x.si) && !usados.has(k));
    if(k){ r.nombre = NOMBRES[k]; usados.add(k); } else r.nombre = '';
  });
  return res;
}

/* Ventana con todos los beneficios de la isapre */
let benefIx = null;
function abrirBeneficios(ix, isapreSola){
  const p = isapreSola ? {i:isapreSola, n:'Por ser afiliado'} : ranking[ix]; if(!p) return;
  const info = ISAPRES_INFO[p.i] || {}; benefIx = ix;
  const destaca = (p.i==='Colmena' && /BLUE/i.test(p.n) && info.destacaBlue) ? info.destacaBlue : info.destaca;
  let m = $('#stiBenef');
  if(!m){
    m = document.createElement('div'); m.id = 'stiBenef'; m.className = 'benef-fondo';
    m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true'); m.setAttribute('aria-labelledby','benefTit');
    m.addEventListener('click', e=>{ if(e.target === m) cerrarBeneficios(); });
    document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !m.hidden) cerrarBeneficios(); });
    document.body.appendChild(m);
  }
  const ok = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#DCEEF8"/><path d="M6 10.3l2.6 2.6L14.2 7.3" stroke="#0B2545" stroke-width="1.8" fill="none"/></svg>';
  m.innerHTML = `<div class="benef-hoja">
    <div class="benef-asa" aria-hidden="true"></div>
    <div class="benef-cab"><div><div class="tk-isapre">${p.n}</div><h3 id="benefTit">Beneficios de ${p.i}</h3></div>
      <button type="button" class="benef-x" aria-label="Cerrar" onclick="cerrarBeneficios()"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="#0B2545" stroke-width="2"/></svg></button></div>
    <div class="benef-cuerpo">
      ${destaca ? `<div class="benef-dest"><div class="tk-lbl" style="color:#6E4E00">Lo que destaca</div><b>${destaca.t}</b><p>${destaca.d}</p></div>` : ''}
      ${(info.lista||[]).map(([a,b])=>`<div class="benef-it">${ok}<div><b>${a}</b><span>${b}</span></div></div>`).join('')}
      <p class="benef-nota">Beneficios informados por ${p.i} en ${INFO_REVISADA} por ser afiliado. La isapre puede cambiarlos.</p>
    </div>
    <div class="benef-pie">${isapreSola
      ? `<button class="btn btn-verde" onclick="simularDesdeBeneficios()">Simula y compara tus 3 mejores planes →</button>`
      : `<button class="btn btn-borde" onclick="pedir(benefIx,'quiero','beneficios')">Quiero este plan</button>
      <button class="btn btn-verde" onclick="pedir(benefIx,'informe','beneficios')">Pedir mi informe gratis</button>`}
    </div></div>`;
  m.hidden = false; document.body.style.overflow = 'hidden';
  setTimeout(()=>{ const x = m.querySelector('.benef-x'); x && x.focus(); }, 50);
  marca('abrio_beneficios');
}
function abrirBeneficiosIsapre(nombre){ abrirBeneficios(null, nombre); }
function simularDesdeBeneficios(){
  cerrarBeneficios();
  $('#simulador').scrollIntoView({behavior:'smooth', block:'start'});
  if(!estado.renta) setTimeout(()=>$('#renta').focus({preventScroll:true}), 450);
}
function cerrarBeneficios(){ const m = $('#stiBenef'); if(m){ m.hidden = true; } document.body.style.overflow = ''; }

/* ─── Solicitud: 4 caminos al formulario. MODO y PEDIDO dicen desde dónde pidió ─── */
let planInteres = null, ultimoMensaje = '', ultimoNombre = '', MODO = 'informe', PEDIDO = 'Formulario directo';
const TEXTOS_FORM = {
  informe:  {h:'Te enviamos tu informe gratis', s:'Respondemos dentro del día hábil.', b:'Pedir mi informe gratis', c:'¿Tienes una clínica de preferencia? <span class="opc">(opcional)</span>'},
  quiero:   {h:'¡Buena elección! Avancemos con tu plan', s:'Te escribimos por WhatsApp para confirmar que el plan sigue disponible y darte los pasos para cambiarte. Junto con eso te llega tu informe gratis.', b:'Quiero este plan', c:'¿Tienes una clínica de preferencia? <span class="opc">(opcional)</span>'},
  clinicas: {h:'Todas las clínicas donde te atiendes con este plan', s:'', b:'Pedir mi informe gratis', c:'¿Tienes una clínica de preferencia? <span class="opc">(opcional)</span>'},
  buscar:   {h:'Te buscamos el mejor plan en tu clínica', s:'Buscamos entre todos los planes de tu región los que te cubren en esa clínica y te enviamos los mejores en tu informe gratis.', b:'Pedir mi informe gratis', c:'Tu clínica'}
};
function prepararForm(modo){
  MODO = modo;
  const T = TEXTOS_FORM[modo], f = $('#leadForm');
  f.querySelector('h3').textContent = T.h;
  let s = T.s;
  if(modo==='clinicas' && planInteres) s = `Te enviamos la lista completa de la red ${planInteres.i} y cuánto te cubre este plan en cada clínica, en tu informe gratis.`;
  f.querySelector('.sub-f').textContent = s;
  f.querySelector('.btn-pedir').textContent = T.b;
  f.querySelector('label[for="leadClinica"]').innerHTML = T.c;
  const ay = f.querySelector('.ayuda-clinica'); if(ay) ay.textContent = modo==='buscar' ? 'Te decimos qué planes te cubren mejor ahí.' : 'Te decimos cuánto te cubre este plan en esa clínica.';
  // Chips de clínicas: las de la red del plan (o de todas las isapres, si busca por clínica), primero las de su región
  let cl = [];
  if(modo==='buscar'){
    const isas = Object.keys(ISAPRES_INFO);
    isas.forEach(i=> cl.push(...redDe(i, estado.region).region));
    isas.forEach(i=> cl.push(...redDe(i, estado.region).rm));
  } else if(planInteres){ const r = redDe(planInteres.i, estado.region); cl = [...r.region, ...r.rm]; }
  cl = [...new Set(cl)].slice(0, modo==='buscar' ? 10 : 8);
  let ch = $('#chipsClinica');
  if(!ch){ ch = document.createElement('div'); ch.id='chipsClinica'; ch.className='chips chips-clinica'; $('#leadClinica').insertAdjacentElement('afterend', ch); }
  ch.innerHTML = cl.map(c=>`<button type="button" class="chip">${c}</button>`).join('');
  ch.onclick = e=>{ const b = e.target.closest('.chip'); if(!b) return; $('#leadClinica').value = b.textContent; [...ch.children].forEach(x=>x.classList.toggle('on', x===b)); };
  ch.hidden = !cl.length;
}
function pedir(ix, modo, desde){
  cerrarBeneficios();
  planInteres = ranking[ix];
  const nombres = {informe:'Informe gratis', quiero:'Quiero este plan', clinicas:'Ver más clínicas'};
  PEDIDO = (desde==='beneficios' ? 'Beneficios · ' : '') + nombres[modo] + ' · ' + planInteres.i + ` (tarjeta ${ix+1})`;
  marca('me_interesa');
  if(modo==='quiero') marca('quiero_plan');
  if(modo==='clinicas') marca('abrio_clinicas');
  prepararForm(modo);
  mostrarPlanSel();
  $('#leadForm').hidden = false; $('#leadDone').hidden = true;
  $('#asesoria').scrollIntoView({behavior:'smooth'});
  $('#leadNombre').focus({preventScroll:true});
  esperarFaltaPoco();
}
function pedirInforme(ix){ pedir(ix, 'informe'); }   // compatibilidad
function buscarPorClinica(){
  planInteres = null; $('#planSel').hidden = true;
  PEDIDO = 'Buscar por mi clínica';
  marca('buscar_clinica');
  prepararForm('buscar');
  $('#leadForm').hidden = false; $('#leadDone').hidden = true;
  $('#asesoria').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>$('#leadClinica').focus({preventScroll:true}), 400);
}

/* Avisos "Falta…": cuentan el tiempo SIN escribir (cada tecla reinicia la cuenta, nunca interrumpe a quien escribe).
   12 s al abrir el formulario · 10 s si falta nombre o WhatsApp · 8 s si solo falta pinchar el botón.
   Al tocar el aviso, lleva al dato que falta. Máximo 3 avisos. */
let timerFaltaPoco = null, avisosFaltaPoco = 0;
const FALTA = {
  nombre: ['#leadNombre', 'Falta tu nombre'],
  fono:   ['#leadFono',   'Falta tu WhatsApp'],
  clinica:['#leadClinica','Falta tu clínica'],
  boton:  [null,          '']
};
function queFalta(){
  if(!$('#leadNombre').value.trim()) return 'nombre';
  if($('#leadFono').value.replace(/\D/g,'').length < 8) return 'fono';
  if(MODO==='buscar' && !$('#leadClinica').value.trim()) return 'clinica';
  return 'boton';
}
function limpiarFalta(){
  document.querySelectorAll('.falta-campo').forEach(e=>e.remove());
  ['#leadNombre','#leadFono','#leadClinica'].forEach(sel=>{ const el=$(sel); el.style.borderColor=''; el.style.boxShadow=''; });
  $('#faltaPoco').hidden = true;
}
document.addEventListener('click', e=>{ if(e.target.closest && e.target.closest('#faltaPoco')){ const b=document.querySelector('#leadForm .btn-pedir'); b.scrollIntoView({behavior:'smooth', block:'center'}); setTimeout(()=>b.focus({preventScroll:true}),350); } });
function irAlCampo(sel){ const el=$(sel); el.scrollIntoView({behavior:'smooth', block:'center'}); setTimeout(()=>el.focus({preventScroll:true}), 350); }
function marcarFalta(cual, llevar){
  limpiarFalta();
  const [sel, txt] = FALTA[cual];
  if(sel){
    const el = $(sel);
    el.style.borderColor = '#FFC83D'; el.style.boxShadow = '0 0 0 3px rgba(255,200,61,.45)';
    const m = document.createElement('p');
    m.className = 'falta-campo'; m.setAttribute('role','alert'); m.textContent = txt;
    m.style.cssText = 'background:#FFF4CF;color:var(--tinta);border-radius:8px;padding:8px 12px;font-size:14px;font-weight:600;margin:6px 0 0;cursor:pointer';
    m.addEventListener('click', ()=>irAlCampo(sel));
    el.insertAdjacentElement('afterend', m);
    if(llevar) irAlCampo(sel);
  } else {
    $('#faltaPoco').hidden = false;
  }
  marca('falta_' + cual);
}
function esperarFaltaPoco(){
  clearTimeout(timerFaltaPoco);
  if(avisosFaltaPoco >= 3) return;
  const f = queFalta(), recienAbierto = !$('#leadNombre').value && !$('#leadFono').value;
  const espera = recienAbierto ? 12000 : (f === 'boton' ? 8000 : 10000);
  timerFaltaPoco = setTimeout(()=>{
    if(!$('#leadForm').hidden && $('#leadDone').hidden && $('#leadCampos') && !$('#leadCampos').hidden){
      avisosFaltaPoco++; marcarFalta(queFalta(), false);
    }
  }, espera);
}
['#leadNombre','#leadFono','#leadMail','#leadClinica'].forEach(sel=>{
  $(sel).addEventListener('input', ()=>{
    const f = queFalta();
    const campo = document.querySelector('.falta-campo');
    if(campo && FALTA[f][0] !== '#' + campo.previousElementSibling.id) limpiarFalta();   // ya llenó el dato que faltaba
    if(planInteres) esperarFaltaPoco();
  });
});
function mostrarPlanSel(){
  const p = planInteres; if(!p) return;
  const esMejor = p === ranking[0];
  $('#planSel').innerHTML = `${esMejor ? '<span style="display:inline-block;background:#FFC83D;color:#0B2545;font-weight:700;font-size:12.5px;padding:3px 10px;border-radius:999px;margin-bottom:6px">★ Tu mejor plan</span>' : 'Plan que elegiste'}<b>${p.i} — ${p.n}</b>${fmt(p.clp)} al mes aprox. · ${p.clp < siete() ? `cabe en tu 7%: pagas ${fmt(siete())} y la diferencia mejora tu plan` : p.dentro ? 'cabe en tu 7%' : 'requiere adicional de ' + fmt(p.clp - siete())}`;
  $('#planSel').hidden = false;
}

/* Aviso de cambio de tramo: si al cumplir un año más el factor sube */
function avisosTramo(g){
  return g.filter(p=> p.edad < 98 && factorDe(p.edad+1, p.carga) > p.f)
          .map(p=> `${p.rol==='Titular'?'El titular':p.rol} cumple ${p.edad+1} pronto: su factor pasaría de ${coma(p.f)} a ${coma(factorDe(p.edad+1,p.carga))}`);
}

function armarMensaje(nombre){
  const L = [];
  L.push(MODO==='quiero' ? `Hola, soy ${nombre}. Quiero contratar el plan que elegí en SimulaTuIsapre.`
       : MODO==='buscar' ? `Hola, soy ${nombre}. Quiero mi informe gratuito de SimulaTuIsapre: busco el mejor plan en mi clínica.`
       : `Hola, soy ${nombre}. Quiero mi informe gratuito de SimulaTuIsapre.`);
  L.push(`*Folio:* ${FOLIO}`);
  L.push(`*Pedido desde:* ${PEDIDO}`);
  if(!estado.renta || !ranking.length){
    L.push('', '(Aún no completé la simulación).');
    return L.join('\n');
  }
  const g = grupo(), f = g.reduce((a,p)=>a+p.f,0), tope7 = siete();
  const region = REGIONES.find(r=>r.i===estado.region)?.n || '';
  const personas = g.map(p=> p.rol==='Titular' ? `titular ${p.edad} años` : `${p.rol.toLowerCase()} ${p.edad}`).join('; ');
  L.push('', '*Mi perfil*');
  L.push(`Renta imponible: ${fmt(estado.renta)} (7%: ${fmt(tope7)})`);
  L.push(`Grupo: ${personas} · factor ${coma(f)}`);
  L.push(`Región: ${region}` + (estado.prevision ? ` · Hoy estoy en: ${estado.prevision}` : ''));
  L.push(`Prioridad: ${PRIO[estado.prio]}`);
  const clinica = $('#leadClinica').value.trim();
  if(clinica) L.push(`${MODO==='buscar' ? 'Clínica donde quiero atenderme' : 'Clínica de preferencia'}: ${clinica}`);
  const fichaPlan = p => [
    `${p.i} — ${p.n} (cód. ${p.c})`,
    `Total aprox.: ${fmt(p.clp)}/mes (plan ${fmt(p.plan)} + GES ${fmt(p.ges)})`,
    p.dentro ? `Cabe en mi 7% (pago ${fmt(tope7)})` : `Requiere adicional de ${fmt(p.clp - tope7)}`,
    `Hosp. ${p.ch}% · Amb. ${p.ca}% · Tope ${p.t ? p.t.toLocaleString('es-CL')+' UF' : 'sin tope'} · ${modalidad(p)}`];
  const vistos = ranking.slice(0, mostrados);
  if(planInteres){
    L.push('', '*Plan que me interesó*', ...fichaPlan(planInteres));
    const otras = vistos.filter(p=>p.c!==planInteres.c).slice(0,2);
    if(otras.length){ L.push('', '*Otras opciones que vi*'); otras.forEach(p=>L.push(`• ${p.i} — ${p.n}: ${fmt(p.clp)}`)); }
  } else {
    L.push('', '*Opciones que vi*'); vistos.slice(0,3).forEach(p=>L.push(`• ${p.i} — ${p.n} (cód. ${p.c}): ${fmt(p.clp)}`));
  }
  const av = avisosTramo(g);
  if(av.length) L.push('', '*Nota de tramo*', ...av);
  return L.join('\n');
}

/* Píxel de Meta: solo se activa si la persona acepta las cookies */
const PREF_CK = 'sti_cookies';
function leerPref(){ try{ return localStorage.getItem(PREF_CK); }catch(e){ return null; } }
function guardarPref(v){ try{ localStorage.setItem(PREF_CK, v); }catch(e){} }
function activarPixel(){
  if(window.fbq || !CONFIG.metaPixelId) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
  s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', CONFIG.metaPixelId); fbq('track', 'PageView');
}
function evento(nombre, datos){ if(window.fbq) fbq('track', nombre, datos || {}); }

/* Microsoft Clarity: grabaciones y mapas de clics de todas las visitas. Funciona SIN cookies
   (las cookies están apagadas en la configuración del proyecto en Clarity). */
function activarClarity(){
  if(window.clarity || !CONFIG.clarityId) return;
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", CONFIG.clarityId);
  if(ORIGEN) clarity('set', 'origen', String(ORIGEN).slice(0,100));
  enviarEtiquetas();
}
/* Marca en qué paso va la persona (para filtrar grabaciones en Clarity). Sin datos personales. */
function marca(nombre){ try{ if(window.clarity) clarity('event', nombre); }catch(e){} enviarEtiquetas(); }
/* Lo que la persona ingresa y elige en el simulador, para verlo en Clarity. NUNCA el nombre ni el WhatsApp. */
let pasoMax = 1;
function enviarEtiquetas(){
  try{
    if(!window.clarity) return;
    const t = {folio: FOLIO, paso_maximo: String(pasoMax)};
    if(pasoMax >= 2 && estado.renta){ t.renta = String(estado.renta); t.siete = String(Math.round(siete())); }
    if(pasoMax >= 3 && estado.edadTit){
      const g = grupo();
      t.edades = g.map(p=> p.rol==='Titular' ? `titular ${p.edad}` : `${p.rol.toLowerCase()} ${p.edad}`).join('; ');
      t.cargas = String(g.length - 1);
    }
    if(pasoMax >= 4){
      t.region = REGIONES.find(r=>r.i === +$('#region').value)?.n || '';
      t.prevision = estado.prevision || 'no respondió';
    }
    if(ranking.length){
      t.prioridad = PRIO[estado.prio];
      t.planes_vistos = ranking.slice(0, mostrados).map(p=> `${p.i} ${p.c}`).join(' | ');
    }
    if(planInteres){
      t.plan_interes = `${planInteres.i} — ${planInteres.n} (${planInteres.c})`;
      t.plan_precio = String(Math.round(planInteres.clp));
      t.plan_cabe_en_7 = planInteres.dentro ? 'sí' : 'no';
    }
    Object.entries(t).forEach(([k,v])=> clarity('set', k, String(v).slice(0,255)));
  }catch(e){}
}
function activarMedicion(){ activarPixel(); }
activarClarity();   // para todas las visitas, sin esperar el aviso de cookies
if(CONFIG.metaPixelId){
  const pref = leerPref();
  if(pref === 'si') activarMedicion();
  else if(pref !== 'no') $('#avisoCookies').hidden = false;
  $('#ckSi').addEventListener('click', ()=>{ guardarPref('si'); $('#avisoCookies').hidden = true; activarMedicion(); });
  $('#ckNo').addEventListener('click', ()=>{ guardarPref('no'); $('#avisoCookies').hidden = true; });
}

/* Guarda la solicitud en la planilla de leads antes de abrir WhatsApp */
function datosLead(nombre, fono, mail){
  const d = {folio:FOLIO, nombre, whatsapp:fono, correo:mail, clinica:$('#leadClinica').value.trim(), web:$('#leadWeb').value, mensaje:ultimoMensaje, origen:`${ORIGEN} · pedido: ${PEDIDO}`, pedido:PEDIDO};
  if(estado.renta && ranking.length){
    const g = grupo(), tope7 = siete(), p = planInteres;
    Object.assign(d, {renta:estado.renta, siete:tope7, personas:g.length,
      grupo: g.map(x=> x.rol==='Titular' ? `Titular ${x.edad}` : `${x.rol} ${x.edad}`).join('; '),
      region: REGIONES.find(r=>r.i===estado.region)?.n || '', prevision: estado.prevision, prioridad: PRIO[estado.prio],
      tramo: avisosTramo(g).join(' | ')});
    if(p) Object.assign(d, {isapre:p.i, plan:p.n, codigo:p.c, total:p.clp, cabe:p.dentro, adicional: p.dentro ? 0 : p.clp - tope7});
    d.otras = ranking.slice(0, mostrados).filter(x=> !p || x.c!==p.c).slice(0, p ? 2 : 3)
                     .map(x=> `${x.i} — ${x.n} (${x.c}): ${fmt(x.clp)}`).join(' | ');
  }
  return d;
}
function guardarLead(d){
  if(!CONFIG.planillaUrl) return;
  const body = JSON.stringify(d);
  // 1) fetch PRIMERO: petición legítima de la página que los bloqueadores
  //    (Brave Shields, uBlock, etc.) NO matan. keepalive:true hace que
  //    sobreviva aunque el usuario salte a WhatsApp en otra pestaña.
  fetch(CONFIG.planillaUrl, {
    method:'POST', mode:'no-cors', keepalive:true,
    headers:{'Content-Type':'text/plain;charset=UTF-8'},
    body
  }).catch(()=>{});
  // 2) sendBeacon DESPUÉS, como segundo intento redundante (SIN return).
  //    Si el navegador lo bloquea y "miente" devolviendo true, da igual:
  //    el fetch de arriba ya mandó la carta de verdad. Y como tu doPost
  //    deduplica por folio (el lock serializa y la 2ª petición ve el folio
  //    existente y NO reenvía correos), recibir las dos cartas es 100%
  //    seguro: no se duplica fila ni correo.
  try{
    navigator.sendBeacon && navigator.sendBeacon(
      CONFIG.planillaUrl,
      new Blob([body], {type:'text/plain;charset=UTF-8'})
    );
  }catch(e){}
}

function enviarWhatsApp(){
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(ultimoMensaje)}`;
  const w = window.open(url, '_blank');
  if(!w) location.href = url;   // si el navegador bloquea la ventana, abre en la misma pestaña
}
function cuandoRespondemos(){
  const p = new Intl.DateTimeFormat('es-CL',{weekday:'short',hour:'numeric',hour12:false,timeZone:'America/Santiago'}).formatToParts(new Date());
  const dia = p.find(x=>x.type==='weekday').value.toLowerCase(), hora = +p.find(x=>x.type==='hour').value;
  const habil = !/^(sáb|dom)/.test(dia);
  return habil && hora>=9 && hora<17 ? 'Te respondemos por WhatsApp en menos de una hora.' : 'Te respondemos por WhatsApp el próximo día hábil.';
}
function volverASimular(){
  $('#leadDone').hidden = true; $('#leadForm').hidden = false;
  $('#simulador').scrollIntoView({behavior:'smooth'});
}

$('#btnSimPrimero').addEventListener('click', ()=>{
  $('#simulador').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>$('#renta').focus({preventScroll:true}), 400);
});

$('#leadForm').addEventListener('submit', e=>{
  e.preventDefault();
  if(!ranking.length){ $('#simulador').scrollIntoView({behavior:'smooth'}); return; }
  const nombre = $('#leadNombre').value.trim(), fono = $('#leadFono').value.trim(), mail = $('#leadMail').value.trim();
  const qf = queFalta(); if(qf !== 'boton'){ marcarFalta(qf, true); return; }
  clearTimeout(timerFaltaPoco); limpiarFalta();
  ultimoNombre = nombre;
  ultimoMensaje = armarMensaje(nombre);
  guardarLead(datosLead(nombre, fono, mail));
  marca('pidio_informe');
  evento('Lead', planInteres ? {content_name: planInteres.i, value: Math.round(planInteres.clp), currency:'CLP'} : {});
  if(CONFIG.formspreeId){
    fetch(`https://formspree.io/f/${CONFIG.formspreeId}`, {method:'POST', headers:{'Accept':'application/json','Content-Type':'application/json'},
      body: JSON.stringify({folio:FOLIO, nombre, whatsapp:fono, email:mail, mensaje:ultimoMensaje})}).catch(()=>{});
  }
  enviarWhatsApp();
  $('#doneTitulo').textContent = `¡Listo, ${nombre.split(' ')[0]}!`;
  $('#doneFolio').textContent = FOLIO;
  $('#doneCuando').textContent = cuandoRespondemos() + ' Si tienes alguna pregunta, escríbela en el mismo WhatsApp.';
  $('#leadForm').hidden = true; $('#leadDone').hidden = false;
});

/* Hoja del informe: estado inicial (folio) */
hojaInforme();
