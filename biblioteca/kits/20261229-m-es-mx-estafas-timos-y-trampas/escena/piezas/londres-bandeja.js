// Bandeja de plata con una licorera de cristal rojo y dos copas (0,5 m de ancho). Se apoya en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('londres_bandeja', {
  mundo: 'comun',
  desc: 'Bandeja de plata con licorera de vino y dos copas doradas (0,5 m de ancho); va sobre una mesa.',
  op: { vino: '#9a1230' },
}, (o) => {
  const p = new Pieza('londres_bandeja');
  p.cilindro({ radio: 0.25, alto: 0.025, lados: 20, en: [0, 0, 0], color: '#d6dde6' });
  p.cilindro({ radio: 0.21, alto: 0.012, lados: 20, en: [0, 0.025, 0], color: '#f4f7fb', funde: true, tinta: false });
  p.torno({ perfil: [[0, 0], [0.085, 0], [0.095, 0.05], [0.06, 0.22], [0.025, 0.3], [0.03, 0.4], [0.04, 0.42]], en: [-0.05, 0.026, 0], color: o.vino });
  p.esfera({ radio: 0.045, en: [-0.05, 0.47, 0], color: '#f2c230', lados: 8 });
  for (const dx of [0.1, 0.19]) {
    p.torno({ perfil: [[0, 0], [0.05, 0], [0.012, 0.02], [0.012, 0.08], [0.055, 0.17], [0.052, 0.18]], en: [dx, 0.026, 0.05], color: '#f2c230' });
  }
  return p.fin();
});
