// Teléfono de sobremesa rojo, grande (atrezo). Origen = centro de la base, la esfera de marcar mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('centralita_telefono', {
  mundo: 'actual',
  desc: 'Teléfono de sobremesa de disco, rojo, con auricular sobre la horquilla (0,3 m de ancho).',
  op: { color: '#e0262f' },
}, (o) => {
  const p = new Pieza('centralita_telefono');
  p.caja({ tam: [0.3, 0.07, 0.24], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.24, 0.07, 0.18], en: [0, 0.07, -0.01], color: o.color, funde: true });
  p.cilindro({ radio: 0.07, alto: 0.014, lados: 16, en: [0, 0.14, 0.01], gira: [-60, 0, 0], color: '#f6f1e2' });
  p.cilindro({ radio: 0.026, alto: 0.016, lados: 12, en: [0, 0.147, 0.017], gira: [-60, 0, 0], color: '#2a1a2e', tinta: false });
  p.caja({ tam: [0.34, 0.04, 0.06], en: [0, 0.14, -0.06], color: '#2a1a2e' });
  p.cilindro({ radio: 0.032, alto: 0.045, lados: 10, en: [-0.15, 0.1, -0.06], color: '#2a1a2e' });
  p.cilindro({ radio: 0.032, alto: 0.045, lados: 10, en: [0.15, 0.1, -0.06], color: '#2a1a2e' });
  p.tubo({ puntos: [[0.1, 0.03, -0.1], [0.22, 0.0, -0.18], [0.3, 0.02, -0.1], [0.34, 0.01, 0.0]], radio: 0.008, color: '#1d1d28', tinta: false });
  return p.fin();
});
