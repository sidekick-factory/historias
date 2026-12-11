// Columna de la Victoria (Siegessäule, Berlín, 1873) para el fondo: pedestal, fuste con tambores dorados y la Victoria alada de oro arriba.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('calle_victoria', {
  mundo: 'comun',
  desc: 'Columna de la Victoria de Berlín, de fondo (alto ~ 24 m): pedestal de granito rojo, fuste con tambores dorados y estatua de oro arriba.',
  op: { escala: 1 },
}, () => {
  const p = new Pieza('calle_victoria', { tinta: 'edificio' });
  const granito = tex.sillares({ color: '#b86a5a' });
  p.caja({ tam: [7, 2.4, 7], textura: granito });
  p.caja({ tam: [5.4, 3.6, 5.4], en: [0, 2.4, 0], textura: granito });
  p.caja({ tam: [6, 0.5, 6], en: [0, 6, 0], color: '#a05a4c' });
  p.cilindro({ radio: 2.1, alto: 1.2, lados: 16, en: [0, 6.5, 0], color: '#d9b84a' });
  p.torno({ perfil: [[1.6, 7.7], [1.5, 9], [1.45, 17], [1.55, 17.4], [1.9, 17.8], [1.9, 18.6]], lados: 16, color: '#e8dcc0' });
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 1.62 - i * 0.02, alto: 0.7, lados: 16, en: [0, 9.6 + i * 2.1, 0], color: '#e0b838', funde: false });
  p.cilindro({ radio: 1.4, alto: 0.4, lados: 16, en: [0, 18.6, 0], color: '#e0b838' });
  // la Victoria: cuerpo, alas y corona
  p.cilindro({ radio: 0.55, radio2: 0.3, alto: 2.2, lados: 8, en: [0, 19, 0], color: '#f2c230' });
  p.esfera({ radio: 0.34, en: [0, 21.45, 0], color: '#f2c230' });
  p.extrusion({ forma: [[0, 0], [1.9, 0.7], [2.4, 2.2], [0.9, 1.5], [0, 1.2]], fondo: 0.12, en: [0.35, 19.6, -0.1], color: '#f6d44a' });
  p.extrusion({ forma: [[0, 0], [-1.9, 0.7], [-2.4, 2.2], [-0.9, 1.5], [0, 1.2]], fondo: 0.12, en: [-0.35, 19.6, -0.1], color: '#f6d44a' });
  p.cilindro({ radio: 0.04, alto: 2.0, lados: 6, en: [0.7, 19.2, 0.4], color: '#f2c230', tinta: false });
  return p.fin();
});
