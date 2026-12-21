// Menudencias del foro: pedestal con busto/estatua, rostra con espolones, losas de mosaico, restos de columnas, fuente.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('foro_pedestal', {
  mundo: 'antiguo', desc: 'Pedestal de mármol con figura en toga (3,3 m por defecto: pedestal 1,3 + figura 2). Mira a +Z.',
  op: { alto: 1.3, color: '#efe2c4', figura: '#d9a43a', toga: true },
}, (o) => {
  const p = new Pieza('foro_pedestal');
  const c = o.color, a = o.alto;
  const m = tex.marmol({ color: c, veta: '#c9a77a', metros: 2 });
  p.caja({ tam: [1.4, 0.25, 1.4], textura: m });
  p.caja({ tam: [1.1, a - 0.5, 1.1], en: [0, 0.25, 0], textura: m });
  p.caja({ tam: [1.4, 0.25, 1.4], en: [0, a - 0.25, 0], color: tono(c, 0.94) });
  p.caja({ tam: [0.7, 0.4, 0.04], en: [0, 0.55, 0.57], color: '#7a2a2a' });
  if (o.toga) {
    const f = o.figura;
    p.torno({ perfil: [[0.34, 0], [0.3, 0.9], [0.22, 1.35], [0.16, 1.5]], en: [0, a, 0], lados: 10, color: f });
    p.esfera({ radio: 0.19, en: [0, a + 1.7, 0], color: tono(f, 1.1), lados: 10 });
    p.caja({ tam: [0.14, 0.62, 0.14], en: [-0.34, a + 1.05, 0.08], gira: [-12, 0, 18], color: f });
    p.caja({ tam: [0.14, 0.7, 0.14], en: [0.33, a + 1.1, 0.12], gira: [-50, 0, -158], color: f });
    p.caja({ tam: [0.5, 0.1, 0.5], en: [0, a + 1.5, 0], color: tono(f, 0.9) });
  }
  return p.fin();
});

registrar('foro_rostra', {
  mundo: 'antiguo', desc: 'Rostra: tribuna de oradores de mármol (7 × 2,2 m, 1,6 de alto) con tres espolones de bronce de proa. Mira a +Z.',
  op: { ancho: 7, fondo: 2.6, alto: 1.6, color: '#efe2c4', bronce: '#d98a2e' },
}, (o) => {
  const p = new Pieza('foro_rostra', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, c = o.color;
  const m = tex.marmol({ color: c, veta: '#c9a77a', metros: 2.5 });
  p.caja({ tam: [W, H, D], textura: m });
  p.caja({ tam: [W + 0.4, 0.22, D + 0.4], en: [0, H, 0], color: tono(c, 0.93) });
  p.caja({ tam: [W - 0.4, 0.5, 0.22], en: [0, H + 0.22, -D / 2 + 0.2], color: tono(c, 0.9) });
  for (let i = 0; i < 3; i++) {
    const x = -W / 3 + i * (W / 3);
    p.caja({ tam: [0.34, 0.34, 1.0], en: [x, H * 0.45, D / 2 + 0.3], color: o.bronce });
    p.caja({ tam: [0.5, 0.18, 0.5], en: [x, H * 0.45 + 0.34, D / 2 + 0.18], color: tono(o.bronce, 1.12) });
    p.caja({ tam: [0.14, 0.14, 0.7], en: [x, H * 0.45 + 0.1, D / 2 + 0.9], color: tono(o.bronce, 0.85) });
  }
  for (let i = 0; i < 3; i++) p.caja({ tam: [1.6, 0.5 * (i + 1), 0.45], en: [W / 2 - 1.1, 0, D / 2 + 0.3 + (2 - i) * 0.45], color: tono(c, 0.95 - i * 0.02) });
  return p.fin();
});

registrar('foro_losas', {
  mundo: 'antiguo', desc: 'Pavimento de grandes losas de travertino con juntas de terracota y orla azul, pegado al suelo (ancho × largo m; el largo hacia el fondo).',
  op: { ancho: 10, largo: 20, color: '#f4cf8e', color2: '#b0663a', borde: '#2f3b8c' },
}, (o) => {
  const p = new Pieza('foro_losas', { tinta: 'suelo' });
  const t = tex.sillares({ color: o.color, junta: o.color2, filas: 3, columnas: 2, metros: 3.2, semilla: 4 });
  p.plano({ tam: [o.ancho, o.largo], en: [0, 0.02, 0], suelo: true, textura: t });
  p.plano({ tam: [0.35, o.largo], en: [-o.ancho / 2 + 0.17, 0.03, 0], suelo: true, color: o.borde });
  p.plano({ tam: [0.35, o.largo], en: [o.ancho / 2 - 0.17, 0.03, 0], suelo: true, color: o.borde });
  return p.fin();
});

registrar('foro_ruinas', {
  mundo: 'antiguo', desc: 'Restos de mármol: dos tambores de columna caídos, un capitel y un sillar (1 × 2 m aprox.).',
  op: { color: '#efe2c4' },
}, (o) => {
  const p = new Pieza('foro_ruinas');
  const c = o.color;
  p.cilindro({ radio: 0.42, alto: 1.5, en: [0, 0.42, 0], gira: [0, 20, 90], lados: 14, color: c, centro: false });
  p.cilindro({ radio: 0.4, alto: 1.1, en: [0.5, 0.4, 1.0], gira: [0, -40, 90], lados: 14, color: tono(c, 0.95) });
  p.caja({ tam: [0.9, 0.4, 0.9], en: [-1.3, 0, 0.5], gira: [0, 35, 4], color: tono(c, 0.93) });
  p.caja({ tam: [0.7, 0.35, 0.5], en: [-0.2, 0, 1.6], gira: [0, -15, 0], color: tono(c, 0.88) });
  return p.fin();
});

registrar('foro_fuente', {
  mundo: 'antiguo', desc: 'Fuente de mármol de dos tazas (alto 1,8 m, radio 1,4) con agua turquesa.',
  op: { color: '#efe2c4', agua: '#3fb6e0' },
}, (o) => {
  const p = new Pieza('foro_fuente');
  const c = o.color;
  p.cilindro({ radio: 1.4, radio2: 1.3, alto: 0.55, lados: 18, color: c });
  p.cilindro({ radio: 1.2, alto: 0.04, en: [0, 0.5, 0], lados: 18, color: o.agua, tinta: false });
  p.cilindro({ radio: 0.22, radio2: 0.16, alto: 1.0, en: [0, 0.5, 0], lados: 10, color: c });
  p.cilindro({ radio: 0.7, radio2: 0.5, alto: 0.2, en: [0, 1.35, 0], lados: 14, color: c });
  p.cilindro({ radio: 0.6, alto: 0.04, en: [0, 1.52, 0], lados: 14, color: o.agua, tinta: false });
  p.esfera({ radio: 0.14, en: [0, 1.7, 0], color: tono(o.agua, 1.2), lados: 8 });
  return p.fin();
});
