// Neumáticos de taller: una pila de llantas tumbadas (o una de pie apoyada).
import { Pieza, registrar, util } from '../motor/src/motor.js';

function llanta(p, en, gira, R, H, o) {
  // goma con el canto redondeado (torno cerrado por dentro) + rin + hueco
  const ri = R * 0.55;
  p.torno({ perfil: [[ri, 0], [R * 0.9, 0], [R, H * 0.2], [R, H * 0.8], [R * 0.9, H], [ri, H], [ri, 0]], lados: 22, en, gira, color: o.color });
  // rin metálico y hueco
  const arriba = (k) => [en[0], en[1] + k, en[2]];
  if (!gira) {
    p.cilindro({ radio: ri, alto: H * 0.7, en: arriba(H * 0.15), color: o.rin, lados: 16 });
    p.cilindro({ radio: ri * 0.35, alto: 0.01, en: arriba(H * 0.85), color: '#1d1f28', lados: 12, funde: true });
  } else {
    p.cilindro({ radio: ri, alto: H * 0.7, centro: true, en: [en[0], en[1], en[2]], gira, color: o.rin, lados: 16 });
  }
}

registrar('mecanico_ruedas', {
  mundo: 'comun',
  desc: 'Pila de `n` llantas tumbadas (radio 0,34 m, 0,22 de alto cada una), un poco desordenadas con `semilla`. `de_pie: true` deja una sola llanta de pie, de cara a +Z.',
  op: { n: 4, radio: 0.34, alto: 0.22, color: '#2a2b33', rin: '#b8bfcc', de_pie: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('mecanico_ruedas');
  const r = util.azar(o.semilla);
  if (o.de_pie) {
    const c = [0, o.radio, 0];
    p.torno({ perfil: [[o.radio * 0.55, -o.alto / 2], [o.radio * 0.9, -o.alto / 2], [o.radio, -o.alto * 0.3], [o.radio, o.alto * 0.3], [o.radio * 0.9, o.alto / 2], [o.radio * 0.55, o.alto / 2], [o.radio * 0.55, -o.alto / 2]], lados: 22, en: c, gira: [90, 0, 0], color: o.color });
    p.cilindro({ radio: o.radio * 0.55, alto: o.alto * 0.7, centro: true, en: c, gira: [90, 0, 0], color: o.rin, lados: 16 });
    p.cilindro({ radio: o.radio * 0.2, alto: o.alto * 0.72, centro: true, en: c, gira: [90, 0, 0], color: '#5d6578', lados: 10, funde: true });
    return p.fin();
  }
  for (let i = 0; i < o.n; i++) {
    const dx = i ? r.entre(-0.05, 0.05) : 0, dz = i ? r.entre(-0.05, 0.05) : 0;
    llanta(p, [dx, i * o.alto + 0.003, dz], 0, o.radio, o.alto, o);
  }
  return p.fin();
});
