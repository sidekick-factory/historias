// acto1 — planos 1-6 (palabras 0-49, 0,0-14,5 s): el circo en fiesta, los carros, el foro (días cortos → luz), la calle y la burla.
import foro from '../platos/foro.js';
import { T, rampa } from '../ayudas.js';

// ---- plano 2: los carros (corren hacia +X; el caballo va 3,7 m por delante) ----
const VEL = 24;                                   // m/s
const SALIDA = { carro1: -16, carro2: -24, carro3: -32 };
const X0 = { 1: -2, 2: -6.5, 3: -11 };
const Z = { 1: -1.1, 2: 0.4, 3: 1.9 };
function carros(t, piezas) {
  const s = Math.max(0, t - T('p10'));
  for (const k of [1, 2, 3]) {
    const x = X0[k] + VEL * s * (1 + 0.02 * k);    // ya vienen lanzados
    const c = piezas['carro' + k], h = piezas['tiro' + k];
    if (c) {
      c.position.x = x;
      const gira = -(x - SALIDA['carro' + k]) / 0.55;
      if (c.userData.partes?.rueda_izq) c.userData.partes.rueda_izq.rotation.z = gira;
      if (c.userData.partes?.rueda_der) c.userData.partes.rueda_der.rotation.z = gira;
    }
    if (h) h.position.x = x + 3.7;
  }
}
// en los planos 1 y 3-... los carros ya no están en la vista; en el 1 se quedan parados en su salida (reposo)

export default [
  // ============ 1 · «Rome's calendar marked December twenty-fifth as the sun's birthday» ============
  {
    plato: 'circo', de: 0, a: 'p10',
    camara: [
      { pos: [2.4, 2.0, 9.2], mira: [0.6, 1.9, 4.5], focal: 30, empuje: 0.05 },
      { t: 'p5', pos: [1.6, 1.9, 10.5], mira: [0.5, 1.6, 4.5], focal: 32, dur: 1.4, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      sol: {
        en: 'tarima', mira: 'der', pose: 'celebrar', expresion: 'contento', objeto: 'taza', mano: 'der',
        habla: false,
        acciones: [
          { t: 'p3', expresion: 'risa', bote: true },
          { t: 'p8', mira: 'izq', bote: true },
          { t: 'p9', expresion: 'orgulloso', salta: 0.25, dur: 0.5 },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'sol', t: 0, dur: 3.1, n: 12 },
      { tipo: 'notas', junto: 'sol', t: 'p1', dur: 2, dir: 1 },
      { tipo: 'notas', junto: 'sol', t: 'p6', dur: 1.5, dir: -1 },
    ],
  },

  // ============ 2 · «with thirty chariot races» ============
  {
    plato: 'circo', de: 'p10',
    transicion: 'corte',
    camara: [
      { pos: [-1, 1.9, 12], mira: [3, 1.1, 0.4], focal: 22 },
      { t: 'p10', pos: [21, 1.9, 12], mira: [25, 1.1, 0.4], focal: 22, dur: 1.35, mov: 'lineal' },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [-8, 0, 1.0], t: 'p10', dur: 1.2, escala: 1.6 },
      { tipo: 'polvo', en: [2, 0, 1.0], t: 'p11+0.1', dur: 1.2, escala: 1.8 },
      { tipo: 'polvo', en: [12, 0, 1.0], t: 'p12+0.2', dur: 1.2, escala: 1.8 },
      { tipo: 'velocidad', en: [-2, 1.2, 1.0], t: 'p10+0.2', dur: 1.0, escala: 2.4 },
      { tipo: 'velocidad', en: [9, 1.2, 1.0], t: 'p12', dur: 1.0, escala: 2.4 },
    ],
    alFotograma(_, { t, piezas }) { carros(t, piezas); },
  },

  // ============ 3 · «You see, the days had shrunk for months» (foro, atardecer) ============
  {
    plato: 'foro', de: 'p15',
    luz: foro.luces.atardecer,
    transicion: 'destello',
    camara: [
      { pos: [0.0, 1.2, 4.3], mira: [0.0, 1.3, 0], focal: 30, empuje: 0.05 },
    ],
    actores: {
      vec: { en: 'vec', mira: 'izq', pose: 'abajo', expresion: 'neutro', objeto: null,
        acciones: [
          { t: 'p17', expresion: 'triste' },
          { t: 'p19', pose: 'encoger', expresion: 'triste', bote: true },
        ] },
      sen: { en: 'sen', mira: 'der', pose: 'cruzados', expresion: 'neutro', habla: ['p15', 'p21f'],
        acciones: [
          { t: 'p19', expresion: 'serio', pose: 'encoger' },
        ] },
    },
    efectos: [
      { tipo: 'humo', actor: 'vec', ancla: 'boca', t: 'p16', dur: 1.2, escala: 0.5 },
      { tipo: 'humo', actor: 'sen', ancla: 'boca', t: 'p18', dur: 1.2, escala: 0.5 },
      { tipo: 'humo', actor: 'vec', ancla: 'boca', t: 'p20', dur: 1.4, escala: 0.55 },
    ],
  },

  // ============ 4 · «and right then, the light started winning again» (atardecer → amanecer) ============
  {
    plato: 'foro', de: 'p22',
    luz: { de: foro.luces.atardecer, a: foro.luces.amanecer, desde: 'p22', hasta: 'p27' },
    camara: [
      { pos: [1.5, 0.4, -3.5], mira: [0.5, 9, -22], focal: 24, empuje: 0.03 },
      { t: 'p27', pos: [1.5, 0.5, -4.2], mira: [-0.5, 11, -22], focal: 24, dur: 1.6, mov: 'suave', empuje: 0.02 },
    ],
    actores: {
      vec: { en: [0.6, 0, -6.5], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p24', pose: 'arriba', expresion: 'contento', salta: 0.3, dur: 0.5 },
          { t: 'p28', expresion: 'risa', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [-2, 6, -22], t: 'p24', dur: 2.2, n: 18, escala: 2.2 },
      { tipo: 'brillos', sobre: 'vec', t: 'p27', dur: 1.5, n: 8 },
    ],
  },

  // ============ 5 · «A senator spots his Christian neighbor and laughs» (calle) ============
  {
    plato: 'calle', de: 'p30',
    transicion: 'fundido',
    camara: [
      { pos: [0.1, 1.5, 3.0], mira: [0.1, 1.2, -1.2], focal: 24, empuje: 0.04 },
      { t: 'p37', a: 'sen', plano: 'medio', lado: -14, apunta: 0.6, focal: 40, dur: 0.5 },
    ],
    actores: {
      sen: { en: 'sen', mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p32', expresion: 'sorpresa', mira: 'der' },
          { t: 'p35', pose: 'senalar', expresion: 'pillo' },
          { t: 'p38', expresion: 'risa', bote: true },
        ] },
      vec: { en: [3.0, 0, -1.2], mira: 'izq', pose: 'abajo', expresion: 'neutro', objeto: 'pergamino',
        acciones: [
          { t: 'p30', anda: 'vec', dur: 2.3 },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'sen', t: 'p32', dur: 1.0 },
      { tipo: 'estrellas', junto: 'sen', t: 'p38+0.1', dur: 1.2, dir: 1 },
    ],
  },

  // ============ 6 · «"Jesus gets the same birthday as our sun? Did you steal our party?"» ============
  {
    plato: 'calle', de: 'p40',
    camara: [
      { pos: [0.0, 1.55, 2.4], mira: [0.0, 1.45, -1.0], focal: 32, empuje: 0.04, foco: 'sen' },
      { t: 'p48', a: 'vec', plano: 'primer', lado: 10, apunta: 0.78, focal: 50, dur: 0.35 },
    ],
    actores: {
      sen: { en: [-0.6, 0, -0.6], mira: 'der', pose: 'senalar', expresion: 'pillo', habla: ['p40', 'p51f'],
        acciones: [
          { t: 'p43', pose: 'jarras' },
          { t: 'p47', expresion: 'enfado', pose: 'senalar', bote: true },
        ] },
      vec: { en: [0.9, 0, -2.6], mira: 'izq', pose: 'abajo', expresion: 'neutro', objeto: 'pergamino',
        acciones: [
          { t: 'p46', expresion: 'serio' },
          { t: 'p49', expresion: 'sorpresa' },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'sen', t: 'p43', dur: 1.2 },
      { tipo: 'interrogacion', sobre: 'vec', t: 'p50', dur: 1.2 },
    ],
  },
];
