// Pieza compartida: barca de remos tiria (4 m; proa a +X; se ve de costado desde +Z).
// Flota en un mar a y = 0 (se hunde `calado`). El suelo de la barca, donde se ponen de pie los personajes, queda en y ≈ 0,15.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('barca', { mundo: 'medieval', desc: 'Barca de remos de madera (4 m, proa a +X) con dos remos y un banco; flota con el agua en y = 0; de pie dentro, y ≈ 0,15.', op: { largo: 4, manga: 1.5, color: '#b5793f', franja: '#8e3fb0', calado: 0.3 } }, (o) => {
  const p = new Pieza('barca');
  const L = o.largo, B = o.manga, y0 = -o.calado;
  const planta = (k, kb) => [[-L / 2 * k, -B / 2 * 0.7 * kb], [-L / 2 * 0.7 * k, -B / 2 * kb], [L / 2 * 0.35 * k, -B / 2 * kb], [L / 2 * k, 0], [L / 2 * 0.35 * k, B / 2 * kb], [-L / 2 * 0.7 * k, B / 2 * kb], [-L / 2 * k, B / 2 * 0.7 * kb]];
  const t = tex.tablones({ color: o.color, tablas: 3, vertical: false, metros: 0.9 });
  p.extrusion({ forma: planta(0.86, 0.72), fondo: 0.2, en: [0, y0, 0], gira: [-90, 0, 0], color: '#7a4d27' });
  p.extrusion({ forma: planta(1, 1), fondo: 0.55, en: [0, y0 + 0.2, 0], gira: [-90, 0, 0], textura: t });
  p.extrusion({ forma: planta(1.03, 1.05), fondo: 0.09, en: [0, y0 + 0.74, 0], gira: [-90, 0, 0], color: o.franja });
  p.caja({ tam: [0.3, 0.06, B * 0.9], en: [-0.3, y0 + 0.55, 0], color: '#7a4d27' });
  for (const s of [1, -1]) {
    p.cilindro({ radio: 0.05, alto: 3.0, centro: true, en: [-0.2, y0 + 0.55, s * (B / 2 + 0.4)], gira: [90 * s - 20 * s, 0, 25], lados: 6, color: '#d9b27a' });
    p.caja({ tam: [0.5, 0.05, 0.22], centro: true, en: [-0.85, y0 - 0.05, s * (B / 2 + 1.5)], gira: [0, 0, 25], color: '#d9b27a' });
  }
  return p.fin();
});
