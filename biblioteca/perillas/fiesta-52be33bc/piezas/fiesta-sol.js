// Charcos de sol sobre el suelo de la sala de fiesta: lo que entra por las dos ventanas del fondo (x = ±3, z = −3.5). Translúcidos, a 2 cm.
// Opciones: color '#ffe6a0', opacidad 0.3.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fiesta_sol', { mundo: 'comun', desc: 'Dos charcos de sol en el suelo bajo las ventanas del fondo de la sala de fiesta.', op: { color: '#ffe6a0', opacidad: 0.3 } }, (o) => {
  const p = new Pieza('fiesta_sol');
  p.cristal({ suelo: true, tam: [1.4, 4.6], en: [2.2, 0.02, -1.4], gira: [0, -27, 0], color: o.color, opacidad: o.opacidad });
  p.cristal({ suelo: true, tam: [1.3, 2.4], en: [-3.55, 0.02, -2.3], gira: [0, -27, 0], color: o.color, opacidad: o.opacidad });
  return p.fin();
});
