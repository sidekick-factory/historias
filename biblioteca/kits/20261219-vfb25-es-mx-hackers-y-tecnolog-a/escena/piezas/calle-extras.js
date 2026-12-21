// Extras de la calle romana (Roma, 354 d. C.): cartel de fiesta, acueducto de fondo y fuente.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('calle_cartelfiesta', {
  mundo: 'antiguo',
  desc: 'Cartel de fiesta colgado de la pared (trasera en z = 0, origen en el centro): tablero rojo con letras doradas, marco de madera, soles de oro en los lados y dos cuerdas a unos ganchos. El texto cambia con `texto`. Con `oculto: true` está invisible en reposo (el plano que lo quiera pone grupo.visible = true en alFotograma).',
  op: { texto: '25 DIC', oculto: false, ancho: 3.0, alto: 1.2, fondo: '#d92b2b', colorTexto: '#ffe14a' },
}, (o) => {
  const p = new Pieza('calle_cartelfiesta', { tinta: 'objeto' });
  const w = o.ancho, h = o.alto;
  p.caja({ tam: [w + 0.3, h + 0.3, 0.1], centro: true, en: [0, 0, 0.06], textura: tex.tablones({ color: '#8a4f26', tablas: 7, metros: 1.4, vertical: false }) });
  p.cartel({ tam: [w, h], texto: o.texto, fondo: o.fondo, colorTexto: o.colorTexto, en: [0, 0, 0.125] });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.22, alto: 0.08, centro: true, en: [s * (w / 2 + 0.38), 0, 0.1], gira: [90, 0, 0], lados: 14, color: '#f2c230', emite: '#f2a900', fuerza: 0.6 });
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; p.caja({ tam: [0.06, 0.16, 0.05], centro: true, en: [s * (w / 2 + 0.38) + Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.1], gira: [0, 0, a * 180 / Math.PI - 90], color: '#f2a900' }); }
    p.caja({ tam: [0.025, 0.9, 0.025], centro: true, en: [s * (w / 2 - 0.1), h / 2 + 0.55, 0.06], gira: [0, 0, s * -4], color: '#5b3a29' });
    p.esfera({ radio: 0.07, en: [s * (w / 2 - 0.16), h / 2 + 1.0, 0.04], lados: 6, color: '#d9a23a' });
  }
  const g = p.fin();
  if (o.oculto) g.userData.reposo = (x) => { x.visible = false; };
  return g;
});

registrar('calle_acueducto', {
  mundo: 'antiguo',
  desc: 'Acueducto romano de dos órdenes de arcos (largo 40 m, 15 m de alto) para el fondo lejano; mira a +Z. Va de piedra clara con arcos de medio punto.',
  op: { largo: 40, color: '#e3c28c' },
}, (o) => {
  const p = new Pieza('calle_acueducto', { tinta: 'edificio' });
  const L = o.largo, n1 = Math.round(L / 5), n2 = n1 * 2;
  const arcos = (n, ancho, alto) => Array.from({ length: n }, (_, i) => ({ x: -L / 2 + (L / n) * (i + 0.5), y: 0, ancho, alto, arco: true }));
  p.muro({ tam: [L, 9, 2.2], en: [0, 0, 0], huecos: arcos(n1, 3.6, 7), textura: tex.sillares({ color: o.color, metros: 2 }) });
  p.muro({ tam: [L, 4.4, 1.8], en: [0, 9, 0], huecos: arcos(n2, 1.8, 3.2), textura: tex.sillares({ color: tono(o.color, 1.05), metros: 2 }) });
  p.caja({ tam: [L, 0.9, 2.0], en: [0, 13.4, 0], color: tono(o.color, 0.9) });
  return p.fin();
});

registrar('calle_fuente', {
  mundo: 'antiguo',
  desc: 'Fuente de plaza romana (2,4 m de diámetro, 1,8 de alto): pila de piedra con agua, pilar central y surtidor de tres chorros que caen (anima sola).',
  op: { color: '#efe2c4', agua: '#4aa8f0' },
}, (o) => {
  const p = new Pieza('calle_fuente', { tinta: 'objeto' });
  p.cilindro({ radio: 1.25, alto: 0.55, lados: 18, color: o.color });
  p.cilindro({ radio: 1.1, alto: 0.04, en: [0, 0.5, 0], lados: 18, color: o.agua, emite: tono(o.agua, 0.6), fuerza: 0.4 });
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 1.1, en: [0, 0.5, 0], lados: 10, color: o.color });
  p.cilindro({ radio: 0.5, radio2: 0.12, alto: 0.3, en: [0, 1.4, 0], lados: 14, color: o.color });
  p.esfera({ radio: 0.14, en: [0, 1.75, 0], lados: 8, color: '#f2c230' });
  const chorro = p.parte('chorro', { en: [0, 1.8, 0] });
  chorro.cilindro({ radio: 0.03, radio2: 0.07, alto: 0.4, lados: 6, color: '#bfe6ff', emite: '#9fd6ff', fuerza: 0.5, tinta: false });
  p.anima((t, g) => { const c = g.userData.partes.chorro; if (c) c.scale.set(1, 1 + 0.12 * Math.sin(t * 9), 1); });
  return p.fin();
});

registrar('calle_mastil', {
  mundo: 'antiguo',
  desc: 'Mástil de madera con remate dorado y un poco de cuerda, para tender banderines (alto 4,9 m).',
  op: { alto: 4.9, color: '#8a5a33' },
}, (o) => {
  const p = new Pieza('calle_mastil', { tinta: 'objeto' });
  p.cilindro({ radio: 0.12, radio2: 0.08, alto: o.alto, lados: 8, color: o.color });
  p.cilindro({ radio: 0.2, alto: 0.25, lados: 8, color: tono(o.color, 0.8) });
  p.esfera({ radio: 0.12, en: [0, o.alto + 0.08, 0], lados: 8, color: '#f2c230' });
  return p.fin();
});
