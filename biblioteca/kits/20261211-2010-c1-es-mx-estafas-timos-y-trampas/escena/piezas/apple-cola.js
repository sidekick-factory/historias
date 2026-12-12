// Fila de postes con cinta para ordenar la cola de clientes.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('apple_cola', {
  mundo: 'actual',
  desc: 'Fila de postes cromados con cinta de color (`largo` m a lo largo de X desde `en`, `n` postes de 0,95 m; base en y = 0).',
  op: { largo: 3, n: 4, cinta: '#27a79e' },
}, (o) => {
  const p = new Pieza('apple_cola');
  const xs = Array.from({ length: o.n }, (_, i) => (i * o.largo) / (o.n - 1));
  for (const x of xs) {
    p.cilindro({ radio: 0.17, alto: 0.025, en: [x, 0, 0], lados: 18, color: '#c9ced8' });
    p.cilindro({ radio: 0.028, alto: 0.88, en: [x, 0.025, 0], lados: 10, color: '#dfe3ec' });
    p.esfera({ radio: 0.05, en: [x, 0.93, 0], color: '#eef0f6' });
  }
  for (let i = 0; i < xs.length - 1; i++) {
    const l = xs[i + 1] - xs[i];
    p.caja({ tam: [l - 0.1, 0.05, 0.012], en: [(xs[i] + xs[i + 1]) / 2, 0.76, 0], color: o.cinta });
  }
  return p.fin();
});
