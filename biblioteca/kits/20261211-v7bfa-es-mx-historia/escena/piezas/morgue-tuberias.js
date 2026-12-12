// Pieza de plató «morgue»: tubería de vapor/agua que corre a lo largo de una pared, con codos, abrazaderas y válvula.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_tuberias', { mundo: 'comun', desc: 'Dos tuberías gruesas horizontales (largo m, a lo largo de X) pegadas a una pared (espalda en z=0), con abrazaderas, una válvula roja y una que baja al suelo.', op: { largo: 6, color: '#d98a2b', color2: '#2f6fb8' } }, (o) => {
  const p = new Pieza('morgue_tuberias');
  const L = o.largo;
  p.cilindro({ radio: 0.07, alto: L, lados: 10, gira: [0, 0, 90], centro: true, en: [0, 0, 0.13], color: o.color });
  p.cilindro({ radio: 0.05, alto: L, lados: 10, gira: [0, 0, 90], centro: true, en: [0, -0.17, 0.1], color: o.color2 });
  for (let x = -L / 2 + 0.6; x < L / 2; x += 1.2) {
    p.caja({ tam: [0.1, 0.45, 0.04], en: [x, -0.32, 0.05], color: '#4a4f5a' });
    p.caja({ tam: [0.1, 0.18, 0.06], en: [x, -0.07, 0.1], color: '#4a4f5a', funde: true });
  }
  p.cilindro({ radio: 0.09, alto: 0.1, lados: 10, gira: [0, 0, 90], centro: true, en: [L * 0.18, 0, 0.13], color: '#8b4f12' });
  p.cilindro({ radio: 0.012, alto: 0.2, lados: 5, en: [L * 0.18, 0.05, 0.13], color: '#4a4f5a' });
  p.esfera({ radio: 0.06, en: [L * 0.18, 0.28, 0.13], lados: 8, color: '#e23b3b' });
  return p.fin();
});
