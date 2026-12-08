// Botes de champú y gel de colores (y un patito de goma) para una repisa. Base en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bano_botes', { mundo: 'comun', desc: 'Grupo de 3-4 botes de champú y gel (hasta 0,3 m) y, con `patito`, un patito de goma amarillo. Base en y = 0.',
  op: { colores: ['#3d7fd9', '#ffd23f', '#3fbf6a', '#b06cff'], n: 3, patito: false, semilla: 1 } }, (o) => {
  const p = new Pieza('bano_botes');
  const altos = [0.26, 0.2, 0.3, 0.17];
  let x = -0.09 * (o.n - 1);
  for (let i = 0; i < o.n; i++) {
    const c = o.colores[(i + o.semilla) % o.colores.length], h = altos[(i + o.semilla) % 4];
    if (i % 2) p.cilindro({ radio: 0.045, alto: h, lados: 14, en: [x, 0, 0], color: c });
    else p.caja({ tam: [0.11, h, 0.06], en: [x, 0, 0], color: c });
    p.caja({ tam: [0.07, 0.035 * 2, 0.002], en: [x, h * 0.35, i % 2 ? 0.046 : 0.031], color: '#ffffff', funde: true });
    p.cilindro({ radio: 0.022, alto: 0.04, lados: 8, en: [x, h, 0], color: '#f4f4f4' });
    x += 0.18;
  }
  if (o.patito) {
    const px = x + 0.02;
    p.esfera({ radio: 0.07, achata: 0.75, en: [px, 0.055, 0], color: '#ffd23f' });
    p.esfera({ radio: 0.045, en: [px + 0.04, 0.13, 0], color: '#ffd23f', funde: true });
    p.cilindro({ radio: 0.022, radio2: 0.008, alto: 0.04, lados: 8, en: [px + 0.085, 0.125, 0], gira: [0, 0, -90], color: '#ff7a1a' });
    p.esfera({ radio: 0.008, lados: 6, en: [px + 0.06, 0.145, 0.03], color: '#1d1d24', tinta: false });
  }
  return p.fin();
});
