// Cabo rocoso de arenisca con cima de maleza seca: sirve de peana al templo y de costa lejana.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sicilia_cabo', { mundo: 'comun', desc: 'Promontorio de roca ocre (radio 17, 2 m de alto) con cima llana y estratos; la cima está a y=alto.', op: { radio: 17, alto: 2.0, color: '#d29a58', cima: '#c9b25e' } }, (o) => {
  const p = new Pieza('sicilia_cabo', { tinta: 'edificio' });
  const R = o.radio, H = o.alto;
  p.cilindro({ radio: R, radio2: R * 0.8, alto: H * 0.55, lados: 11, plana: true, en: [0, -0.5, 0], color: '#a8693f', sombra: false });
  p.cilindro({ radio: R * 0.82, radio2: R * 0.7, alto: H * 0.6, lados: 10, plana: true, en: [0, H * 0.5 - 0.5, 0], gira: 15, color: o.color, sombra: false, funde: true });
  p.cilindro({ radio: R * 0.72, radio2: R * 0.66, alto: H * 0.5, lados: 10, plana: true, en: [0, H * 0.95 - 0.5, 0], gira: 8, color: '#e0ad6a', sombra: false, funde: true });
  p.cilindro({ radio: R * 0.67, radio2: R * 0.67, alto: 0.06, lados: 10, plana: true, en: [0, H - 0.03, 0], gira: 8, color: o.cima, sombra: false, funde: true, tinta: false });
  return p.fin();
});
