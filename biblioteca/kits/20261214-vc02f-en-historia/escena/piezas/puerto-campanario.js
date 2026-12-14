// puerto_campanario — campanario de iglesia de ladrillo con aguja nevada (como el de Boston, siglo XVIII).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('puerto_campanario', { mundo: 'comun', desc: 'Campanario de ladrillo y madera blanca con aguja nevada (`alto` ~ 20 m).', op: { alto: 12, color: '#b8452f' } }, (o) => {
  const p = new Pieza('puerto_campanario', { tinta: 'edificio' });
  const A = o.alto, B = 3.2;
  p.caja({ tam: [B, A, B], textura: tex.ladrillo({ color: o.color }) });
  p.caja({ tam: [B + 0.3, 0.3, B + 0.3], en: [0, A * 0.5, 0], color: '#f1ece0' });
  p.caja({ tam: [2.4, 2.6, 2.4], en: [0, A, 0], color: '#f4efe4' });
  for (const [dx, dz] of [[1.21, 0], [-1.21, 0], [0, 1.21], [0, -1.21]]) p.caja({ tam: [dz ? 0.9 : 0.05, 1.4, dz ? 0.05 : 0.9], en: [dx, A + 0.6, dz], color: '#3a3f6a' });
  p.caja({ tam: [2.9, 0.25, 2.9], en: [0, A + 2.6, 0], color: '#e6edff', tinta: false });
  p.cilindro({ radio: 1.55, radio2: 0.05, alto: 6, lados: 4, en: [0, A + 2.8, 0], gira: [0, 45, 0], color: '#dfe8ff' });
  p.caja({ tam: [0.9, 1.5, 0.12], en: [0, 0, B / 2 - 0.02], color: '#3d2a1f' });
  for (const y of [A * 0.3, A * 0.7]) p.caja({ tam: [0.5, 1.0, 0.1], en: [0, y, B / 2 + 0.01], color: '#2f3560' });
  return p.fin();
});
