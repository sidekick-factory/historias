// acto1 — planos 1 a 5 (p0–p38, 0–10,9 s): el gancho y la situación (plaza, calle, tienda).
import { entre } from '../ayudas.js';

const ZAPA_CALLE = [-1.4, 0, 1.6];
const ZAPA_4 = [-2.6, 0, 0.9];

export default [
  // 1 · p0–p6 · el zapatero, enorme, de capitán ante el ayuntamiento y la tropa
  {
    plato: 'plaza', de: 0, multitudes: ['tropa'],
    camara: [
      { pos: [1.2, 0.75, 4.7], mira: [0.4, 1.55, 2.2], focal: 35, empuje: 0.06 },
      { t: 0.05, pos: [0.85, 0.85, 4.1], mira: [0.4, 1.6, 2.2], focal: 35, mov: 'suave', dur: 1.7, empuje: 0.05 },
    ],
    actores: {
      zapatero: {
        en: 'zapa', mira: 'der', pose: 'jarras', expresion: 'pillo',
        acciones: [{ t: 'p3', bote: true, pose: 'arriba' }, { t: 'p5', expresion: 'contento', pose: 'jarras' }],
      },
    },
    efectos: [{ tipo: 'brillos', actor: 'zapatero', ancla: 'pies', t: 'p3', escala: 1.0 }],
  },

  // 2 · p7–p15 · se abre: el ayuntamiento entero, la tropa que no lo conoce, primer del soldado
  {
    plato: 'plaza', de: 'p7', multitudes: ['tropa'], transicion: 'destello',
    camara: [
      { pos: [0, 2.2, 9.5], mira: [0, 7.5, -8.4], focal: 20, empuje: 0.015 },
      { t: 'p9', pos: [0.5, 1.7, 9.0], mira: [0.2, 1.1, 0], focal: 26, mov: 'rafaga', dur: 0.5, empuje: 0.03 },
      { t: 'p12', a: 'soldado', plano: 'primer', lado: -12, focal: 50, empuje: 0.05 },
    ],
    actores: {
      zapatero: {
        en: 'zapa', mira: 'der', pose: 'arriba', expresion: 'orgulloso',
        acciones: [{ t: 'p10', pose: 'jarras' }],
      },
      soldado: {
        en: 'soldado', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'lanza',
        acciones: [{ t: 'p12', expresion: 'sospecha', cara: [0.9, -0.2] }, { t: 'p14', expresion: 'nervioso' }],
      },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'soldado', t: 'p12' }],
  },

  // 3 · p16–p23 · calle al atardecer: el guardia echa al zapatero con su maleta
  {
    plato: 'calle', de: 'p16', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { a: [-0.9, 1.0, 1.4], alto: 6.2, lado: 25, altura: 4, apunta: 0.4, focal: 35, empuje: 0.04 },
    ],
    actores: {
      zapatero: {
        en: [-0.5, 0, 1.2], mira: 'izq', pose: 'abajo', expresion: 'sorpresa', objeto: 'maletin', mano: 'der',
        acciones: [
          { t: 'p21', anda: ZAPA_CALLE, dur: 0.45, expresion: 'dolor' },
          { t: 'p22', objeto: null, expresion: 'triste', mira: 'der', tiembla: true, dur: 0.5 },
          { t: 'p23', pose: 'abajo', expresion: 'triste' },
        ],
      },
      guardia: {
        en: [0.3, 0, 0.9], mira: 'izq', pose: 'empujar', expresion: 'enfado',
        acciones: [
          { t: 'p22', pose: 'senalar', expresion: 'enfado', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'polvo', en: 'maleta', t: 'p22' },
      { tipo: 'enfado', junto: 'guardia', t: 'p22', dir: 1 },
    ],
    alFotograma(tl, { t, piezas, plato }) {
      // la maleta cae al suelo en p22
      if (!piezas.maleta) {
        const g = plato.pon(['caja', { en: 'maleta', tam: [0.5, 0.32, 0.2], tipo: 'madera', id: 'maleta' }]);
        if (g) plato.reposo(g, { visible: false });
      }
      if (piezas.maleta) piezas.maleta.visible = !entre(t, 0, 'p22') ? true : false;
    },
  },

  // 4 · p24–p28 · «Berlín, sin papeles ni dinero»: el cartel, y los bolsillos vacíos
  {
    plato: 'calle', de: 'p24', luz: 'atardecer',
    camara: [
      { pos: [-2.6, 0.7, 7], mira: [-3.4, 0.9, 0], focal: 35, empuje: 0.03 },
      { t: 'p25', a: 'zapatero', plano: 'medio', lado: 8, focal: 45, desplaza: [0, 0.02], empuje: 0.05 },
    ],
    actores: {
      zapatero: {
        en: ZAPA_4, mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [
          { t: 'p25', pose: 'encoger', expresion: 'nervioso' },
          { t: 'p27', expresion: 'llorando' },
        ],
      },
    },
    efectos: [
      { tipo: 'polvo', actor: 'zapatero', ancla: 'pecho', desplaza: [0, -0.25, 0.15], escala: 0.45, color: '#e9e4d2', t: 'p25+0.25', n: 8 },
      { tipo: 'sudor', sobre: 'zapatero', t: 'p26', hasta: 'p28' },
    ],
  },

  // 5 · p29–p38 · tienda de segunda mano: se prueba un uniforme; el espejo, el desastre
  {
    plato: 'tienda', de: 'p29', transicion: 'fundido',
    camara: [
      { a: ['zapatero', 'tendero'], plano: 'conjunto', lado: 12, focal: 35, empuje: 0.04 },
      { t: 'p34', a: [1.9, 1.3, -1.6], alto: 4.4, lado: -6, focal: 35, empuje: 0.05 },
    ],
    actores: {
      zapatero: {
        en: 'zapa', mira: 'izq', pose: 'abrir', expresion: 'pillo',
        acciones: [
          { t: 'p31', pose: 'arriba', mira: 'der' },
          { t: 'p33', pose: 'jarras', expresion: 'contento', bote: true },
          { t: 'p34', anda: [1.8, 0, -1.3], dur: 0.6 },
          { t: 'p36', mira: 'izq', pose: 'abrir', expresion: 'orgulloso' },
        ],
      },
      tendero: {
        en: 'tendero', mira: 'der', pose: 'ofrecer', expresion: 'contento',
        acciones: [
          { t: 'p31', pose: 'ofrecer' },
          { t: 'p33', pose: 'ofrecer', objeto: null },
          { t: 'p36', pose: 'abrir', expresion: 'sorpresa' },
        ],
      },
    },
    efectos: [{ tipo: 'brillos', actor: 'zapatero', ancla: 'pecho', t: 'p33' }],
  },
];
