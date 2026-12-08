// finca_pilas: dos pilas de bloques de hielo cortados (la grande a la izquierda) y tres bloques sueltos a la derecha, alineados.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import '../piezas/hielo.js';

registrar('finca_pilas', { mundo: 'comun', desc: 'Dos pilas de bloques de hielo (pirámides de 10 y 6) y tres bloques alineados a su derecha (x +2,1 a +3,5). Mide ~5 m de ancho.', op: { n1: 10, n2: 6 } }, (o) => {
  const p = new Pieza('finca_pilas');
  p.pon(hacer('pila_hielo', { n: o.n1, semilla: 2 }), { en: [-0.9, 0, 0] });
  p.pon(hacer('pila_hielo', { n: o.n2, semilla: 5 }), { en: [1.1, 0, -0.1] });
  for (let i = 0; i < 3; i++) p.pon(hacer('hielo', { tam: 0.55 }), { en: [2.1 + i * 0.7, 0, 0.5], gira: [0, i * 4 - 4, 0] });
  return p.fin();
});
