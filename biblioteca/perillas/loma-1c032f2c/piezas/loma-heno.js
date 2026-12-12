// loma_paca / loma_fajinas / loma_parapeto — el material del fuerte (Dorchester, 1776): pacas de heno, haces de ramas
// (fajinas) y la banqueta de fajinas con tablones desde donde se asoma el coronel (su cima queda a 1,4 m).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

const HENO = '#e6c25a', RAMA = '#8b6a3e', MAD = '#8a5a33', NIEVE = '#f4f7ff';

registrar('loma_paca', { mundo: 'comun', desc: 'Pila de pacas de heno atadas, con nieve encima. `filas`: pacas por piso, de abajo arriba (por defecto [3, 2, 1]). Cada paca 0,9 × 0,45 × 0,5 m; se ve de frente (+Z).', op: { filas: [3, 2, 1], semilla: 1 } }, (o) => {
  const p = new Pieza('loma_paca');
  const r = azar(o.semilla + 2), L = 0.9, A = 0.45, F = 0.5;
  o.filas.forEach((n, i) => {
    for (let j = 0; j < n; j++) {
      const x = (j - (n - 1) / 2) * (L + 0.04) + r.entre(-0.03, 0.03), y = i * A, g = r.entre(-4, 4);
      p.caja({ tam: [L, A, F], en: [x, y, 0], gira: g, textura: tex.paja({ color: tono(HENO, r.entre(0.92, 1.06)), metros: 0.9 }) });
      for (const s of [-0.26, 0.26]) p.caja({ tam: [0.04, A + 0.02, F + 0.02], en: [x + s, y - 0.01, 0], gira: g, color: '#5a4630', funde: true });
      if (i === o.filas.length - 1 || j === 0 && o.filas[i + 1] === undefined) p.caja({ tam: [L * 0.9, 0.07, F * 0.85], en: [x, y + A, 0], gira: g, color: NIEVE, sombra: false, funde: true });
    }
  });
  return p.fin();
});

registrar('loma_fajinas', { mundo: 'comun', desc: 'Pila de fajinas (haces de ramas atados) en pirámide a lo largo de X: `filas` haces abajo (4 por defecto), cada haz de `largo` m.', op: { filas: 4, largo: 1.7, semilla: 1 } }, (o) => {
  const p = new Pieza('loma_fajinas');
  const r = azar(o.semilla + 9), R = 0.15;
  for (let i = 0; i < o.filas; i++) {
    const n = o.filas - i;
    for (let j = 0; j < n; j++) {
      const z = (j - (n - 1) / 2) * R * 2.05, y = R + i * R * 1.8;
      p.cilindro({ radio: R, alto: o.largo, lados: 8, centro: true, en: [r.entre(-0.06, 0.06), y, z], gira: [0, 0, 90], plana: true, color: tono(r() < 0.5 ? RAMA : '#a07c48', r.entre(0.92, 1.08)) });
      for (const s of [-0.5, 0.5]) p.cilindro({ radio: R + 0.015, alto: 0.05, lados: 8, centro: true, en: [s * o.largo * 0.7, y, z], gira: [0, 0, 90], color: '#4a3826', funde: true });
    }
  }
  p.caja({ tam: [o.largo * 0.8, 0.07, o.filas * R * 1.2], en: [0, R * 1.8 * o.filas + 0.0, 0], color: NIEVE, sombra: false, funde: true });
  return p.fin();
});

registrar('loma_parapeto', { mundo: 'comun', desc: 'Banqueta de fajinas de 3 × 1 m con tablones y estacas: su cima está a y = 1,4 (ahí se para el coronel). Mira a +Z.', op: { ancho: 3, alto: 1.4 } }, (o) => {
  const p = new Pieza('loma_parapeto');
  const W = o.ancho, H = o.alto, R = 0.14, n = Math.round((H - 0.1) / 0.26);
  p.caja({ tam: [W - 0.1, H - 0.08, 0.7], en: [0, 0, 0], color: '#6a4f30' });
  for (const z of [0.26, -0.26]) for (let i = 0; i < n; i++) {
    p.cilindro({ radio: R, alto: W - 0.1, lados: 8, centro: true, en: [(i % 2) * 0.05, 0.14 + i * 0.26, z], gira: [0, 0, 90], plana: true, color: tono(i % 2 ? RAMA : HENO, 1 - (i % 3) * 0.04) });
  }
  for (const x of [-W / 2 + 0.1, 0, W / 2 - 0.1]) p.caja({ tam: [0.1, H + 0.35, 0.1], en: [x, 0, 0.46], color: tono(MAD, 0.8) });
  p.caja({ tam: [W, 0.1, 1.0], en: [0, H - 0.1, 0], textura: tex.tablones({ color: MAD, tablas: 5, metros: 1.2 }) });
  for (const [x, s] of [[-0.9, 0.5], [0.5, 0.35], [1.1, 0.4]]) p.esfera({ radio: s * 0.5, achata: 0.3, en: [x, H + 0.0, (x * 0.37) % 0.3], lados: 10, color: NIEVE, sombra: false, tinta: false });
  return p.fin();
});
