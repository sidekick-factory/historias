// camino_paca — pacas de heno atadas con cuerda, en tramo de `n` pacas a lo largo de X (Dorchester, Massachusetts, 1776).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('camino_paca', {
  mundo: 'comun',
  desc: 'Tramo de n pacas de heno (0,9 × 0,5 × 0,45 m cada una) con dos cuerdas, greñas de paja y nieve encima; a lo largo de X, centrado, apoyado en y = 0. `alto`: pacas apiladas máximas (1-3); `huecos`: probabilidad de dejar un hueco (0..1).',
  op: { n: 4, alto: 2, nieve: true, color: '#ffd45a', huecos: 0, semilla: 1 },
}, (o) => {
  const p = new Pieza('camino_paca');
  const r = azar(o.semilla * 7 + 3), L = 0.9, H = 0.5, D = 0.45, CUERDA = '#7a3f22';
  const x0 = -(o.n * L) / 2 + L / 2;
  for (let i = 0; i < o.n; i++) {
    if (o.huecos && r() < o.huecos) continue;
    const pilas = r() < 0.55 ? Math.min(o.alto, 1 + r.entero(0, o.alto - 1)) : 1;
    const x = x0 + i * L * 1.02 + r.entre(-0.04, 0.04), dz = r.entre(-0.05, 0.05);
    for (let k = 0; k < pilas; k++) {
      const y = k * (H + 0.005), g = r.entre(-4, 4) + (k ? r.entre(-5, 5) : 0), dx = k ? r.entre(-0.12, 0.12) : 0;
      const c = tono(o.color, r.entre(0.92, 1.06));
      p.caja({ tam: [L, H, D], en: [x + dx, y, dz], gira: [0, g, 0], textura: tex.paja({ color: c, metros: 0.9 }) });
      for (const s of [-1, 1]) p.caja({ tam: [0.045, H + 0.03, D + 0.03], en: [x + dx + s * 0.27, y - 0.005, dz], gira: [0, g, 0], color: CUERDA, funde: true });
      // greñas de paja que asoman por los lados
      for (let j = 0; j < 3; j++) {
        const s = r() < 0.5 ? -1 : 1;
        p.cilindro({ radio: 0.07, radio2: 0.01, alto: 0.16, lados: 4, centro: true, en: [x + dx + s * (L / 2 + 0.03), y + r.entre(0.1, 0.42), dz + r.entre(-0.14, 0.14)], gira: [0, 0, -s * 80], color: tono(c, 1.1), funde: true });
      }
      if (k === pilas - 1 && o.nieve) p.caja({ tam: [L * 0.96, 0.07, D * 0.95], en: [x + dx, y + H - 0.005, dz], gira: [0, g, 0], color: '#f4f8ff' });
    }
  }
  return p.fin();
});
