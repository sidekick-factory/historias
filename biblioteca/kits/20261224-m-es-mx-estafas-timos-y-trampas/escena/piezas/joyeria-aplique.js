// joyeria_aplique: aplique de pared de gas (0,5 m) con brazo dorado y tulipa de vidrio esmerilado que brilla. Trasera en z = 0, origen en el centro de la tulipa.
import { Pieza, registrar } from '../motor/src/motor.js';

const ORO = '#e0b030';
registrar('joyeria_aplique', { mundo: 'comun', desc: 'Aplique de gas de pared (0,5 m): placa y brazo dorados, tulipa de vidrio que emite. Trasera en z=0, el origen es el centro de la tulipa.', op: { luz: true, fuerza: 1.1, alcance: 5 } }, (o) => {
  const p = new Pieza('joyeria_aplique');
  p.cilindro({ radio: 0.07, alto: 0.02, lados: 12, en: [0, -0.16, 0.0], gira: [90, 0, 0], color: ORO });
  p.tubo({ puntos: [[0, -0.16, 0.02], [0, -0.16, 0.12], [0, -0.1, 0.18], [0, -0.06, 0.2]], radio: 0.014, color: ORO, tramos: 8 });
  p.cilindro({ radio: 0.04, radio2: 0.06, alto: 0.04, lados: 10, en: [0, -0.09, 0.2], color: ORO, funde: true });
  p.esfera({ radio: 0.11, achata: 1.3, en: [0, 0.03, 0.2], lados: 12, color: '#fff2c4', emite: '#ffe2a0', fuerza: 2.6, tinta: false });
  p.cilindro({ radio: 0.07, radio2: 0.05, alto: 0.04, lados: 10, en: [0, 0.16, 0.2], color: ORO });
  if (o.luz) p.luz({ en: [0, 0.03, 0.4], color: '#ffd9a0', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
