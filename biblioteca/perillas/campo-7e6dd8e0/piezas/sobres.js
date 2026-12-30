// Pieza compartida «sobres»: pila torcida de sobres con lacre rojo (campo: mesa de Oscar; londres: el montón de la estafa).
// Mide ~0,4 m de ancho; `n` sobres apilados, algo girados. `tam` la escala. Se apoya en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sobres', { mundo: 'comun', desc: 'Pila de sobres crema con lacre rojo (0,4 m de ancho).', op: { n: 6, tam: 1, color: '#f4e7c3', lacre: '#c0392b' } }, (o) => {
  const p = new Pieza('sobres');
  const n = o.n ?? 6;
  const k = o.tam ?? 1;
  for (let i = 0; i < n; i++) {
    const giro = ((i * 37) % 23) - 11;
    const y = i * 0.032 * k;
    p.caja({ tam: [0.4 * k, 0.03 * k, 0.26 * k], en: [((i * 7) % 5 - 2) * 0.008 * k, y, 0], gira: [0, giro, 0], color: o.color ?? '#f4e7c3' });
    p.cilindro({ radio: 0.03 * k, alto: 0.012 * k, lados: 10, en: [((i * 7) % 5 - 2) * 0.008 * k, y + 0.03 * k, 0.02 * k], color: o.lacre ?? '#c0392b' });
  }
  return p.fin();
});
