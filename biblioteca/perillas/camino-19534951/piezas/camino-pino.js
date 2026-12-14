// camino_pino — pino cargado de nieve (Dorchester, Massachusetts, 1776): conos verde oscuro con una capa blanca encima.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('camino_pino', {
  mundo: 'comun',
  desc: 'Pino nevado de dibujos (alto 6 m por defecto): tronco, pisos de conos verdes y nieve blanca en cada piso.',
  op: { alto: 6, color: '#1f7a55', nieve: '#f2f7ff', semilla: 1 },
}, (o) => {
  const p = new Pieza('camino_pino');
  const r = azar(o.semilla + 5), H = o.alto, pisos = 5;
  p.cilindro({ radio: H * 0.035, alto: H * 0.3, lados: 7, color: '#6a4426' });
  for (let i = 0; i < pisos; i++) {
    const k = i / (pisos - 1), y = H * (0.2 + 0.15 * i), rad = H * (0.26 - 0.19 * k) , alto = H * 0.34 - H * 0.05 * k;
    const dx = r.entre(-0.05, 0.05);
    p.cilindro({ radio: rad, radio2: 0.02, alto, lados: 9, en: [dx, y, 0], color: tono(o.color, r.entre(0.85, 1.12)), plana: true });
    // manto de nieve: cono blanco que cubre la parte alta del piso y deja asomar la falda verde
    p.cilindro({ radio: rad * 0.67, radio2: 0.01, alto: alto * 0.64, lados: 9, en: [dx, y + alto * 0.38, 0], color: o.nieve, plana: true, funde: true });
  }
  return p.fin();
});
