// taller_pino — pino nevado de dibujos: tronco, pisos de conos verdes con nieve encima (alto por defecto 7 m).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('taller_pino', { mundo: 'naturaleza', desc: 'Pino nevado de dibujos: pisos de conos verdes con nieve encima.', op: { alto: 7, color: '#2c7a5a', nieve: '#f4f8ff', semilla: 1 } }, (o) => {
  const p = new Pieza('taller_pino');
  const r = azar(o.semilla + 3), H = o.alto, pisos = 5;
  p.cilindro({ radio: H * 0.04, radio2: H * 0.028, alto: H * 0.3, lados: 8, color: '#6e4a2c' });
  for (let i = 0; i < pisos; i++) {
    const k = i / (pisos - 1);
    const R = H * (0.27 - k * 0.19) * r.entre(0.94, 1.06), h = H * 0.3, y0 = H * (0.13 + k * 0.6), f = 0.34, gi = r() * 90;
    p.cilindro({ radio: R, radio2: 0.01, alto: h, lados: 9, en: [0, y0, 0], gira: gi, color: tono(o.color, 0.8 + k * 0.28 + r.entre(-0.03, 0.03)) });
    p.cilindro({ radio: R * (1 - f) + 0.05, radio2: 0.01, alto: h * (1 - f) + 0.05, lados: 9, en: [0, y0 + h * f, 0], gira: gi, color: tono(o.nieve, r.entre(0.97, 1)), funde: true });
  }
  return p.fin();
});
