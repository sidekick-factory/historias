// puerto_orilla — tierra firme de piedra con una losa de nieve y montones de nieve (altura de la nieve: 0,25 m sobre el agua).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('puerto_orilla', { mundo: 'comun', desc: 'Orilla de piedra nevada: `x0,x1,z0,z1`; el borde de piedra da al agua.', op: { x0: 6, x1: 30, z0: -12, z1: 8, semilla: 1 } }, (o) => {
  const p = new Pieza('puerto_orilla', { tinta: 'edificio' });
  const r = azar(o.semilla + 20);
  const W = o.x1 - o.x0, D = o.z1 - o.z0, cx = (o.x0 + o.x1) / 2, cz = (o.z0 + o.z1) / 2;
  p.caja({ tam: [W, 1.5, D], en: [cx, -1.25, cz], textura: tex.sillares({ color: '#8d93b8' }) });
  p.caja({ tam: [W - 0.3, 0.1, D - 0.3], en: [cx, 0.15, cz], color: '#f1f6ff', tinta: false });
  // piedras del borde sobresaliendo y montones de nieve
  for (let i = 0; i < Math.round(W * D / 14); i++) {
    const w = r.entre(0.8, 2.6), d = r.entre(0.6, 1.8);
    p.esfera({ radio: 1, media: true, achata: r.entre(0.18, 0.35), lados: 10, escala: [w, 1, d], en: [r.entre(o.x0 + w, o.x1 - w), 0.24, r.entre(o.z0 + d, o.z1 - d)], color: i % 2 ? '#f6f9ff' : '#e0e9fb', tinta: false });
  }
  return p.fin();
});
