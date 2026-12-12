// campamento_pino — pino cargado de nieve (campamento, Cambridge, Massachusetts, 1775): copa de conos verde azulado con
// una capa de nieve encima de cada piso. 6 m por defecto; apoyado en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('campamento_pino', { mundo: 'naturaleza', desc: 'Pino nevado de 6 m: cuatro pisos de conos verde oscuro con nieve encima. `alto`, `color`, `semilla`.', op: { alto: 6, color: '#2f7d5f', nieve: '#f6f9ff', tronco: '#6b4a2e', semilla: 1 } }, (o) => {
  const p = new Pieza('campamento_pino');
  const r = azar(o.semilla + 5), H = o.alto, pisos = 4;
  p.cilindro({ radio: H * 0.04, radio2: H * 0.028, alto: H * 0.3, lados: 7, color: o.tronco });
  for (let i = 0; i < pisos; i++) {
    const k = i / pisos, y = H * (0.17 + k * 0.2), R = H * (0.27 - k * 0.058) * r.entre(0.94, 1.06), h = H * 0.3, ang = i * 37 + r.entre(0, 30);
    p.cilindro({ radio: R, radio2: 0.01, alto: h, lados: 9, en: [0, y, 0], gira: ang, color: tono(o.color, 0.82 + i * 0.07) });
    // manto de nieve: la mitad alta de cada piso, un poco por fuera de la copa
    p.cilindro({ radio: R * 0.6 * 1.05, radio2: 0.012, alto: h * 0.6, lados: 9, en: [0, y + h * 0.4 - 0.02, 0], gira: ang, color: o.nieve, funde: true, sombra: false });
  }
  return p.fin();
});
