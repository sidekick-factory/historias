// acto3 · planos 10–14 (p77–p111): la escalada y la pregunta. Plan en ../../planos.md.
import { T, rampa, suave, pulso } from '../ayudas.js';

// la pantalla del cuarto: enseña una sola cara
const cara = (piezas, cual) => {
  const p = piezas.pantalla.userData.partes;
  for (const n of ['email1', 'email2', 'bandeja0', 'respuesta']) p[n].visible = n === cual;
};

export default [
  // 10a · «Millions read it,» — la plaza de mañana, todos con el móvil
  {
    plato: 'ciudad', de: 'p78', luz: 'dia', transicion: 'fundido',
    multitudes: ['gente'],
    camara: [{ pos: [0, 6.5, 16], mira: [0, 0.7, 2], focal: 26, empuje: 0.06 }],
    actores: {},
  },
  // 10b · «laugh, and hit delete.» — golpe: se parten de risa; en «delete», todos a la vez
  {
    plato: 'ciudad', de: 'p81', luz: 'dia',
    multitudes: ['gente_risa'],
    camara: [{ pos: [0, 4.4, 12], mira: [0, 1.1, 2.6], focal: 28, empuje: 0.07 }],
    sacudidas: [{ t: 'p85', fuerza: 1.2 }],
    efectos: [
      { tipo: 'onda', en: [0, 1.4, 3], t: 'p84', escala: 4, color: '#ff4d4d' },
      { tipo: 'onda', en: [-2.5, 1.4, 4], t: 'p85', escala: 3, color: '#ff4d4d' },
      { tipo: 'onda', en: [2.5, 1.4, 4], t: 'p85+0.05', escala: 3, color: '#ff4d4d' },
    ],
    actores: {},
  },
  // 11 · «The internet turns it into a joke.» — contrapicado: la gente de espaldas y el pantallón con el meme
  {
    plato: 'ciudad', de: 'p87', luz: 'dia',
    multitudes: ['gente_espaldas'],
    camara: [
      { pos: [0.5, 1.0, 10.8], mira: [0, 8.4, -12], focal: 30, empuje: 0.02 },
      { t: 'p88', pos: [0.3, 1.3, 9.5], mira: [0, 8.6, -11.6], focal: 55, empuje: 0.02 },
    ],
    sacudidas: [{ t: 'p92', fuerza: 1 }],
    efectos: [
      { tipo: 'corazones', en: [2.4, 9.6, -11.3], t: 'p92', escala: 6, n: 4 },
      { tipo: 'notas', en: [-2.4, 9.4, -11.3], t: 'p90', escala: 5 },
    ],
    alFotograma(_, { t, piezas }) {
      const lol = piezas.pantallon?.userData.partes?.lol;
      if (!lol) return;
      const late = 1 + 0.1 * Math.abs(Math.sin((t - T('p87')) * 8)) + 0.35 * pulso(t, 'p92', 'p92+0.45');
      lol.scale.setScalar(late);
    },
    actores: {},
  },
  // 12 · «Almost nobody answers. Almost.» — INBOX (0), aburrido; en «Almost.» salta 1 NEW REPLY!
  {
    plato: 'cuarto', de: 'p93',
    luz: { base: 'interior_frio', grado: { exposicion: 0.85, vineta: 0.3 } },
    camara: [
      { pos: [-2.0, 1.6, 2.3], mira: [-0.45, 1.3, -1.4], focal: 28, empuje: 0.03 },
      { t: 'p96', pos: [-1.9, 1.5, 1.45], mira: [-0.4, 1.3, -1.6], focal: 28, empuje: 0.06 },
    ],
    actores: {
      timador: {
        en: 'timador', mira: 'der', pose: 'teclear', expresion: 'aburrido', cara: [0.4, 0.1],
        acciones: [
          { t: 'p94', inclinacion: -6 },
          { t: 'p96', pose: 'abrir', expresion: 'sorpresa', inclinacion: 0, salta: 0.35 },
        ],
      },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'timador', t: 'p93', hasta: 'p96' },
      { tipo: 'exclamacion', sobre: 'timador', t: 'p96' },
      { tipo: 'brillos', en: [0, 1.6, -1.6], t: 'p96', escala: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      cara(piezas, t < T('p96') ? 'bandeja0' : 'respuesta');
    },
  },
  // 13 · «Yet this scam still makes millions every year.» — le llueve el dinero, crece el montón de fajos
  {
    plato: 'cuarto', de: 'p97', luz: 'interior_frio',
    camara: [
      { pos: [-1.15, 1.25, 2.6], mira: [-0.7, 1.05, -1.2], focal: 26, empuje: 0.04 },
      { t: 'p101', pos: [-1.15, 1.75, 2.3], mira: [-0.7, 1.5, -1.2], focal: 26, mov: 'suave', dur: 1.1, empuje: 0.04 },
    ],
    actores: {
      timador: {
        en: 'timador', mira: 'der', pose: 'celebrar', expresion: 'codicia',
        acciones: [
          { t: 'p97', salta: 0.3 },
          { t: 'p101', bote: true, expresion: 'risa' },
          { t: 'p103', salta: 0.25, expresion: 'codicia', mira: 'izq' },
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [-1.1, 1.55, -0.8], t: 'p97', n: 12, semilla: 1 },
      { tipo: 'billetes', en: [0.2, 1.55, -1.2], t: 'p98', n: 12, semilla: 2 },
      { tipo: 'billetes', en: [-0.6, 1.6, -0.6], t: 'p100', n: 14, semilla: 3 },
      { tipo: 'billetes', en: [-0.2, 1.6, -1.0], t: 'p102', n: 14, semilla: 4 },
      { tipo: 'monedas', en: [0.55, 0.95, -1.5], t: 'p101', n: 16 },
      { tipo: 'monedas', actor: 'timador', ancla: 'manoDer', t: 'p103', n: 12 },
      { tipo: 'brillos', en: [0.55, 1.1, -1.5], t: 'p102' },
    ],
    alFotograma(_, { t, piezas }) {
      cara(piezas, 'respuesta');
      const d = piezas.dinero;
      d.visible = true;
      d.scale.setScalar(0.35 + 0.95 * suave(t, 'p97', 'p102'));
    },
  },
  // 14 · «Wait. Why make the lie so easy to spot?» — todo se para: el colega se rasca la cabeza ante el email
  {
    plato: 'cuarto', de: 'p106', transicion: 'destello',
    luz: { base: 'noche', grado: { vineta: 0.32 } },
    camara: [
      { pos: [1.9, 1.55, 1.5], mira: [0.95, 1.35, -0.9], focal: 32, empuje: 0.03 },
      { t: 'p110', pos: [0.15, 1.5, 0.95], mira: [0.05, 1.28, -1.71], focal: 30, empuje: 0.07 },
    ],
    actores: {
      colega: {
        en: 'colega', mira: 'izq', pose: 'rascar', expresion: 'pensativo', cara: [0.5, 0.25],
        acciones: [{ t: 'p110', expresion: 'sospecha', bote: true }],
      },
      timador: { en: 'timador', mira: 'der', pose: 'cruzados', expresion: 'pillo', acciones: [{ t: 'p111', expresion: 'guino' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'colega', t: 'p106', hasta: 'p116' }],
    alFotograma(_, { piezas }) {
      cara(piezas, 'email2');
    },
  },
];
