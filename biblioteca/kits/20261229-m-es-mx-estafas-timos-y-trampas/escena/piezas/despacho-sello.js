// Piezas del plató despacho: el sello de goma gigante del funcionario (despacho_sello), el papel con el retrato de Drake y el
// «NO EXISTE» rojo (despacho_papel) y el tampón de tinta (despacho_tampon). Todo sobre un escritorio: `en` = punto del tablero.
//
// despacho_sello  (id sello_goma)  mira a +Z; partes.sello: sube y baja con position.y.
//    reposo: position.y = 0.22 (alzado, listo); estampado: position.y = 0.0 (la goma toca el papel). Baja y sube en un
//    `alFotograma`:  g.userData.partes.sello.position.y = 0.22 - 0.22 * suave(t, 'p90', 'p91')
// despacho_papel  (id papel)       el papel tumbado (0,8 × 0,56 m) con retrato; partes.marca = el «NO EXISTE» rojo, visible desde
//    el principio si `marca: true` (por defecto) y oculta con `marca: false`; un plano la enseña con
//    partes.marca.visible = t >= instante (en reposo vuelve a su visibilidad inicial). Va en el mismo `en` que el sello.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';
import { FUENTE } from '../motor/src/pintura.js';

const GOMA = [0.5, 0.3];   // lo que mide la goma (ancho x fondo)

function texPapel() {
  return texturaPropia('despacho-papel', null, [800, 560], (g, w, h, r) => {
    g.fillStyle = '#efe4c8'; g.fillRect(0, 0, w, h);
    // manchas de papel viejo
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(150,120,70,${r.entre(0.02, 0.06)})`; g.beginPath(); g.arc(r.entre(0, w), r.entre(0, h), r.entre(10, 50), 0, 7); g.fill(); }
    // cabecera oficial
    g.fillStyle = '#2a2a3a'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `900 46px ${FUENTE}, serif`; g.fillText('HOME OFFICE', 38, 66);
    g.font = `700 22px ${FUENTE}, serif`; g.fillText('WHITEHALL · LONDON · 1922', 40, 94);
    g.fillStyle = '#7a1c24'; g.fillRect(38, 108, w - 76, 4);
    // marco del retrato
    const px = 52, py = 140, pw = 260, ph = 340;
    g.fillStyle = '#6b4a22'; g.fillRect(px - 10, py - 10, pw + 20, ph + 20);
    g.fillStyle = '#d6b87a'; g.fillRect(px, py, pw, ph);
    // retrato de Drake: sombrero con pluma, cara, barba en punta, gorguera
    const cx = px + pw / 2;
    g.fillStyle = '#3a2a1a'; g.fillRect(px, py + ph * 0.72, pw, ph * 0.28);        // jubón
    g.fillStyle = '#7a1c24'; g.beginPath(); g.moveTo(px, py + ph); g.lineTo(px, py + ph * 0.8); g.lineTo(px + pw, py + ph * 0.8); g.lineTo(px + pw, py + ph); g.fill();
    g.fillStyle = '#f4efe2';                                                         // gorguera
    for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(cx + (i - 4) * 22, py + ph * 0.74, 26, 0, 7); g.fill(); }
    g.fillStyle = '#e8bf95'; g.beginPath(); g.ellipse(cx, py + ph * 0.5, 62, 78, 0, 0, 7); g.fill();   // cara
    g.fillStyle = '#3a2412'; g.beginPath(); g.moveTo(cx - 52, py + ph * 0.58); g.quadraticCurveTo(cx, py + ph * 0.92, cx + 52, py + ph * 0.58); g.quadraticCurveTo(cx, py + ph * 0.66, cx - 52, py + ph * 0.58); g.fill();   // barba
    g.fillRect(cx - 34, py + ph * 0.55, 68, 8);                                      // bigote
    g.fillStyle = '#1b1b1b'; g.beginPath(); g.arc(cx - 24, py + ph * 0.46, 7, 0, 7); g.arc(cx + 24, py + ph * 0.46, 7, 0, 7); g.fill();
    g.fillRect(cx - 38, py + ph * 0.4, 28, 5); g.fillRect(cx + 10, py + ph * 0.4, 28, 5);
    g.fillStyle = '#2d3f6e'; g.beginPath(); g.ellipse(cx, py + ph * 0.3, 100, 18, 0, 0, 7); g.fill();   // ala del sombrero
    g.beginPath(); g.ellipse(cx, py + ph * 0.22, 62, 40, 0, 0, 7); g.fill();
    g.strokeStyle = '#e9e2cf'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + 40, py + ph * 0.2); g.quadraticCurveTo(cx + 130, py - 10, cx + 105, py + ph * 0.34); g.stroke();   // pluma
    g.fillStyle = '#2a2a3a'; g.font = `900 26px ${FUENTE}, serif`; g.textAlign = 'center'; g.fillText('«CORONEL DRAKE»', cx, py + ph + 44);
    // líneas del expediente
    g.textAlign = 'left'; g.fillStyle = '#4a4a5a';
    g.font = `800 26px ${FUENTE}, serif`; g.fillText('SOLICITUD DE HERENCIA', 352, 160);
    for (let i = 0; i < 10; i++) g.fillRect(352, 190 + i * 30, (w - 352 - 50) * (i === 9 ? 0.45 : r.entre(0.8, 1)), 9);
    g.fillStyle = '#2a3a8a'; g.lineWidth = 5; g.strokeStyle = '#2a3a8a'; g.beginPath(); g.moveTo(560, 520); g.bezierCurveTo(600, 470, 620, 560, 650, 515); g.bezierCurveTo(670, 485, 690, 545, 730, 510); g.stroke();
  });
}

function texMarca() {
  return texturaPropia('despacho-marca', null, [1000, 580], (g, w, h, r) => {
    g.clearRect(0, 0, w, h);
    const rojo = '#c4161c';
    g.strokeStyle = rojo; g.lineWidth = 26; g.strokeRect(18, 18, w - 36, h - 36);
    g.lineWidth = 8; g.strokeRect(54, 54, w - 108, h - 108);
    g.fillStyle = rojo; g.textAlign = 'center'; g.textBaseline = 'middle';
    let tam = 250; g.font = `900 ${tam}px ${FUENTE}, sans-serif`;
    while (g.measureText('NO EXISTE').width > w - 150 && tam > 40) { tam -= 6; g.font = `900 ${tam}px ${FUENTE}, sans-serif`; }
    g.fillText('NO EXISTE', w / 2, h / 2 + 10);
    // goma gastada: falta de tinta en algunos puntos
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(r.entre(0, w), r.entre(0, h), r.entre(2, 9), 0, 7); g.fill(); }
  });
}

registrar('despacho_papel', {
  mundo: 'comun',
  desc: 'Papel oficial tumbado (0,8 × 0,56 m) con el retrato del «coronel Drake» y, encima, el «NO EXISTE» rojo del sello (partes.marca). `en` = el punto del tablero; la marca queda bajo la goma del sello.',
  op: { marca: true, marcaGira: -8 },
}, (o) => {
  const p = new Pieza('despacho_papel');
  p.plano({ tam: [0.8, 0.56], en: [0, 0.012, 0], suelo: true, textura: texPapel(), sombra: false, tinta: false });
  const m = p.parte('marca', { en: [0, 0, 0] });
  m.plano({ tam: [GOMA[0], GOMA[0] * 0.58], en: [0, 0.018, 0], suelo: true, gira: [0, o.marcaGira, 0], textura: texMarca(), alfa: 0.5, letrero: true, sombra: false, tinta: false });
  const g = p.fin();
  if (!o.marca) g.userData.partes.marca.visible = false;
  return g;
});

registrar('despacho_sello', {
  mundo: 'comun',
  desc: 'Sello de goma gigante con mango de madera (0,5 × 0,3 m de goma, 0,46 m de alto): partes.sello baja y sube con position.y (reposo 0,22 alzado; 0 = toca el papel). El origen es el centro de la goma al tocar el tablero.',
  op: { madera: '#232a40', goma: '#241418', mango: '#f0dcaa', alzado: 0.22 },
}, (o) => {
  const p = new Pieza('despacho_sello');
  const s = p.parte('sello', { en: [0, o.alzado, 0] });
  s.caja({ tam: [GOMA[0] - 0.02, 0.03, GOMA[1] - 0.02], en: [0, 0, 0], color: o.goma });
  s.caja({ tam: [GOMA[0] + 0.04, 0.05, GOMA[1] + 0.04], en: [0, 0.03, 0], color: o.madera });
  s.caja({ tam: [GOMA[0] + 0.06, 0.012, GOMA[1] + 0.06], en: [0, 0.08, 0], color: '#c9962f' });
  s.cilindro({ radio: 0.06, radio2: 0.035, alto: 0.1, lados: 12, en: [0, 0.092, 0], color: '#c9962f' });
  s.cilindro({ radio: 0.032, alto: 0.12, lados: 10, en: [0, 0.19, 0], color: '#e6c58a' });
  s.esfera({ radio: 0.095, achata: 0.8, en: [0, 0.36, 0], color: o.mango });
  s.cilindro({ radio: 0.04, alto: 0.02, lados: 12, en: [0, 0.31, 0], color: '#c9962f' });
  return p.fin();
});

registrar('despacho_tampon', {
  mundo: 'comun',
  desc: 'Tampón de tinta roja en caja de metal negro (0,34 × 0,22 m, 0,05 de alto), con tapa abierta atrás.',
  op: { tinta: '#c4161c' },
}, (o) => {
  const p = new Pieza('despacho_tampon');
  p.caja({ tam: [0.34, 0.045, 0.22], en: [0, 0, 0], color: '#1d1f2a' });
  p.caja({ tam: [0.29, 0.01, 0.17], en: [0, 0.04, 0], color: o.tinta });
  p.caja({ tam: [0.34, 0.012, 0.22], en: [0, 0.045, -0.12], gira: [-68, 0, 0], color: '#2c2f3c' });
  return p.fin();
});
