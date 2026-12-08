// banco · teléfono de disco de los sesenta, para la mesa.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('banco-telefono', {
  mundo: 'actual',
  desc: 'Teléfono de sobremesa de disco (0,26 m de ancho, 0,16 de alto) con el auricular en su horquilla. Mira a +Z.',
  op: { color: '#d8322f' },
}, (o) => {
  const p = new Pieza('banco-telefono');
  p.cilindro({ radio: 0.13, radio2: 0.1, alto: 0.1, lados: 4, gira: [0, 45, 0], escala: [1.1, 1, 0.9], color: o.color });
  p.cilindro({ radio: 0.055, alto: 0.012, lados: 16, en: [0, 0.085, 0.07], gira: [28, 0, 0], color: '#f6f3ea' });
  p.cilindro({ radio: 0.016, alto: 0.014, lados: 10, en: [0, 0.09, 0.075], gira: [28, 0, 0], color: util.tono(o.color, 0.6) });
  p.tubo({ puntos: [[-0.13, 0.13, -0.02], [-0.06, 0.16, -0.03], [0.06, 0.16, -0.03], [0.13, 0.13, -0.02]], radio: 0.026, lados: 8, color: util.tono(o.color, 0.92) });
  for (const s of [-1, 1]) p.esfera({ radio: 0.042, achata: 0.6, en: [s * 0.13, 0.12, -0.02], lados: 10, color: o.color });
  return p.fin();
});
