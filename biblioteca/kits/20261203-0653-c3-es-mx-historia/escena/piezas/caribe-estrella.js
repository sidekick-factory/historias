// Estrella de mar de cinco brazos, plana, pegada a la arena (0,3 m). Pegada al suelo (1-2 cm).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('caribe_estrella', { mundo: 'comun', desc: 'Estrella de mar plana de 0,3 m (rosa) para la arena.', op: { color: '#ff6fa8', tam: 0.3 } }, (o) => {
  const p = new Pieza('caribe_estrella');
  for (let k = 0; k < 5; k++) {
    p.cilindro({ radio: o.tam * 0.16, radio2: 0.008, alto: o.tam, lados: 6, en: [0, 0.03, 0], gira: [0, k * 72, 90], escala: [1, 1, 0.45], color: o.color, sombra: false, funde: k > 0 });
  }
  p.cilindro({ radio: o.tam * 0.17, alto: 0.04, lados: 10, en: [0, 0.01, 0], color: '#ffd1e3', sombra: false, tinta: false });
  return p.fin();
});
