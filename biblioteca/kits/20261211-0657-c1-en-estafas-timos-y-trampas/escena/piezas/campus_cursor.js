// Cursor de ratón gigante (flecha blanca con borde negro), de pie, mirando a +Z. Origen en la base; la punta queda arriba a la izquierda.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('campus_cursor', {
  mundo: 'comun',
  desc: 'Cursor de ratón de atrezo (1,75 m de alto por defecto), blanco con borde negro, para planos de «clic».',
  op: { color: '#ffffff', borde: '#14141c' },
}, (o) => {
  const p = new Pieza('campus_cursor');
  const f = [[0, 0], [0, -1.45], [0.37, -1.1], [0.63, -1.72], [0.93, -1.6], [0.67, -1.0], [1.12, -1.0]].map(([x, y]) => [x, y + 1.75]);
  const g = 0.09, c = [0.36, 0.55];
  const ancha = f.map(([x, y]) => [c[0] + (x - c[0]) * 1.16 - 0.0, c[1] + 1.2 + (y - 1.2 - c[1]) * 1.16 + 0.0]);
  p.extrusion({ forma: ancha, fondo: 0.07, en: [-0.04, -0.02, -0.01], color: o.borde, tinta: false });
  p.extrusion({ forma: f, fondo: g, en: [0, 0, 0.02], color: o.color });
  return p.fin();
});
