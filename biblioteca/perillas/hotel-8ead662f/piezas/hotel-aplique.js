// Aplique de pared dorado de dos brazos con sus pantallitas encendidas (0,6 m). Trasera en z = 0, origen en la placa.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('hotel_aplique', {
  mundo: 'comun',
  desc: 'Aplique de pared dorado de dos brazos con pantallas encendidas (0,6 m de ancho). Trasera en z=0, origen en el centro de la placa. Luz cálida opcional.',
  op: { color: '#f0b93a', pantalla: '#ffe0a0', luz: true, fuerza: 1.0, alcance: 4, colorLuz: '#ffc978' },
}, (o) => {
  const p = new Pieza('hotel_aplique');
  p.cilindro({ radio: 0.09, radio2: 0.06, alto: 0.04, lados: 12, en: [0, 0, 0.0], gira: [90, 0, 0], centro: true, color: o.color });
  p.esfera({ radio: 0.05, lados: 10, en: [0, 0, 0.05], color: o.color, funde: true });
  for (const s of [-1, 1]) {
    p.tubo({ puntos: [[0, 0, 0.05], [s * 0.12, -0.06, 0.14], [s * 0.24, 0.02, 0.18], [s * 0.27, 0.12, 0.18]], radio: 0.018, lados: 6, color: o.color, funde: true });
    p.cilindro({ radio: 0.05, radio2: 0.035, alto: 0.04, lados: 10, en: [s * 0.27, 0.12, 0.18], color: o.color, funde: true });
    p.cilindro({ radio: 0.1, radio2: 0.06, alto: 0.15, lados: 12, en: [s * 0.27, 0.17, 0.18], color: '#fff0c4', emite: o.pantalla, fuerza: 1.6, sombra: false });
  }
  if (o.luz) p.luz({ en: [0, 0.2, 0.45], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
