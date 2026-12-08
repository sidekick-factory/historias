// Montaña de chatarra de dibujos: un montón facetado de óxido del que asoman tubos, ruedas de carro, chapas pintadas,
// un somier, cubos, bidones, una bañera y una tetera. Cambia con `semilla`.
//   import '../piezas/chatarreria-monton.js';   ['chatarreria_monton', { en: [-4, 0, -6], alto: 3, ancho: 6, semilla: 2 }]
// Opciones: alto (m), ancho (m, en X), fondo (m, en Z; por defecto 0,8 × ancho), semilla, somier (true/false),
// color (el óxido del montón), cosas (cuántos objetos asoman; por defecto según el tamaño).
import { Pieza, tex, texturaPropia, registrar, hacer, util } from '../motor/src/motor.js';

const { azar, tono } = util;
const OXIDOS = ['#b9572a', '#9c4424', '#cf6d2e', '#8a3a26', '#a8642f'];
const HIERROS = ['#5d6378', '#6f7790', '#4c5163', '#878ea3'];
const PINTURAS = ['#2f74d6', '#e0b52a', '#2e9e6b', '#d93f3f', '#f0e6d2', '#1fa3b5', '#7d58c9'];

// textura del montón: una marana de cachivaches pintada (óxidos, hierro y alguna mancha de color)
const marana = (color) => texturaPropia('chatarreria-marana-' + color, 2.2, 512, (g, w, h, r) => {
  g.fillStyle = tono(color, 0.8); g.fillRect(0, 0, w, h);
  // manchas grandes de óxido y de hierro
  const cols = [color, tono(color, 0.68), tono(color, 1.12), '#7a3a2a', '#5d6378', '#6f5a74'];
  for (let i = 0; i < 40; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; g.beginPath(); g.ellipse(r() * w, r() * h, 30 + r() * 60, 18 + r() * 34, r() * 3, 0, 7); g.fill(); }
  // trastos grandes y pocos: chapas, aros y barras con su raya oscura
  for (let i = 0; i < 70; i++) {
    const x = r() * w, y = r() * h, s = 24 + r() * 50, a = r() * Math.PI;
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = r() < 0.12 ? PINTURAS[Math.floor(r() * PINTURAS.length)] : cols[Math.floor(r() * cols.length)];
    g.strokeStyle = '#2a1a22'; g.lineWidth = 3;
    const k = r();
    if (k < 0.5) { g.fillRect(-s / 2, -s * 0.2, s, s * 0.4); g.strokeRect(-s / 2, -s * 0.2, s, s * 0.4); }
    else if (k < 0.75) { g.beginPath(); g.arc(0, 0, s * 0.3, 0, 7); g.fill(); g.stroke(); }
    else { g.fillRect(-s, -4, s * 2, 8); g.strokeRect(-s, -4, s * 2, 8); }
    g.restore();
  }
});

// una rueda de carro (eje en Z; centro en el origen)
function rueda(R, madera, r) {
  const q = new Pieza('chatarreria-rueda');
  q.cilindro({ radio: R, alto: 0.09, centro: true, gira: [90, 0, 0], lados: 18, color: '#4c5163' });
  q.cilindro({ radio: R * 0.86, alto: 0.1, centro: true, gira: [90, 0, 0], lados: 18, color: tono(madera, 0.62) });
  const n = 6;
  for (let i = 0; i < n; i++) q.caja({ tam: [R * 0.12, R * 1.66, 0.12], centro: true, gira: [0, 0, (i * 180) / n + r() * 4], color: madera });
  q.cilindro({ radio: R * 0.2, alto: 0.2, centro: true, gira: [90, 0, 0], lados: 10, color: '#3b3f4f' });
  return q.fin();
}
// somier: marco de hierro con muelles en rejilla (en el plano XY, de pie)
function somier(r) {
  const q = new Pieza('chatarreria-somier');
  const W = 1.9, H = 0.95, c = '#2f6fb3';
  for (const y of [0, H]) q.caja({ tam: [W, 0.06, 0.06], en: [0, y, 0], color: c });
  for (const x of [-W / 2, W / 2]) q.caja({ tam: [0.06, H + 0.06, 0.06], en: [x, 0, 0], color: c });
  for (let i = 1; i < 9; i++) q.caja({ tam: [0.018, H, 0.018], en: [-W / 2 + (i * W) / 9, 0.02, 0], color: '#9aa3b6', funde: true });
  for (let j = 1; j < 4; j++) q.caja({ tam: [W, 0.018, 0.018], en: [0, (j * H) / 4, 0], color: '#9aa3b6', funde: true });
  for (let i = 0; i < 4; i++) q.cilindro({ radio: 0.025, alto: 0.35, en: [-W / 2 + 0.1 + i * 0.03, H, 0], lados: 6, color: c }); // cabecero roto
  q.tubo({ puntos: [[-W / 2, H, 0], [-W / 2 + 0.2, H + 0.45, 0], [-W / 2 + 0.6, H + 0.5, 0], [-W / 2 + 0.9, H + 0.2, 0]], radio: 0.03, color: '#d9b23a' });
  return q.fin();
}

registrar('chatarreria_monton', {
  mundo: 'comun',
  desc: 'Montaña de chatarra (alto 3 m, ancho 6): montón facetado de óxido con tubos, ruedas de carro, chapas pintadas, somier, cubos, bidones y una bañera asomando. Cambia con `semilla`. Mira a +Z (lo más vistoso va delante).',
  op: { alto: 3, ancho: 6, fondo: null, semilla: 1, somier: true, color: '#b9572a', cosas: null },
}, (o) => {
  const H = o.alto, R = o.ancho / 2, kz = (o.fondo ?? o.ancho * 0.8) / o.ancho;
  const r = azar(o.semilla * 7 + 3), es = Math.min(1, 0.45 + H / 3.5); // los montones bajos llevan trastos más pequeños
  const p = new Pieza('chatarreria_monton');
  // 1) el cuerpo: un montón irregular facetado
  const perfil = [[R, 0], [R * 0.9, H * 0.14], [R * 0.66, H * 0.38], [R * 0.42, H * 0.64], [R * 0.2, H * 0.88], [R * 0.08, H]];
  const tm = marana(o.color);
  p.torno({ perfil: perfil.map(([x, y], i) => [x * (i && i < 5 ? r.entre(0.92, 1.08) : 1), y]), lados: 11, escala: [1, 1, kz], gira: r() * 40, textura: tm, plana: true });
  // bultos que rompen la silueta
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + r() * 0.8, d = R * r.entre(0.45, 0.8), s = R * r.entre(0.22, 0.36);
    p.esfera({ radio: s, media: true, achata: r.entre(0.7, 1.1), en: [Math.sin(a) * d, 0, Math.cos(a) * d * kz], lados: 8, plana: true, textura: tm });
  }
  // punto de la superficie: ángulo a (0 = de frente, +Z), altura k (0..1)
  const radio = (k) => { for (let i = 1; i < perfil.length; i++) if (k * H <= perfil[i][1]) { const [r0, y0] = perfil[i - 1], [r1, y1] = perfil[i]; return r0 + (r1 - r0) * ((k * H - y0) / (y1 - y0)); } return R * 0.08; };
  const sup = (a, k, hund = 0.9) => { const rr = radio(k) * hund; return [Math.sin(a) * rr, k * H, Math.cos(a) * rr * kz]; };
  const frente = () => r.entre(-1.25, 1.25); // ángulos que se ven desde +Z
  const grados = (x) => (x * 180) / Math.PI;

  // 2) lo que asoma
  const n = o.cosas ?? Math.round(8 + R * 2.2 + H * 1.5);
  const tipos = ['tubo', 'tubo', 'rueda', 'chapa', 'chapa', 'chapa', 'bidon', 'cubo', 'tubo', 'rueda', 'chapa', 'banera', 'tetera', 'viga'];
  for (let i = 0; i < n; i++) {
    const t = tipos[(i + o.semilla) % tipos.length], a = i < n * 0.75 ? frente() : r.entre(-Math.PI, Math.PI), k = r.entre(0.08, 0.85);
    const P = sup(a, k), inc = grados(r.entre(0.6, 1.1)) * (k > 0.6 ? 0.6 : 1);
    if (t === 'tubo' || t === 'viga') {
      const L = Math.min(2.2, H * r.entre(0.3, 0.6) + 0.2), dir = [Math.sin(a + r.entre(-0.9, 0.9)), r.entre(0.15, 0.9), Math.cos(a) * 0.8];
      const ini = sup(a, k, 0.55), fin = [ini[0] + dir[0] * L, ini[1] + dir[1] * L, ini[2] + dir[2] * L];
      const col = r() < 0.35 ? r.elige(PINTURAS) : r() < 0.5 ? r.elige(HIERROS) : r.elige(OXIDOS);
      if (t === 'viga') p.caja({ tam: [0.14, L * 1.2, 0.1], centro: true, en: [(ini[0] + fin[0]) / 2, (ini[1] + fin[1]) / 2, (ini[2] + fin[2]) / 2], gira: [grados(r.entre(-0.6, 0.6)), grados(a), grados(r.entre(-1.2, 1.2))], color: col });
      else p.tubo({ puntos: [ini, fin], radio: r.entre(0.05, 0.1), curva: false, lados: 8, color: col });
    } else if (t === 'rueda') {
      const Rr = r.entre(0.45, 0.65) * es;
      p.pon(rueda(Rr, r.elige(['#c98a4b', '#d9a35a', '#b06a35']), r), { en: sup(a, Math.max(k, 0.12), 0.95), gira: [-r.entre(10, 40), grados(a) + r.entre(-25, 25), r.entre(0, 90)] });
    } else if (t === 'chapa') {
      const w = r.entre(0.7, 1.4) * es, h = r.entre(0.5, 1.0) * es, col = r() < 0.55 ? r.elige(PINTURAS) : r.elige(OXIDOS);
      p.caja({ tam: [w, h, 0.04], centro: true, en: sup(a, k, 0.98), gira: [-inc * 0.8, grados(a) + r.entre(-20, 20), r.entre(-35, 35)], textura: tex.chapa({ color: col, paneles: 1, metros: 1.1 }) });
    } else if (t === 'bidon') {
      const col = r.elige(['#2e9e6b', '#d93f3f', '#2f74d6', '#e0b52a']);
      const B = sup(a, Math.min(k, 0.4), 1.02);
      p.cilindro({ radio: 0.3 * es, alto: 0.88 * es, centro: true, en: [B[0], B[1] + 0.2, B[2]], gira: [r() < 0.5 ? 90 : -15, grados(a) + r.entre(-50, 50), 0], lados: 12, color: col });
      p.cilindro({ radio: 0.31 * es, alto: 0.05, centro: true, en: [B[0], B[1] + 0.2, B[2]], gira: [r() < 0.5 ? 90 : -15, grados(a), 0], lados: 12, color: tono(col, 0.7), funde: true });
    } else if (t === 'cubo') {
      const C = sup(a, k, 1.0);
      p.cilindro({ radio: 0.2, radio2: 0.26, alto: 0.38, en: C, gira: [-inc, grados(a), r.entre(-30, 30)], lados: 10, color: r.elige(['#e9edf2', '#e0b52a', '#9aa4b2']) });
    } else if (t === 'banera') {
      const C = sup(a, Math.min(k, 0.5), 1.0);
      const q = new Pieza('chatarreria-banera');
      q.caja({ tam: [1.5, 0.5, 0.7], textura: null, color: '#f3efe6' });
      q.caja({ tam: [1.36, 0.08, 0.56], en: [0, 0.44, 0], color: '#7d8aa8', funde: true });
      for (const sx of [-1, 1]) q.esfera({ radio: 0.07, en: [sx * 0.6, -0.04, 0.25], color: '#d9b23a', lados: 6 });
      p.pon(q.fin(), { en: C, gira: [-inc * 0.6, grados(a) + r.entre(-30, 30), r.entre(-25, 25)], escala: es });
    } else if (t === 'tetera') {
      const C = sup(a, k, 1.0);
      p.esfera({ radio: 0.2, achata: 0.8, en: [C[0], C[1] + 0.12, C[2]], lados: 10, color: r.elige(['#d93f3f', '#2f74d6', '#e0b52a']) });
      p.tubo({ puntos: [[C[0] + 0.14, C[1] + 0.12, C[2]], [C[0] + 0.32, C[1] + 0.28, C[2]]], radio: 0.03, curva: false, color: '#4c5163' });
    }
  }
  // 3) el somier, apoyado de frente
  if (o.somier) {
    const a = r.entre(-0.5, 0.5), P = sup(a, 0.12, 1.0);
    p.pon(somier(r), { en: P, gira: [-28, grados(a) + r.entre(-15, 15), r.entre(-10, 10)], escala: Math.min(1, H / 2.6) });
  }
  // 4) alguna rueda y una chapa en la falda, en el suelo, para que el montón «derrame»
  for (let i = 0; i < 2; i++) {
    const a = frente(), rr = R * r.entre(1.0, 1.15);
    p.cilindro({ radio: 0.42, alto: 0.08, en: [Math.sin(a) * rr, 0.01, Math.cos(a) * rr * kz], lados: 14, color: i ? '#c98a4b' : r.elige(HIERROS) });
  }
  return p.fin();
});

registrar('chatarreria_rueda', {
  mundo: 'comun',
  desc: 'Rueda de carro suelta (radio 0,5 m). `tumbada` la deja plana en el suelo; si no, de pie apoyada (inclinada `inclina` grados hacia el fondo). La cara mira a +Z.',
  op: { radio: 0.5, madera: '#c98a4b', tumbada: false, inclina: 14, semilla: 1 },
}, (o) => {
  const p = new Pieza('chatarreria_rueda');
  const g = rueda(o.radio, o.madera, azar(o.semilla));
  if (o.tumbada) p.pon(g, { en: [0, 0.07, 0], gira: [-90, 0, 0] });
  else p.pon(g, { en: [0, o.radio * Math.cos((o.inclina * Math.PI) / 180), -o.radio * Math.sin((o.inclina * Math.PI) / 180)], gira: [-o.inclina, 0, 0] });
  return p.fin();
});
