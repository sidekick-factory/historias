// Gato hidráulico de suelo (de carretilla), rojo, con su palanca.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mecanico_gato', {
  mundo: 'comun',
  desc: 'Gato hidráulico de suelo (0,7 m de largo, a lo largo de X; la copa hacia +X) con palanca larga inclinada hacia −X.',
  op: { color: '#e23b3b' },
}, (o) => {
  const p = new Pieza('mecanico_gato');
  p.caja({ tam: [0.7, 0.14, 0.32], en: [0, 0.05, 0], color: o.color });
  for (const [x, z] of [[0.3, 0.17], [0.3, -0.17], [-0.3, 0.17], [-0.3, -0.17]]) p.cilindro({ radio: 0.055, alto: 0.04, centro: true, gira: [90, 0, 0], en: [x, 0.055, z], color: '#1d1f28', lados: 10 });
  p.caja({ tam: [0.4, 0.06, 0.1], en: [0.25, 0.2, 0], gira: [0, 0, 18], color: o.color });
  p.cilindro({ radio: 0.07, alto: 0.04, en: [0.43, 0.27, 0], color: '#2b2e3a', lados: 12 });
  p.tubo({ puntos: [[-0.3, 0.2, 0], [-0.75, 0.85, 0]], radio: 0.02, color: '#2b2e3a', curva: false });
  p.cilindro({ radio: 0.03, alto: 0.15, en: [-0.78, 0.82, 0], gira: [0, 0, 35], color: '#1d1f28', lados: 8 });
  return p.fin();
});
