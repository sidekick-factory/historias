import { Pieza, registrar } from '../motor/src/motor.js';

// Poste de reloj de calle: fuste con basa, collar y ménsula en lo alto, donde se monta un reloj_pared (id 'reloj').
// El poste queda detrás del reloj: eje en z = 0; el reloj va en [0, alto, +0,1].
registrar('parada_poste_reloj', {
  mundo: 'comun',
  desc: 'Poste de reloj de calle (3,6 m): basa, fuste, collar y caja trasera donde se apoya el reloj (que se pone aparte en [0, alto, 0.1]).',
  op: { alto: 3.3, color: '#2b2d44', color2: '#ffd23f', radioReloj: 0.55 },
}, (o) => {
  const p = new Pieza('parada_poste_reloj');
  p.cilindro({ radio: 0.2, alto: 0.3, lados: 10, en: [0, 0, -0.1], color: o.color });
  p.cilindro({ radio: 0.09, alto: o.alto - o.radioReloj - 0.25, lados: 10, en: [0, 0.3, -0.1], color: o.color });
  p.cilindro({ radio: 0.14, alto: 0.1, lados: 10, en: [0, 0.3, -0.1], color: o.color2 });
  const R = o.radioReloj;
  // caja trasera redonda que sostiene el reloj y remate
  p.cilindro({ radio: R + 0.08, alto: 0.2, lados: 20, en: [0, o.alto, -0.1], gira: [90, 0, 0], centro: true, color: o.color });
  p.esfera({ radio: 0.1, en: [0, o.alto + R + 0.14, -0.05], color: o.color2 });
  return p.fin();
});
