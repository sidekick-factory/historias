// comisaria_barrotes — reja de celda de suelo a techo, a lo largo de X (centrada). `gira: 90` la deja a lo largo de Z.
// Barrotes finos, travesaños arriba/abajo/medio y una cerradura dorada con candado (`cerradura: false` la quita).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('comisaria_barrotes', { mundo: 'comun', desc: 'Reja de celda (suelo a techo) a lo largo de X: barrotes, travesaños y cerradura.', op: { largo: 4, alto: 3.4, sep: 0.2, color: '#5b72b8', cerradura: true } }, (o) => {
  const p = new Pieza('comisaria_barrotes');
  const n = Math.max(2, Math.round(o.largo / o.sep));
  const dx = o.largo / n;
  for (let i = 0; i <= n; i++) p.cilindro({ radio: 0.017, alto: o.alto, lados: 6, en: [-o.largo / 2 + i * dx, 0, 0], color: o.color, tinta: false });
  p.caja({ tam: [o.largo + 0.1, 0.1, 0.07], en: [0, 0.03, 0], color: o.color, funde: true });
  p.caja({ tam: [o.largo + 0.1, 0.1, 0.07], en: [0, o.alto - 0.12, 0], color: o.color, funde: true });
  p.caja({ tam: [o.largo + 0.1, 0.06, 0.06], en: [0, Math.min(1.05, o.alto * 0.45), 0], color: o.color, funde: true });
  if (o.cerradura && o.largo > 1.5) {
    p.caja({ tam: [0.2, 0.3, 0.1], en: [0.25, 0.9, 0.03], color: '#e0a21f' });
    p.cilindro({ radio: 0.06, alto: 0.1, lados: 10, en: [0.25, 0.78, 0.08], gira: [90, 0, 0], color: '#f2c230', funde: true });
  }
  return p.fin();
});
