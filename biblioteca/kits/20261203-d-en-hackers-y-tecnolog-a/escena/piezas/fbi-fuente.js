// Plató fbi · fuente de agua de oficina con su garrafa azul y los vasitos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fbi_fuente', {
  mundo: 'comun',
  desc: 'Plató fbi: fuente de agua de oficina (1,4 m con la garrafa). Grifos a +Z.',
  op: { color: '#e9ebf0', agua: '#6cc3ff' },
}, (o) => {
  const p = new Pieza('fbi_fuente');
  p.caja({ tam: [0.34, 0.95, 0.34], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.26, 0.2, 0.02], en: [0, 0.55, 0.17], color: '#c9ced8', funde: true });
  p.caja({ tam: [0.36, 0.03, 0.36], en: [0, 0.95, 0], color: '#c9ced8' });
  p.caja({ tam: [0.04, 0.05, 0.05], en: [-0.07, 0.8, 0.19], color: '#3d7fd9' });
  p.caja({ tam: [0.04, 0.05, 0.05], en: [0.07, 0.8, 0.19], color: '#d62839' });
  p.caja({ tam: [0.2, 0.02, 0.1], en: [0, 0.6, 0.2], color: '#9aa3b2' });
  p.torno({ perfil: [[0.05, 0.98], [0.06, 1.04], [0.17, 1.1], [0.17, 1.38], [0.14, 1.44], [0.02, 1.45]], lados: 18, color: o.agua, emite: '#3aa0ff', fuerza: 0.25 });
  p.cilindro({ radio: 0.04, alto: 0.25, lados: 10, en: [0.24, 0.55, 0], color: '#f6f3ea' });
  return p.fin();
});
