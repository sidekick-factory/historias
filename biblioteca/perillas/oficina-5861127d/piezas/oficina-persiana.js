// Persiana veneciana medio recogida para colgar en lo alto de un hueco de ventana. Espalda en z = 0, el borde alto en y = 0 hacia abajo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_persiana', {
  mundo: 'comun',
  desc: 'Persiana veneciana (lamas) que cuelga desde su borde alto (y = 0 hacia abajo); espalda en z = 0.',
  op: { ancho: 2.0, caida: 0.5, color: '#dfe6f2' },
}, (o) => {
  const p = new Pieza('oficina_persiana');
  p.caja({ tam: [o.ancho, 0.06, 0.08], en: [0, -0.06, 0.04], color: '#8d96a8' });
  const n = Math.round(o.caida / 0.07);
  for (let i = 0; i < n; i++) p.caja({ tam: [o.ancho - 0.04, 0.045, 0.025], en: [0, -0.06 - (i + 1) * 0.07, 0.04], gira: [-12, 0, 0], color: o.color, funde: true });
  p.caja({ tam: [o.ancho - 0.04, 0.04, 0.04], en: [0, -0.06 - n * 0.07 - 0.06, 0.04], color: '#8d96a8' });
  return p.fin();
});
