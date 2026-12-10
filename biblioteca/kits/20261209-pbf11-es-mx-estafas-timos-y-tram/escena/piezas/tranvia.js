import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tranvia', { mundo: 'comun', desc: 'Tranvía eléctrico de 1920 (7 m, de lado; morro a +X) con trole y ventanillas.', op: { color: '#c8322c', franja: '#f5e6b0' } }, (o) => {
  const p = new Pieza('tranvia');
  p.caja({ tam: [7, 0.5, 2.3], en: [0, 0.35, 0], color: '#2b2f3a' });
  p.caja({ tam: [6.8, 1.9, 2.2], en: [0, 0.85, 0], color: o.color });
  p.caja({ tam: [6.9, 0.3, 2.25], en: [0, 1.6, 0], color: o.franja, funde: true });
  p.caja({ tam: [7.1, 0.2, 2.4], en: [0, 2.75, 0], color: '#f0e6c8' });
  p.caja({ tam: [5.5, 0.22, 1.2], en: [0, 2.95, 0], color: o.color });
  for (let i = 0; i < 6; i++) p.caja({ tam: [0.8, 0.8, 0.05], en: [-2.9 + i * 1.14, 1.85, 1.12], color: '#bfe3f5', sombra: false });
  p.cartel({ texto: 'BOSTON', tam: [2.2, 0.28], en: [0, 2.3, 1.13], fondo: '#f5e6b0', colorTexto: '#7a1f28' });
  for (const x of [-2.4, 2.4]) for (const z of [-0.8, 0.8]) p.cilindro({ radio: 0.38, alto: 0.12, gira: [90, 0, 0], centro: true, en: [x, 0.38, z * 1.2], color: '#3a3f4c', lados: 14 });
  p.tubo({ puntos: [[-2.5, 3.0, 0], [-0.8, 4.6, 0]], radio: 0.04, curva: false, color: '#262b3a' });
  return p.fin();
});
