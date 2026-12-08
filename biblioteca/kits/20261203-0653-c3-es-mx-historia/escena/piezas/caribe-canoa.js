// Canoa de pescador varada en la arena: casco rojo vuelto hacia arriba, borda blanca, dos remos y una red. Proa a +X.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('caribe_canoa', { mundo: 'comun', desc: 'Canoa de pescador varada (3,4 m, proa a +X) con remos y una red. Pegada al suelo.', op: { color: '#e04a3f', borda: '#fff4d6' } }, (o) => {
  const p = new Pieza('caribe_canoa');
  p.esfera({ radio: 0.5, en: [0, 0.38, 0], escala: [3.4, 1.05, 1.0], gira: [180, 0, 0], lados: 16, color: o.color });
  p.cilindro({ radio: 0.5, alto: 0.04, lados: 18, en: [0, 0.4, 0], escala: [3.4, 1, 1.0], color: '#5b351d' });          // cubierta interior
  p.cilindro({ radio: 0.5, radio2: 0.5, alto: 0.05, lados: 18, en: [0, 0.38, 0], escala: [3.52, 1, 1.1], color: o.borda, tinta: false });
  p.caja({ tam: [0.06, 0.06, 0.9], en: [-0.2, 0.4, 0], color: '#a9703c' });                                            // banco
  p.caja({ tam: [0.06, 0.06, 0.9], en: [0.7, 0.4, 0], color: '#a9703c' });
  p.cilindro({ radio: 0.04, alto: 2.2, lados: 6, en: [-0.2, 0.45, 0.5], gira: [0, 0, 78], color: '#c98f4a' });
  p.caja({ tam: [0.3, 0.04, 0.16], en: [-0.65, 1.0, 0.5], gira: [0, 0, 78], color: '#c98f4a' });
  p.esfera({ radio: 0.28, en: [0.2, 0.46, 0.05], escala: [1.5, 0.5, 1], lados: 8, color: '#3fb7c9' });                  // red recogida
  return p.fin();
});
