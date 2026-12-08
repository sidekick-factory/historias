// Mesa de jueces con la campana de boxeo (dorada, sobre peana) y un mazo. Mesa de 1,6 x 0,7 m; mira a +Z. partes.campana: se
// puede balancear (rotation.z) cuando suena.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('ring_campana', { mundo: 'comun', desc: 'Mesa de jueces con campana dorada de boxeo (partes.campana) y papeles.', op: { color: '#7a4a2a', tela: '#c1272d' } }, (o) => {
  const p = new Pieza('ring_campana');
  p.caja({ tam: [1.7, 0.06, 0.75], en: [0, 0.74, 0], color: o.color });
  p.caja({ tam: [1.74, 0.78, 0.04], en: [0, 0, 0.38], color: o.tela });
  for (const sx of [-0.78, 0.78]) for (const sz of [-0.32, 0.32]) p.caja({ tam: [0.07, 0.74, 0.07], en: [sx, 0, sz], color: '#4a3020' });
  p.caja({ tam: [0.3, 0.05, 0.3], en: [-0.4, 0.8, 0], color: '#3a2a22' });
  const c = p.parte('campana', { en: [-0.4, 0.86, 0] });
  c.torno({ perfil: [[0.0, 0.0], [0.16, 0.0], [0.15, 0.06], [0.1, 0.16], [0.05, 0.22], [0.0, 0.25]], lados: 14, color: '#f2bd2c' });
  c.esfera({ radio: 0.035, en: [0, 0.27, 0], color: '#c9962f' });
  p.caja({ tam: [0.32, 0.015, 0.22], en: [0.35, 0.8, 0.05], gira: 8, color: '#f6f3ea', tinta: false });
  p.caja({ tam: [0.3, 0.015, 0.2], en: [0.45, 0.815, -0.05], gira: -14, color: '#fff8dc', tinta: false });
  return p.fin();
});
