// Piñata de estrella de siete picos colgada de una cuerda. `en` = el punto del techo; la estrella cuelga `cuelga` m. Se mece sola.
// Opciones: cuelga 1.1, tam 1 (radio de la estrella ~0,3), colores.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fiesta_pinata', { mundo: 'comun', desc: 'Piñata de estrella de siete picos de colores colgada del techo con su cuerda; se mece sola.',
  op: { cuelga: 1.1, tam: 1, colores: ['#ff2e7e', '#ffd23f', '#00b8a9', '#4d7cff', '#ff7a1a', '#7b2ff7', '#7ed957'] } }, (o) => {
  const p = new Pieza('fiesta_pinata'), k = o.tam, cy = -o.cuelga;
  p.esfera({ radio: 0.17 * k, lados: 12, en: [0, cy, 0], color: '#ffd23f' });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 360;
    p.cilindro({ radio: 0.105 * k, radio2: 0.0, alto: 0.34 * k, lados: 8, en: [0, cy, 0], gira: [0, 0, a], color: o.colores[i % o.colores.length] });
  }
  p.esfera({ radio: 0.075 * k, lados: 8, en: [0, cy, 0.17 * k], color: '#ffffff' });
  p.tubo({ puntos: [[0, 0, 0], [0, cy * 0.5, 0], [0, cy + 0.34 * k, 0]], radio: 0.012, lados: 4, color: '#c9a35a', tinta: false, sombra: false });
  p.anima((t, g) => { g.rotation.z = 0.06 * Math.sin(t * 1.3 + g.position.x); });
  return p.fin();
});
