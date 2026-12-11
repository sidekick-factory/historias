// plaza_barca — barca de remos de canal (3,4 m de eslora, proa a +X, de costado desde +Z), con banco y remos. Se hunde un poco bajo y=0.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('plaza_barca', { mundo: 'comun', desc: 'Barca de remos de casco colorido (3,4 m, proa a +X) con tablón y remos; apoyada a ras de agua.', op: { color: '#2f7fb8', color2: '#f6f1df', madera: '#b87a45' } }, (o) => {
  const p = new Pieza('plaza_barca');
  const forma = [[-1.7, 0.55], [-1.45, 0.05], [1.2, 0.05], [1.75, 0.6], [1.5, 0.6], [1.1, 0.3], [-1.3, 0.3], [-1.5, 0.55]];
  p.extrusion({ forma: [[-1.7, 0.55], [-1.45, 0.0], [1.2, 0.0], [1.75, 0.6]], fondo: 1.1, color: o.color });
  p.caja({ tam: [3.3, 0.06, 1.14], en: [0.05, 0.5, 0], color: o.color2, centro: false });
  p.caja({ tam: [0.35, 0.05, 1.0], en: [0.2, 0.28, 0], color: o.madera });
  p.caja({ tam: [0.35, 0.05, 1.0], en: [-0.8, 0.28, 0], color: o.madera });
  for (const s of [-1, 1]) { p.cilindro({ radio: 0.02, alto: 1.5, lados: 6, en: [-0.3, 0.45, s * 0.7], gira: [0, 0, 70], color: o.madera }); }
  return p.fin();
});
