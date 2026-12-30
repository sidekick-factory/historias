// Poste de telégrafo y teléfono de una calle de ciudad pequeña, años veinte: madera con dos travesaños, aisladores de vidrio
// y cables que se pierden hacia `cables` (+1 hacia +X, −1 hacia −X, 0 sin cables) hasta `largo` m, con su curva.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_poste', {
  mundo: 'comun',
  desc: 'Poste de telégrafo (alto 8 m) con travesaños, aisladores y cables que salen hacia +X o −X.',
  op: { alto: 8, cables: 1, largo: 26, color: '#6a4a2a' },
}, (o) => {
  const p = new Pieza('calle_poste');
  const H = o.alto;
  p.cilindro({ radio: 0.17, radio2: 0.12, alto: H, lados: 9, color: o.color });
  for (const [y, w] of [[H - 0.35, 2.2], [H - 1.25, 1.7]]) {
    p.caja({ tam: [w, 0.12, 0.12], en: [0, y, 0], color: '#5a3c22' });
    for (let i = 0; i < 4; i++) {
      const x = -w / 2 + 0.2 + i * (w - 0.4) / 3;
      p.cilindro({ radio: 0.045, alto: 0.2, lados: 6, en: [x, y + 0.1, 0], color: '#6fd0c0', tinta: false });
      if (o.cables) p.tubo({ puntos: [[x, y + 0.2, 0], [x + o.cables * o.largo * 0.5, y - 0.55 - 0.02 * o.largo, 0], [x + o.cables * o.largo, y + 0.1, 0]], radio: 0.012, lados: 4, curva: true, color: '#1d1d26', sombra: false });
    }
  }
  p.caja({ tam: [0.6, 0.5, 0.1], en: [0.28, 2.2, 0.17], color: '#2f6f9a' });                      // caja de empalmes con su cartelito
  p.caja({ tam: [0.4, 0.28, 0.12], en: [0.28, 2.3, 0.22], color: '#e9dfb8', funde: true });
  return p.fin();
});
