// Fluorescente de techo (1,2 m, dos tubos) colgado de dos varillas; el origen es el punto del techo. Emite blanco frío.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_fluor', { mundo: 'comun', desc: 'Pantalla de dos fluorescentes colgada del techo (origen = techo, cuelga 0,3 m); tubos que emiten.',
  op: { largo: 1.3, cuelga: 0.3 } }, (o) => {
  const p = new Pieza('tienda_fluor');
  const L = o.largo, c = o.cuelga;
  for (const s of [-1, 1]) p.cilindro({ radio: 0.008, alto: c, lados: 4, en: [s * L * 0.4, -c, 0], color: '#6b7385', tinta: false });
  p.caja({ tam: [L, 0.07, 0.3], en: [0, -c - 0.07, 0], color: '#cfd5e0' });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.028, alto: L * 0.94, lados: 8, gira: [0, 0, 90], centro: true, en: [0, -c - 0.1, s * 0.08], color: '#ffffff', emite: '#f4fbff', fuerza: 1.5, tinta: false });
  return p.fin();
});
