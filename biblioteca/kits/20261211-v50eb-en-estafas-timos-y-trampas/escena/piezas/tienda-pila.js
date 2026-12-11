import { Pieza, registrar } from '../motor/src/motor.js';
import { pila, azar } from './tienda-comun.js';

registrar('tienda_pila', { mundo: 'comun', desc: 'Pila de prendas dobladas de colores (0,4 m de ancho); `n` prendas, `torres` pilas una al lado de otra.', op: { n: 6, torres: 1, semilla: 1 } }, (o) => {
  const p = new Pieza('tienda_pila');
  const r = azar(o.semilla);
  for (let t = 0; t < o.torres; t++) pila(p, [(t - (o.torres - 1) / 2) * 0.46, 0, 0], { n: Math.max(2, o.n - (t % 2)), r });
  return p.fin();
});
