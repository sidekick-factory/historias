// museo_banqueta — banco tapizado de museo, sin respaldo (1,6 m; asiento a 0,46 m). Se sientan mirando a ±Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('museo_banqueta', { mundo: 'comun', desc: 'Banqueta tapizada de museo sin respaldo, de `largo` m, asiento a 0,46.', op: { largo: 1.6, tapiz: '#1f7f78', madera: '#4a2a14' } }, (o) => {
  const p = new Pieza('museo_banqueta');
  const L = o.largo, W = 0.5;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.07, 0.36, 0.07], en: [sx * (L / 2 - 0.1), 0, sz * (W / 2 - 0.07)], color: o.madera });
  p.caja({ tam: [L, 0.07, W], en: [0, 0.36, 0], color: o.madera });
  p.caja({ tam: [L - 0.06, 0.1, W - 0.06], en: [0, 0.43, 0], color: o.tapiz });
  p.caja({ tam: [L - 0.14, 0.03, W - 0.14], en: [0, 0.53, 0], color: util.tono(o.tapiz, 1.15), funde: true });
  for (let i = -2; i <= 2; i++) p.esfera({ radio: 0.018, en: [i * (L / 5), 0.52, W / 2 - 0.045], color: '#e8c14a' });
  return p.fin();
});
