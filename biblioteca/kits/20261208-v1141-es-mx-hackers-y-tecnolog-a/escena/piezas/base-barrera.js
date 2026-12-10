// Barrera de control de acceso: poste con caja y brazo a rayas rojas y blancas que cierra hacia −X.
// partes.brazo: rotation.z = −(grados en radianes) lo levanta; `abierta` (grados) lo deja levantado de entrada.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('base_barrera', {
  mundo: 'actual',
  desc: 'Barrera de entrada: caja de 1 m y brazo de `largo` m a rayas rojas y blancas hacia −X (partes.brazo; `abierta` en grados lo levanta).',
  op: { largo: 4.5, abierta: 78 },
}, (o) => {
  const p = new Pieza('base_barrera');
  p.caja({ tam: [0.45, 1.0, 0.45], color: '#f2c230' });
  p.caja({ tam: [0.5, 0.06, 0.5], en: [0, 1.0, 0], color: '#3a3d4a', funde: true });
  const b = p.parte('brazo', { en: [0, 0.92, 0.3], gira: [0, 0, -o.abierta] });
  const n = Math.round(o.largo / 0.5);
  for (let i = 0; i < n; i++) b.caja({ tam: [o.largo / n, 0.1, 0.08], centro: true, en: [-(i + 0.5) * (o.largo / n), 0, 0], color: i % 2 ? '#ffffff' : '#e02b2b', funde: i > 0 });
  b.caja({ tam: [0.5, 0.2, 0.14], centro: true, en: [0.25, 0, 0], color: '#3a3d4a' });
  return p.fin();
});
