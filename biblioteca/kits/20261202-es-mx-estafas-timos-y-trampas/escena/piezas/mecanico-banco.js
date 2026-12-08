// Banco de trabajo de taller: mesa metálica con tablero de madera, tornillo de banco, cajón y herramientas sueltas.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('mecanico_banco', {
  mundo: 'comun',
  desc: 'Banco de trabajo de 2 × 0,7 m (0,9 de alto): patas metálicas, tablero de madera, tornillo de banco azul, balda abajo con una caja, y herramientas encima. Se trabaja desde +Z.',
  op: { largo: 2, fondo: 0.7, alto: 0.9, color: '#3a3f52', tornillo: '#2f6fd8' },
}, (o) => {
  const p = new Pieza('mecanico_banco');
  const L = o.largo, D = o.fondo, H = o.alto;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.06, H - 0.06, 0.06], en: [sx * (L / 2 - 0.06), 0, sz * (D / 2 - 0.06)], color: o.color });
  p.caja({ tam: [L - 0.1, 0.03, D - 0.1], en: [0, 0.2, 0], color: o.color });
  p.caja({ tam: [L, 0.06, D], en: [0, H - 0.06, 0], textura: tex.madera({ color: '#c08a52' }) });
  p.caja({ tam: [0.6, 0.16, 0.04], en: [L * 0.18, H - 0.24, D / 2 - 0.04], color: o.color });
  p.caja({ tam: [0.2, 0.03, 0.03], en: [L * 0.18, H - 0.17, D / 2 - 0.01], color: '#c9ced8' });
  // tornillo de banco
  p.caja({ tam: [0.22, 0.14, 0.2], en: [-L / 2 + 0.25, H, D / 2 - 0.12], color: o.tornillo });
  p.caja({ tam: [0.2, 0.1, 0.06], en: [-L / 2 + 0.25, H + 0.14, D / 2 - 0.2], color: o.tornillo });
  p.caja({ tam: [0.2, 0.1, 0.06], en: [-L / 2 + 0.25, H + 0.14, D / 2 - 0.04], color: o.tornillo, funde: true });
  p.cilindro({ radio: 0.012, alto: 0.3, centro: true, gira: [0, 0, 90], en: [-L / 2 + 0.25, H + 0.07, D / 2 + 0.03], color: '#c9ced8', lados: 6 });
  // caja de cartón en la balda y herramientas encima
  p.caja({ tam: [0.5, 0.3, 0.4], en: [-L * 0.2, 0.23, 0], color: '#c99a5b' });
  p.caja({ tam: [0.36, 0.025, 0.05], en: [L * 0.05, H, 0.1], gira: 30, color: '#c9ced8' });
  p.caja({ tam: [0.05, 0.03, 0.28], en: [L * 0.12, H, -0.05], gira: 60, color: '#e23b3b' });
  p.cilindro({ radio: 0.07, alto: 0.22, en: [L * 0.38, H, -0.15], color: '#2fa866', lados: 12 });
  p.cilindro({ radio: 0.05, alto: 0.16, en: [L * 0.3, H, -0.2], color: '#ffd23f', lados: 12 });
  p.caja({ tam: [0.3, 0.12, 0.2], en: [L * 0.3, H, 0.12], color: '#e23b3b' });
  return p.fin();
});
