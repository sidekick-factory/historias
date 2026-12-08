// Plató «dique» · el ensanche: dos franjas de rocas recién echadas a los dos lados del camino (partes.izq y partes.der).
// Se pone con `en` en el mismo sitio que el camino (centro del borde de la punta, a la altura de su superficie): cada
// franja va de |x| = ancho/2 − 0,4 a ancho/2 + franja, con su superficie un poco por debajo de la del camino (−0,08).
// Para que «crezcan» desde el agua: partes.izq.position.y de −(hondo) a 0 (y lo mismo con der).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
import { rocaEn } from './dique-camino.js';

const { azar, tono } = util;

registrar('dique_ensanche', {
  mundo: 'medieval',
  desc: 'Ensanche del dique: dos franjas de rocas (partes.izq y partes.der) pegadas a los costados de un camino de `ancho` m, de `largo` m hacia +Z, con la superficie 8 cm bajo la del camino. Origen como dique_camino.',
  op: { largo: 34, ancho: 14, franja: 4.2, hondo: 2.2, color: '#a8926a', suelo: '#c2a878', semilla: 11 },
}, (o) => {
  const p = new Pieza('dique_ensanche', { tinta: 'edificio' });
  const W = o.ancho, L = o.largo, F = o.franja;
  for (const [nombre, lado] of [['izq', -1], ['der', 1]]) {
    const r = azar(o.semilla + (lado > 0 ? 5 : 0));
    const q = p.parte(nombre, { en: [0, 0, 0] });
    const x0 = W / 2 - 0.4, xc = lado * (x0 + (F + 0.4) / 2);
    q.caja({ tam: [F + 0.4, o.hondo, L], en: [xc, -o.hondo - 0.08, L / 2 + 0.4], textura: tex.roca({ color: o.color, metros: 2, semilla: o.semilla }) });
    q.plano({ suelo: true, tam: [F + 0.4, L], en: [xc, -0.075, L / 2 + 0.4], textura: tex.tierra({ color: o.suelo, piedras: 200, metros: 3, semilla: o.semilla + 1 }), sombra: false, funde: true });
    // borde exterior y la cabeza, de rocas sueltas
    for (let z = 0.6; z < L + 0.4; z += r.entre(0.9, 1.3)) {
      rocaEn(q, r, lado * (W / 2 + F + r.entre(-0.1, 0.2)), r.entre(-0.4, -0.2), z, r.entre(1.0, 1.6), o.color);
      if (r() < 0.75) rocaEn(q, r, lado * (W / 2 + F + r.entre(0.9, 1.4)), r.entre(-1.15, -0.9), z + r.entre(-0.4, 0.4), r.entre(1.1, 1.7), tono(o.color, 0.9));
    }
    for (let x = x0; x < W / 2 + F; x += r.entre(0.8, 1.1)) rocaEn(q, r, lado * x, r.entre(-0.4, -0.2), r.entre(0.2, 0.6), r.entre(1.0, 1.5), o.color);
    // piedras sueltas encima, recién volcadas
    for (let i = 0; i < 9; i++) rocaEn(q, r, lado * (x0 + r.entre(0.8, F - 0.5)), -0.08, r.entre(2, L - 2), r.entre(0.45, 0.85), tono(o.color, 1.05));
  }
  return p.fin();
});
