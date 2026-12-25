// Perchero de pie con sombrero hongo y abrigo, para el despacho.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_perchero', {
  mundo: 'comun',
  desc: 'Perchero de pie torneado (1,9 m) con un abrigo largo y un sombrero hongo colgados.',
  op: { abrigo: '#c0562a', madera: '#4a2410' },
}, (o) => {
  const p = new Pieza('oficina_perchero');
  p.cilindro({ radio: 0.24, radio2: 0.18, alto: 0.08, lados: 10, color: o.madera });
  p.cilindro({ radio: 0.035, alto: 1.85, lados: 6, en: [0, 0.08, 0], color: o.madera, tinta: false });
  for (const [dx, dz] of [[0.14, 0], [-0.14, 0], [0, 0.14], [0, -0.14]]) p.cilindro({ radio: 0.015, alto: 0.2, lados: 5, gira: [dz ? dz * 220 : 0, 0, dx ? -dx * 220 : 0], en: [dx * 0.2, 1.7, dz * 0.2], color: '#c98a2c', tinta: false });
  p.caja({ tam: [0.44, 0.95, 0.12], en: [0.0, 0.78, 0.2], color: o.abrigo });
  p.caja({ tam: [0.5, 0.1, 0.16], en: [0, 1.7, 0.2], color: o.abrigo, funde: true });
  p.cilindro({ radio: 0.14, alto: 0.02, lados: 12, en: [0, 1.88, 0], color: '#1a1520' });
  p.cilindro({ radio: 0.09, radio2: 0.08, alto: 0.11, lados: 12, en: [0, 1.9, 0], color: '#1a1520', funde: true });
  return p.fin();
});
