// Acto 4 · planos 14-18 (palabras 111-175): la pregunta del geólogo, el mecanismo, las frutas, el hormiguero y la piedra tallada.
import { T, rampa, suave, pulso, anclaDe, lleva, esconde } from '../ayudas.js';

const TOCON = [1.6, 0.55, -0.8];          // origen de la pieza `piedras` (centro de la tapa del tocón)
const HORM = [-0.6, 0, 1.0];              // origen del hormiguero con id
const aLocal = (p, o) => [p[0] - o[0], p[1] - o[1], p[2] - o[2]];
const suma = (p, d) => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];

export default [
  // ---------------------------------------------------------------- 14 · p111–p125 · la pregunta
  {
    plato: 'campamento', de: 'p117', transicion: 'corte',
    camara: [
      { a: 'geologo', alto: 2.5, apunta: 0.58, lado: -8, focal: 40, empuje: 0.05 },
      { t: 'p122', a: [0.95, 1.2, 0.8], alto: 2.0, apunta: 0, lado: -4, focal: 40, mov: 'corte', empuje: 0.05 },
    ],
    actores: {
      geologo: {
        en: [0.75, 0, 0.55], mira: 'der', pose: 'pensar', expresion: 'pensativo', cara: [0.5, 0.1], habla: true,
        acciones: [
          { t: 'p119', expresion: 'sospecha', pose: 'cruzados' },
          { t: 'p122', pose: 'alto', expresion: 'sospecha', cara: [0.3, 0.3] },
          { t: 'p127', expresion: 'sorpresa' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'geologo', t: 'p119' },
      { tipo: 'brillos', actor: 'geologo', ancla: 'manoDer', desplaza: [-0.17, 0.12, 0.15], t: 'p124', dur: 0.7, n: 3, escala: 0.6 },
      { tipo: 'brillos', actor: 'geologo', ancla: 'manoDer', desplaza: [0, 0.24, 0.15], t: 'p125', dur: 0.7, n: 3, escala: 0.6, color: '#ff3a5a' },
      { tipo: 'brillos', actor: 'geologo', ancla: 'manoDer', desplaza: [0.17, 0.12, 0.15], t: 'p127', dur: 0.7, n: 3, escala: 0.6, color: '#4a7aff' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const pp = piezas.piedras.userData.partes;
      esconde(pp.roca); esconde(pp.brasas); esconde(pp.vapor); esconde(piezas.rama);
      if (t >= T('p122')) {
        const P = suma(anclaDe('geologo', 'manoDer'), [0, 0.08, 0.12]);
        const b = (f) => 0.012 * Math.sin((t - T('p122')) * 5 + f);
        lleva(pp.diamante, aLocal(suma(P, [-0.17, b(0), 0]), TOCON), { camara, escala: 0.7 });
        lleva(pp.rubi, aLocal(suma(P, [0, 0.1 + b(2), 0]), TOCON), { camara, escala: 0.7 });
        lleva(pp.zafiro, aLocal(suma(P, [0.17, b(4), 0]), TOCON), { camara, escala: 0.7 });
      }
    },
  },

  // ---------------------------------------------------------------- 15 · p126–p137 · calor y presión
  {
    plato: 'campamento', de: 'p133', transicion: 'corte',
    camara: [
      { a: [1.15, 0.5, -0.5], alto: 4.0, apunta: 0, lado: -12, altura: 6, focal: 35, empuje: 0.03 },
      { t: 'p140', a: [1.1, 0.5, -0.6], alto: 3.8, apunta: 0, lado: -10, altura: 6, focal: 35, mov: 'suave', dur: 1.2, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p144', fuerza: 1.4 }],
    actores: {
      geologo: {
        en: [0.5, 0, -0.2], mira: 'der', pose: 'senalar', expresion: 'orgulloso', habla: true,
        acciones: [{ t: 'p140', expresion: 'contento' }, { t: 'p144', expresion: 'orgulloso' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [1.6, 0.85, -0.8], t: 'p136', dur: 1.2, n: 6 },
      { tipo: 'humo', en: [2.05, 0.6, -0.8], t: 'p136', dur: 3, escala: 0.6 },
      { tipo: 'fuego', en: [1.6, 0.56, -0.8], t: 'p140', dur: 2, escala: 0.55 },
      { tipo: 'onda', en: [1.15, 0.58, -0.8], t: 'p144+0.08', escala: 0.5 },
      { tipo: 'chispas', en: [1.15, 0.8, -0.8], t: 'p144+0.08', n: 8 },
    ],
    alFotograma(_, { t, piezas }) {
      const pp = piezas.piedras.userData.partes;
      esconde(piezas.rama);
      if (t < T('p136')) esconde(pp.vapor);
      if (t < T('p140')) esconde(pp.brasas);
      if (t < T('p143+0.1')) esconde(pp.roca);
      else {
        const k = rampa(t, 'p143+0.1', 'p144+0.08');
        pp.roca.position.y = 0.25 + (1 - k * k) * 0.9;
      }
    },
  },

  // ---------------------------------------------------------------- 16 · p138–p148 · manzanas, mangos y plátanos
  {
    plato: 'campamento', de: 'p145', transicion: 'corte',
    camara: [
      { a: [0.45, 1.05, 0.3], alto: 3.0, apunta: 0, lado: -4, focal: 40, empuje: 0.05 },
    ],
    actores: {
      geologo: {
        en: [1.1, 0, 0.1], mira: 'izq', pose: 'senalar', expresion: 'sospecha', habla: true,
        acciones: [{ t: 'p148', expresion: 'pensativo' }, { t: 'p152', expresion: 'sorpresa' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0.0, 1.2, 0.2], t: 'p148', dur: 0.6, n: 3 },
      { tipo: 'brillos', en: [0.3, 1.2, 0.2], t: 'p149', dur: 0.6, n: 3 },
      { tipo: 'brillos', en: [0.6, 1.2, 0.2], t: 'p151', dur: 0.6, n: 3 },
      { tipo: 'interrogacion', sobre: 'geologo', t: 'p153' },
    ],
    alFotograma(_, { t, piezas }) {
      const pp = piezas.piedras.userData.partes;
      esconde(pp.roca); esconde(pp.brasas); esconde(pp.vapor);
      const r = piezas.rama.userData.partes;
      const pop = (parte, p) => { parte.scale.setScalar(1 + 0.45 * pulso(t, p, p + '+0.35')); };
      pop(r.manzana, 'p148'); pop(r.mango, 'p149'); pop(r.platano, 'p151');
    },
  },

  // ---------------------------------------------------------------- 17 · p149–p162 · el agujerito con la gema
  {
    plato: 'cerro', de: 'p156', transicion: 'fundido', luz: 'amanecer',
    grado: { exposicion: 1.18, saturacion: 1.12 },
    camara: [
      { a: [-0.1, 0.29, 1.0], alto: 2.8, apunta: 0, lado: -8, altura: 14, focal: 35, empuje: 0.04 },
      { t: 'p160', a: [-0.6, 0.2, 1.0], alto: 0.7, apunta: 0, lado: 8, altura: 18, focal: 40, dur: 0.35, empuje: 0.05 },
      { t: 'p169', a: [-0.5, 0.3, 1.0], alto: 0.9, apunta: 0, lado: 6, altura: 20, focal: 40, dur: 0.25, empuje: 0.04 },
    ],
    actores: {
      geologo: {
        en: [0.35, 0, 1.0], mira: 'izq', agachado: true, objeto: 'lupa', expresion: 'pensativo', habla: true,
        acciones: [{ t: 'p160', expresion: 'sorpresa' }, { t: 'p169', expresion: 'sospecha' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-0.63, 0.28, 1.04], t: 'p164', dur: 1.2, n: 5, color: '#ff6a86' },
    ],
    alFotograma(_, { t, piezas }) {
      const h = piezas.hormiguero.userData.partes;
      const k = suave(t, 'p169', 'p171');
      h.palo.position.y += -0.3 * k;
      h.palo.rotation.z += 0.3 * k;
      h.gema.position.y += -0.08 * suave(t, 'p170', 'p171f');
    },
  },

  // ---------------------------------------------------------------- 18 · p163–p175 · la piedra tallada
  {
    plato: 'cerro', de: 'p173', transicion: 'corte', luz: 'amanecer',
    grado: { exposicion: 1.18, saturacion: 1.12 },
    camara: [
      { a: ['ayudante', 'geologo'], plano: 'americano', apunta: 0.55, lado: 10, altura: 4, focal: 35, empuje: 0.04 },
      { t: 'p182', a: [-0.95, 1.4, 0.6], alto: 2.0, apunta: 0, lado: 10, altura: 4, focal: 35, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      ayudante: {
        en: [-0.9, 0, 0.6], mira: 'der', pose: 'sostener', expresion: 'serio', habla: ['p175', 'p185f'],
        acciones: [{ t: 'p177', pose: 'arriba', expresion: 'grito' }],
      },
      geologo: {
        en: [0.2, 0, 0.9], mira: 'izq', expresion: 'neutro', cara: [0.5, 0],
        acciones: [{ t: 'p176', expresion: 'sorpresa' }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'geologo', t: 'p176' },
      { tipo: 'brillos', actor: 'ayudante', ancla: 'manoDer', t: 'p182', dur: 1.2, n: 6 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const h = piezas.hormiguero.userData.partes;
      const m = anclaDe('ayudante', 'manoDer');
      lleva(h.gema, aLocal(suma(m, [0, 0.1, 0.1]), HORM), { camara, escala: 2.2 });
    },
  },
];
