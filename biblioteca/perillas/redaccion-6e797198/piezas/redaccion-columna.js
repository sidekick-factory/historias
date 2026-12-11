// Columna de hormigón con tubo de cableado y franja de color.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('redaccion_columna', {
  mundo: 'comun',
  desc: 'Columna cuadrada de hormigón de 0,5 m (alto 3,6) con una franja de color a 1,2 m y un conducto vertical.',
  op: { alto: 3.6, color: '#7c8496', franja: '#ff9a3d' },
}, (o) => {
  const p = new Pieza('redaccion_columna', { tinta: 'edificio' });
  p.caja({ tam: [0.5, o.alto, 0.5], en: [0, 0, 0], textura: tex.hormigon({ color: o.color }) });
  p.caja({ tam: [0.52, 0.18, 0.52], en: [0, 1.2, 0], color: o.franja });
  p.cilindro({ radio: 0.03, alto: o.alto, en: [0.18, 0, 0.28], lados: 8, color: '#2f3340' });
  return p.fin();
});
