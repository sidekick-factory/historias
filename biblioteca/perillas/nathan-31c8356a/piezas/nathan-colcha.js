// Colcha de rayas para la pieza `cama` del kit (misma posición y gira que la cama): cubre el colchón y cuelga a los lados.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('nathan_colcha', {
  mundo: 'comun',
  desc: 'Colcha de rayas que se pone sobre la cama del kit (mismos en y gira); rayas a lo ancho.',
  op: { ancho: 1.4, largo: 2.0, colores: ['#ff5a36', '#ffd23f', '#fff6dc', '#2b7bd6'], franja: 0.14 },
}, (o) => {
  const p = new Pieza('nathan_colcha');
  const L = o.largo, w = o.ancho;
  const x0 = -L * 0.16, x1 = L * 0.48;          // tramo que cubre la colcha de la cama
  const n = Math.round((x1 - x0) / o.franja);
  const dx = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const c = o.colores[i % o.colores.length];
    const x = x0 + dx * (i + 0.5);
    p.caja({ tam: [dx, 0.1, w + 0.05], en: [x, 0.477, 0], color: c, funde: i > 0 });
    p.caja({ tam: [dx, 0.16, 0.012], en: [x, 0.34, w / 2 + 0.03], color: c, funde: true, tinta: false });
  }
  return p.fin();
});
