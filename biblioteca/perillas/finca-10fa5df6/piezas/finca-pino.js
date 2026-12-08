// finca_pino: pino con nieve en cada piso (verde oscuro azulado + capas blancas). Para el invierno de la finca.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('finca_pino', { mundo: 'comun', desc: 'Pino nevado (5 m): cuatro pisos de conos verdes con casquete de nieve.', op: { alto: 5, color: '#2e7a55', tronco: '#6b4428', semilla: 1 } }, (o) => {
  const p = new Pieza('finca_pino');
  const r = azar(o.semilla), H = o.alto, pisos = 4;
  p.cilindro({ radio: H * 0.045, radio2: H * 0.032, alto: H * 0.26, lados: 7, color: o.tronco });
  for (let i = 0; i < pisos; i++) {
    const k = i / pisos;
    const R = H * (0.27 - k * 0.15) * r.entre(0.94, 1.06), h = H * 0.3, y0 = H * (0.14 + k * 0.2);
    const a = r.entre(0, 60);
    p.cilindro({ radio: R, radio2: 0.01, alto: h, lados: 9, en: [0, y0, 0], gira: [0, a, 0], color: tono(o.color, 0.86 + i * 0.07) });
    p.cilindro({ radio: R * 0.7, radio2: 0.01, alto: h * 0.64, lados: 9, en: [0, y0 + h * 0.36, 0], gira: [0, a, 0], color: '#f4f8ff', funde: true });
  }
  return p.fin();
});
