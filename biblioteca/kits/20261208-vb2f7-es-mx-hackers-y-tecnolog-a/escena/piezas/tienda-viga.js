// Viga de techo de nave (a lo largo de X) con un tubo de ventilación pegado: el origen es su cara baja, centrada;
// la viga sube desde el origen. Se pone al nivel del techo: en: [x, altoSala - 0.25, z].
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_viga', { mundo: 'comun', desc: 'Viga de techo con tubo de ventilación (a lo largo de X; el origen es su cara baja).',
  op: { largo: 13, color: '#a9b2c4', tubo: '#e9edf3', conTubo: false } }, (o) => {
  const p = new Pieza('tienda_viga', { tinta: 'edificio' });
  p.caja({ tam: [o.largo, 0.16, 0.14], color: o.color });
  if (o.conTubo) {
    p.cilindro({ radio: 0.11, alto: o.largo, lados: 10, gira: [0, 0, 90], centro: true, en: [0, 0.07, 0.24], color: o.tubo });
    for (let i = 0; i < 6; i++) p.cilindro({ radio: 0.125, alto: 0.05, lados: 10, gira: [0, 0, 90], centro: true, en: [-o.largo / 2 + (i + 0.5) * o.largo / 6, 0.07, 0.24], color: '#8a93a6', funde: true });
  }
  return p.fin();
});
