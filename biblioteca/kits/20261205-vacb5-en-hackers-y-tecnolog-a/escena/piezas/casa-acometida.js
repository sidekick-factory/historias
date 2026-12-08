// Mástil de acometida: tubo vertical pegado a la fachada que recibe el cable (arriba) y baja hasta un conducto horizontal que
// va al medidor. Origen: pie del mástil, sobre la pared (z = 0 contra la pared). `hacia` = dx (negativo) hasta el medidor.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('casa_acometida', { mundo: 'comun', desc: 'Mástil de acometida con conducto al medidor (pegado a la pared en z=0, pie en y=0).', op: { alto: 4.7, yConducto: 1.25, hacia: -2.95, sobre: 0.24 } }, (o) => {
  const p = new Pieza('casa_acometida');
  const z = o.sobre, r = 0.045, col = '#9aa3b2';
  p.cilindro({ radio: r, alto: o.alto, en: [0, 0, z], lados: 8, color: col });
  // codo de arriba (cuello de ganso) donde se ata el cable
  p.cilindro({ radio: 0.07, alto: 0.12, en: [0, o.alto - 0.02, z], lados: 8, color: '#4a5262' });
  p.caja({ tam: [0.12, 0.05, 0.05], centro: true, en: [0, o.alto + 0.08, z], color: '#3fb8a8' });
  // abrazaderas a la pared
  for (const y of [0.6, 1.9, 3.1, 4.2]) p.caja({ tam: [0.07, 0.07, z + 0.02], centro: true, en: [0, y, z / 2 - 0.0], color: '#4a5262' });
  // conducto horizontal hasta el medidor
  p.cilindro({ radio: r, alto: Math.abs(o.hacia), centro: true, gira: [0, 0, 90], en: [o.hacia / 2, o.yConducto, z], lados: 8, color: col });
  p.caja({ tam: [0.14, 0.14, 0.14], centro: true, en: [0, o.yConducto, z], color: '#4a5262' });
  for (const x of [o.hacia * 0.25, o.hacia * 0.75]) p.caja({ tam: [0.07, 0.07, z + 0.02], centro: true, en: [x, o.yConducto, z / 2], color: '#4a5262' });
  return p.fin();
});
