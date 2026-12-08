// Acto 2 · la idea y la burla (planos 6–10, p46–p88). planos.md.
import { rampa, suave, T } from '../ayudas.js';

export default [
  // 6 · «Les dice que la torre se desmonta:» — el conde señala la maqueta; en «desmonta» se viene abajo.
  {
    plato: 'hotel', de: 'p46', transicion: 'corte',
    camara: [
      { pos: [-1.45, 1.62, 0.45], mira: [-1.1, 1.18, -2.1], focal: 24, empuje: 0.05 },
      { t: 'p51+0.12', pos: [-1.45, 1.3, -0.35], mira: [-1.1, 1.08, -2.0], focal: 28, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      conde: { en: 'cabecera', mira: 'izq', pose: 'abrir', expresion: 'pillo', habla: false,
        acciones: [
          { t: 'p49', pose: 'senalar', expresion: 'pillo' },
          { t: 'p51+0.3', expresion: 'orgulloso', bote: true },
        ] },
      colega1: { en: [-1.85, 0, -2.25], mira: 'der', expresion: 'neutro',
        acciones: [{ t: 'p49', expresion: 'sorpresa' }, { t: 'p51+0.3', salta: 0.15, expresion: 'miedo' }] },
      colega2: { en: [-0.2, 0, -2.25], mira: 'izq', expresion: 'neutro',
        acciones: [{ t: 'p48', expresion: 'sorpresa' }, { t: 'p51+0.3', expresion: 'grito', bote: true }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'colega2', t: 'p51' },
      { tipo: 'polvo', en: [-1.75, 0.78, -1.75], t: 'p51+0.3', escala: 0.5 },
      { tipo: 'estrellas', en: [-1.65, 0.95, -1.75], t: 'p51+0.35', escala: 0.45 },
    ],
    alFotograma(tl, { t, piezas }) {
      const m = piezas.maqueta;
      if (!m) return;
      // tiembla cuando el conde la señala; en «desmonta» se vuelca de lado y rebota sobre la mesa
      const tiembla = 0.05 * Math.sin(t * 38) * rampa(t, 'p49', 'p49+0.2') * (1 - rampa(t, 'p51', 'p51+0.05'));
      const k = suave(t, 'p51', 'p51+0.32');
      const dt = Math.max(0, t - T('p51+0.32'));
      const rebote = 0.12 * Math.sin(dt * 22) * Math.exp(-dt * 7) * (dt > 0 ? 1 : 0);
      const ang = 1.3 * k + rebote + tiembla;
      m.rotation.z = -ang;
      m.position.y += 0.13 * Math.sin(Math.max(0, ang));
      m.position.x += 0.05 * k;
    },
  },

  // 7 · «siete mil toneladas de hierro, y todo en secreto.» — la torre real con el cartel; los chatarreros diminutos.
  {
    plato: 'torre', de: 'p52', transicion: 'barrido', multitudes: [], radioSombra: 60,
    camara: [
      { pos: [1.5, 0.6, -11], mira: [0, 16, -45], focal: 16, empuje: 0.03 },
      { t: 'p52+0.15', pos: [1.2, 0.6, -13], mira: [0, 5, -45], focal: 16, mov: 'suave', dur: 1.5, empuje: 0.03 },
      { t: 'p57', pos: [0.2, 0.5, -21.5], mira: [0, 2.3, -28.6], focal: 20, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      chatarrero: { en: [-1.35, 0, -27.0], mira: 'der', expresion: 'sorpresa', cara: [0, 0.8],
        acciones: [{ t: 'p54', expresion: 'codicia', pose: 'frotar' }, { t: 'p58', expresion: 'pillo', mira: 'izq', cara: [0.6, 0] }] },
      colega1: { en: [-0.45, 0, -27.7], mira: 'izq', expresion: 'sorpresa', cara: [0, 0.8],
        acciones: [{ t: 'p53', expresion: 'codicia', pose: 'frotar' }, { t: 'p58', mira: 'der', expresion: 'pillo', cara: [0.6, 0] }] },
      colega2: { en: [0.45, 0, -27.3], mira: 'der', expresion: 'sorpresa', cara: [0, 0.8],
        acciones: [{ t: 'p54', expresion: 'codicia', pose: 'frotar' }, { t: 'p58', mira: 'izq', expresion: 'nervioso', cara: [0.6, 0] }] },
      colega3: { en: [1.35, 0, -27.8], mira: 'izq', expresion: 'sorpresa', cara: [0, 0.8],
        acciones: [{ t: 'p55', expresion: 'codicia', pose: 'arriba' }, { t: 'p59', pose: 'abajo', mira: 'der', expresion: 'pillo', cara: [0.6, 0] }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 5.1, -30.8], t: 'p52', dur: 1.4, escala: 2.2 },
      { tipo: 'monedas', en: [0, 4.2, -29.5], t: 'p54', n: 18, escala: 1.4 },
      { tipo: 'exclamacion', sobre: 'colega3', t: 'p56' },
    ],
  },

  // 8 · «Escoge al más ansioso, pero su» — el conde elige al chatarrero, que salta; los colegas se enfadan.
  {
    plato: 'hotel', de: 'p61', transicion: 'corte',
    camara: [
      { pos: [-0.95, 3.5, 4.5], mira: [-1, 0.95, -0.8], focal: 22, empuje: 0.04 },
      { t: 'p64', pos: [-0.2, 1.7, 3.3], mira: [0.2, 1.2, 0.2], focal: 28, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      conde: { en: 'cabecera', mira: 'der', pose: 'abrir', expresion: 'pillo',
        acciones: [{ t: 'p61', pose: 'senalar', expresion: 'pillo' }, { t: 'p64', expresion: 'orgulloso' }] },
      chatarrero: { en: 'chatarrero', mira: 'izq', pose: 'frotar', expresion: 'codicia',
        acciones: [
          { t: 'p61+0.15', expresion: 'sorpresa', pose: 'abajo', bote: true },
          { t: 'p64', expresion: 'risa', pose: 'celebrar', salta: 0.45, dur: 0.5 },
          { t: 'p65+0.1', salta: 0.3, dur: 0.4 },
        ] },
      colega1: { en: 'colega1', mira: 'der', expresion: 'codicia', pose: 'frotar',
        acciones: [{ t: 'p63', expresion: 'sorpresa', pose: 'abajo' }, { t: 'p64+0.15', expresion: 'enfado', pose: 'jarras', mira: 'der' }] },
      colega2: { en: 'colega2', mira: 'izq', expresion: 'codicia', pose: 'frotar',
        acciones: [{ t: 'p62', expresion: 'sorpresa', pose: 'abajo' }, { t: 'p64', expresion: 'enfado', pose: 'cruzados' }] },
      colega3: { en: 'colega3', mira: 'der', expresion: 'codicia', pose: 'frotar',
        acciones: [{ t: 'p63', expresion: 'sorpresa' }, { t: 'p64+0.2', expresion: 'enfado', pose: 'jarras' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'chatarrero', t: 'p61' },
      { tipo: 'enfado', junto: 'colega2', t: 'p64', dir: -1 },
      { tipo: 'enfado', junto: 'colega1', t: 'p65' },
      { tipo: 'corazones', sobre: 'chatarrero', t: 'p64+0.1', n: 5 },
    ],
  },

  // 9 · «esposa no se lo traga. ¿Un funcionario vendiendo monumentos en un hotel?» — la esposa, de brazos cruzados.
  {
    plato: 'chatarreria', de: 'p68', transicion: 'fundido',
    camara: [
      { pos: [0.2, 1.5, 5.4], mira: [0.15, 1.45, 1.2], focal: 30, empuje: 0.04 },
      { t: 'p74', a: 'esposa', plano: 'medio', lado: 8, focal: 40, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      esposa: { en: 'esposa', mira: 'der', pose: 'jarras', expresion: 'serio', habla: ['p74', 'p80f'],
        acciones: [
          { t: 'p69', pose: 'cruzados', expresion: 'sospecha', bote: true },
          { t: 'p77', expresion: 'asco' },
          { t: 'p80', expresion: 'sospecha', bote: true },
        ] },
      chatarrero: { en: 'chatarrero', mira: 'izq', pose: 'sostener', objeto: 'pergamino', expresion: 'contento',
        acciones: [
          { t: 'p68+0.1', bote: true },
          { t: 'p72', expresion: 'orgulloso' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'chatarrero', ancla: 'manoDer', t: 'p68+0.1', dur: 1 },
      { tipo: 'interrogacion', sobre: 'esposa', t: 'p74' },
    ],
  },

  // 10 · «Te están tomando el pelo. Y el chatarrero duda.» — ella se ríe de él; él se queda serio y duda.
  {
    plato: 'chatarreria', de: 'p81', transicion: 'corte',
    camara: [
      { a: 'esposa', plano: 'primer', lado: 10, focal: 50, empuje: 0.05 },
      { t: 'p86', a: 'chatarrero', alto: 2.6, apunta: 0.62, lado: -10, focal: 45, dur: 0.35, empuje: 0.07 },
    ],
    actores: {
      esposa: { en: 'esposa', mira: 'der', pose: 'cruzados', expresion: 'sospecha', habla: ['p81', 'p85f'],
        acciones: [{ t: 'p82', expresion: 'risa', pose: 'senalar', bote: true }] },
      chatarrero: { en: 'chatarrero', mira: 'izq', pose: 'sostener', objeto: 'pergamino', expresion: 'contento',
        acciones: [
          { t: 'p83', expresion: 'sorpresa' },
          { t: 'p86', expresion: 'serio', cara: [0.4, -0.3] },
          { t: 'p89', expresion: 'nervioso', pose: 'rascar', cara: [0, 0], bote: true },
        ] },
    },
    efectos: [
      { tipo: 'notas', junto: 'esposa', t: 'p83', dir: 1 },
      { tipo: 'sudor', sobre: 'chatarrero', t: 'p87' },
      { tipo: 'interrogacion', junto: 'chatarrero', t: 'p89', dir: 1, escala: 1.2 },
    ],
  },
];
