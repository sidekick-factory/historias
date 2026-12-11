// acto 5 — el remate (P21–P25, 45,62–fin): los franceses salen de la niebla y suben, toman la colina y parten al enemigo,
// los aliados huyen, la tienda en azul frío y la carnada.
import { T, rampa, suave } from '../ayudas.js';

// ---- ayudas locales ---------------------------------------------------------------------------------------------------
// Las multitudes no admiten `mueve` por plano: se colocan a mano, como función pura de t (sale `en + vel·(t − desde)`).
const mult = (nombre) => window.__corto.multitudes['colina/' + nombre];
const base = (nombre) => { const m = mult(nombre); m.grupo.position.set(m.en[0], m.en[1], m.en[2]); m.grupo.updateMatrixWorld(true); };
const pon = (nombre, pos) => { const m = mult(nombre); m.grupo.position.set(m.en[0] + pos[0], m.en[1] + pos[1], m.en[2] + pos[2]); m.grupo.updateMatrixWorld(true); };
// desplazamiento = ini + (fin − ini)·k (k de 0 a 1)
const entreP = (ini, fin, k) => [ini[0] + (fin[0] - ini[0]) * k, ini[1] + (fin[1] - ini[1]) * k, ini[2] + (fin[2] - ini[2]) * k];

// la luz fría de la tienda (la de NOTAS-PLATOS, copiada)
const FRIA = { base: 'interior_frio', sol: { color: [0.4, 0.55, 1.0], fuerza: 1.1 }, ambiente: { cielo: [0.35, 0.5, 1.2], suelo: [0.28, 0.32, 0.8] }, puntuales: 0.3, grado: { exposicion: 1.2 } };

export default [
  // ============================================================================================================ P21
  // «sus soldados salen de la niebla y suben.»  Soult al frente con la espada, la columna francesa tras él; sin lazo.
  {
    plato: 'colina', de: 'p162', luz: 'amanecer',
    multitudes: ['franceses'],
    camara: [
      { a: 'soult', plano: 'americano', lado: -32, altura: -4, focal: 35, sigue: true, empuje: 0 },
      { t: 'p167', a: [0, 2.5, -4], plano: 'gran_general', lado: -28, altura: 7, focal: 30, dur: 0.45 },
    ],
    actores: {
      soult: { en: [-5.5, 0, 3.2], mira: 'der', pose: 'arriba', expresion: 'grito', objeto: 'espada', mano: 'der',
        acciones: [{ t: 'p162', anda: [2.6, 2.3, -5.2], dur: 1.85 }] },
    },
    efectos: [
      { tipo: 'humo', en: [-3, 0.3, 1], t: 'p162', hasta: 'p168', n: 8, escala: 2.4, color: '#dfe8f4' },
      { tipo: 'polvo', actor: 'soult', ancla: 'pies', t: 'p164' },
      { tipo: 'velocidad', actor: 'soult', ancla: 'pecho', t: 'p163', hasta: 'p169', dir: -1 },
    ],
    alFotograma(tl, { t, piezas }) {
      piezas.lazo.visible = false;
      // la columna francesa viene del llano, tapada por la niebla, y se echa hacia la colina
      const k = rampa(t, 'p162', 'p170');
      pon('franceses', entreP([-9.5, 0, 6.5], [-3, 0.0, -0.5], k));
    },
  },

  // ============================================================================================================ P22
  // «Toman la colina, parten en dos al enemigo y lo atacan por detrás.»
  {
    plato: 'colina', de: 'p170', luz: 'dia',
    multitudes: ['franceses', 'rusos', 'aliados_caidos'],
    camara: [
      { a: [0, 7.2, -12], alto: 9, lado: -8, altura: -8, focal: 30, empuje: 0.03 },
      { t: 'p173', a: [0, 1.5, -2], plano: 'gran_general', altura: 25, focal: 30, dur: 0.35 },
      { t: 'p178', a: 'general1', plano: 'medio', lado: -14, focal: 35, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      soult: { en: [-1.4, 5, -11.3], mira: 'der', pose: 'celebrar', expresion: 'orgulloso', objeto: 'espada', mano: 'der',
        acciones: [
          { t: 'p172', expresion: 'grito', salta: 0.35 },
          { t: 'p178', en: [3.6, 0, -4], pose: 'arriba', expresion: 'grito', mira: 'izq' },
          { t: 'p178', anda: [1.2, 0, 2.2], dur: 1.5 },
        ] },
      general1: { en: [-0.4, 0, 3.4], mira: 'der', pose: 'abajo', expresion: 'sorpresa', visible: false,
        acciones: [
          { t: 'p178', visible: true, en: [-0.4, 0, 3.4], pose: 'arriba', expresion: 'miedo' },
          { t: 'p181', expresion: 'grito', tiembla: true, dur: 0.6 },
        ] },
    },
    efectos: [
      { tipo: 'destello', en: [0, 7, -11.5], t: 'p172', escala: 0.8 },
      { tipo: 'brillos', en: [0, 7, -11.5], t: 'p172', hasta: 'p174' },
      { tipo: 'polvo', en: [-3, 0.2, 2], t: 'p176' },
      { tipo: 'polvo', en: [3.5, 0.2, 1], t: 'p177' },
      { tipo: 'exclamacion', sobre: 'general1', t: 'p180' },
      { tipo: 'explosion', en: [0.5, 0.6, -1.5], t: 'p181', escala: 0.9 },
    ],
    sacudidas: [{ t: 'p172', fuerza: 1.2 }, { t: 'p181', fuerza: 1.0 }],
    alFotograma(tl, { t, piezas }) {
      piezas.lazo.visible = false;
      piezas.bandera_fr.visible = true;
      // el enemigo se parte: los rusos a un lado, los austriacos al otro, y los franceses se meten entre ellos por detrás
      const k = rampa(t, 'p173', 'p182');
      pon('rusos', entreP([0, 0, 0], [-5, -0.9, 2], k * k));
      pon('aliados_caidos', entreP([17, 0, -3], [20, 0, -3], k));
      pon('franceses', entreP([-7.5, 0, -7.5], [-7.5, 0, -7.5], 0));
    },
  },

  // ============================================================================================================ P23
  // «Rusos y austriacos pierden un tercio del ejército en un día.»
  {
    plato: 'colina', de: 'p183', luz: 'atardecer',
    multitudes: ['rusos', 'aliados_caidos'],
    camara: [
      { a: [0, 1, 4], plano: 'gran_general', lado: -20, altura: 8, focal: 30, empuje: 0.03 },
    ],
    actores: {
      general1: { en: [3.2, 0, 5.5], mira: 'izq', pose: 'llamar', expresion: 'grito',
        acciones: [{ t: 'p188', expresion: 'dolor', pose: 'taparse' }] },
    },
    efectos: [
      { tipo: 'humo', en: [-4, 0.5, 2], t: 'p183', hasta: 'p193', n: 10, escala: 2.2 },
      { tipo: 'humo', en: [6, 0.5, 0], t: 'p186', hasta: 'p193', n: 10, escala: 2.2 },
      { tipo: 'estrellas', en: [-9, 1.4, 3], t: 'p188', hasta: 'p191' },
    ],
    alFotograma(tl, { t, piezas }) {
      piezas.lazo.visible = false;
      base('aliados_caidos');
      const k = rampa(t, 'p183', 'p193');
      pon('rusos', entreP([4, -1.2, 3], [10, -1.8, 3.6], k));
    },
  },

  // ============================================================================================================ P24
  // «Se rieron del miedo de un emperador,»  la tienda en azul frío.
  {
    plato: 'tienda', de: 'p194', luz: FRIA, transicion: 'fundido',
    camara: [
      { a: 'principe', plano: 'primer', lado: -8, focal: 40, empuje: 0.06 },
      { t: 'p198', a: ['principe', 'zar'], plano: 'americano', lado: -6, focal: 34, dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      principe: { en: 'principe', mira: 'der', pose: 'taparse', expresion: 'dolor', acciones: [{ t: 'p197', tiembla: true, dur: 0.8 }] },
      zar: { en: 'zar', mira: 'der', pose: 'cruzados', expresion: 'enfado', miraA: 'principe' },
      general1: { en: 'general1', mira: 'izq', pose: 'abajo', expresion: 'triste' },
      general2: { en: 'general2', mira: 'izq', pose: 'abajo', expresion: 'triste' },
      general3: { en: 'general3', mira: 'izq', pose: 'abajo', expresion: 'triste' },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'principe', t: 'p196', hasta: 'p200' },
      { tipo: 'enfado', junto: 'zar', t: 'p198', dir: 1 },
    ],
  },

  // ============================================================================================================ P25
  // «y ese miedo era falso. La colina no era un regalo, era la carnada.»
  {
    plato: 'colina', de: 'p201', luz: 'amanecer', transicion: 'barrido',
    multitudes: [],
    camara: [
      { a: 'napoleon', plano: 'medio', lado: 10, focal: 40, empuje: 0.05 },
      { t: 'p206', pos: [0.4, 5.5, 5], mira: [0.4, 7.8, -12], focal: 34, mov: 'suave', dur: 0.95, empuje: 0.02 },
    ],
    actores: {
      napoleon: { en: [0, 0, 4.2], mira: 'izq', pose: 'cruzados', expresion: 'guino',
        acciones: [{ t: 'p206', expresion: 'risa' }, { t: 'p203', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.6, 6.4, -11.5], t: 'p208', hasta: 'p212' },
      { tipo: 'destello', en: [1.15, 7.3, -11.6], t: 'p213', escala: 0.9 },
    ],
    alFotograma(tl, { t, piezas }) {
      // el anzuelo baja del cielo entre p210 y p214 y se engancha en el lazo
      const k = rampa(t, 'p208', 'p213');
      const e = 1 - Math.pow(1 - k, 2.2);
      piezas.anzuelo.position.set(1.15, 48 + (7.3 - 48) * e, -12);
      // tirón del lazo al engancharse
      const g = rampa(t, 'p213', 'p213+0.5');
      piezas.lazo.rotation.z = Math.sin(g * Math.PI * 3) * 0.06 * (1 - g);
    },
  },
];
