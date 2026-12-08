// Acto 4 (planos 16-21, p121-p172): la cometa que cae, la cometa que nadie suelta, la oficina falsa y el cable a Hannover.
import { rampa, suave, pulso, tiende, anclaDe, lleva } from '../ayudas.js';

const ALTA = [-5, 8, -8];              // amarre de la cometa roja (marca cometa_alta)
const SUELO = [-5.0, 0.7, -2.2];       // donde acaba la cometa caída
const SECRETA = [3.9, 6.3, -4.5];      // amarre de la cometa secreta (la acerco al encuadre del plano 17)

// Plano 16: la cometa pierde viento en p130 y cae; la cuerda queda floja sobre la hierba (todo función pura de t).
function cometaCae(_, { t, piezas }) {
  const mano = anclaDe('nino', 'manoDer');
  const k = suave(t, 'p130', 'p134');
  const kk = k * k;
  const c = ALTA.map((v, i) => v + (SUELO[i] - v) * kk);
  c[0] += Math.sin(k * 9) * 0.5 * k * (1 - k);                // zigzag al caer
  piezas.cometa.position.set(c[0], c[1], c[2]);
  piezas.cometa.rotation.z = k * 2.3;                          // pica de cabeza
  lleva(piezas.carrete, [mano[0] - 0.02, mano[1] - 0.02, mano[2] + 0.12], { escala: 0.8 });
  // cuerda: tensa (k = 0) o floja, cayendo en tres tramos hasta posarse en la hierba
  const s = Math.pow(k, 1.4);
  const pts = [mano];
  for (const [f, lat, ph] of [[0.3, 0.5, 0.0], [0.65, -0.9, 1.7]]) {
    const p = mano.map((v, i) => v + (c[i] - v) * f);
    p[1] = p[1] * (1 - s) + (0.09 + 0.04 * Math.sin(t * 2 + ph)) * s;
    p[0] += lat * s * (1 + 0.1 * Math.sin(t * 1.5 + ph));
    pts.push(p);
  }
  pts.push(c);
  tiende(piezas.cuerda, pts[0], pts[1]);
  tiende(piezas.cuerda_b, pts[1], pts[2]);
  tiende(piezas.cuerda_c, pts[2], pts[3]);
}

// Plano 17: la cuerda del espía y la de Cliff, reenganchadas a las manos reales.
function espiaAgarrado(_, { t, piezas }) {
  const mano = anclaDe('espia', 'manoDer');
  piezas.cometa_secreta.position.set(SECRETA[0], SECRETA[1], SECRETA[2]);
  tiende(piezas.cuerda2, mano, [SECRETA[0], SECRETA[1], SECRETA[2]]);
  const car = anclaDe('cliff', 'manoDer');
  lleva(piezas.carrete_cliff, [car[0] + 0.05, car[1] + 0.02, car[2] + 0.12]);
  tiende(piezas.cuerda_cliff, car, mano);
}

export default [
  // 16 · «Tracing a call is like following a kite string: it only works while the kite's up.»
  {
    plato: 'cometa', de: 'p121', transicion: 'fundido',
    camara: [
      { a: 'nino', plano: 'medio', lado: -8, altura: -14, focal: 35, apunta: 0.55, desplaza: [0, 0.04], empuje: 0.05 },
      { t: 'p125', pos: [-3.9, 1.0, 3.4], mira: [-4.8, 6.8, -8], focal: 30, mov: 'suave', dur: 0.9, empuje: 0.02 },
      { t: 'p130', pos: [-1.6, 1.2, 5.6], mira: [-4.4, 3.0, -1.5], focal: 26, mov: 'rafaga', dur: 0.5, empuje: 0.02 },
      { t: 'p133', pos: [-3.5, 0.7, 5.0], mira: [-3.7, 1.1, 0], focal: 35, mov: 'suave', dur: 0.6, empuje: 0.04 },
    ],
    actores: {
      nino: {
        en: 'nino', mira: 'der', pose: 'sostener', expresion: 'contento', cara: [0.2, 0.95],
        acciones: [
          { t: 'p130', expresion: 'neutro' },
          { t: 'p132', expresion: 'sorpresa', pose: 'abajo' },
          { t: 'p135', expresion: 'triste' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'nino', t: 'p132' },
      { tipo: 'velocidad', en: [-5.0, 4.0, -3.0], t: 'p130+0.1', dur: 0.7, dir: -1 },
      { tipo: 'polvo', en: [-5.0, 0.2, -2.2], t: 'p134' },
    ],
    alFotograma: cometaCae,
  },

  // 17 · «So he builds a kite nobody lets go of:»
  {
    plato: 'cometa', de: 'p137',
    camara: [
      { pos: [2.5, 3.4, 7.0], mira: [3.6, 7.4, -4.5], focal: 30, empuje: 0.03 },
      { t: 'p141', pos: [2.3, 1.2, 7.0], mira: [2.1, 1.55, 1.0], focal: 35, dur: 0.45, empuje: 0.05 },
    ],
    actores: {
      espia: {
        en: 'espia_cometa', mira: 'izq', pose: 'sostener', expresion: 'sospecha', cara: [0.3, 0.7],
        acciones: [
          { t: 'p142', expresion: 'codicia', cara: [0.2, 0.2] },
          { t: 'p144', tiembla: true, dur: 0.9 },
        ],
      },
      cliff: {
        en: [1.1, 0, 0.9], mira: 'der', pose: 'cruzados', expresion: 'neutro',
        acciones: [{ t: 'p139', expresion: 'pillo' }, { t: 'p143', bote: true }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [5, 7, -8], t: 'p139', dur: 1.0, escala: 1.6 },
      { tipo: 'monedas', actor: 'espia', ancla: 'manoDer', t: 'p143', n: 10 },
    ],
    alFotograma: espiaAgarrado,
  },

  // 18 · «…a fake secret military project,»
  {
    plato: 'oficina', de: 'p146', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [-0.1, 1.5, 3.6], mira: [-1.4, 1.4, -1.0], focal: 29, empuje: 0.03 },
      { t: 'p148', pos: [-0.4, 1.7, 3.4], mira: [-1.5, 1.95, -1.1], focal: 29, mov: 'rafaga', dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      cliff: {
        en: 'cliff', mira: 'izq', pose: 'celebrar', expresion: 'orgulloso',
        acciones: [{ t: 'p147', bote: true }, { t: 'p149', expresion: 'contento' }],
      },
    },
    efectos: [
      { tipo: 'polvo', en: [-2.3, 0.1, -1.0], t: 'p147', escala: 1.2 },
      { tipo: 'brillos', en: [-2.2, 2.6, -0.9], t: 'p149', dur: 0.9, escala: 1.3 },
    ],
  },

  // 19 · «…with a secretary who doesn't exist.»
  {
    plato: 'oficina', de: 'p151',
    camara: [
      { pos: [0.3, 1.4, 1.7], mira: [0.35, 0.45, -2.1], focal: 30, empuje: 0.04 },
      { t: 'p154', pos: [0.8, 1.2, 0.9], mira: [0.85, 0.6, -2.3], focal: 35, mov: 'suave', dur: 0.8, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'humo', en: [0.58, 0.85, -1.68], t: 'p151', dur: 1.6, escala: 0.8 },
      { tipo: 'interrogacion', en: [1.0, 1.55, -2.3], t: 'p155', dur: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      const g = rampa(t, 'p153', 'p156');
      piezas.silla.rotation.y += Math.sin(g * Math.PI * 4) * 0.7;      // la silla gira sola
    },
  },

  // 20 · «The spy stays online over an hour,»
  {
    plato: 'guarida', de: 'p157', transicion: 'fundido',
    camara: [
      { a: ['espia', 'reloj_guarida'], plano: 'medio', lado: -14, focal: 35, desplaza: [0, 0.1], empuje: 0.04 },
    ],
    actores: {
      espia: {
        en: 'escritorio', mira: 'der', pose: 'teclear', expresion: 'contento',
        acciones: [
          { t: 'p159', expresion: 'aburrido' },
          { t: 'p161', expresion: 'dormido' },
          { t: 'p163', expresion: 'aburrido', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'espia', t: 'p161', dur: 1.6 },
      { tipo: 'sudor', sobre: 'espia', t: 'p158', dur: 0.8 },
    ],
  },

  // 21 · «…long enough to follow the string to Hanover, Germany.»
  {
    plato: 'guarida', de: 'p164', grado: { exposicion: 1.15 },
    camara: [
      { pos: [3.0, 0.9, 4.3], mira: [2.6, 0.5, 1.4], focal: 24, empuje: 0.05 },
      { t: 'p166', pos: [2.1, 0.7, 2.4], mira: [1.7, 0.45, -1.2], focal: 26, mov: 'suave', dur: 0.8, empuje: 0.03 },
      { t: 'p168', pos: [1.5, 0.9, 0.8], mira: [0.8, 0.9, -1.7], focal: 28, mov: 'suave', dur: 0.9, empuje: 0.03 },
      { t: 'p170', a: ['espia', 'cartel_hannover'], alto: 3.7, lado: 0, focal: 35, desplaza: [0, 0.2], dur: 0.45, empuje: 0.04 },
    ],
    actores: {
      espia: { en: 'escritorio', mira: 'der', pose: 'teclear', expresion: 'sospecha', acciones: [{ t: 'p170', expresion: 'codicia' }] },
    },
    efectos: [
      { tipo: 'destello', en: 'modem', t: 'p171' },
      { tipo: 'brillos', en: 'cartel', t: 'p171+0.1', dur: 0.9, escala: 1.4 },
    ],
  },
];
