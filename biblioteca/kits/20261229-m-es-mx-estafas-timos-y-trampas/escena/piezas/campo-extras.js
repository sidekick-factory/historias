// Piezas pequeñas de granja: «campo-paca» (paca de paja atada), «campo-gallina» (gallina de dibujos) y «campo-carreta» (carreta de
// madera con heno). La gallina y la carreta se apoyan en y = 0 (la gallina mira a +X; la carreta, a lo largo de X).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('campo-paca', { mundo: 'comun', desc: 'Paca rectangular de paja atada con dos cuerdas (0,9×0,45×0,45 m); `n` las apila en pirámide.', op: { n: 1, color: '#e4bd55' } }, (o) => {
  const p = new Pieza('campo-paca');
  const una = (x, y, z, i) => {
    p.caja({ tam: [0.9, 0.45, 0.46], en: [x, y, z], textura: tex.paja({ color: tono(o.color, 0.96 + (i % 3) * 0.04) }) });
    for (const sx of [-0.22, 0.22]) p.caja({ tam: [0.025, 0.47, 0.48], en: [x + sx, y - 0.005, z], color: '#5a3a1e', tinta: false });
  };
  const n = o.n;
  if (n === 1) una(0, 0, 0, 0);
  else { let i = 0; for (let f = 0, k = n; k > 0; f++) { const m = Math.min(k, Math.max(1, 3 - f)); for (let j = 0; j < m; j++) una((j - (m - 1) / 2) * 0.95, f * 0.46, 0, i++); k -= m; } }
  return p.fin();
});

registrar('campo-gallina', { mundo: 'comun', desc: 'Gallina de granja de dibujos (0,5 m): cuerpo, cola y alas de un color, cresta roja, pico y patas amarillas; mira a +X.', op: { color: '#f7efe0', escala: 1 } }, (o) => {
  const p = new Pieza('campo-gallina');
  const k = o.escala;
  p.cilindro({ radio: 0.012 * k, alto: 0.2 * k, lados: 4, en: [0.02 * k, 0, 0.05 * k], color: '#f2a81c', tinta: false });
  p.cilindro({ radio: 0.012 * k, alto: 0.2 * k, lados: 4, en: [0.02 * k, 0, -0.05 * k], color: '#f2a81c', tinta: false });
  p.esfera({ radio: 0.2 * k, en: [0, 0.34 * k, 0], escala: [1.15, 0.9, 0.8], lados: 14, color: o.color });
  p.cilindro({ radio: 0.1 * k, radio2: 0.006, alto: 0.3 * k, lados: 6, en: [-0.2 * k, 0.36 * k, 0], gira: [0, 0, 32], color: tono(o.color, 0.82) });
  p.cilindro({ radio: 0.08 * k, radio2: 0.006, alto: 0.26 * k, lados: 6, en: [-0.22 * k, 0.36 * k, 0], gira: [0, 0, 58], color: tono(o.color, 0.7) });
  for (const sz of [-1, 1]) p.esfera({ radio: 0.11 * k, en: [-0.02 * k, 0.33 * k, sz * 0.155 * k], escala: [1.2, 0.7, 0.3], lados: 8, color: tono(o.color, 0.8) });
  p.esfera({ radio: 0.095 * k, en: [0.2 * k, 0.55 * k, 0], lados: 12, color: o.color });
  p.esfera({ radio: 0.04 * k, en: [0.27 * k, 0.65 * k, 0], escala: [0.7, 1.3, 0.5], lados: 6, color: '#d8382c' });
  p.cilindro({ radio: 0.035 * k, radio2: 0.003, alto: 0.08 * k, lados: 6, en: [0.29 * k, 0.55 * k, 0], gira: [0, 0, -90], color: '#f2a81c' });
  p.esfera({ radio: 0.014 * k, en: [0.27 * k, 0.58 * k, 0.07 * k], lados: 5, color: '#1a1a22', tinta: false });
  p.esfera({ radio: 0.014 * k, en: [0.27 * k, 0.58 * k, -0.07 * k], lados: 5, color: '#1a1a22', tinta: false });
  return p.fin();
});

registrar('campo-carreta', { mundo: 'comun', desc: 'Carreta de granja de madera con cuatro ruedas de radios, cargada de heno (2,6×1,3 m, 1,5 m de alto con el heno); a lo largo de X.', op: { color: '#b04a2e', heno: true } }, (o) => {
  const p = new Pieza('campo-carreta');
  const L = 2.6, A = 1.3, y0 = 0.5;
  p.caja({ tam: [L, 0.12, A], en: [0, y0, 0], textura: tex.tablones({ color: '#a77a4d', tablas: 5, metros: 1.3, vertical: false }) });
  for (const sz of [-1, 1]) p.caja({ tam: [L, 0.5, 0.07], en: [0, y0 + 0.12, sz * (A / 2 - 0.035)], color: o.color });
  for (const sx of [-1, 1]) p.caja({ tam: [0.07, 0.5, A], en: [sx * (L / 2 - 0.035), y0 + 0.12, 0], color: o.color });
  for (const sx of [-0.8, 0.9]) {
    p.cilindro({ radio: 0.03, alto: A + 0.3, lados: 6, en: [sx, 0.38, 0], gira: [90, 0, 0], centro: true, color: '#3a3440' });
    for (const sz of [-1, 1]) {
      const r = sx < 0 ? 0.36 : 0.4, zz = sz * (A / 2 + 0.1);
      p.cilindro({ radio: r, alto: 0.07, lados: 18, en: [sx, r, zz], gira: [90, 0, 0], centro: true, color: '#f2c230' });
      p.cilindro({ radio: r - 0.07, alto: 0.075, lados: 18, en: [sx, r, zz], gira: [90, 0, 0], centro: true, color: '#4a2f24' });
      for (let i = 0; i < 4; i++) p.caja({ tam: [0.04, (r - 0.04) * 2, 0.06], en: [sx, r, zz], gira: [0, 0, i * 45], centro: true, color: '#f2c230', tinta: false });
    }
  }
  p.tubo({ puntos: [[L / 2 - 0.1, y0 + 0.05, 0], [L / 2 + 1.3, y0 + 0.2, 0]], radio: 0.045, lados: 6, curva: false, color: '#8a5a33' });
  if (o.heno) {
    const r = azar(4);
    p.esfera({ radio: 0.9, en: [0, y0 + 0.4, 0], media: true, escala: [1.35, 0.85, 0.7], lados: 12, textura: tex.paja({ color: '#e8c050' }) });
    for (let i = 0; i < 9; i++) p.cilindro({ radio: 0.025, radio2: 0.003, alto: r.entre(0.35, 0.6), lados: 4, en: [r.entre(-1, 1), y0 + 0.65, r.entre(-0.4, 0.4)], gira: [r.entre(-50, 50), 0, r.entre(-50, 50)], color: '#d9a830', tinta: false });
  }
  return p.fin();
});
