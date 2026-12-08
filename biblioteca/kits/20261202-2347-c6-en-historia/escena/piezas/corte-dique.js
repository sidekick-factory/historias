// corte_dique: las piedras del dique apiladas sobre la cima de la cresta, vistas en corte. Ocho sillares de cantos
// redondeados en tres hiladas (2,3 m de ancho abajo, 1,6 arriba; alto 1,6). Cada piedra es una parte (`piedra1` …
// `piedra8`, en el orden en que caen: de abajo arriba) con el pivote en el centro de su base. Origen = centro de la base
// en la cara del corte (z = 0 local; las piedras van de z = −1,4 a 0).
//   g.userData.caer(k, { altura })   k de 0 a 1: la piedra i cae en su turno desde `altura` m más arriba (7 por defecto),
//                                    acelerando y con un poco de giro; antes de su turno no se ve. Deja la pieza visible.
// `oculto: true` la deja escondida en reposo (los planos que no la usan no la ven).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { azar, tono } = util;

/** Rectángulo de cantos redondeados (centrado abajo: x de −w/2 a w/2, y de 0 a h). */
function redondo(w, h, c) {
  const pts = [];
  const esq = [[w / 2 - c, h - c, 0], [-w / 2 + c, h - c, 90], [-w / 2 + c, c, 180], [w / 2 - c, c, 270]];
  for (const [cx, cy, a0] of esq) for (let k = 0; k <= 3; k++) { const a = ((a0 + k * 30) * Math.PI) / 180; pts.push([cx + Math.cos(a) * c, cy + Math.sin(a) * c]); }
  return pts;
}

// [x centro, y base, ancho, alto] de abajo arriba
const PIEDRAS = [
  [-0.78, 0, 0.74, 0.55], [0.0, 0, 0.8, 0.55], [0.78, 0, 0.74, 0.55],
  [-0.74, 0.55, 0.7, 0.53], [0.02, 0.55, 0.76, 0.53], [0.76, 0.55, 0.7, 0.53],
  [-0.41, 1.08, 0.8, 0.52], [0.42, 1.08, 0.8, 0.52],
];

registrar('corte_dique', {
  mundo: 'comun',
  desc: 'Dique de ocho sillares en tres hiladas (2,3 × 1,6 m; 1,4 m de fondo) para la cima de corte_cresta. partes.piedra1..piedra8 (orden de caída); userData.caer(k).',
  op: { fondo: 1.4, color: '#b9b2c6', color2: '#cfc4a8', oculto: false, semilla: 5 },
}, (o) => {
  const p = new Pieza('corte_dique', { tinta: 'objeto' });
  const r = azar(o.semilla), D = o.fondo;
  const nombres = [];
  PIEDRAS.forEach(([x, y, w, h], i) => {
    const nombre = `piedra${i + 1}`;
    nombres.push(nombre);
    const pt = p.parte(nombre, { en: [x, y, 0] });
    const col = tono(i % 2 ? o.color : o.color2, r.entre(0.92, 1.06));
    pt.extrusion({ forma: redondo(w - 0.03, h - 0.015, 0.09), fondo: D, en: [0, 0, -D / 2], gira: [0, 0, r.entre(-1.5, 1.5)], color: col });
    // marcas de cantero y una mancha de musgo en la cara del corte
    pt.caja({ tam: [w * 0.5, 0.03, 0.02], centro: true, en: [r.entre(-0.08, 0.08), h * r.entre(0.3, 0.7), 0.012], color: tono(col, 0.78), tinta: false, sombra: false });
    if (r() < 0.5) pt.esfera({ radio: 0.09, lados: 7, en: [r.entre(-w * 0.3, w * 0.3), h - 0.06, 0.0], escala: [1.6, 0.6, 0.3], color: '#6fae4a', sombra: false });
  });
  const g = p.fin();
  if (o.oculto) g.visible = false;
  const n = nombres.length, w = 0.28;
  const partes = nombres.map((nm) => g.userData.partes[nm]);
  const base = partes.map((pt) => pt.position.y);
  g.userData.piedras = nombres;
  g.userData.caer = (k, { altura = 7 } = {}) => {
    g.visible = true;
    partes.forEach((pt, i) => {
      const ini = (i / n) * (1 - w);
      const q = Math.min(1, Math.max(0, (k - ini) / w));
      pt.visible = q > 0;
      pt.position.y = base[i] + altura * (1 - q * q);
      pt.rotation.z = (1 - q) * 0.5 * (i % 2 ? 1 : -1);
    });
  };
  return g;
});
