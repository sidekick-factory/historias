// Sombrilla de playa de gajos de colores clavada en la arena (3 m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('caribe_sombrilla', { mundo: 'comun', desc: 'Sombrilla de playa a gajos (radio 1,3 · alto 2,5 m), clavada en la arena.', op: { color: '#ff3d81', color2: '#fff4d6', radio: 1.3 } }, (o) => {
  const p = new Pieza('caribe_sombrilla');
  p.cilindro({ radio: 0.035, alto: 2.35, lados: 6, color: '#7a5a3a' });
  for (let i = 0; i < 8; i++) {
    p.cilindro({ radio: o.radio, radio2: 0.05, alto: 0.5, lados: 3, arco: 45, en: [0, 2.15, 0], gira: [0, i * 45, 0], color: i % 2 ? o.color2 : o.color, abierto: false });
  }
  p.esfera({ radio: 0.07, en: [0, 2.67, 0], lados: 6, color: '#f2c230' });
  return p.fin();
});
