// Hueco vacío de un armario de servidores (donde se asoma el espía): dos montantes plateados, cabecero con pilotos,
// fondo claro (para que la silueta oscura se lea) y cables colgando. Mira a +Z; 1,2 m de ancho, alto 2,1.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('lab_hueco', {
  mundo: 'actual',
  desc: 'Bastidor de rack vacío de 1,2 m (hueco para que se asome alguien): montantes, cabecero con pilotos, fondo claro y cables. Mira a +Z.',
  op: { lados: true, ancho: 1.2, alto: 2.1, fondo: '#f4e7b8', color: '#c9ced8' },
}, (o) => {
  const p = new Pieza('lab_hueco');
  const W = o.ancho, H = o.alto, D = 0.8;
  // fondo claro (la pared del fondo del armario) y laterales
  p.caja({ tam: [W, H, 0.05], en: [0, 0, -D / 2 + 0.03], color: o.fondo });
  for (const s of [-1, 1]) {
    if (o.lados) p.caja({ tam: [0.05, H, D], en: [s * (W / 2 - 0.025), 0, 0], color: tono(o.color, 0.82) });
    p.caja({ tam: [0.06, H, 0.06], en: [s * (W / 2 - 0.09), 0, D / 2 - 0.04], color: o.color });
    for (let i = 0; i < 14; i++) p.caja({ tam: [0.02, 0.03, 0.012], en: [s * (W / 2 - 0.09), 0.12 + i * 0.14, D / 2 - 0.005], color: '#15182a', funde: true });
  }
  p.caja({ tam: [W, 0.14, D], en: [0, H - 0.14, 0], color: '#2b2f3c' });
  p.caja({ tam: [W + 0.04, 0.05, D + 0.04], en: [0, H, 0], color: tono(o.color, 1.1) });
  for (let i = 0; i < 6; i++) p.cilindro({ radio: 0.017, alto: 0.01, centro: true, gira: [90, 0, 0], lados: 8, en: [-0.45 + i * 0.18, H - 0.07, D / 2 + 0.005], emite: ['#49ffa1', '#ff5a5a', '#4db8ff'][i % 3], fuerza: 2.4, sombra: false });
  // bandeja baja con cables colgando
  p.caja({ tam: [W - 0.16, 0.08, D - 0.1], en: [0, 0.35, 0], color: '#8d96a6' });
  p.caja({ tam: [W - 0.16, 0.08, D - 0.1], en: [0, 1.15, 0], color: '#8d96a6' });
  const cols = ['#3dffb0', '#4db8ff', '#ffd23f', '#e83a4a'];
  for (let i = 0; i < 4; i++) p.tubo({ puntos: [[-0.4 + i * 0.26, H - 0.2, D / 2 - 0.1], [-0.38 + i * 0.26, H - 0.55, D / 2 - 0.05], [-0.3 + i * 0.26, H - 0.9, D / 2 - 0.2]], radio: 0.014, color: cols[i], tinta: true });
  return p.fin();
});
