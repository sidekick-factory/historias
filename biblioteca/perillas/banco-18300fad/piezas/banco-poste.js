// Poste de cola de banco: dos columnas doradas unidas por una cuerda roja (1 m entre ellas, a lo largo de X).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('banco_poste', {
  mundo: 'comun',
  desc: 'Dos postes dorados de 0,95 m unidos por una cuerda roja que cuelga; `largo` m entre ellos (eje X).',
  op: { largo: 1.6, cuerda: '#c0283a' },
}, (o) => {
  const p = new Pieza('banco_poste');
  for (const s of [-1, 1]) {
    const x = s * o.largo / 2;
    p.cilindro({ radio: 0.17, radio2: 0.14, alto: 0.05, lados: 14, en: [x, 0, 0], color: '#c9962f' });
    p.cilindro({ radio: 0.035, alto: 0.9, lados: 8, en: [x, 0.05, 0], color: '#e0b246' });
    p.esfera({ radio: 0.065, en: [x, 0.97, 0], color: '#f6c32c' });
  }
  p.tubo({ puntos: [[-o.largo / 2, 0.88, 0], [-o.largo / 4, 0.78, 0], [0, 0.74, 0], [o.largo / 4, 0.78, 0], [o.largo / 2, 0.88, 0]], radio: 0.025, curva: true, color: o.cuerda, lados: 6 });
  return p.fin();
});
