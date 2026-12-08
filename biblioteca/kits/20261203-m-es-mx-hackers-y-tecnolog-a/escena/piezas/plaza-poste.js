import { Pieza, registrar } from '../motor/src/motor.js';

// Poste de madera con remate dorado, para atar una guirnalda de banderines.
registrar('plaza_poste', { mundo: 'comun', desc: 'Poste de madera de 4,9 m con bola dorada y base de piedra.', op: { alto: 4.9, color: '#8a5a34' } }, (o) => {
  const p = new Pieza('plaza_poste');
  p.cilindro({ radio: 0.2, radio2: 0.16, alto: 0.3, lados: 8, en: [0, 0, 0], color: '#9a98a6' });
  p.cilindro({ radio: 0.07, radio2: 0.055, alto: o.alto, lados: 8, en: [0, 0.25, 0], color: o.color });
  p.esfera({ radio: 0.12, en: [0, o.alto + 0.3, 0], lados: 10, color: '#f6c32c' });
  return p.fin();
});
