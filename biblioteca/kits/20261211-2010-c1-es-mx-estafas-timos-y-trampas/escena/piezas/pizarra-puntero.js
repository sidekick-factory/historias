// Puntero de aula: vara de madera de 1,1 m con punta roja. Origen: el extremo del mango; la vara se extiende hacia +X.
// (`gira` [0,0,ang] lo inclina; el montador puede pasárselo a una mano con `lleva`). Lleva id `puntero` en el plató.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('pizarra_puntero', {
  mundo: 'comun',
  desc: 'Puntero de madera de 1,1 m con punta roja. Origen: el mango; se extiende hacia +X.',
  op: { largo: 1.1 },
}, (o) => {
  const p = new Pieza('pizarra_puntero');
  p.cilindro({ radio: 0.014, radio2: 0.01, alto: o.largo, lados: 8, gira: [0, 0, -90], en: [0, 0, 0], color: '#c98a46' });
  p.cilindro({ radio: 0.011, radio2: 0.005, alto: 0.07, lados: 8, gira: [0, 0, -90], en: [o.largo, 0, 0], color: '#e23b3b' });
  p.cilindro({ radio: 0.019, alto: 0.12, lados: 8, gira: [0, 0, -90], en: [0, 0, 0], color: '#5b3a21' });
  return p.fin();
});
