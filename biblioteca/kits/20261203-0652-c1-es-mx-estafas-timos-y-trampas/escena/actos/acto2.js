// ACTO 2 · la burla y la puja (planos 6-11, p49-p109). Lupe puja los pares y beto los impares.
//   6  gradas  beto se burla: «¡Profe, eso es dinero gratis!» y la clase ríe
//   7  gradas  la clase vitorea y el marcador de la pared salta $5, $10, $15
//   8  aula    solo quedan beto y lupe; la luz se vuelve atardecer
//   9  aula    lupe, a punto de perder sus dieciocho
//   10 aula    lupe sube a veinte: el marcador iguala al billete
//   11 aula    beto hace la cuenta y sube a veintiuno
import { entre } from '../ayudas.js';

// La multitud del plató de gradas es fija (quieta, cara seria). Aquí se sacan dos copias de ella con otra cara y otra acción
// (la clase que ríe, la clase que vitorea): mismas posiciones y variantes, y el motor las enseña o esconde según el plano.
function claseExtra(ctx, nombre, cambios) {
  const c = window.__corto, clave = 'gradas/' + nombre;
  if (!c.multitudes[clave]) {
    const base = c.multitudes['gradas/clase'];
    const m = new base.constructor(nombre, { ...base.def, ...cambios, estado: { ...(base.def.estado || {}), ...cambios.estado } });
    c.multitudes[clave] = m;
    ctx.plato.escena.add(m.grupo);
  }
  const m = c.multitudes[clave];
  m.grupo.visible = true;
  m.actualizar(ctx.t, ctx.camara, ctx.plato);
  return m;
}

// luz del aula: la del plató (interior cálido) y el atardecer por la ventana
const LUZ_CALIDA = { base: 'interior_calido', sol: { az: 268, el: 30, color: [1.0, 0.92, 0.75], fuerza: 1.6 } };
const LUZ_ATARDECER = { base: 'atardecer', sol: { az: 268, el: 14, fuerza: 2.0 }, ambiente: { cielo: [0.52, 0.36, 0.4], suelo: [0.36, 0.22, 0.3] } };

const BETO = [-1.1, 0, 0.4], LUPE = [0.2, 0, 0.4];

export default [
  // ───────────── 6 · gradas · «Veinte dólares por uno? ¡Profe, eso es dinero gratis!»
  {
    plato: 'gradas', de: 'p49',
    multitudes: ['clase_risa'],
    camara: [
      { a: 'beto', plano: 'medio', lado: 12, focal: 40, empuje: 0.06 },
      { t: 'p53', pos: [0.3, 1.9, 5.2], mira: [-0.3, 0.7, -0.5], focal: 24, empuje: 0.03 },
    ],
    actores: {
      beto: {
        en: 'beto', mira: 'der', pose: 'jarras', expresion: 'risa', habla: ['p49', 'p57f'],
        acciones: [
          { t: 'p52', pose: 'senalar' },
          { t: 'p53', pose: 'llamar', expresion: 'contento', bote: true },
          { t: 'p55+0.1', pose: 'abrir' },
          { t: 'p56', expresion: 'codicia' },
          { t: 'p57', pose: 'frotar' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'beto', t: 'p53' },
      { tipo: 'notas', sobre: 'beto', t: 'p50', hasta: 'p52' },
    ],
    alFotograma(_, ctx) {
      const m = claseExtra(ctx, 'clase_risa', { accion: 'quieto', estado: { expresion: 'risa', pose: 'abajo' } });
      // la clase se carcajea: sacudidas de risa
      m.grupo.position.y = m.en[1] + 0.045 * Math.abs(Math.sin(ctx.t * 10.5));
      m.grupo.updateMatrixWorld(true);
    },
  },

  // ───────────── 7 · gradas · «Las manos vuelan, de dólar en dólar: cinco, diez, quince»
  {
    plato: 'gradas', de: 'p58',
    multitudes: ['clase_vitorea'],
    camara: [
      { pos: [0.1, 1.9, 5.6], mira: [0.1, 1.0, -1.0], focal: 24, empuje: 0.03 },
      { t: 'p65', pos: [2.0, 2.8, 3.0], mira: [4.0, 4.0, -4.6], focal: 28, empuje: 0.09 },
      { t: 'p66', pos: [2.8, 3.1, 1.8], mira: [4.2, 4.2, -4.6], focal: 32, balanceo: 3, empuje: 0.09 },
      { t: 'p67', pos: [3.4, 3.4, 0.8], mira: [4.4, 4.4, -4.6], focal: 38, balanceo: -3, empuje: 0.09 },
    ],
    actores: {
      beto: {
        en: [-0.9, 0, 1.4], mira: 'der', pose: 'celebrar', expresion: 'codicia',
        acciones: [
          { t: 'p60', pose: 'arriba' },
          { t: 'p65', salta: 0.2, expresion: 'contento' },
          { t: 'p67', salta: 0.25, expresion: 'codicia' },
        ],
      },
      lupe: {
        en: [1.1, 0, 1.4], mira: 'izq', pose: 'celebrar', expresion: 'contento',
        acciones: [
          { t: 'p61', pose: 'arriba', expresion: 'codicia' },
          { t: 'p66', salta: 0.2, expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [4.4, 3.5, -4.3], t: 'p65', n: 10 },
      { tipo: 'monedas', en: [4.4, 3.5, -4.3], t: 'p66', n: 12 },
      { tipo: 'monedas', en: [4.4, 3.5, -4.3], t: 'p67', n: 16 },
    ],
    sacudidas: [{ t: 'p65', fuerza: 0.5 }, { t: 'p66', fuerza: 0.7 }, { t: 'p67', fuerza: 0.9 }],
    alFotograma(_, { t, plato, piezas, camara }) {
      claseExtra({ plato, t, camara }, 'clase_vitorea', { accion: 'vitorea', estado: { expresion: 'contento', pose: 'arriba' } });
      // el marcador de la pared: una cifra cada vez
      piezas.g5.visible = entre(t, 'p65', 'p66');
      piezas.g10.visible = entre(t, 'p66', 'p67');
      piezas.g15.visible = t >= window.__corto.tiempo('p67');
    },
  },

  // ───────────── 8 · aula · «En diecinueve solo quedan dos, y aquí se pone raro»
  {
    plato: 'aula', de: 'p68',
    luz: { de: LUZ_CALIDA, a: LUZ_ATARDECER, desde: 'p73', hasta: 'p77f' },
    camara: [
      { pos: [-0.6, 1.4, 4.7], mira: [0.1, 0.3, -1.5], focal: 24, empuje: 0.03 },
      { t: 'p73', pos: [-0.5, 1.3, 3.9], mira: [0.15, 0.5, -1.6], focal: 24, balanceo: -6, mov: 'suave', dur: 1.0, empuje: 0.04 },
    ],
    actores: {
      beto: {
        en: BETO, miraA: 'lupe', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p74', expresion: 'sorpresa', bote: true }, { t: 'p76', expresion: 'pensativo' }],
      },
      lupe: {
        en: LUPE, miraA: 'beto', pose: 'cruzados', expresion: 'sospecha',
        acciones: [{ t: 'p72', expresion: 'nervioso' }, { t: 'p76', pose: 'taparse', expresion: 'miedo' }],
      },
      profe: {
        en: 'profe', mira: 'izq', pose: 'frotar', expresion: 'pillo',
        acciones: [{ t: 'p74', expresion: 'codicia' }],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'lupe', t: 'p75' },
      { tipo: 'brillos', en: [2.0, 1.9, -2.4], t: 'p69', dur: 0.8 },
    ],
    sacudidas: [{ t: 'p74', fuerza: 0.8 }],
    alFotograma(_, { piezas }) { piezas.m19.visible = true; },
  },

  // ───────────── 9 · aula · «El que va segundo ya ofreció dieciocho, y si se rinde, los pierde»
  {
    plato: 'aula', de: 'p78',
    luz: LUZ_ATARDECER,
    camara: [
      { a: 'lupe', plano: 'medio', lado: 15, focal: 40, empuje: 0.07 },
      { t: 'p88', a: 'lupe', plano: 'primer', lado: 15, focal: 40, empuje: 0.05 },
    ],
    actores: {
      lupe: {
        en: LUPE, mira: 'izq', pose: 'sostener', objeto: 'billete', mano: 'der', expresion: 'nervioso',
        acciones: [
          { t: 'p84', expresion: 'nervioso', tiembla: true, dur: 0.6 },
          { t: 'p86', expresion: 'pensativo' },
          { t: 'p88', expresion: 'miedo', objeto: null, pose: 'encoger', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'lupe', t: 'p84', hasta: 'p88' },
      { tipo: 'billetes', actor: 'lupe', ancla: 'manoDer', t: 'p88', n: 12 },
    ],
    sacudidas: [{ t: 'p88', fuerza: 1.2 }],
    alFotograma(_, { piezas }) { piezas.m19.visible = true; },
  },

  // ───────────── 10 · aula · «Así que ofrece veinte... por un billete de veinte»
  {
    plato: 'aula', de: 'p91',
    luz: LUZ_ATARDECER,
    camara: [
      { pos: [-0.6, 1.35, 4.0], mira: [0.5, 0.2, -1.5], focal: 24, empuje: 0.02 },
      { t: 'p97', pos: [-0.9, 1.35, 1.6], mira: [-1.5, 1.05, -2.6], focal: 32, empuje: 0.06 },
      { t: 'p99', pos: [1.3, 1.5, 1.0], mira: [2.0, 1.1, -2.6], focal: 32, empuje: 0.06 },
    ],
    actores: {
      lupe: {
        en: LUPE, mira: 'izq', pose: 'encoger', expresion: 'miedo',
        acciones: [
          { t: 'p92', expresion: 'pensativo', pose: 'abajo' },
          { t: 'p93', pose: 'arriba', expresion: 'enfado', bote: true },
          { t: 'p97', expresion: 'serio' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'lupe', t: 'p94' },
      { tipo: 'brillos', en: 'billete', t: 'p97', dur: 0.9 },
      { tipo: 'brillos', en: 'marcador', t: 'p99', dur: 0.9 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = window.__corto.tiempo('p94');
      piezas.m19.visible = t < k;
      piezas.m20.visible = t >= k;
    },
  },

  // ───────────── 11 · aula · «El otro hace la misma cuenta y sube a veintiuno»
  {
    plato: 'aula', de: 'p100',
    luz: LUZ_ATARDECER,
    transicion: 'barrido',
    camara: [
      { a: 'beto', plano: 'medio', lado: -12, focal: 40, empuje: 0.06 },
      { t: 'p107', pos: [-0.5, 1.4, 4.4], mira: [0.1, 0.3, -1.5], focal: 24, empuje: 0.05 },
    ],
    actores: {
      beto: {
        en: BETO, mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p102', expresion: 'sospecha' },
          { t: 'p107', pose: 'arriba', expresion: 'enfado', bote: true },
        ],
      },
      lupe: {
        en: LUPE, mira: 'izq', pose: 'arriba', expresion: 'serio',
        acciones: [{ t: 'p108', pose: 'taparse', expresion: 'sorpresa' }],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'beto', t: 'p104' },
      { tipo: 'exclamacion', sobre: 'beto', t: 'p107' },
      { tipo: 'brillos', en: 'marcador', t: 'p109', dur: 0.9 },
    ],
    sacudidas: [{ t: 'p107', fuerza: 0.7 }],
    alFotograma(_, { t, piezas }) {
      const k = window.__corto.tiempo('p109');
      piezas.m20.visible = t < k;
      piezas.m21.visible = t >= k;
    },
  },
];
