// Acto 4 — el mecanismo (P16–P20, p126–p161): el póker (fingir nervios con cuatro ases), el ejército en pie en el valle
// y la cima casi vacía. Platós: poker, valle, colina.
import { rampa, suave } from '../ayudas.js';
import { perfilColina } from '../piezas/colina-monte.js';

// altura real de la colina en (x, z) (la misma fórmula que el plató colina)
const hh = (x, z) => { const u = Math.hypot(x / 16, (z + 12) / 12); return u >= 1 ? 0 : perfilColina(u, 5); };
const sobre = (x, z, dy = 0) => [x, +(hh(x, z) + dy).toFixed(2), z];

export default [
  // ───────── P16 · p126–p132 · «¿Viste alguna vez a alguien fingir nervios en el póker,»
  {
    plato: 'poker', de: 'p126', transicion: 'destello',
    camara: [{ a: [-0.5, 1.25, 0.4], alto: 2.3, apunta: 0, lado: -12, focal: 40, empuje: 0.06 }],
    actores: {
      tahur: { en: 'tahur', mira: 'der', pose: 'sostener', expresion: 'nervioso',
        acciones: [{ t: 'p126', tiembla: true, dur: 1.8 }, { t: 'p132', expresion: 'miedo' }] },
      rival: { en: 'rival', mira: 'izq', pose: 'cruzados', expresion: 'codicia' },
    },
    efectos: [{ tipo: 'sudor', sobre: 'tahur', t: 'p131', hasta: 'p133' }],
  },

  // ───────── P17 · p133–p139 · «en el póker, con la mejor mano?»
  {
    plato: 'poker', de: 'p133',
    camara: [
      { a: [-0.18, 1.27, 0.5], alto: 1.1, apunta: 0, lado: -6, focal: 40, empuje: 0.1 },
      { t: 'p138', a: 'tahur', plano: 'primer', lado: -6, focal: 40, apunta: 0.8, dur: 0.35, empuje: 0.08 },
    ],
    actores: {
      tahur: { en: 'tahur', mira: 'der', pose: 'sostener', expresion: 'miedo',
        acciones: [{ t: 'p139', expresion: 'guino' }] },
      rival: { en: 'rival', mira: 'izq', pose: 'cruzados', expresion: 'codicia' },
    },
    efectos: [
      { tipo: 'brillos', en: [-0.34, 1.05, 0.4], t: 'p137', dur: 0.7, escala: 1.2 },
      { tipo: 'sudor', sobre: 'tahur', t: 'p138', hasta: 'p140' },
    ],
    alFotograma(_, { t, piezas }) {
      // el tahúr levanta el abanico hacia cámara para enseñar los cuatro ases
      const k = suave(t, 'p133', 'p135');
      const c = piezas.cartas;
      if (c) { c.position.y += 0.3 * k; c.position.z += 0.2 * k; c.position.x += 0.14 * k; }
    },
  },

  // ───────── P18 · p140–p149 · «El rival apuesta todo, porque ve lo que quiere ver.»
  {
    plato: 'poker', de: 'p140',
    camara: [
      { a: [0.03, 0.95, 0.2], alto: 3.3, apunta: 0, lado: 6, altura: 6, focal: 40, empuje: 0.05 },
      { t: 'p145', a: 'rival', plano: 'primer', lado: 10, apunta: 0.75, focal: 40, dur: 0.3, empuje: 0.07 },
    ],
    actores: {
      rival: { en: [0.55, 0, -0.1], mira: 'izq', pose: 'cruzados', expresion: 'codicia',
        acciones: [{ t: 'p142', pose: 'empujar', bote: true }] },
      tahur: { en: [-0.5, 0, 0.55], mira: 'der', pose: 'sostener', expresion: 'miedo',
        acciones: [{ t: 'p147', expresion: 'pillo' }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'rival', ancla: 'manoIzq', t: 'p142', n: 14 },
      { tipo: 'brillos', sobre: 'rival', t: 'p148', dur: 0.7 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p142', 'p144');
      const f = piezas.fichas;
      if (f) { f.position.x -= 0.62 * k; f.scale.setScalar(1 + 0.5 * k); }
    },
  },

  // ───────── P19 · p150–p155 · «Napoleón lo hizo con un ejército.»
  {
    plato: 'valle', de: 'p150', transicion: 'barrido', multitudes: ['ejercito'],
    camara: [
      { a: 'napoleon', alto: 2.7, lado: -6, apunta: 0.5, focal: 40, empuje: 0.04 },
      { t: 'p153', pos: [0.5, 1.5, 6.4], mira: [0, 1.3, -8], focal: 28, dur: 0.5, empuje: 0.03 },
    ],
    actores: {
      napoleon: { en: [0, 0, 1.2], mira: 'der', pose: 'arriba', expresion: 'guino',
        acciones: [{ t: 'p153', expresion: 'risa' }] },
    },
    efectos: [{ tipo: 'destello', en: [0, 1.4, -4], t: 'p155', dur: 0.4, escala: 2 }],
    alFotograma(_, { t, piezas }) {
      // la bruma baja se abre cuando aparece el ejército
      if (piezas.bruma) piezas.bruma.visible = t < 0 || rampa(t, 'p150', 'p152') < 0.5;
    },
  },

  // ───────── P20 · p156–p161 · «Cuando arriba casi no queda nadie,»
  {
    plato: 'colina', de: 'p156', transicion: 'fundido', luz: 'amanecer', multitudes: [],
    camara: [{ pos: [1.6, hh(1.6, -7.5) + 0.9, -7.5], mira: [0.4, 5.5, -12.5], focal: 38, empuje: 0.03 }],
    actores: {
      general1: { en: [0.2, 5, -12.3], mira: 'der', pose: 'abajo', expresion: 'aburrido',
        acciones: [{ t: 'p158', gira: true, espaldas: true }, { t: 'p158', anda: [1.4, hh(1.4, -17), -17], dur: 3.0 }] },
    },
    efectos: [{ tipo: 'polvo', en: [1.2, 4.9, -11], t: 'p160', dur: 0.8, escala: 0.6 }],
    alFotograma(_, { piezas }) {
      if (piezas.lazo) piezas.lazo.visible = false;
    },
  },
];
