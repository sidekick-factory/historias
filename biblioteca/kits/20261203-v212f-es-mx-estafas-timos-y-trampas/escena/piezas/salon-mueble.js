// Mueble bajo de salón (aparador para la tele): 1,6 × 0,5 m, alto 0,55; dos puertas y dos cajones; mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('salon_mueble', { mundo: 'comun', desc: 'Mueble bajo de salón de 1,6 × 0,5 m (tablero a 0,55) con puertas y cajones, mira a +Z.',
  op: { ancho: 1.6, fondo: 0.45, alto: 0.55, color: '#f1e4c8', frente: '#e8b02e', tirador: '#3a2a20' } }, (o) => {
  const p = new Pieza('salon_mueble');
  const w = o.ancho, f = o.fondo, h = o.alto;
  for (const s of [-1, 1]) p.caja({ tam: [0.05, 0.1, 0.05], en: [s * (w / 2 - 0.08), 0, f / 2 - 0.08], color: o.tirador });
  p.caja({ tam: [w, h - 0.1, f], en: [0, 0.1, 0], textura: tex.madera({ color: o.color }) });
  p.caja({ tam: [w + 0.04, 0.04, f + 0.04], en: [0, h - 0.04, 0], textura: tex.madera({ color: '#a56c3a' }), funde: true });
  const n = 4, paso = (w - 0.06) / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.03 + paso * (i + 0.5);
    const cajon = i === 1 || i === 2;
    p.caja({ tam: [paso - 0.03, cajon ? 0.16 : h - 0.18, 0.02], en: [x, cajon ? h - 0.24 : 0.13, f / 2], color: o.frente });
    if (cajon) p.caja({ tam: [paso - 0.03, h - 0.36, 0.02], en: [x, 0.13, f / 2], color: o.frente });
    p.caja({ tam: [0.12, 0.025, 0.03], en: [x, h - 0.17, f / 2 + 0.02], color: o.tirador, tinta: false });
  }
  return p.fin();
});
