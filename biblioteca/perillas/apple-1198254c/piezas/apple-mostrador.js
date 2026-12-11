// Mostrador largo de oficina de soporte: blanco, tablero de roble claro y frente con franja de color; campanilla encima.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('apple_mostrador', {
  mundo: 'actual',
  desc: 'Mostrador largo (4,4×0,7 m, 1,05 de alto) blanco con tablero de roble claro, franja de color en el frente y campanilla (el tablero a y = 1,05; el público en +Z; el frente a z = +0,35).',
  op: { largo: 4.4, fondo: 0.7, alto: 1.05, color: '#f6f7fb', madera: '#e8c48e', acento: '#27a79e', campanilla: true },
}, (o) => {
  const p = new Pieza('apple_mostrador');
  const L = o.largo, D = o.fondo, H = o.alto;
  p.caja({ tam: [L - 0.1, 0.09, D - 0.24], en: [0, 0, -0.04], color: '#3a4256' });
  p.caja({ tam: [L, H - 0.14, D - 0.1], en: [0, 0.09, -0.05], color: o.color });
  p.caja({ tam: [L + 0.12, 0.045, D + 0.04], en: [0, H - 0.045, 0], textura: tex.madera({ color: o.madera }) });
  const fz = D / 2 - 0.1;
  p.caja({ tam: [L - 0.5, 0.56, 0.03], en: [0, 0.2, fz], color: o.acento });
  p.caja({ tam: [L - 0.5, 0.03, 0.045], en: [0, 0.76, fz], color: '#ffffff' });
  for (const s of [-1, 1]) p.caja({ tam: [0.03, 0.56, 0.045], en: [s * (L / 2 - 0.25), 0.2, fz], color: '#ffffff' });
  // juntas verticales del frente
  for (let i = -3; i <= 3; i++) if (i) p.caja({ tam: [0.012, 0.56, 0.036], en: [i * (L - 0.5) / 7, 0.2, fz + 0.002], color: '#1d8f87', funde: true });
  if (o.campanilla) {
    const x = -1.05, z = 0.08, y = H;
    p.cilindro({ radio: 0.09, alto: 0.02, en: [x, y, z], lados: 18, color: '#2b2f3c' });
    p.esfera({ radio: 0.075, media: true, en: [x, y + 0.02, z], color: '#d9dde6' });
    p.cilindro({ radio: 0.012, alto: 0.025, en: [x, y + 0.095, z], lados: 8, color: '#8e97ad' });
  }
  return p.fin();
});
