// Panel de clavijas (cuadro de conmutación telefónica) con cables de colores y pilotos que parpadean.
// Origen = centro de la base, espalda en z = 0, mira a +Z. 2,4 m de ancho × 2,5 de alto × 0,45 de fondo.
import { Pieza, registrar } from '../motor/src/motor.js';

const CORDONES = ['#ff3b4e', '#ffd21f', '#35d0ff', '#ff7ab8', '#7dff5c', '#ffffff', '#ff9d2e', '#b57cff'];

registrar('centralita_panel', {
  mundo: 'actual',
  desc: 'Panel de clavijas de centralita telefónica: 4 filas de jacks, pilotos que parpadean, cordones de colores y repisa con llaves. 2,4 × 2,5 m, mira a +Z. partes.piloto0..9 parpadean solas.',
  op: { ancho: 2.4, alto: 2.4, fondo: 0.45, color: '#5c3a2a' },
}, (o) => {
  const p = new Pieza('centralita_panel');
  const W = o.ancho, H = o.alto, D = o.fondo;
  const zf = D;                               // cara delantera
  // cuerpo de madera y cornisa
  p.caja({ tam: [W, H, D], en: [0, 0, D / 2], color: o.color });
  p.caja({ tam: [W + 0.14, 0.1, D + 0.1], en: [0, H, D / 2 + 0.02], color: '#3b2418' });
  p.caja({ tam: [W + 0.06, 0.1, D + 0.06], en: [0, 0, D / 2], color: '#3b2418', funde: true });
  // placa frontal oscura con marco latón
  p.caja({ tam: [W - 0.14, 1.28, 0.03], en: [0, 1.12, zf], color: '#22283d' });
  p.caja({ tam: [W - 0.08, 0.05, 0.05], en: [0, 2.38, zf], color: '#e0aa3d', funde: true });
  p.caja({ tam: [W - 0.08, 0.05, 0.05], en: [0, 1.1, zf], color: '#e0aa3d', funde: true });
  // 4 filas de jacks con pilotos
  const COLS = 12, X0 = -((COLS - 1) / 2) * 0.17;
  const filas = [2.14, 1.9, 1.56, 1.32];
  const lamparas = [2.28, 1.69];
  let nl = 0;
  for (const yl of lamparas) {
    for (let c = 0; c < COLS; c++) {
      const col = ['#5cf2a0', '#ffc531', '#ff4d5e', '#2f3550'][(c * 5 + (yl > 2 ? 0 : 2)) % 4];
      const x = X0 + c * 0.17;
      if (nl < 10 && c % 2 === 0 && col !== '#2f3550') {
        const parte = p.parte('piloto' + nl, { en: [x, yl, zf + 0.02] });
        parte.esfera({ radio: 0.022, color: col, emite: col, fuerza: 2.4, tinta: false, sombra: false, lados: 8 });
        nl++;
      } else {
        p.esfera({ radio: 0.022, en: [x, yl, zf + 0.02], color: col, emite: col === '#2f3550' ? undefined : col, fuerza: 1.4, tinta: false, sombra: false, lados: 8 });
      }
    }
  }
  for (const y of filas) {
    for (let c = 0; c < COLS; c++) {
      const x = X0 + c * 0.17;
      p.cilindro({ radio: 0.036, alto: 0.03, lados: 12, gira: [90, 0, 0], centro: true, en: [x, y, zf + 0.025], color: '#e0aa3d', tinta: false });
      p.cilindro({ radio: 0.019, alto: 0.02, lados: 10, gira: [90, 0, 0], centro: true, en: [x, y, zf + 0.04], color: '#0e1018', tinta: false, sombra: false });
    }
  }
  // tiras de etiquetas entre filas
  for (const y of [2.02, 1.44]) p.caja({ tam: [W - 0.3, 0.03, 0.012], en: [0, y, zf + 0.018], color: '#fff3cf', tinta: false, funde: true });

  // cordones: clavija en un jack, cable que cuelga con holgura hasta una clavija sobre la repisa
  const pares = [[1, 1], [3, 5], [4, 2], [6, 8], [7, 3], [9, 10], [10, 7], [0, 4]];
  pares.forEach(([c1, c2], i) => {
    const col = CORDONES[i % CORDONES.length];
    const x1 = X0 + c1 * 0.17, x2 = X0 + c2 * 0.17;
    const y1 = filas[i % 2 === 0 ? 1 : 3];
    p.cilindro({ radio: 0.026, alto: 0.12, lados: 10, gira: [90, 0, 0], centro: true, en: [x1, y1, zf + 0.09], color: col, tinta: false });
    p.cilindro({ radio: 0.019, alto: 0.05, lados: 10, gira: [90, 0, 0], centro: true, en: [x1, y1, zf + 0.04], color: '#d8dce8', tinta: false });
    const yb = 0.9 + (i % 3) * 0.02;
    const zz = zf + 0.1 + (i % 3) * 0.05;
    p.tubo({
      puntos: [[x1, y1, zf + 0.16], [x1 + (x2 - x1) * 0.2, y1 - 0.22, zf + 0.22 + 0.02 * i], [(x1 + x2) / 2 + 0.05 * (i % 2 ? 1 : -1), y1 - 0.55 - 0.04 * (i % 3), zf + 0.28], [x2, yb + 0.25, zf + 0.26], [x2, yb + 0.07, zf + 0.3]],
      radio: 0.0125, color: col, tramos: 28, tinta: false,
    });
    p.cilindro({ radio: 0.026, alto: 0.12, lados: 10, en: [x2, yb, zf + 0.3], gira: [0, 0, 0], color: col, tinta: false });
  });

  // repisa con llaves
  p.caja({ tam: [W + 0.04, 0.07, 0.5], en: [0, 0.82, D / 2 + 0.12], color: '#2b1a12' });
  p.caja({ tam: [W - 0.1, 0.012, 0.38], en: [0, 0.89, D / 2 + 0.14], color: '#e0aa3d', tinta: false, funde: true });
  for (let c = 0; c < 14; c++) {
    const x = -1.04 + c * 0.16;
    p.caja({ tam: [0.05, 0.022, 0.07], en: [x, 0.9, D / 2 + 0.03], color: c % 3 === 0 ? '#ff4d5e' : '#f4f0e6', tinta: false });
  }
  // armarios inferiores
  for (const sx of [-1, 1]) {
    p.caja({ tam: [W / 2 - 0.1, 0.62, 0.03], en: [sx * (W / 4), 0.1, zf + 0.012], color: '#7a4a32' });
    p.esfera({ radio: 0.032, en: [sx * 0.16, 0.42, zf + 0.04], color: '#e0aa3d', lados: 8, tinta: false });
  }
  // cuadro de rótulo
  p.cartel({ texto: 'LINES 1-96', tam: [0.8, 0.12], en: [0, 2.45, D + 0.065], fondo: '#14305f', colorTexto: '#ffd21f' });

  p.anima((t, g) => {
    const P = g.userData.partes;
    for (let i = 0; i < 10; i++) { const s = Math.sin(t * (2.1 + i * 0.37) + i * 1.9); const v = P['piloto' + i]; if (v) v.visible = s > -0.35; }
  });
  return p.fin();
});
