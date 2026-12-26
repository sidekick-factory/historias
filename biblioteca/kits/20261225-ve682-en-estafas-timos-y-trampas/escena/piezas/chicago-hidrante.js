// Boca de incendios de hierro rojo (0,8 m), con caperuza, tuerca y tres bocas. Para la acera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('chicago_hidrante', { mundo: 'comun', desc: 'Boca de incendios de calle (0,8 m), roja con caperuza.', op: { color: '#e0342c', tapa: '#f2c230' } }, (o) => {
  const p = new Pieza('chicago_hidrante');
  p.cilindro({ radio: 0.2, alto: 0.07, lados: 14, color: o.color });
  p.cilindro({ radio: 0.14, radio2: 0.13, alto: 0.5, lados: 14, en: [0, 0.07, 0], color: o.color, funde: true });
  p.cilindro({ radio: 0.17, alto: 0.06, lados: 14, en: [0, 0.55, 0], color: o.color, funde: true });
  p.esfera({ radio: 0.15, media: true, lados: 14, en: [0, 0.61, 0], color: o.tapa });
  p.cilindro({ radio: 0.04, alto: 0.08, lados: 6, en: [0, 0.74, 0], color: o.tapa, funde: true });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.055, alto: 0.12, lados: 10, centro: true, gira: [0, 0, 90], en: [s * 0.18, 0.42, 0], color: o.color });
    p.cilindro({ radio: 0.065, alto: 0.03, lados: 6, centro: true, gira: [0, 0, 90], en: [s * 0.25, 0.42, 0], color: o.tapa, funde: true });
  }
  p.cilindro({ radio: 0.075, alto: 0.12, lados: 10, centro: true, gira: [90, 0, 0], en: [0, 0.36, 0.17], color: o.color });
  p.cilindro({ radio: 0.085, alto: 0.03, lados: 6, centro: true, gira: [90, 0, 0], en: [0, 0.36, 0.24], color: o.tapa, funde: true });
  return p.fin();
});
