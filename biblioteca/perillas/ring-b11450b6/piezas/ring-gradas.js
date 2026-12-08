// Gradas de arena: `filas` escalones de `dz` m de fondo que suben `esc` m por fila, con la base a `base` m. Origen: centro de
// la formación (la fila 0 es la de delante, z = + (filas-1)/2·dz, y = base; la última, atrás y arriba) -> la multitud
// `formacion` con el mismo `en`, `filas`, `separa: [_, dz]` y `escalon: esc` se coloca justo encima.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('ring_gradas', {
  mundo: 'comun',
  desc: 'Gradas escalonadas oscuras con pared trasera y barandilla; encajan con una multitud formacion de las mismas filas.',
  op: { filas: 5, ancho: 20, dz: 1, esc: 0.5, base: 0.4, color: '#2b2f78', color2: '#4a2a86', pared: 4.5 },
}, (o) => {
  const p = new Pieza('ring_gradas', { tinta: 'edificio' });
  for (let f = 0; f < o.filas; f++) {
    const z = ((o.filas - 1) / 2 - f) * o.dz, h = o.base + f * o.esc;
    p.caja({ tam: [o.ancho, h, o.dz], en: [0, 0, z], color: f % 2 ? o.color2 : o.color });
    p.caja({ tam: [o.ancho, 0.05, 0.1], en: [0, h, z + o.dz / 2 - 0.05], color: '#e8c25a', tinta: false });
  }
  const zb = -((o.filas - 1) / 2) * o.dz - o.dz / 2 - 0.25;
  p.caja({ tam: [o.ancho, o.base + o.filas * o.esc + o.pared, 0.5], en: [0, 0, zb], color: '#1a1b4d' });
  const zf = ((o.filas - 1) / 2) * o.dz + o.dz / 2 + 0.05;
  p.caja({ tam: [o.ancho, 0.55, 0.12], en: [0, 0, zf], color: '#5e2ba6' });
  p.caja({ tam: [o.ancho, 0.08, 0.14], en: [0, 0.55, zf], color: '#e8c25a', tinta: false });
  return p.fin();
});
