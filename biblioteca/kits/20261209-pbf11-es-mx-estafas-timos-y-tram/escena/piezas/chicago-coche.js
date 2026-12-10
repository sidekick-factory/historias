// Coche de los años veinte (tipo Ford T de cuatro puertas): capó largo con radiador de latón, cabina alta con techo
// plano, guardabarros negros, estribos y ruedas de radios. A lo largo de X, morro hacia +X; se ve de costado desde +Z.
// Partes: rueda_di, rueda_dd, rueda_ti, rueda_td (rotation.z para que rueden: −distancia / 0,36).
// `taxi: true` le pone el damero y el cartelito del techo; `faros: true` enciende los faros.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { tono } = util;
const NEGRO = '#1d1f29', CROMO = '#e3e6ee', LATON = '#f2b83a';

registrar('chicago_coche', {
  mundo: 'comun',
  desc: 'Coche de los años veinte (3,7 × 1,6 m, 2 m de alto) a lo largo de X, morro a +X. partes.rueda_di/dd/ti/td.',
  op: { color: '#1c8a72', cristal: '#2f4c8a', llanta: '#f1e3c0', taxi: false, faros: false },
}, (o) => {
  const p = new Pieza('chicago_coche');
  const R = 0.36, ZR = 0.7;
  // ruedas de radios
  for (const [nom, x, z] of [['rueda_dd', 1.2, ZR], ['rueda_di', 1.2, -ZR], ['rueda_td', -1.2, ZR], ['rueda_ti', -1.2, -ZR]]) {
    const w = p.parte(nom, { en: [x, R, z] });
    w.cilindro({ radio: R, alto: 0.16, lados: 18, centro: true, gira: [90, 0, 0], color: NEGRO });
    w.cilindro({ radio: R * 0.72, alto: 0.17, lados: 18, centro: true, gira: [90, 0, 0], color: o.llanta, funde: true });
    for (let k = 0; k < 6; k++) w.caja({ tam: [R * 1.3, 0.04, 0.03], centro: true, en: [0, 0, Math.sign(z) * 0.09], gira: [0, 0, k * 30], color: tono(o.llanta, 0.6), funde: true, sombra: false });
    w.cilindro({ radio: 0.07, alto: 0.2, lados: 10, centro: true, gira: [90, 0, 0], color: LATON, funde: true });
  }
  // chasis y estribos
  p.caja({ tam: [3.3, 0.16, 1.1], en: [0, 0.34, 0], color: NEGRO });
  for (const s of [-1, 1]) p.caja({ tam: [1.75, 0.05, 0.3], en: [0, 0.4, s * 0.72], color: NEGRO });
  // guardabarros: arcos sobre las ruedas
  const arco = (x0, ang0, ang1, rr, n = 10) => {
    const a = [], b = [];
    for (let i = 0; i <= n; i++) { const t = ang0 + (ang1 - ang0) * i / n; a.push([x0 + Math.cos(t) * (rr + 0.07), R + Math.sin(t) * (rr + 0.07)]); b.push([x0 + Math.cos(t) * rr, R + Math.sin(t) * rr]); }
    return [...a, ...b.reverse()];
  };
  for (const x of [1.2, -1.2]) for (const s of [-1, 1]) {
    p.extrusion({ forma: arco(x, x > 0 ? -0.1 : 0.15, x > 0 ? Math.PI - 0.15 : Math.PI + 0.1, R + 0.06), fondo: 0.3, en: [0, 0, s * ZR], color: NEGRO });
  }
  // capó y radiador
  p.caja({ tam: [1.1, 0.52, 0.9], en: [1.2, 0.5, 0], color: o.color });
  p.caja({ tam: [1.12, 0.05, 0.92], en: [1.2, 1.0, 0], color: tono(o.color, 1.2), funde: true });
  p.caja({ tam: [0.12, 0.68, 0.84], en: [1.8, 0.42, 0], color: LATON });
  p.caja({ tam: [0.02, 0.5, 0.64], en: [1.865, 0.5, 0], color: '#3a3020', funde: true });
  p.cilindro({ radio: 0.05, alto: 0.1, lados: 8, en: [1.8, 1.1, 0], color: LATON });
  // faros
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.03, alto: 0.32, lados: 6, en: [1.78, 0.5, s * 0.5], color: CROMO });
    p.esfera({ radio: 0.12, lados: 12, en: [1.8, 0.9, s * 0.5], color: CROMO });
    p.cilindro({ radio: 0.095, alto: 0.02, lados: 12, centro: true, gira: [0, 0, 90], en: [1.92, 0.9, s * 0.5], color: o.faros ? '#fff4c8' : '#f4efd8', emite: o.faros ? '#fff1c0' : undefined, fuerza: o.faros ? 2.4 : undefined, sombra: false, funde: true });
  }
  // parachoques
  for (const [x, s] of [[1.9, 1], [-1.72, -1]]) {
    p.caja({ tam: [0.1, 0.1, 1.45], en: [x, 0.3, 0], color: CROMO });
    for (const z of [-0.4, 0.4]) p.caja({ tam: [0.3, 0.06, 0.06], en: [x - s * 0.15, 0.33, z], color: NEGRO, funde: true });
  }
  // carrocería de la cabina
  p.caja({ tam: [1.95, 0.72, 1.4], en: [-0.38, 0.5, 0], color: o.color });
  p.caja({ tam: [1.97, 0.06, 1.42], en: [-0.38, 1.2, 0], color: tono(o.color, 1.2), funde: true });
  for (const s of [-1, 1]) for (const x of [-0.75, 0.15]) p.caja({ tam: [0.025, 0.6, 0.02], en: [x, 0.55, s * 0.71], color: tono(o.color, 0.6), sombra: false });   // juntas de puertas
  for (const s of [-1, 1]) p.caja({ tam: [0.14, 0.03, 0.03], en: [0.05, 0.98, s * 0.715], color: CROMO, sombra: false });                                   // manetas
  if (o.taxi) for (const s of [-1, 1]) for (let i = 0; i < 12; i++) p.caja({ tam: [0.16, 0.08, 0.01], en: [-1.27 + i * 0.16, (i % 2) ? 0.98 : 1.06, s * 0.706], color: NEGRO, sombra: false });
  // cabina alta: montantes, cristales y techo
  const yc = 1.23, hc = 0.68, xc = -0.42, lc = 1.8;
  p.caja({ tam: [lc - 0.08, hc, 1.3], en: [xc, yc, 0], color: o.cristal });
  for (const x of [xc - lc / 2 + 0.05, xc - 0.1, xc + lc / 2 - 0.05]) for (const s of [-1, 1]) p.caja({ tam: [0.07, hc, 0.07], en: [x, yc, s * 0.66], color: NEGRO, funde: true });
  for (const s of [-1, 1]) p.plano({ tam: [0.45, 0.32], en: [xc + 0.35, yc + 0.42, s * 0.656], gira: s > 0 ? [0, 0, -18] : [0, 180, 18], color: tono(o.cristal, 1.6), sombra: false, tinta: false });   // reflejo
  p.caja({ tam: [lc + 0.12, 0.08, 1.48], en: [xc, yc + hc, 0], color: NEGRO });
  p.caja({ tam: [0.25, 0.42, 0.06], en: [-1.32, 0.56, 0], gira: [0, 90, 0], color: NEGRO });            // rueda de repuesto (soporte)
  p.cilindro({ radio: 0.3, alto: 0.14, lados: 16, centro: true, gira: [0, 0, 90], en: [-1.43, 0.82, 0], color: NEGRO });
  p.cilindro({ radio: 0.2, alto: 0.15, lados: 16, centro: true, gira: [0, 0, 90], en: [-1.43, 0.82, 0], color: o.llanta, funde: true });
  if (o.taxi) {
    p.caja({ tam: [0.5, 0.2, 0.08], en: [xc + 0.4, yc + hc + 0.08, 0], color: '#f6e7a1' });
    p.cartel({ texto: 'TAXI', tam: [0.46, 0.16], en: [xc + 0.4, yc + hc + 0.18, 0.045], fondo: '#f6e7a1', colorTexto: NEGRO, borde: NEGRO });
  }
  return p.fin();
});
