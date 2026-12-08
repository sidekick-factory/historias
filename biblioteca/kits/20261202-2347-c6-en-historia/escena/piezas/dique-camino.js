// Plató «dique» · el camino de piedras echado en el mar.
// Origen: el centro del borde de la PUNTA, a la altura de la superficie (y = 0). El camino se alarga hacia +Z (`largo`).
// La superficie queda en y = 0; los costados bajan `hondo` metros (el mar va en y = −1) y los bordes son rocas sueltas.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { azar, tono } = util;

/** Una roca facetada metida en la pieza (una parte con su tinta), centro en (x, y, z). */
export function rocaEn(p, r, x, y, z, s, color) {
  p.esfera({ radio: s * 0.5, lados: 7, plana: true, en: [x, y, z], escala: [r.entre(1, 1.35), r.entre(0.55, 0.8), r.entre(0.85, 1.15)], gira: [r.entre(-15, 15), r() * 360, r.entre(-15, 15)], color: tono(color, r.entre(0.86, 1.1)) });
}

registrar('dique_camino', {
  mundo: 'medieval',
  desc: 'Camino de piedras metido en el mar (14 m de ancho): superficie en y = 0, costados de roca hasta −hondo y bordes de rocas sueltas. Origen = centro del borde de la punta; se alarga hacia +Z. `punta: false` lo deja sin remate (tramo de atrás).',
  op: { largo: 20, ancho: 14, hondo: 2.2, punta: true, color: '#b8a27a', suelo: '#cdb689', semilla: 3 },
}, (o) => {
  const W = o.ancho, L = o.largo, r = azar(o.semilla);
  // la superficie: terreno (sin tinta contra otro suelo)
  const s = new Pieza('dique_superficie', { tinta: 'suelo' });
  s.plano({ suelo: true, tam: [W + 0.6, L], en: [0, 0, L / 2], textura: tex.tierra({ color: o.suelo, piedras: 140, metros: 4, semilla: o.semilla }), sombra: false });
  // el cuerpo de piedra (los costados, que se ven sobre el agua)
  const p = new Pieza('dique_camino', { tinta: 'edificio' });
  p.caja({ tam: [W, o.hondo, L], en: [0, -o.hondo - 0.005, L / 2], textura: tex.roca({ color: o.color, metros: 2.2, semilla: o.semilla }) });
  p.pon(s.fin());
  // bordes: dos filas de rocas a cada lado (la de arriba asoma sobre el camino, la de abajo en el agua)
  const piedra = o.color;
  for (const lado of [-1, 1]) {
    for (let z = 0.5; z < L; z += r.entre(0.9, 1.3)) {
      const t = r.entre(1.0, 1.6);
      rocaEn(p, r, lado * (W / 2 + r.entre(-0.1, 0.25)), r.entre(-0.35, -0.15), z, t, piedra);
      if (r() < 0.8) rocaEn(p, r, lado * (W / 2 + r.entre(0.9, 1.5)), r.entre(-1.15, -0.85), z + r.entre(-0.4, 0.4), r.entre(1.1, 1.8), tono(piedra, 0.92));
    }
  }
  if (o.punta) {
    // la punta: rocas recién echadas, desordenadas, que caen al agua
    for (let x = -W / 2; x <= W / 2 + 0.01; x += r.entre(0.8, 1.2)) {
      rocaEn(p, r, x, r.entre(-0.35, -0.1), r.entre(-0.2, 0.25), r.entre(1.0, 1.5), piedra);
      rocaEn(p, r, x + r.entre(-0.3, 0.3), r.entre(-1.1, -0.8), r.entre(-1.3, -0.9), r.entre(1.1, 1.7), tono(piedra, 0.9));
    }
    for (const lado of [-1, 1]) rocaEn(p, r, lado * (W / 2 + 0.6), -0.5, -0.4, 1.8, piedra);
  }
  return p.fin();
});
