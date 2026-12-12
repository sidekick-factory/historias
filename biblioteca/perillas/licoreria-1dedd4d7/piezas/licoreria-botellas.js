// Estantería de licorería llena de botellas de colores, con tira de luz bajo cada balda (espalda en z = 0, mira a +Z).
import { Pieza, registrar } from '../motor/src/motor.js';

const PERFILES = {
  vino: { r: 0.039, h: 0.385, p: [[0.001, 0], [0.036, 0], [0.039, 0.02], [0.039, 0.19], [0.034, 0.235], [0.016, 0.29], [0.014, 0.355], [0.017, 0.362], [0.017, 0.385], [0.001, 0.385]] },
  licor: { r: 0.03, h: 0.42, p: [[0.001, 0], [0.028, 0], [0.03, 0.02], [0.03, 0.26], [0.026, 0.3], [0.013, 0.34], [0.012, 0.4], [0.015, 0.405], [0.015, 0.42], [0.001, 0.42]] },
  whisky: { r: 0.048, h: 0.3, p: [[0.001, 0], [0.044, 0], [0.048, 0.02], [0.048, 0.16], [0.042, 0.2], [0.02, 0.23], [0.019, 0.27], [0.022, 0.275], [0.022, 0.3], [0.001, 0.3]] },
  botellon: { r: 0.06, h: 0.46, p: [[0.001, 0], [0.056, 0], [0.06, 0.03], [0.06, 0.26], [0.05, 0.33], [0.022, 0.38], [0.02, 0.44], [0.024, 0.445], [0.024, 0.46], [0.001, 0.46]] },
};
const VIDRIOS = ['#8f1f2e', '#d98a1c', '#f2c230', '#2a5fd0', '#cfe6f2', '#7b3fa8', '#c8302f', '#e8731c', '#5a2a12', '#f5f0dc', '#e0457b'];
const ETIQ = ['#fff6dc', '#f2c230', '#ffffff', '#d62f2f', '#1d2c6e'];

registrar('licoreria_botellas', {
  mundo: 'actual',
  desc: 'Estantería de pared de licorería (2,4 × 2,1 × 0,36 m; espalda en z = 0, mira a +Z) con cuatro baldas de botellas de colores y tiras de luz cálida. `gira: ±90` la pone en una pared lateral.',
  op: { ancho: 2.4, alto: 2.1, baldas: 4, semilla: 1, madera: '#6a3a1c', fondo_color: '#b9622a' },
}, (o) => {
  const p = new Pieza('licoreria_botellas');
  let s = o.semilla * 7919 + 17;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const W = o.ancho, H = o.alto, D = 0.36, T = 0.04;
  p.caja({ tam: [W, H, 0.03], en: [0, 0, 0.015], color: o.fondo_color });
  for (const sx of [-1, 1]) p.caja({ tam: [T, H, D], en: [sx * (W / 2 - T / 2), 0, D / 2], color: o.madera });
  p.caja({ tam: [W, T * 1.4, D + 0.04], en: [0, H - T * 1.4, D / 2 + 0.02], color: o.madera });
  p.caja({ tam: [W, 0.14, D + 0.02], en: [0, 0, D / 2 + 0.01], color: '#4a2812' });
  const paso = (H - 0.2) / o.baldas;
  for (let b = 0; b < o.baldas; b++) {
    const y = 0.14 + b * paso;
    p.caja({ tam: [W - T * 2, 0.035, D], en: [0, y, D / 2], color: '#8a4f26' });
    p.caja({ tam: [W - T * 2 - 0.04, 0.012, 0.014], en: [0, y - 0.014, D - 0.04], color: '#fff0c0', emite: '#ffd98a', fuerza: 1.5, tinta: false, sombra: false });
    // dos filas de botellas: la de atrás y la de delante
    for (const fila of [0, 1]) {
      let x = -W / 2 + T + 0.07 + (fila ? 0.04 : 0);
      while (x < W / 2 - T - 0.06) {
        const tipo = b === 0 ? (r() < 0.5 ? 'botellon' : 'vino') : (['vino', 'vino', 'licor', 'whisky', 'licor'][Math.floor(r() * 5)]);
        const pf = PERFILES[tipo];
        const col = VIDRIOS[Math.floor(r() * VIDRIOS.length)];
        const z = fila ? D - 0.1 : 0.12;
        const esc = (0.92 + r() * 0.2) * (fila ? 0.96 : 1.04);
        const yb = y + 0.0175;
        p.torno({ perfil: pf.p, lados: 10, en: [x, yb, z], color: col, escala: esc });
        const lab = ETIQ[Math.floor(r() * ETIQ.length)];
        p.torno({ perfil: [[pf.r + 0.0014, pf.h * 0.18], [pf.r + 0.0014, pf.h * 0.42]], lados: 10, en: [x, yb, z], color: lab, escala: esc, funde: true, tinta: false });
        x += pf.r * 2 * esc + 0.012 + r() * 0.012;
      }
    }
  }
  return p.fin();
});
