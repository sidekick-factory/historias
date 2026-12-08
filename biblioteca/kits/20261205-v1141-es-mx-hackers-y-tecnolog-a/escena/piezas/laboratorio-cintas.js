// Unidad de cinta magnética de los ochenta: armario crema con ventana, dos bobinas que giran y botonera.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('laboratorio_cintas', {
  mundo: 'actual',
  desc: 'Unidad de cinta de 1986 (0,8 × 0,7 m, 1,9 de alto): dos bobinas tras un cristal que giran solas (`partes.bobina0/1`, rotation.z), botonera y pilotos. El frente mira a +Z. `velocidad` en vueltas por segundo (0 = paradas).',
  op: { color: '#ece6d6', color2: '#2f8fa8', velocidad: 0.35 },
}, (o) => {
  const p = new Pieza('laboratorio_cintas');
  const W = 0.8, H = 1.9, D = 0.7, zf = D / 2;
  p.caja({ tam: [W, H, D], color: o.color });
  p.caja({ tam: [W + 0.03, 0.06, D + 0.03], en: [0, H, 0], color: o.color2 });
  p.caja({ tam: [W + 0.02, 0.07, D + 0.02], color: tono(o.color2, 0.6), funde: true });
  // ventana de las bobinas
  p.caja({ tam: [0.7, 0.86, 0.02], en: [0, 0.92, zf], color: '#2b2f3c' });
  for (let i = 0; i < 2; i++) {
    const y = 1.6 - i * 0.44;
    const b = p.parte('bobina' + i, { en: [0, y, zf + 0.03] });
    b.cilindro({ radio: 0.19, alto: 0.02, gira: [90, 0, 0], centro: true, lados: 24, color: '#c9ced8' });
    b.cilindro({ radio: 0.15, alto: 0.026, gira: [90, 0, 0], centro: true, lados: 24, color: '#5a3a28', en: [0, 0, 0.002], funde: true });
    b.cilindro({ radio: 0.05, alto: 0.034, gira: [90, 0, 0], centro: true, lados: 16, color: '#eef0f4', en: [0, 0, 0.004] });
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; b.caja({ tam: [0.03, 0.1, 0.01], centro: true, en: [Math.sin(a) * 0.09, Math.cos(a) * 0.09, 0.02], gira: [0, 0, -k * 120], color: '#2b2f3c', funde: true }); }
  }
  p.cristal({ tam: [0.66, 0.82], en: [0, 1.35, zf + 0.065], opacidad: 0.18 });
  // botonera
  p.caja({ tam: [0.7, 0.22, 0.02], en: [0, 0.62, zf], color: o.color2 });
  ['#ff4a3d', '#49ffa1', '#ffd23f', '#7fd1ff', '#ffffff'].forEach((c, i) => p.caja({ tam: [0.08, 0.06, 0.02], en: [-0.24 + i * 0.12, 0.7, zf + 0.012], emite: c, fuerza: 2.4, sombra: false }));
  // puertas de abajo
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.36, 0.5, 0.015], en: [s * 0.19, 0.06, zf], color: tono(o.color, 0.92), funde: true });
    p.caja({ tam: [0.025, 0.12, 0.02], en: [s * 0.05, 0.3, zf + 0.012], color: '#5d6578' });
  }
  const v = o.velocidad * Math.PI * 2;
  p.anima((t, g) => {
    const pa = g.userData.partes;
    if (pa.bobina0) pa.bobina0.rotation.z = -t * v;
    if (pa.bobina1) pa.bobina1.rotation.z = -t * v * 1.35;
  });
  return p.fin();
});
