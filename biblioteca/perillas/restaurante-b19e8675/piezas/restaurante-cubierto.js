// Servicio de mesa de un comensal: plato blanco con filo dorado, servilleta doblada, tenedor, cuchillo y copa de vino.
// El comensal queda hacia +Z (la copa a su derecha); apoyado en y = 0 (poner a la altura del tablero).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('restaurante_cubierto', { mundo: 'comun', desc: 'Servicio de mesa: plato, servilleta, cubiertos y copa (0,5 m).', op: { vino: '#7b2d8e', servilleta: '#f4f1ea', oro: '#e3a92a' } }, (o) => {
  const p = new Pieza('restaurante_cubierto');
  p.cilindro({ radio: 0.14, alto: 0.014, lados: 20, en: [0, 0, 0], color: o.oro });
  p.cilindro({ radio: 0.125, radio2: 0.1, alto: 0.02, lados: 20, en: [0, 0.006, 0], color: '#fbfaf5' });
  p.caja({ tam: [0.1, 0.03, 0.1], en: [0, 0.02, 0], gira: [0, 45, 0], color: o.servilleta });
  p.caja({ tam: [0.025, 0.004, 0.19], en: [-0.2, 0, 0], color: '#dfe3ee' });
  for (const dx of [-0.015, -0.005, 0.005, 0.015]) p.caja({ tam: [0.004, 0.004, 0.06], en: [-0.2 + dx, 0.002, -0.12], color: '#dfe3ee', tinta: false });
  p.caja({ tam: [0.02, 0.004, 0.2], en: [0.2, 0, 0], color: '#dfe3ee' });
  p.cilindro({ radio: 0.04, alto: 0.004, lados: 12, en: [0.2, 0.003, 0.0], color: '#c9ccd8', tinta: false });
  // copa
  p.cilindro({ radio: 0.035, alto: 0.01, lados: 10, en: [0.17, 0, -0.22], color: '#d6ecff' });
  p.cilindro({ radio: 0.006, alto: 0.1, lados: 6, en: [0.17, 0.005, -0.22], color: '#d6ecff' });
  p.cilindro({ radio: 0.06, radio2: 0.04, alto: 0.1, lados: 12, en: [0.17, 0.1, -0.22], color: '#d6ecff', emite: '#cfeaff', fuerza: 0.5 });
  p.cilindro({ radio: 0.055, radio2: 0.04, alto: 0.05, lados: 12, en: [0.17, 0.1, -0.22], color: o.vino, tinta: false });
  return p.fin();
});
