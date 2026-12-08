// Pino cubierto de nieve: falda verde oscura asomando bajo capas de nieve azulada. Mira igual desde todos lados.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { azar, tono } = util;

registrar('nieve_pino', {
  mundo: 'naturaleza',
  desc: 'Pino con nieve en cada piso (alto 6 m por defecto). `color` = verde de la falda, `nieve` = color de la nieve.',
  op: { alto: 6, color: '#1f6b52', nieve: '#eef3ff', tronco: '#5a3a2a', semilla: 1 },
}, (o) => {
  const p = new Pieza('nieve_pino');
  const r = azar(o.semilla), H = o.alto, pisos = 4;
  p.cilindro({ radio: H * 0.04, radio2: H * 0.03, alto: H * 0.3, lados: 7, color: o.tronco });
  for (let i = 0; i < pisos; i++) {
    const k = i / pisos, R = H * (0.3 - k * 0.19), h = H * 0.34, y = H * (0.16 + k * 0.205), g = r.entre(-12, 12) + i * 33;
    p.cilindro({ radio: R, radio2: 0.01, alto: h, lados: 9, en: [0, y, 0], gira: g, color: tono(o.color, 0.8 + k * 0.28), plana: true });
    p.cilindro({ radio: R * 0.9, radio2: 0.01, alto: h * 0.78, lados: 9, en: [0, y + h * 0.2, 0], gira: g, color: o.nieve, plana: true, funde: true });
  }
  return p.fin();
});
