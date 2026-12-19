// Fuente de plaza (1849): pila octogonal de piedra con pedestal, taza alta y surtidor. Redonda, centrada en el origen.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('plaza_fuente', { mundo: 'comun', desc: 'Fuente de piedra de 4,4 m de diámetro y 2,9 m de alto, con agua y surtidor. partes.chorro.',
  op: { radio: 2.2, color: '#c9c3b6', agua: '#6fc3e8' } }, (o) => {
  const p = new Pieza('plaza_fuente');
  const R = o.radio;
  p.cilindro({ radio: R, alto: 0.55, lados: 8, color: o.color });
  p.cilindro({ radio: R - 0.22, alto: 0.04, lados: 8, en: [0, 0.54, 0], color: o.agua, emite: '#7bd0f0', fuerza: 0.35, sombra: false });
  p.cilindro({ radio: 0.35, radio2: 0.22, alto: 1.2, lados: 10, en: [0, 0.5, 0], color: o.color });
  p.torno({ perfil: [[0.0, 0], [0.9, 0.0], [1.0, 0.2], [0.8, 0.28], [0.0, 0.3]], lados: 14, en: [0, 1.65, 0], color: o.color });
  p.cilindro({ radio: 0.8, alto: 0.03, lados: 14, en: [0, 1.93, 0], color: o.agua, emite: '#7bd0f0', fuerza: 0.35, sombra: false });
  p.cilindro({ radio: 0.12, radio2: 0.07, alto: 0.7, lados: 8, en: [0, 1.9, 0], color: o.color });
  p.esfera({ radio: 0.2, lados: 8, en: [0, 2.7, 0], color: '#d9a441' });
  const ch = p.parte('chorro', { en: [0, 2.0, 0] });
  ch.cilindro({ radio: 0.05, radio2: 0.01, alto: 0.7, lados: 6, color: '#bfeaff', emite: '#bfeaff', fuerza: 0.5, sombra: false, tinta: false });
  return p.fin();
});
