// Dispensador de agua de oficina (garrafa azul clara sobre un cuerpo blanco), 1,3 m. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_dispensador', {
  mundo: 'comun',
  desc: 'Dispensador de agua de oficina de 1,3 m con garrafa, grifos y pila de vasos.',
  op: { color: '#eef2f8', agua: '#7fd4ff' },
}, (o) => {
  const p = new Pieza('oficina_dispensador');
  p.caja({ tam: [0.38, 0.95, 0.38], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.3, 0.1, 0.02], en: [0, 0.4, 0.2], color: '#3a3d4a', funde: true });
  p.caja({ tam: [0.05, 0.05, 0.05], en: [-0.07, 0.5, 0.2], color: '#3d7fd9', funde: true });
  p.caja({ tam: [0.05, 0.05, 0.05], en: [0.07, 0.5, 0.2], color: '#e23b3b', funde: true });
  p.cilindro({ radio: 0.17, alto: 0.38, lados: 14, en: [0, 0.95, 0], color: o.agua });
  p.cilindro({ radio: 0.07, radio2: 0.17, alto: 0.1, lados: 14, en: [0, 0.95, 0], color: o.agua, funde: true });
  p.cilindro({ radio: 0.045, alto: 0.1, lados: 10, en: [0.3, 0, 0.0], color: '#fff6dc', funde: true });
  return p.fin();
});
