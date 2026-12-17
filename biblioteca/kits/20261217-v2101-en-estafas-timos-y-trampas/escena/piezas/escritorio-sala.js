// Piezas del taller de copistas (Alejandría 200): casillero de rollos, rollos sueltos, pupitre inclinado, friso pintado,
// vigas del techo y un faraón de piedra para la ventana. Todas con el prefijo escritorio_.
import { Pieza, registrar, texturaPropia, tex, util } from '../motor/src/motor.js';
import { escrituraPagina } from './escritorio-libro.js';

const { tono } = util;
const CREMAS = ['#f4e6bd', '#e9cf94', '#dcb877', '#f0dcae', '#cfa86a'];
const CINTAS = ['#c0392b', '#2456c8', '#2fa866', '#d9a21b', '#8e44ad'];

/** Un rollo tumbado a lo largo de X con sus dos varillas y una cinta. Centro en `en` (y = eje). */
function rollo(p, { en, radio = 0.05, largo = 0.55, color = '#f4e6bd', cinta = '#c0392b', eje = 'x' }) {
  const g = eje === 'x' ? [0, 0, 90] : [90, 0, 0];
  p.cilindro({ radio, alto: largo, lados: 10, centro: true, en, gira: g, color });
  const d = eje === 'x' ? [largo / 2 + 0.02, 0, 0] : [0, 0, largo / 2 + 0.02];
  for (const s of [-1, 1]) p.cilindro({ radio: radio * 0.5, alto: 0.05, lados: 8, centro: true, en: [en[0] + d[0] * s, en[1] + d[1] * s, en[2] + d[2] * s], gira: g, color: '#7a4a2a' });
  const dc = eje === 'x' ? [largo * 0.18, 0, 0] : [0, 0, largo * 0.18];
  p.cilindro({ radio: radio * 1.12, alto: 0.035, lados: 10, centro: true, en: [en[0] + dc[0], en[1] + dc[1], en[2] + dc[2]], gira: g, color: cinta });
}

registrar('escritorio_rollos', {
  mundo: 'comun', desc: 'Montón de rollos de papiro (n) tumbados en pirámide sobre una mesa o el suelo, ~0,6 m de largo. Origen: centro de la base.',
  op: { n: 6, largo: 0.6, radio: 0.05, semilla: 1 },
}, (o) => {
  const p = new Pieza('escritorio_rollos');
  const r = util.azar(o.semilla);
  let k = 0, fila = 0, resto = o.n;
  while (resto > 0) {
    const cap = Math.max(1, 3 - fila), m = Math.min(cap, resto);
    for (let i = 0; i < m; i++) {
      const x = 0, z = (i - (m - 1) / 2) * o.radio * 2.05;
      rollo(p, { en: [r.entre(-0.03, 0.03) * (fila ? 0 : 1) + x, o.radio + fila * o.radio * 1.75, z], radio: o.radio, largo: o.largo * r.entre(0.92, 1.05), color: CREMAS[k % CREMAS.length], cinta: CINTAS[(k + 1) % CINTAS.length] });
      k++;
    }
    resto -= m; fila++;
  }
  return p.fin();
});

registrar('escritorio_casillero', {
  mundo: 'comun', desc: 'Casillero de pared de biblioteca antigua (2,4 × 2,5 m, 0,34 de fondo): rejilla de casillas llenas de rollos con cintas. Trasera en z = 0, origen = centro de la base. Mira a +Z.',
  op: { ancho: 2.4, alto: 2.5, fondo: 0.34, cols: 4, filas: 5, color: '#8a5a33', semilla: 2 },
}, (o) => {
  const p = new Pieza('escritorio_casillero');
  const r = util.azar(o.semilla), W = o.ancho, H = o.alto, D = o.fondo, g = 0.05;
  const mad = tex.madera({ color: o.color });
  p.caja({ tam: [W, H, 0.03], en: [0, 0, 0.015], color: '#3c2416' });
  for (let i = 0; i <= o.cols; i++) p.caja({ tam: [g, H, D], en: [-W / 2 + g / 2 + (W - g) * (i / o.cols), 0, D / 2], textura: mad, funde: i > 0 });
  const ch = (H - g) / o.filas, cw = (W - g) / o.cols;
  for (let j = 0; j <= o.filas; j++) p.caja({ tam: [W, g, D], en: [0, j * (H - g) / o.filas, D / 2], textura: mad, funde: true });
  let k = 0;
  for (let j = 0; j < o.filas; j++) for (let i = 0; i < o.cols; i++) {
    const cx = -W / 2 + g / 2 + cw * (i + 0.5) + g / 2, cy = g + j * ch + ch * 0.5 - g / 2;
    const n = r() < 0.12 ? 0 : (r() < 0.5 ? 2 : 3);
    const radio = Math.min(cw, ch) * 0.2;
    const pos = n === 3 ? [[-0.55, -0.45], [0.55, -0.45], [0, 0.5]] : n === 2 ? [[-0.5, 0], [0.5, 0]] : [];
    for (const [dx, dy] of pos) {
      p.cilindro({ radio, alto: D * 0.8, lados: 10, centro: true, en: [cx + dx * cw * 0.45, cy + dy * ch * 0.3, D * 0.5 + 0.02], gira: [90, 0, 0], color: CREMAS[k % CREMAS.length] });
      p.cilindro({ radio: radio * 1.08, alto: 0.025, lados: 10, centro: true, en: [cx + dx * cw * 0.45, cy + dy * ch * 0.3, D - 0.075], gira: [90, 0, 0], color: CINTAS[(k + 2) % CINTAS.length] });
      p.cilindro({ radio: radio * 0.45, alto: 0.03, lados: 8, centro: true, en: [cx + dx * cw * 0.45, cy + dy * ch * 0.3, D * 0.9 + 0.025], gira: [90, 0, 0], color: '#7a4a2a' });
      k++;
    }
    if (n === 0) p.caja({ tam: [cw * 0.35, ch * 0.28, 0.12], en: [cx, cy - ch * 0.3, D * 0.5], color: '#c0392b' });
  }
  return p.fin();
});

registrar('escritorio_pupitre', {
  mundo: 'comun', desc: 'Pupitre de copista (1,1 × 0,7 m, 0,95 de alto delante) con tablero inclinado, un papiro con texto y un tintero. El copista se pone a +Z. Mira a +Z.',
  op: { ancho: 1.1, color: '#a9703c', semilla: 4 },
}, (o) => {
  const p = new Pieza('escritorio_pupitre');
  const W = o.ancho, mad = tex.madera({ color: o.color });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.06, sz < 0 ? 1.12 : 0.86, 0.06], en: [sx * (W / 2 - 0.05), 0, sz * 0.27], textura: mad });
  p.caja({ tam: [W - 0.1, 0.05, 0.05], en: [0, 0.35, 0.27], textura: mad, funde: true });
  p.caja({ tam: [W - 0.1, 0.05, 0.05], en: [0, 0.35, -0.27], textura: mad, funde: true });
  const T = p.parte('tapa', { en: [0, 0.98, 0], gira: [22, 0, 0] });
  T.caja({ tam: [W + 0.1, 0.045, 0.74], centro: true, en: [0, 0, 0], textura: mad });
  T.caja({ tam: [W + 0.1, 0.05, 0.05], centro: true, en: [0, -0.01, 0.37], textura: mad, funde: true });
  T.plano({ suelo: true, tam: [W * 0.68, 0.58], en: [-0.04, 0.026, -0.02], textura: escrituraPagina({ lado: 'der', semilla: o.semilla, sinCapital: true }), letrero: true, sombra: false });
  T.cilindro({ radio: 0.035, alto: 0.07, lados: 10, en: [W / 2 - 0.1, 0.022, 0.12], color: '#1d1b2a' });
  return p.fin();
});

registrar('escritorio_friso', {
  mundo: 'comun', desc: 'Friso pintado de pared al estilo egipcio (loto, rombos y bandas turquesa, rojas y doradas). Trasera en z = 0; origen = centro de la base. Mira a +Z.',
  op: { largo: 9, alto: 0.4, color: '#1fa6a0', color2: '#c0392b', oro: '#e3a82a' },
}, (o) => {
  const p = new Pieza('escritorio_friso');
  const t = texturaPropia('escritorio-friso:' + JSON.stringify(o), null, [2048, Math.round(2048 * o.alto / o.largo * 4) || 256], (g, w, h) => {
    g.fillStyle = '#f2e2b6'; g.fillRect(0, 0, w, h);
    g.fillStyle = o.color; g.fillRect(0, 0, w, h * 0.16); g.fillRect(0, h * 0.84, w, h * 0.16);
    g.fillStyle = o.oro; g.fillRect(0, h * 0.16, w, h * 0.05); g.fillRect(0, h * 0.79, w, h * 0.05);
    const n = Math.round(o.largo / 0.5), pw = w / n;
    for (let i = 0; i < n; i++) {
      const x = i * pw + pw / 2, y = h * 0.5;
      // loto
      g.fillStyle = o.color2;
      g.beginPath(); g.moveTo(x, y - h * 0.2); g.quadraticCurveTo(x + pw * 0.2, y - h * 0.02, x, y + h * 0.18); g.quadraticCurveTo(x - pw * 0.2, y - h * 0.02, x, y - h * 0.2); g.fill();
      g.fillStyle = o.color;
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, y + h * 0.18); g.quadraticCurveTo(x + s * pw * 0.42, y + h * 0.04, x + s * pw * 0.32, y - h * 0.1); g.quadraticCurveTo(x + s * pw * 0.18, y + h * 0.04, x, y + h * 0.18); g.fill(); }
      // rombo dorado entre lotos
      g.fillStyle = o.oro; const rx = i * pw + pw, ry = y;
      g.beginPath(); g.moveTo(rx, ry - h * 0.1); g.lineTo(rx + pw * 0.1, ry); g.lineTo(rx, ry + h * 0.1); g.lineTo(rx - pw * 0.1, ry); g.fill();
    }
  });
  p.plano({ tam: [o.largo, o.alto], en: [0, o.alto / 2, 0.012], textura: t, sombra: false, tinta: false });
  return p.fin();
});

registrar('escritorio_vigas', {
  mundo: 'comun', desc: 'Vigas de madera de un techo (n vigas a lo ancho de X con dos largueros). Origen: centro del techo por debajo; cuelgan 0,25 m.',
  op: { ancho: 9, fondo: 7, n: 5, color: '#7a4a2a' },
}, (o) => {
  const p = new Pieza('escritorio_vigas', { tinta: 'suelo' });
  const mad = tex.madera({ color: o.color });
  for (let i = 0; i < o.n; i++) p.caja({ tam: [o.ancho, 0.24, 0.22], en: [0, -0.24, -o.fondo / 2 + 0.3 + (o.fondo - 0.6) * (i / (o.n - 1)) - 0.11], textura: mad, funde: i > 0 });
  for (const sx of [-1, 1]) p.caja({ tam: [0.2, 0.18, o.fondo], en: [sx * (o.ancho / 2 - 0.15), -0.18, 0], textura: mad, funde: true });
  return p.fin();
});

registrar('escritorio_faraon', {
  mundo: 'comun', desc: 'Estatua colosal de faraón de piedra (3 m): pedestal, falda, brazos cruzados, tocado nemes a rayas turquesa y oro, barba postiza. Mira a +Z.',
  op: { alto: 3.2, color: '#d8b27a' },
}, (o) => {
  const p = new Pieza('escritorio_faraon');
  const k = o.alto / 3.2, c = o.color, ORO = '#e3a82a', AZ = '#1f6fd0';
  p.caja({ tam: [1.1 * k, 0.4 * k, 1.0 * k], color: tono(c, 0.85) });
  p.torno({ perfil: [[0.001, 0.4], [0.36, 0.4], [0.32, 1.2], [0.27, 1.65], [0.001, 1.66]].map(([r, y]) => [r * k, y * k]), lados: 10, color: c });
  p.cilindro({ radio: 0.34 * k, radio2: 0.3 * k, alto: 0.12 * k, lados: 10, en: [0, 1.15 * k, 0], color: ORO });
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 0.3 * k, 1.9 * k, 0.04 * k], [s * 0.34 * k, 1.55 * k, 0.12 * k], [-s * 0.1 * k, 1.5 * k, 0.28 * k]], radio: 0.07 * k, lados: 6, color: tono(c, 1.04) });
  p.cilindro({ radio: 0.3 * k, radio2: 0.22 * k, alto: 0.4 * k, lados: 10, en: [0, 1.6 * k, 0], color: ORO, funde: false });
  p.esfera({ radio: 0.2 * k, en: [0, 2.15 * k, 0.02 * k], lados: 12, color: tono(c, 1.05) });
  // nemes: caja trapezoidal con rayas
  p.caja({ tam: [0.66 * k, 0.5 * k, 0.5 * k], centro: true, en: [0, 2.25 * k, -0.06 * k], color: AZ });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.68 * k, 0.05 * k, 0.52 * k], centro: true, en: [0, (2.08 + i * 0.12) * k, -0.06 * k], color: ORO, funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.14 * k, 0.55 * k, 0.12 * k], en: [s * 0.3 * k, 1.78 * k, 0.1 * k], color: AZ });
  p.cilindro({ radio: 0.08 * k, radio2: 0.01, alto: 0.2 * k, lados: 6, en: [0, 2.46 * k, 0.06 * k], color: '#c0392b' });
  p.caja({ tam: [0.08 * k, 0.26 * k, 0.07 * k], en: [0, 1.88 * k, 0.2 * k], color: AZ });
  return p.fin();
});
