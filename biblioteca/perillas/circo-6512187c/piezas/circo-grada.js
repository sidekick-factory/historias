// Circo Máximo: gradas (escalones macizos a rayas) y fachada de arcos. Mira a +Z; las filas suben hacia −Z.
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';

const { tono } = util;
const ORO = '#f2c230';

/**
 * circo_arcos: fachada de arcos (muro con vanos de medio punto, fondo oscuro, cornisa roja y paños colgados).
 * Origen: centro de la base; la cara delantera en z = grosor / 2.
 */
registrar('circo_arcos', {
  mundo: 'comun',
  desc: 'Fachada de arcos de un circo romano: muro de mármol con arcos, interior violeta, cornisa roja y paños con emblema.',
  op: { ancho: 30, alto: 3.2, grosor: 0.8, n: 7, anchoArco: 2.1, altoArco: 2.3, color: '#fff0d8', interior: '#2b1450', cornisa: '#d8264f', panos: true, marco: false },
}, (o) => {
  const p = new Pieza('circo_arcos', { tinta: 'edificio' });
  const paso = o.ancho / o.n;
  const huecos = [];
  for (let i = 0; i < o.n; i++) huecos.push({ x: -o.ancho / 2 + (i + 0.5) * paso, y: 0, ancho: o.anchoArco, alto: o.altoArco, arco: true });
  p.muro({ tam: [o.ancho, o.alto, o.grosor], huecos, textura: tex.sillares({ color: o.color }) });
  // fondo oscuro tras los arcos
  p.caja({ tam: [o.ancho, o.alto, 0.05], en: [0, 0, -o.grosor / 2 + 0.1], color: o.interior, tinta: false });
  // cornisa
  p.caja({ tam: [o.ancho + 0.3, 0.32, o.grosor + 0.5], en: [0, o.alto, 0], color: o.cornisa });
  p.caja({ tam: [o.ancho + 0.3, 0.1, o.grosor + 0.56], en: [0, o.alto + 0.32, 0], color: ORO });
  if (o.marco) {
    for (const h of huecos) {
      const r = h.ancho / 2 + 0.16, y1 = h.alto - h.ancho / 2, pts = [], z = o.grosor / 2 + 0.03;
      for (let i = 0; i <= 12; i++) { const a = Math.PI - (i / 12) * Math.PI; pts.push([h.x + Math.cos(a) * r, y1 + Math.sin(a) * r, z]); }
      p.tubo({ puntos: [[h.x - r, 0, z], ...pts, [h.x + r, 0, z]], radio: 0.12, lados: 6, color: ORO, curva: false });
    }
  }
  if (o.panos) {
    const cols = [['#2456c8', 'sol'], ['#d8264f', 'corona'], ['#6b2fb8', 'estrella'], ['#1f9d55', 'rombo']];
    for (let i = 0; i < o.n - 1; i++) {
      const [c, e] = cols[i % cols.length];
      const x = -o.ancho / 2 + (i + 1) * paso;
      if (paso - o.anchoArco < 1.0) continue;
      p.pon(hacer('estandarte', { ancho: Math.min(1.2, paso - o.anchoArco - 0.3), alto: Math.max(1.0, o.alto - 1.0), color: c, color2: ORO, emblema: e }), { en: [x, o.alto - 0.35, o.grosor / 2 + 0.02] });
    }
  }
  return p.fin();
});

/**
 * circo_grada: gradas macizas de `filas` escalones. El frente (z = 0) queda en el borde delantero del primer escalón;
 * la fila f tiene su superficie en y = base + f·esc y su centro en z = −z0 − (f + 0.5)·dz. Con `multitud` en el plató:
 *   en: [x, base, −z0 − filas·dz / 2],  filas, escalon: esc, separa: [_, dz].
 */
registrar('circo_grada', {
  mundo: 'comun',
  desc: 'Gradas de circo romano: escalones a rayas, escaleras rojas, muro trasero y pérgola con columnas.',
  op: { ancho: 80, filas: 12, esc: 0.5, dz: 1.0, base: 3.5, z0: 0.8, color: '#f7ecd6', color2: '#3d6ee0', color3: '#d8264f', muro: '#5b2a9a', pergola: true, pasillos: 10 },
}, (o) => {
  const p = new Pieza('circo_grada', { tinta: 'edificio' });
  const aisle = [];
  if (o.pasillos > 0) for (let x = -o.ancho / 2 + o.pasillos / 2; x < o.ancho / 2 - 1; x += o.pasillos) aisle.push(x);
  for (let f = 0; f < o.filas; f++) {
    const top = o.base + f * o.esc, zc = -o.z0 - (f + 0.5) * o.dz;
    p.caja({ tam: [o.ancho, top, o.dz], en: [0, 0, zc], color: f % 2 ? o.color2 : o.color });
    for (const x of aisle) p.caja({ tam: [1.1, top + 0.03, o.dz + 0.04], en: [x, 0, zc + 0.0], color: o.color3 });
  }
  const zb = -o.z0 - o.filas * o.dz, tope = o.base + o.filas * o.esc;
  p.caja({ tam: [o.ancho, tope + 1.4, 0.7], en: [0, 0, zb - 0.35], color: o.muro });
  if (o.pergola) {
    const zc = zb + 0.45;
    for (let x = -o.ancho / 2 + 3; x < o.ancho / 2; x += 6) p.cilindro({ radio: 0.2, alto: 3.2, lados: 8, en: [x, tope, zc], color: '#fff0d8' });
    p.caja({ tam: [o.ancho, 0.3, 0.9], en: [0, tope + 3.2, zc - 0.1], color: o.color3 });
    p.caja({ tam: [o.ancho, 0.1, 0.96], en: [0, tope + 3.5, zc - 0.1], color: ORO });
  }
  return p.fin();
});

/** circo_tunel: hueco oscuro con un resplandor al fondo, para detrás de una puerta abierta. */
registrar('circo_tunel', {
  mundo: 'comun',
  desc: 'Túnel oscuro de salida (caja violeta oscura abierta al frente) para detrás de una puerta.',
  op: { ancho: 3.4, alto: 3.0, fondo: 3.0, color: '#24103f' },
}, (o) => {
  const p = new Pieza('circo_tunel', { tinta: 'edificio' });
  p.caja({ tam: [o.ancho, 0.05, o.fondo], en: [0, 0, -o.fondo / 2], color: tono(o.color, 1.4), tinta: false });
  p.caja({ tam: [0.05, o.alto, o.fondo], en: [-o.ancho / 2, 0, -o.fondo / 2], color: o.color, tinta: false });
  p.caja({ tam: [0.05, o.alto, o.fondo], en: [o.ancho / 2, 0, -o.fondo / 2], color: o.color, tinta: false });
  p.caja({ tam: [o.ancho, o.alto, 0.05], en: [0, 0, -o.fondo], color: tono(o.color, 0.6), tinta: false });
  p.caja({ tam: [o.ancho, 0.05, o.fondo], en: [0, o.alto, -o.fondo / 2], color: o.color, tinta: false });
  return p.fin();
});
