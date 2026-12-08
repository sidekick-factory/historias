// Banco de press con su soporte y una barra descansando en los ganchos.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './gimnasio-barra.js';

registrar('gimnasio_banco', {
  mundo: 'comun',
  desc: 'Banco de press (respaldo de 1,15 m a lo largo de Z, a 0,45 m) con soporte de dos postes en −Z y barra con discos negros en los ganchos (a 1,2 m). `barra: false` la quita.',
  op: { color: '#2b2e38', tapiz: '#1f9a8a', barra: true },
}, (o) => {
  const p = new Pieza('gimnasio_banco');
  p.caja({ tam: [0.32, 0.1, 1.15], en: [0, 0.4, 0.15], color: o.tapiz });
  p.caja({ tam: [0.1, 0.06, 1.0], en: [0, 0.34, 0.15], color: o.color, funde: true });
  for (const z of [-0.3, 0.6]) {
    p.caja({ tam: [0.08, 0.34, 0.08], en: [0, 0, z], color: o.color });
    p.caja({ tam: [0.5, 0.05, 0.08], en: [0, 0, z], color: o.color });
  }
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.08, 1.5, 0.08], en: [s * 0.45, 0, -0.62], color: o.color });
    p.caja({ tam: [0.1, 0.05, 0.75], en: [s * 0.45, 0, -0.55], color: o.color });
    p.caja({ tam: [0.08, 0.1, 0.12], en: [s * 0.45, 1.1, -0.52], color: '#f2c230' });
  }
  p.caja({ tam: [0.98, 0.08, 0.08], en: [0, 1.5, -0.62], color: o.color });
  if (o.barra) p.pon(hacer('gimnasio_barra', { discos: 2, radio: 0.2, color: '#30333d', color2: '#30333d' }), { en: [0, 1.25, -0.5] });
  return p.fin();
});
