// loma_pino — pino de dibujos con la nieve apilada en cada piso de ramas (verde azulado oscuro, nieve blanca).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('loma_pino', { mundo: 'comun', desc: 'Pino nevado de cuatro pisos de ramas (5 m por defecto).', op: { alto: 5, color: '#2c7b66', nieve: '#f4f7ff', semilla: 1 } }, (o) => {
  const p = new Pieza('loma_pino');
  const r = azar(o.semilla + 5), k = o.alto / 5;
  p.cilindro({ radio: 0.2 * k, radio2: 0.12 * k, alto: o.alto * 0.34, lados: 7, color: '#6b4a35' });
  const pisos = 4;
  for (let i = 0; i < pisos; i++) {
    const y = o.alto * 0.17 + i * o.alto * 0.19, rad = (1.6 - 0.34 * i) * k * r.entre(0.94, 1.06), h = o.alto * 0.4;
    p.cilindro({ radio: rad, radio2: 0.03, alto: h, lados: 8, en: [0, y, 0], plana: true, color: tono(o.color, 1 + i * 0.04) });
    p.cilindro({ radio: rad * 0.8, radio2: 0.04, alto: h * 0.79, lados: 8, en: [0, y + h * 0.21, 0], plana: true, color: o.nieve, funde: true });
  }
  return p.fin();
});
