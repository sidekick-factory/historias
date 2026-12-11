// Nevera retro de 1,8 m con esquinas redondeadas, tiradores cromados e imanes.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('cocina_nevera', {
  mundo: 'comun',
  desc: 'Nevera retro (0,78 × 1,8 m, 0,7 de fondo), dos puertas que dan a +Z (partes.puerta: bisagra a la izquierda, rotation.y negativa abre), tiradores cromados, imanes y un dibujo pegado.',
  op: { color: '#9fd4f7', alto: 1.8, ancho: 0.78, fondo: 0.7 },
}, (o) => {
  const p = new Pieza('cocina_nevera');
  const W = o.ancho, H = o.alto, D = o.fondo, r = 0.16;
  const forma = [[-W / 2, 0.08], [W / 2, 0.08]];
  for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; forma.push([W / 2 - r + Math.cos(a) * r, H - r + Math.sin(a) * r]); }
  for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 + (i / 8) * Math.PI / 2; forma.push([-W / 2 + r + Math.cos(a) * r, H - r + Math.sin(a) * r]); }
  p.extrusion({ forma, fondo: D - 0.04, en: [0, 0, -0.02], color: o.color, bisel: 0.015 });
  p.caja({ tam: [W - 0.06, 0.09, D - 0.1], en: [0, 0, -0.02], color: '#2f3340' });
  const z = D / 2 - 0.02;
  // puertas: congelador arriba y nevera abajo (la de abajo es parte, con bisagra a la izquierda)
  const pu = p.parte('puerta', { en: [-W / 2 + 0.02, 0.12, z] });
  pu.caja({ tam: [W - 0.04, 1.06, 0.05], en: [(W - 0.04) / 2, 0, 0], color: o.color });
  pu.cilindro({ radio: 0.018, alto: 0.32, en: [W - 0.12, 0.62, 0.06], lados: 10, color: '#e9eef5' });
  for (const y of [0.62, 0.94]) pu.caja({ tam: [0.03, 0.03, 0.05], en: [W - 0.12, y - 0.015, 0.035], color: '#c9d2dd', funde: true });
  // imanes y un dibujo infantil
  const imanes = [['#e2434b', 0.2, 0.86], ['#f6c32c', 0.36, 0.7], ['#4faa3c', 0.54, 0.92], ['#b06cff', 0.26, 0.48]];
  for (const [c, x, y] of imanes) pu.cilindro({ radio: 0.03, alto: 0.015, en: [x, y, 0.025], gira: [90, 0, 0], lados: 12, color: c });
  pu.plano({ tam: [0.24, 0.3], en: [0.36, 0.42, 0.027], gira: [0, 0, -5], textura: tex.cuadro({ tipo: 'abstracto', semilla: 3 }) });
  pu.plano({ tam: [0.16, 0.2], en: [0.2, 0.72, 0.027], gira: [0, 0, 6], color: '#fffbea' });
  for (let i = 0; i < 4; i++) pu.caja({ tam: [0.1, 0.008, 0.002], en: [0.2, 0.77 - i * 0.03, 0.029], color: '#3d7fd9', tinta: false, sombra: false });
  // congelador
  p.caja({ tam: [W - 0.04, 0.5, 0.05], en: [0, 1.2, z], color: o.color });
  p.cilindro({ radio: 0.018, alto: 0.2, en: [W / 2 - 0.1, 1.26, z + 0.06], lados: 10, color: '#e9eef5' });
  p.caja({ tam: [0.2, 0.05, 0.01], en: [0, 1.6, z + 0.03], color: '#e9eef5' });
  return p.fin();
});
