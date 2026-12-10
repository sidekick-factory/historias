// Persiana veneciana de lamas para una ventana: cubre la parte de arriba del hueco.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('fbi_persiana', {
  mundo: 'actual',
  desc: 'Persiana veneciana (`ancho` m) recogida hasta `baja` m desde el cajón; `en` es el cajón (arriba del hueco), lamas hacia abajo, en z = 0. Mira a +Z.',
  op: { ancho: 1.5, baja: 0.55, color: '#e9e2cf' },
}, (o) => {
  const p = new Pieza('fbi_persiana');
  p.caja({ tam: [o.ancho + 0.08, 0.07, 0.08], en: [0, -0.07, 0], color: tono(o.color, 0.9) });
  const n = Math.max(2, Math.round(o.baja / 0.045));
  for (let i = 1; i <= n; i++) p.caja({ tam: [o.ancho, 0.008, 0.045], en: [0, -0.07 - i * 0.045, 0], gira: [28, 0, 0], color: i % 2 ? o.color : tono(o.color, 0.94), funde: i > 1 });
  p.caja({ tam: [o.ancho + 0.02, 0.02, 0.05], en: [0, -0.09 - n * 0.045, 0], color: tono(o.color, 0.85) });
  for (const s of [-0.3, 0.3]) p.caja({ tam: [0.006, n * 0.045 + 0.04, 0.006], en: [s * o.ancho, -0.08 - n * 0.045, 0.025], color: tono(o.color, 0.7), funde: true });
  return p.fin();
});
