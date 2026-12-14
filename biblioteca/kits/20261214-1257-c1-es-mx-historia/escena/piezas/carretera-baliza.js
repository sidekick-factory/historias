// carretera_baliza: poste de arcén blanco de 1,1 m con banda reflectante naranja (brilla un poco: la pega el faro).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('carretera_baliza', { mundo: 'comun', desc: 'Poste de arcén con reflectante.', op: { alto: 1.1, reflejo: '#ffb23a' } }, (o) => {
  const p = new Pieza('carretera_baliza');
  p.cilindro({ radio: 0.07, alto: o.alto, lados: 8, color: '#eef0ff' });
  p.cilindro({ radio: 0.075, alto: 0.2, en: [0, o.alto - 0.32, 0], lados: 8, emite: o.reflejo, fuerza: 1.6, tinta: false, sombra: false });
  p.esfera({ radio: 0.075, en: [0, o.alto, 0], lados: 8, color: '#eef0ff', funde: true });
  return p.fin();
});
