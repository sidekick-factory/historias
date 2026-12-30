// Pieza del plató secreta: nervios de bóveda (vigas de piedra cruzadas) bajo el techo. `en` = el centro, a la altura del techo;
// las vigas cuelgan hacia abajo desde ahí. Con ménsulas y dos aros dorados.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('secreta_nervios', {
  mundo: 'comun',
  desc: 'Nervios de bóveda: vigas de piedra transversales y diagonales con remates dorados, colgadas del techo.',
  op: { ancho: 10, fondo: 9, piedra: '#5b4a92', oro: '#e0a02c', n: 5 },
}, (o) => {
  const p = new Pieza('secreta_nervios', { tinta: 'edificio' });
  const tx = tex.sillares({ color: o.piedra });
  const A = 0.42; // canto de la viga
  for (let i = 0; i < o.n; i++) {
    const z = -o.fondo / 2 + ((i + 0.5) / o.n) * o.fondo;
    p.caja({ tam: [o.ancho - 0.1, A, 0.4], en: [0, -A, z], textura: tx, sombra: false });
    p.caja({ tam: [0.24, 0.12, 0.44], en: [0, -A - 0.12, z], color: o.oro, emite: '#c07a18', fuerza: 0.25, sombra: false });
  }
  p.caja({ tam: [0.4, A, o.fondo - 0.1], en: [0, -A, 0], textura: tx, sombra: false });
  for (const x of [-o.ancho / 4, o.ancho / 4]) p.caja({ tam: [0.3, A * 0.8, o.fondo - 0.1], en: [x, -A * 0.8, 0], textura: tx, sombra: false });
  return p.fin();
});
