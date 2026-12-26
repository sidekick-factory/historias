// Postes de latón con cordón de terciopelo (la cola de la ventanilla). Los postes a lo largo de X, de -largo/2 a +largo/2.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('banco_cordon', {
  mundo: 'dinero',
  desc: 'Postes de latón (0,95 m) con cordón de terciopelo colgado entre ellos, a lo largo de X (`largo`, `n` postes).',
  op: { largo: 1.4, n: 2, color: '#c0283a', laton: '#e6ad3c' },
}, (o) => {
  const p = new Pieza('banco_cordon');
  const xs = Array.from({ length: o.n }, (_, i) => -o.largo / 2 + (i * o.largo) / Math.max(1, o.n - 1));
  for (const x of xs) {
    p.cilindro({ radio: 0.15, radio2: 0.12, alto: 0.04, lados: 14, en: [x, 0.01, 0], color: o.laton });
    p.cilindro({ radio: 0.026, alto: 0.88, lados: 8, en: [x, 0.05, 0], color: o.laton, funde: true });
    p.esfera({ radio: 0.05, en: [x, 0.96, 0], lados: 10, color: o.laton, funde: true });
  }
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], m = (a + b) / 2, caida = Math.min(0.28, (b - a) * 0.18);
    p.tubo({ puntos: [[a, 0.88, 0], [m - (b - a) * 0.25, 0.88 - caida * 0.75, 0], [m, 0.88 - caida, 0], [m + (b - a) * 0.25, 0.88 - caida * 0.75, 0], [b, 0.88, 0]], radio: 0.03, lados: 8, color: o.color });
  }
  return p.fin();
});
