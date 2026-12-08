// Puf redondo de tela con botón (0,42 m de alto): para el primer término del salón.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('salon_puf', { mundo: 'comun', desc: 'Puf redondo de tela (0,6 m de diámetro, 0,42 de alto) con ribete y botón.',
  op: { radio: 0.3, alto: 0.42, color: '#e8b02e', ribete: '#c0392b' } }, (o) => {
  const p = new Pieza('salon_puf');
  p.cilindro({ radio: o.radio * 0.94, radio2: o.radio, alto: o.alto - 0.06, lados: 20, textura: tex.tela({ color: o.color, metros: 0.4 }) });
  p.cilindro({ radio: o.radio + 0.01, alto: 0.04, en: [0, o.alto - 0.08, 0], lados: 20, color: o.ribete, funde: true });
  p.esfera({ radio: o.radio, achata: 0.18, en: [0, o.alto - 0.05, 0], color: o.color, funde: true });
  p.esfera({ radio: 0.035, en: [0, o.alto + 0.004, 0], color: o.ribete, tinta: false });
  return p.fin();
});
