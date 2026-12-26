// acto2 · planos 7–12 (p45–p97): «soy su hija», el secreto corre por los bancos, la burla y los préstamos.
import { T, anclaDe, lleva } from '../ayudas.js';

const FILA = ['fila1', 'fila2', 'fila3', 'fila4'];

export default [
  // ---- P7 · calle · «Es un secreto: soy su hija» ----
  {
    plato: 'calle', de: 'p42', transicion: 'corte',
    camara: [
      { a: ['cassie', 'conocido'], plano: 'americano', lado: 25, focal: 48, desplaza: [0, 0.07], empuje: 0.04 },
      { t: 'p45', a: ['cassie', 'conocido'], plano: 'medio', lado: 25, focal: 48, desplaza: [0, 0.05], dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      cassie: { en: 'cassie', mira: 'der', pose: 'llamar', expresion: 'pillo', habla: ['p42', 'p47f'],
        acciones: [{ t: 'p45', pose: 'ofrecer', expresion: 'pillo' }] },
      conocido: { en: 'conocido', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p44', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p47', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [{ tipo: 'estrellas', sobre: 'conocido', t: 'p47' }],
  },

  // ---- P8 · banco · «El conocido lo guardó en un banco» ----
  {
    plato: 'banco-cleveland', de: 'p48', transicion: 'fundido',
    camara: [
      { a: ['cajas_cliente', [4.3, 1.4, 2.6]], plano: 'americano', lado: -35, altura: 3, focal: 32, desplaza: [0, 0.02], empuje: 0.05 },
      { t: 'p52', a: ['cajas_cliente', [4.3, 1.4, 2.6]], plano: 'medio', lado: -30, altura: 3, focal: 34, dur: 0.5, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      conocido: { en: 'cajas_cliente', mira: 'der', pose: 'sostener', objeto: 'llave', expresion: 'serio',
        acciones: [{ t: 'p51', pose: 'abrir' }, { t: 'p53', expresion: 'pillo', pose: 'sostener', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', en: [4.2, 1.35, 2.6], t: 'p53', dur: 0.7 }],
  },

  // ---- P9 · banco · «y el secreto llegó a muchos banqueros de Ohio» ----
  {
    plato: 'banco-cleveland', de: 'p55', transicion: 'corte',
    camara: [
      { a: ['fila1', 'fila2'], plano: 'americano', lado: 0, altura: 1, focal: 26, desplaza: [0, 0.03], empuje: 0 },
      { t: 'p57', a: ['fila2', 'fila3'], plano: 'americano', lado: 0, altura: 1, focal: 26, desplaza: [0, 0.03], dur: 1.0, mov: 'suave', empuje: 0 },
      { t: 'p60', a: ['fila3', 'fila4'], plano: 'americano', lado: 0, altura: 1, focal: 26, desplaza: [0, 0.03], dur: 1.0, mov: 'suave', empuje: 0.03 },
    ],
    actores: {
      banquero4: { en: 'fila1', mira: 'der', pose: 'llamar', expresion: 'pillo',
        acciones: [{ t: 'p58', pose: 'cruzados', expresion: 'contento' }] },
      banquero3: { en: 'fila2', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p57', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p59', mira: 'der', pose: 'llamar', expresion: 'pillo' }, { t: 'p61', pose: 'cruzados', expresion: 'contento' }] },
      gordo: { en: 'fila3', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p59', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p61', mira: 'der', pose: 'llamar', expresion: 'pillo' }, { t: 'p63', pose: 'cruzados', expresion: 'contento' }] },
      flaco: { en: 'fila4', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p61', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p63', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'banquero3', t: 'p59' },
      { tipo: 'exclamacion', sobre: 'gordo', t: 'p61' },
      { tipo: 'exclamacion', sobre: 'flaco', t: 'p63' },
    ],
  },

  // ---- P10 · banco · «Uno propuso: “¿Y si le preguntamos a Carnegie?”» ----
  {
    plato: 'banco-cleveland', de: 'p64', transicion: 'corte',
    camara: [
      { a: 'duo1', alto: 2.7, lado: -12, altura: 2, focal: 40, desplaza: [-0.12, 0.02], empuje: 0.04 },
    ],
    actores: {
      flaco: { en: 'duo1', mira: 'izq', pose: 'alto', expresion: 'nervioso', habla: ['p65', 'p70f'],
        acciones: [{ t: 'p68', expresion: 'pensativo' }] },
      gordo: { en: 'duo2', mira: 'izq', espaldas: true, pose: 'cruzados' },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'flaco', t: 'p68' }],
  },

  // ---- P11 · banco · «Su colega se rio: “¿Tú? ¿Y si se ofende? Yo quiero mi comisión”» ----
  {
    plato: 'banco-cleveland', de: 'p71', transicion: 'corte',
    camara: [
      { a: 'duo2', alto: 2.7, lado: 12, altura: 2, focal: 40, desplaza: [0.1, 0.02], empuje: 0.04 },
      { t: 'p80', a: ['duo2', 'duo1'], plano: 'americano', lado: 5, altura: 2, focal: 35, desplaza: [0, 0.05], dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      gordo: { en: 'duo2', mira: 'der', pose: 'jarras', expresion: 'neutro', habla: ['p75', 'p83f'],
        acciones: [{ t: 'p73', expresion: 'risa', bote: true }, { t: 'p75', expresion: 'risa' }, { t: 'p76', expresion: 'sospecha' },
          { t: 'p80', expresion: 'codicia', pose: 'frotar' }] },
      flaco: { en: 'duo1', mira: 'izq', pose: 'alto', expresion: 'nervioso',
        acciones: [{ t: 'p74', pose: 'encoger', expresion: 'nervioso' }, { t: 'p78', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'flaco', t: 'p78', hasta: 'p83' },
      { tipo: 'monedas', actor: 'gordo', ancla: 'manoDer', t: 'p83', n: 10 },
    ],
  },

  // ---- P12 · banco · «Así que le prestaron. Y otro banco. Y otro más» ----
  {
    plato: 'banco-cleveland', de: 'p84', transicion: 'corte',
    camara: [
      { a: ['publico1', 'cajero'], plano: 'americano', lado: -10, altura: 2, focal: 32, desplaza: [0, 0.07], empuje: 0.03 },
      { t: 'p88', a: ['cajero2', 'publico2'], plano: 'americano', lado: 0, altura: 2, focal: 32, desplaza: [0, 0.07], dur: 0.45, mov: 'suave', empuje: 0.03 },
      { t: 'p90f', a: ['publico3', 'cajero3'], plano: 'americano', lado: 8, altura: 2, focal: 32, desplaza: [0, 0.07], dur: 0.6, mov: 'suave', empuje: 0.03 },
    ],
    actores: {
      cassie: { en: 'publico1', mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p87', objeto: 'saco', mano: 'der', pose: 'sostener', expresion: 'contento' },
          { t: 'p88', anda: [-1.25, 0, 0.7], dur: 0.4, mira: 'izq' },
          { t: 'p90', expresion: 'codicia' },
          { t: 'p90f', anda: 'publico3', dur: 0.55 },
          { t: 'p93', expresion: 'contento', bote: true },
        ] },
      gordo: { en: 'cajero', mira: 'der', pose: 'ofrecer', objeto: 'saco', expresion: 'contento',
        acciones: [{ t: 'p87', objeto: null, pose: 'cruzados' }] },
      flaco: { en: 'cajero2', mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p89', pose: 'ofrecer', objeto: 'saco' }, { t: 'p90', objeto: null, pose: 'cruzados' }] },
      banquero3: { en: 'cajero3', mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p92', pose: 'ofrecer', objeto: 'saco' }, { t: 'p93', objeto: null, pose: 'cruzados' }] },
    },
    efectos: [
      { tipo: 'monedas', en: [0.3, 1.5, 0.3], t: 'p87', n: 10 },
      { tipo: 'monedas', en: [-1.25, 1.6, 0.7], t: 'p90', n: 14 },
      { tipo: 'monedas', en: [1.7, 1.6, 0.8], t: 'p93', n: 18 },
    ],
    // los sacos que Cassie va apilando (uno por ventanilla) sobre el brazo y la cabeza
    alFotograma(_, { t, piezas, camara }) {
      const pila = (id, desde, k) => {
        if (t < T(desde)) return;
        const c = anclaDe('cassie', 'pecho');
        lleva(piezas[id], [c[0] + 0.28, c[1] - 0.12 + k * 0.3, c[2] + 0.1], { camara, escala: 0.8 });
      };
      pila('saco1', 'p87', 0);
      pila('saco2', 'p90', 1);
      pila('saco3', 'p93', 2);
    },
  },
];
