import { Pieza, registrar } from '../motor/src/motor.js';

// Pupitre de aula: silla con respaldo y tablero delante (el alumno mira a −Z, hacia la tarima). Se ve desde +Z.
registrar('aula_pupitre', { mundo: 'comun', desc: 'Pupitre de aula (silla + tablero de escritura) que mira a -Z.', op: { color: '#c98a3e', metal: '#2f3340', asiento: '#2e6fd0' } }, (o) => {
  const p = new Pieza('aula_pupitre');
  // patas traseras y respaldo
  for (const x of [-0.26, 0.26]) {
    p.caja({ tam: [0.04, 0.46, 0.04], en: [x, 0, 0.3], color: o.metal });
    p.caja({ tam: [0.04, 0.46, 0.04], en: [x, 0, -0.12], color: o.metal });
    p.caja({ tam: [0.04, 0.75, 0.04], en: [x, 0, -0.5], color: o.metal });   // patas del tablero
  }
  p.caja({ tam: [0.56, 0.05, 0.48], en: [0, 0.46, 0.09], color: o.asiento });
  p.caja({ tam: [0.54, 0.34, 0.04], en: [0, 0.62, 0.34], color: o.asiento });
  p.caja({ tam: [0.78, 0.05, 0.5], en: [0, 0.74, -0.5], color: o.color });
  p.caja({ tam: [0.6, 0.04, 0.3], en: [0, 0.3, -0.5], color: o.metal });   // rejilla portalibros
  return p.fin();
});
