// finca_sierra: banco de sierra circular (disco de acero que gira) con un tronco a medio cortar y tablas cortadas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('finca_sierra', { mundo: 'comun', desc: 'Banco de sierra circular de aserradero (1,6 m de largo, mesa a 0,9 m): disco de acero (partes.disco gira) y un tronco encima.', op: { color: '#8a5a33' } }, (o) => {
  const p = new Pieza('finca_sierra');
  p.caja({ tam: [1.8, 0.1, 0.8], en: [0, 0.82, 0], color: '#b98a55' });
  for (const sx of [-0.78, 0.78]) for (const sz of [-0.3, 0.3]) p.caja({ tam: [0.1, 0.82, 0.1], en: [sx, 0, sz], color: '#6e4a2c' });
  p.caja({ tam: [1.6, 0.06, 0.06], en: [0, 0.3, 0], color: '#6e4a2c' });
  const d = p.parte('disco', { en: [0.1, 1.25, 0] });
  d.cilindro({ radio: 0.42, alto: 0.025, lados: 20, centro: true, gira: [90, 0, 0], color: '#c9d2dc' });
  d.cilindro({ radio: 0.08, alto: 0.05, lados: 8, centro: true, gira: [90, 0, 0], color: '#5a6070' });
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; d.caja({ tam: [0.07, 0.07, 0.03], centro: true, en: [Math.cos(a) * 0.43, Math.sin(a) * 0.43, 0], gira: [0, 0, a * 57.3 + 45], color: '#8f98a6', tinta: false }); }
  p.caja({ tam: [0.06, 0.4, 0.12], en: [0.1, 0.9, 0], color: '#5a6070' });
  p.cilindro({ radio: 0.17, alto: 1.4, lados: 9, en: [-0.95, 1.0, 0], gira: [0, 0, -90], color: o.color });
  p.cilindro({ radio: 0.14, alto: 0.02, lados: 9, en: [0.46, 1.0, 0], gira: [0, 0, -90], color: '#e8c48a', funde: true, tinta: false });
  // tablas cortadas junto a la mesa
  for (let i = 0; i < 4; i++) p.caja({ tam: [1.5, 0.05, 0.22], en: [-0.2 + i * 0.01, 0.0 + i * 0.05, 0.75 + i * 0.01], color: '#d9a766' });
  p.anima((t, g) => { g.userData.partes.disco.rotation.z = t * 14; });
  return p.fin();
});
