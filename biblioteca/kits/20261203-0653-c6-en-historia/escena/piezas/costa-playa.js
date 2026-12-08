// Costa: la tierra firme frente a Tiro. Arena en y = 0; el mar (pieza `mar`) va a y = AGUA, por debajo.
// Tierra principal z > -3; una península con la ciudad vieja a la izquierda (x < -4,2, hasta z = -12) y otra más corta a la derecha.
// La entrada del mar (x −4,2..6) es por donde arranca la calzada. Orilla irregular con lóbulos de arena.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

export const AGUA = -0.14;

registrar('costa_playa', { mundo: 'medieval', desc: 'Tierra firme de la costa de Tiro: arena con hierba al fondo, orilla irregular, peñascos en el agua.', op: { arena: '#e6c077', hierba: '#7db63c' } }, (o) => {
  const p = new Pieza('costa_playa', { tinta: 'suelo' });
  const r = azar(7);
  const arena = tex.tierra({ color: o.arena, metros: 3 });
  // tierra principal, península izquierda y derecha
  p.caja({ tam: [400, 1, 60], en: [0, -1, 27], textura: arena, tinta: false });
  p.caja({ tam: [150, 1, 9.5], en: [-79.2, -1, -7.5], textura: arena, tinta: false });
  p.caja({ tam: [150, 1, 4], en: [81, -1, -5], textura: arena, tinta: false });
  // franja de arena mojada (más oscura) pegada a la orilla
  const mojada = tex.tierra({ color: tono(o.arena, 0.8), metros: 3 });
  p.plano({ suelo: true, tam: [150, 1.1], en: [-79.2, 0.012, -11.45], textura: mojada, sombra: false, tinta: false });
  p.plano({ suelo: true, tam: [150, 0.9], en: [81, 0.012, -8.45], textura: mojada, sombra: false, tinta: false });
  p.plano({ suelo: true, tam: [10.2, 0.9], en: [0.9, 0.012, -3.45], textura: mojada, sombra: false, tinta: false });
  // hierba al fondo de la playa
  p.plano({ suelo: true, tam: [400, 40], en: [0, 0.01, 40], textura: tex.hierba({ color: o.hierba }), sombra: false, tinta: false });
  // lóbulos de arena que mordisquean la orilla (discos bajos y un poco por encima del agua)
  const lobo = (x, z, rx, rz) => p.esfera({ radio: 1, lados: 14, en: [x, -0.04, z], escala: [rx, 0.07, rz], color: tono(o.arena, r.entre(0.93, 1.04)), tinta: false, sombra: false });
  for (let x = -60; x < -5; x += r.entre(4, 7)) lobo(x, -11.4 + r.entre(-0.4, 0.9), r.entre(2.2, 4.5), r.entre(1.0, 2.1));
  for (let x = 6; x < 70; x += r.entre(4, 8)) lobo(x, -8.0 + r.entre(-0.4, 0.8), r.entre(2.2, 4), r.entre(0.9, 1.8));
  lobo(-4.6, -3.3, 2.0, 1.1); lobo(6.6, -3.2, 2.2, 1.1); lobo(-5.6, -4.6, 1.6, 1.9);
  // peñascos y guijarros en el agua y la orilla
  for (const [x, z, t, s] of [[-9, -13.5, 1.8, 3], [-18, -12.8, 1.2, 5], [9.5, -9.4, 1.6, 6], [14, -10.5, 2.4, 8], [-3.3, -6.8, 1.0, 9], [4.9, -6.2, 0.9, 10], [24, -9.5, 1.3, 11], [-32, -13.6, 2.0, 12]]) {
    p.esfera({ radio: t * 0.5, lados: 7, plana: true, en: [x, -0.1 + t * 0.12, z], escala: [1.2, 0.7, 1], gira: [0, r() * 360, 0], color: tono('#b9a58a', r.entre(0.9, 1.1)) });
  }
  return p.fin();
});

// Rampa de tierra y adoquines que une la arena con la corona de la calzada (0,5 m): `en` = el principio de la calzada.
registrar('costa_rampa', { mundo: 'medieval', desc: 'Rampa corta de acceso a la calzada (1,6 m de largo hacia +Z, sube a 0,5 m).', op: { ancho: 3.8, color: '#d6c29a' } }, (o) => {
  const p = new Pieza('costa_rampa', { tinta: 'objeto' });
  p.caja({ tam: [o.ancho, 0.14, 1.75], centro: true, en: [0, 0.22, 0.78], gira: [18, 0, 0], textura: tex.adoquin({ color: o.color, metros: 1.4 }) });
  // cuña de tierra bajo la rampa, para que no quede hueca
  p.caja({ tam: [o.ancho - 0.2, 0.3, 1.2], en: [0, -0.05, 0.1], textura: tex.tierra({ color: '#cdb68f', metros: 2 }), tinta: false });
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.esfera({ radio: 0.34, lados: 7, plana: true, en: [s * (o.ancho / 2 + 0.15), 0.1, 0.1 + i * 0.8], escala: [1.2, 0.7, 1], gira: [0, i * 70, 0], color: '#a8a49a' });
  return p.fin();
});
