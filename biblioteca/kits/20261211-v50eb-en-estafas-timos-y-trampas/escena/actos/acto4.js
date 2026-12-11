// acto4 — planos 16 a 20 (p129–p174): el mecanismo. Todo en calle1974 (Nueva York 1974, luz dia).
import { rampa, T } from '../ayudas.js';

// ---- plano 19: la fila de diez (no hay multitud en el plató: son actores del reparto, uno por nombre) ----
// Nueve obedientes con la moneda extendida + el rebelde con los brazos cruzados, al final de la fila.
const FILA = ['extrano', 'tendero', 'peaton', 'tesorero', 'nino', 'alcalde', 'rebelde2', 'excompanero', 'soldado6'];
const pos = (i) => [-2.5 + 0.62 * i, 0, 4.2 - 0.5 * i];
const fila = {};
FILA.forEach((n, i) => {
  fila[n] = {
    en: pos(i), mira: 'izq', pose: 'abajo', expresion: 'neutro',
    acciones: [
      { t: `p157+${(i * 0.06).toFixed(2)}`, pose: 'ofrecer', objeto: 'moneda', expresion: 'contento' },
    ],
  };
});

export default [
  // ===== 16 · p129–p139 · el psicólogo para al peatón y le habla (fundido) =====
  {
    plato: 'calle1974', de: 'p137', transicion: 'fundido',
    camara: [
      { a: ['psicologo', 'peaton'], plano: 'medio', lado: 24, altura: 3, focal: 40, apunta: 0.55, empuje: 0.06 },
      { t: 'p143', a: 'peaton', plano: 'medio', lado: 14, altura: 3, focal: 40, apunta: 0.6, mov: 'suave', dur: 0.7, empuje: 0.05 },
    ],
    actores: {
      psicologo: {
        en: [-1.0, 0, 0.8], mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'pensativo',
        acciones: [
          { t: 'p139', expresion: 'contento' },
          { t: 'p141', pose: 'senalar', objeto: null, expresion: 'contento' },
        ],
      },
      peaton: {
        en: [0.6, 0, 0.8], mira: 'izq', pose: 'abajo', expresion: 'sospecha',
        acciones: [
          { t: 'p141', pose: 'encoger' },
          { t: 'p143', expresion: 'sorpresa' },
        ],
      },
      extrano: {
        en: [-4.2, 0, -0.6], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p137', anda: [4.5, 0, -0.6], dur: 2.9 }],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'psicologo', t: 'p139' },
      { tipo: 'interrogacion', sobre: 'peaton', t: 'p143' },
    ],
  },

  // ===== 17 · p140–p145 · el peatón tiende una moneda al extraño (corte) =====
  {
    plato: 'calle1974', de: 'p146', transicion: 'corte',
    camara: [
      { a: ['peaton', 'extrano'], plano: 'americano', apunta: 0.6, lado: -12, altura: 3, focal: 35, empuje: 0.04 },
      { t: 'p148', a: ['peaton', 'extrano'], plano: 'medio', apunta: 0.7, lado: -12, altura: 3, focal: 40, mov: 'rafaga', empuje: 0.05 },
    ],
    actores: {
      peaton: {
        en: [-0.1, 0, 0.8], mira: 'der', pose: 'ofrecer', objeto: 'moneda', expresion: 'neutro',
        acciones: [
          { t: 'p148', objeto: null, pose: 'abajo', expresion: 'contento' },
        ],
      },
      extrano: {
        en: [1.5, 0, 0.8], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p148', expresion: 'sorpresa', pose: 'ofrecer' },
          { t: 'p149', objeto: 'moneda', pose: 'sostener' },
          { t: 'p151', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', actor: 'extrano', ancla: 'manoDer', t: 'p148', n: 8 },
      { tipo: 'exclamacion', sobre: 'extrano', t: 'p148+0.1' },
    ],
  },

  // ===== 18 · p146–p153 · ropa normal: uno de cada tres obedece (corte) =====
  {
    plato: 'calle1974', de: 'p152', transicion: 'corte',
    camara: [
      { pos: [0.0, 1.4, 6.2], mira: [0.0, 1.2, 0.8], focal: 24, empuje: 0.05 },
      { t: 'p157', a: ['peaton', 'psicologo2'], plano: 'medio', lado: 8, altura: 3, focal: 40, apunta: 0.55, mov: 'rafaga', empuje: 0.05 },
    ],
    actores: {
      psicologo2: {
        en: [-1.75, 0, 1.9], mira: 'der', pose: 'senalar', expresion: 'neutro',
        acciones: [
          { t: 'p155', pose: 'abajo', expresion: 'pensativo' },
        ],
      },
      peaton: {
        en: [-0.4, 0, 0.8], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p154', pose: 'ofrecer', objeto: 'moneda', expresion: 'contento' },
        ],
      },
      rebelde: {
        en: [0.65, 0, 0.8], mira: 'izq', pose: 'abajo', expresion: 'sospecha',
        acciones: [
          { t: 'p154+0.2', pose: 'cruzados', expresion: 'enfado' },
        ],
      },
      rebelde2: {
        en: [1.7, 0, 0.8], mira: 'izq', pose: 'abajo', expresion: 'sospecha',
        acciones: [
          { t: 'p154+0.35', pose: 'cruzados', expresion: 'enfado' },
        ],
      },
    },
    efectos: [
      { tipo: 'enfado', junto: 'rebelde', t: 'p155', dir: 1 },
      { tipo: 'enfado', junto: 'rebelde2', t: 'p155+0.15', dir: 1 },
      { tipo: 'brillos', actor: 'peaton', ancla: 'manoDer', t: 'p157' },
    ],
  },

  // ===== 19 · p154–p162 · uniforme de guardia: casi nueve de cada diez (corte) =====
  {
    plato: 'calle1974', de: 'p159', transicion: 'corte',
    camara: [
      { pos: [0.4, 1.6, 8.0], mira: [0.4, 1.3, 2.0], focal: 24, empuje: 0.03 },
      { t: 'p164', a: 'rebelde', plano: 'medio', lado: -10, altura: 3, focal: 40, apunta: 0.55, mov: 'rafaga', empuje: 0.05 },
    ],
    actores: {
      psicologo3: {
        en: [-3.5, 0, 4.6], mira: 'der', pose: 'senalar', expresion: 'serio',
        acciones: [{ t: 'p162', expresion: 'contento' }],
      },
      ...fila,
      rebelde: {
        en: pos(9), mira: 'izq', pose: 'abajo', expresion: 'sospecha',
        acciones: [
          { t: 'p161+0.3', pose: 'cruzados' },
          { t: 'p164', expresion: 'enfado' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [-2.0, 1.8, 2.0], t: 'p162', n: 10 },
      { tipo: 'monedas', en: [0.2, 1.8, 2.0], t: 'p162+0.1', n: 10 },
      { tipo: 'monedas', en: [2.3, 1.8, 2.0], t: 'p162+0.2', n: 10 },
      { tipo: 'enfado', junto: 'rebelde', t: 'p164', dir: 1 },
    ],
  },

  // ===== 20 · p163–p174 · el semáforo: nadie pide papeles, solo obedece el color (corte) =====
  {
    plato: 'calle1974', de: 'p167', transicion: 'corte',
    camara: [
      { pos: [0.9, 0.4, 1.8], mira: [3.7, 2.8, -2.0], focal: 24, empuje: 0.04 },
      { t: 'p177', pos: [0.8, 1.3, 5.2], mira: [3.0, 1.2, -3.5], focal: 24, mov: 'rafaga', empuje: 0.03 },
    ],
    actores: {
      peaton: {
        en: [1.9, 0, -0.9], mira: 'der', pose: 'abajo', expresion: 'aburrido', cara: [0.5, 0.7],
        acciones: [
          { t: 'p174', pose: 'encoger', expresion: 'sospecha' },
          { t: 'p177', pose: 'abajo', expresion: 'contento', cara: [0.3, 0], anda: [9, 0, -0.9], vel: 1.5 },
        ],
      },
      rebelde2: {
        en: [2.9, 0, -0.6], mira: 'der', pose: 'abajo', expresion: 'neutro', cara: [0.5, 0.7],
        acciones: [
          { t: 'p177', expresion: 'contento', cara: [0.3, 0], anda: [10, 0, -0.6], vel: 1.5 },
        ],
      },
      extrano: {
        en: [5.0, 0, -0.7], mira: 'izq', pose: 'abajo', expresion: 'aburrido', cara: [0.5, 0.7],
        acciones: [
          { t: 'p175', expresion: 'neutro' },
          { t: 'p177', expresion: 'contento', cara: [0.3, 0], anda: [-3, 0, -0.7], vel: 1.5 },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [3.8, 2.6, -1.4], t: 'p177', dur: 1.0, escala: 1.4 },
      { tipo: 'exclamacion', sobre: 'peaton', t: 'p177+0.25' },
    ],
    alFotograma(_, { t, piezas }) {
      // semáforo: rojo hasta p172, verde después
      if (t >= T('p177')) {
        const p = piezas.semaforo.userData.partes;
        p.rojo.visible = false; p.ambar.visible = false; p.verde.visible = true;
      }
      // los coches esperan en el cruce y arrancan en p172
      const k = rampa(t, 'p177', 'p179f+0.4');
      piezas.coche1.position.set(3.0 + 14 * k * k, 0, -3.9);
      piezas.coche2.position.set(7.2 + 14 * k * k, 0, -7.0);
    },
  },
];
