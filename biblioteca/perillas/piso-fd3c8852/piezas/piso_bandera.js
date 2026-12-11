// Bandera tricolor de Lituania (amarillo, verde, rojo) clavada en la pared.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_bandera', {
  mundo: 'comun',
  desc: 'Bandera de Lituania (franjas horizontales amarilla, verde y roja) de pared, 1 × 0,6 m: trasera en z = 0, origen en su centro.',
  op: { ancho: 1.0 },
}, (o) => {
  const p = new Pieza('piso_bandera');
  const h = o.ancho * 0.6, f = h / 3;
  const cols = ['#fdb913', '#0a8f55', '#d3262f'];
  cols.forEach((c, i) => p.caja({ tam: [o.ancho, f, 0.02], en: [0, h / 2 - f * (i + 1), 0.0], color: c, funde: i > 0 }));
  p.cilindro({ radio: 0.012, alto: o.ancho + 0.1, en: [0, h / 2 + 0.02, 0.025], gira: [0, 0, 90], centro: true, lados: 6, color: '#5b3a29' });
  return p.fin();
});
