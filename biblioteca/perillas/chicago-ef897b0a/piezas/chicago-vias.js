// Vías del tranvía embutidas en la calzada: dos carriles de acero a lo largo de X con su franja de adoquín.
// Pegadas al suelo (por encima de `carretera`); sin tinta alrededor.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('chicago_vias', { mundo: 'comun', desc: 'Vías de tranvía en la calzada (a lo largo de X): dos carriles sobre una franja de adoquín de 2 m.', op: { largo: 60, ancho: 1.44, color: '#c9ccd6', adoquin: '#6a6d80' } }, (o) => {
  const p = new Pieza('chicago_vias', { tinta: 'suelo' });
  p.plano({ suelo: true, tam: [o.largo, o.ancho + 0.6], en: [0, 0.028, 0], textura: tex.adoquin({ color: o.adoquin, junta: '#34364a', metros: 1.2 }), sombra: false, tinta: false });
  for (const s of [-1, 1]) p.plano({ suelo: true, tam: [o.largo, 0.08], en: [0, 0.034, s * o.ancho / 2], color: o.color, sombra: false, tinta: false, funde: true });
  return p.fin();
});
