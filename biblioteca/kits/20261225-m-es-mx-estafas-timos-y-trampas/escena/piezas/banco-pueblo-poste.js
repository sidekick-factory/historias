// Poste de telégrafo (7,2 m) con dos travesaños y aisladores; con `vano` tiende cuatro hilos hacia +X hasta el siguiente poste.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('pueblo_poste', {
  mundo: 'comun',
  desc: 'Poste de telégrafo de 7,2 m con travesaños y aisladores; `vano` (m) tiende hilos hacia +X con su comba.',
  op: { alto: 7.2, vano: 0, color: '#6b4a2f' },
}, (o) => {
  const p = new Pieza('pueblo_poste');
  const H = o.alto;
  p.cilindro({ radio: 0.15, radio2: 0.1, alto: H, lados: 8, color: o.color });
  const ys = [H - 0.25, H - 0.85];
  for (const y of ys) {
    p.caja({ tam: [1.7, 0.1, 0.1], en: [0, y, 0], color: '#8a6a45' });
    for (const x of [-0.7, -0.25, 0.25, 0.7]) p.cilindro({ radio: 0.05, radio2: 0.035, alto: 0.15, lados: 6, en: [x, y + 0.1, 0], color: '#6cc9b5' });
  }
  p.caja({ tam: [0.06, 0.6, 0.06], en: [0.22, H - 1.1, 0.14], gira: [0, 0, 25], color: '#8a6a45' });
  if (o.vano > 0) {
    for (const y of ys) for (const x of [-0.7, -0.25, 0.25, 0.7]) {
      const a = [x, y + 0.2, 0], b = [x + o.vano, y + 0.2, 0], m = [x + o.vano / 2, y + 0.2 - 0.45, 0];
      p.tubo({ puntos: [a, [x + o.vano * 0.25, y + 0.2 - 0.3, 0], m, [x + o.vano * 0.75, y + 0.2 - 0.3, 0], b], radio: 0.012, lados: 4, color: '#1d1a24', tinta: false, tapas: false });
    }
  }
  return p.fin();
});
