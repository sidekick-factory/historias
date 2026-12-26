// Teletipo de bolsa de 1904: campana de cristal sobre un pie de hierro, con la cinta de papel colgando.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_ticker', {
  mundo: 'dinero',
  desc: 'Teletipo de bolsa de principios del siglo XX: campana de cristal, pie de hierro y cinta de papel que cae al suelo (1,45 m).',
  op: { hierro: '#2a2430', latón: '#d9972a' },
}, (o) => {
  const p = new Pieza('oficina_ticker');
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.1, lados: 12, color: o.hierro });
  p.cilindro({ radio: 0.05, alto: 0.9, lados: 8, en: [0, 0.1, 0], color: o.hierro, tinta: false });
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.07, lados: 14, en: [0, 1.0, 0], color: o['latón'] });
  p.esfera({ radio: 0.17, media: true, lados: 14, en: [0, 1.07, 0], color: '#ffe3a0', funde: true, sombra: false });
  p.cilindro({ radio: 0.11, alto: 0.1, lados: 10, en: [0, 1.07, 0], color: '#b01e2e', funde: true });
  p.esfera({ radio: 0.03, en: [0, 1.31, 0], color: o['latón'], lados: 8 });
  // cinta de papel que cae en ondas
  p.tubo({ puntos: [[0.1, 1.05, 0.12], [0.2, 0.8, 0.22], [0.14, 0.5, 0.3], [0.24, 0.25, 0.4], [0.1, 0.02, 0.46]], radio: 0.022, lados: 4, color: '#fff3d0', tinta: false });
  return p.fin();
});
