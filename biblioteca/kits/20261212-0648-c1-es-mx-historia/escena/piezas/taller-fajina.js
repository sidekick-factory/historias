// taller_fajina — haz de ramas atado con dos ligaduras (fajina), 1,6 m a lo largo de X.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('taller_fajina', { mundo: 'comun', desc: 'Fajina: haz de ramas atado (1,6 m de largo, ~0,3 de grueso), a lo largo de X.', op: { largo: 1.6, color: '#8b6a3e', semilla: 1 } }, (o) => {
  const p = new Pieza('taller_fajina');
  const r = azar(o.semilla + 8), L = o.largo;
  const sitios = [[0, 0.14, 0], [0.11, 0.1, 0.09], [-0.11, 0.1, -0.08], [0.1, 0.2, -0.05], [-0.08, 0.22, 0.06], [0.02, 0.07, -0.13], [-0.02, 0.06, 0.14]];
  sitios.forEach(([y0, y, z], i) => {
    const l = L * r.entre(0.9, 1.05);
    p.cilindro({ radio: r.entre(0.03, 0.045), radio2: 0.012, alto: l, lados: 5, centro: true, en: [r.entre(-0.05, 0.05), y + 0.05, z], gira: [0, r.entre(-5, 5), 90 + r.entre(-2, 2)], color: tono(o.color, r.entre(0.8, 1.15)), plana: true });
  });
  for (const x of [-0.32, 0.32]) p.cilindro({ radio: 0.14, alto: 0.05, lados: 8, centro: true, en: [x * L / 1.6, 0.15, 0], gira: [0, 0, 90], color: '#4a3220' });
  return p.fin();
});
