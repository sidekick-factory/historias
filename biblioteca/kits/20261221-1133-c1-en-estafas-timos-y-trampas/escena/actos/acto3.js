// acto3 — planos 11–15 (p86–p124): el coste se dispara, el libro secreto, el periódico y la pregunta (obra → redacción → obra).
import { rampa, suave, entre, lleva, T } from '../ayudas.js';

// una hoja de periódico que sale de la prensa y cae sobre la pila (la crea la primera vez que hace falta; vuelve oculta a su reposo)
const HOJAS = [
  { t: 'p101', y: 0.03, gira: 6 }, { t: 'p102+0.1', y: 0.06, gira: -9 }, { t: 'p103', y: 0.09, gira: 12 },
  { t: 'p104+0.2', y: 0.12, gira: -5 }, { t: 'p105+0.2', y: 0.15, gira: 8 }, { t: 'p106+0.1', y: 0.18, gira: -12 },
];
const PILA = [-0.55, 0, -0.35];       // dónde se amontonan
const SALIDA = [-1.95, 1.0, -1.15];   // la platina de la prensa
function hojas(t, plato, piezas) {
  HOJAS.forEach((h, i) => {
    const id = `hoja_acto3_${i}`;
    if (!piezas[id]) plato.reposo(plato.pon(['periodico', { id, tumbado: true, semilla: i + 1, titular: 'SECRET|BOOKS', sub: 'The city sees the numbers' }]), { visible: false });
    const g = piezas[id];
    const k = rampa(t, h.t, T(h.t) + 0.45);
    if (t < T(h.t)) { g.visible = false; return; }
    const e = k * k * (3 - 2 * k);
    const pos = [SALIDA[0] + (PILA[0] - SALIDA[0]) * e, SALIDA[1] + (PILA[1] + h.y - SALIDA[1]) * e + Math.sin(e * Math.PI) * 0.55, SALIDA[2] + (PILA[2] - SALIDA[2]) * e];
    g.visible = true; g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(0, (h.gira * Math.PI) / 180 + (1 - e) * 1.2, 0); g.scale.setScalar(0.5);
  });
}

export default [
  // 11 · «It ended up costing about twelve million dollars»: la pila se come el juzgado
  {
    plato: 'obra', de: 'p86', luz: 'atardecer', multitudes: [], transicion: 'fundido',
    camara: [
      { pos: [2.4, 1.6, 9.0], mira: [3.2, 3.2, -3.5], focal: 28, empuje: 0.03 },
      { t: 'p88', pos: [2.8, 0.7, 8.4], mira: [3.2, 5.2, -4.5], focal: 26, empuje: 0.03, dur: 1.2, mov: 'suave' },
    ],
    actores: {
      oficinista: { en: [1.0, 0, 2.2], mira: 'der', pose: 'jarras', expresion: 'neutro',
        acciones: [{ t: 'p89', pose: 'taparse', expresion: 'miedo' }, { t: 'p91', tiembla: true, dur: 1.5 }] },
      jefe: { en: [4.2, 0, 2.4], mira: 'izq', pose: 'jarras', expresion: 'contento',
        acciones: [{ t: 'p91', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'oficinista', t: 'p89', hasta: 'p93' },
      { tipo: 'monedas', en: [3.4, 3.0, -1.0], t: 'p91', n: 14 },
      { tipo: 'onda', en: [3.4, 0.05, -1.0], t: 'p91', color: '#ffd35a' },
    ],
    alFotograma(tl, { t, piezas }) {
      const k = suave(t, 'p86', 'p92');
      const g = piezas.pila_gigante;
      if (g) {
        g.scale.setScalar(2 + k * 4.4);
        g.position.set(6.3 - k * 3.2, 0, -3.6 - k * 1.2);
      }
      const c = piezas.total;
      if (c) {
        const p = rampa(t, 'p91', 'p91+0.35');
        const s = p < 1 ? p * 1.25 : 1.25 - 0.25 * rampa(t, 'p91+0.35', 'p91+0.6');
        c.scale.setScalar(Math.max(0.001, s));
        c.position.set(3.4, 0, -1.0);
      }
    },
  },

  // 12 · «Then somebody slipped his secret books»: el oficinista, a hurtadillas, entra en la redacción y desliza el libro
  {
    plato: 'redaccion', de: 'p94', luz: 'noche', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [0.9, 1.5, 4.6], mira: [0.6, 1.1, 0.8], focal: 22, empuje: 0.03 },
    ],
    actores: {
      editor: { en: [-0.5, 0, 0.4], mira: 'der', pose: 'jarras', expresion: 'neutro', objeto: null,
        acciones: [{ t: 'p98', miraA: 'oficinista', expresion: 'sorpresa' }, { t: 'p99+0.1', pose: 'sostener', objeto: 'libro' }] },
      oficinista: { en: [3.4, 0, 1.8], mira: 'izq', pose: 'sostener', objeto: 'libro', expresion: 'nervioso',
        acciones: [
          { t: 'p94', anda: [1.1, 0, 1.2], dur: 1.6 },
          { t: 'p98+0.1', pose: 'ofrecer', expresion: 'miedo' },
          { t: 'p99+0.1', objeto: null, expresion: 'nervioso' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'oficinista', t: 'p96', hasta: 'p100' },
      { tipo: 'exclamacion', sobre: 'editor', t: 'p99+0.1' },
    ],
  },

  // 13 · «to a newspaper, and the city saw the numbers»: la prensa escupe periódicos y el titular SECRET BOOKS
  {
    plato: 'redaccion', de: 'p101', luz: 'noche',
    camara: [
      { pos: [-0.2, 1.5, 3.2], mira: [-1.4, 1.0, -1.0], focal: 26, empuje: 0.03 },
      { t: 'p106', a: 'diario', alto: 2.8, apunta: 0.55, focal: 35, empuje: 0.04, mov: 'rafaga' },
    ],
    actores: {
      editor: { en: [-0.1, 0, 0.1], mira: 'izq', pose: 'arriba', expresion: 'sorpresa',
        acciones: [{ t: 'p105', pose: 'celebrar', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'destello', en: [1.5, 1.2, 0.3], t: 'p106', escala: 1.4 },
      { tipo: 'brillos', en: 'diario', t: 'p106+0.1', dur: 1.5 },
    ],
    alFotograma(tl, { t, plato, piezas }) { hojas(t, plato, piezas); },
  },

  // 14 · «But wait. How did a gang bill a city»: noche, farola, los tres y el editor ante las 40 sillas
  {
    plato: 'obra', de: 'p109', luz: 'noche', multitudes: [], transicion: 'fundido',
    camara: [
      { pos: [-0.2, 2.5, 6.4], mira: [-0.2, 0.9, 0.0], focal: 28, balanceo: -4, empuje: 0.03 },
    ],
    actores: {
      jefe: { en: [-2.1, 0, 1.0], mira: 'der', pose: 'cruzados', expresion: 'pillo', cara: [0.8, 0.1] },
      oficinista: { en: [-0.7, 0, 1.1], mira: 'der', pose: 'cruzados', expresion: 'pillo', cara: [0.8, 0.1] },
      yesero: { en: [0.5, 0, 1.0], mira: 'der', pose: 'cruzados', expresion: 'pillo', cara: [0.8, 0.1] },
      editor: { en: [2.2, 0, 1.4], mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [{ t: 'p114', expresion: 'sospecha' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'editor', t: 'p110', dur: 2.2, escala: 1.8 },
      { tipo: 'brillos', actor: 'jefe', ancla: 'pecho', t: 'p115', dur: 1.2 },
    ],
  },

  // 15 · «for forty chairs, and nobody say no?»: las sillas, y una ciudad callada que se encoge de hombros
  {
    plato: 'obra', de: 'p118', luz: 'noche', multitudes: ['gente'],
    camara: [
      { pos: [-1.0, 3.0, 4.0], mira: [-1.0, 0.4, -1.3], focal: 26, empuje: 0.04 },
      { t: 'p119+0.1', pos: [0.6, 1.5, 10.2], mira: [0.4, 1.2, 5.0], focal: 28, empuje: 0.03, mov: 'corte' },
    ],
    actores: {
      editor: { en: [2.2, 0, 0.6], mira: 'izq', pose: 'encoger', expresion: 'triste',
        acciones: [{ t: 'p119+0.1', en: [1.4, 0, 7.4], mira: 'izq', pose: 'encoger', expresion: 'triste' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'editor', t: 'p119' },
      { tipo: 'polvo', en: 'sillas', t: 'p119+0.2', n: 8 },
      { tipo: 'sudor', sobre: 'editor', t: 'p123' },
    ],
  },
];
