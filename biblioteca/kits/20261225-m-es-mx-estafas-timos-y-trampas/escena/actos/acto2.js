// acto2 · planos 7–12 (p45–p97): «soy su hija», el secreto corre por los bancos, la burla y los préstamos.
import { T, anclaDe, lleva } from '../ayudas.js';

const FILA = ['fila1', 'fila2', 'fila3', 'fila4'];

export default [
  // ---- P7 · calle · «Es un secreto: soy su hija» ----
  {
    plato: 'calle', de: 'p45', transicion: 'corte',
    camara: [
      { a: ['cassie', 'conocido'], plano: 'americano', lado: 25, focal: 48, desplaza: [0, 0.07], empuje: 0.04 },
      { t: 'p48', a: ['cassie', 'conocido'], plano: 'medio', lado: 25, focal: 48, desplaza: [0, 0.05], dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      cassie: { en: 'cassie', mira: 'der', pose: 'llamar', expresion: 'pillo', habla: ['p45', 'p50f'],
        acciones: [{ t: 'p48', pose: 'ofrecer', expresion: 'pillo' }] },
      conocido: { en: 'conocido', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p47', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p50', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [{ tipo: 'estrellas', sobre: 'conocido', t: 'p50' }],
  },

  // ---- P8 · banco · «El conocido lo guardó en un banco» ----
  {
    plato: 'banco-cleveland', de: 'p51', transicion: 'fundido',
    camara: [
      { a: ['cajas_cliente', [4.3, 1.4, 2.6]], plano: 'americano', lado: -35, altura: 3, focal: 32, desplaza: [0, 0.02], empuje: 0.05 },
      { t: 'p55', a: ['cajas_cliente', [4.3, 1.4, 2.6]], plano: 'medio', lado: -30, altura: 3, focal: 34, dur: 0.5, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      conocido: { en: 'cajas_cliente', mira: 'der', pose: 'sostener', objeto: 'llave', expresion: 'serio',
        acciones: [{ t: 'p54', pose: 'abrir' }, { t: 'p56', expresion: 'pillo', pose: 'sostener', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', en: [4.2, 1.35, 2.6], t: 'p56', dur: 0.7 }],
  },

  // ---- P9 · banco · «y el secreto llegó a muchos banqueros de Ohio» ----
  {
    plato: 'banco-cleveland', de: 'p58', transicion: 'corte',
    camara: [
      { a: ['fila1', 'fila2'], plano: 'americano', lado: 0, altura: 1, focal: 26, desplaza: [0, 0.03], empuje: 0 },
      { t: 'p60', a: ['fila2', 'fila3'], plano: 'americano', lado: 0, altura: 1, focal: 26, desplaza: [0, 0.03], dur: 1.0, mov: 'suave', empuje: 0 },
      { t: 'p63', a: ['fila3', 'fila4'], plano: 'americano', lado: 0, altura: 1, focal: 26, desplaza: [0, 0.03], dur: 1.0, mov: 'suave', empuje: 0.03 },
    ],
    actores: {
      banquero4: { en: 'fila1', mira: 'der', pose: 'llamar', expresion: 'pillo',
        acciones: [{ t: 'p61', pose: 'cruzados', expresion: 'contento' }] },
      banquero3: { en: 'fila2', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p60', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p62', mira: 'der', pose: 'llamar', expresion: 'pillo' }, { t: 'p64', pose: 'cruzados', expresion: 'contento' }] },
      gordo: { en: 'fila3', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p62', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p64', mira: 'der', pose: 'llamar', expresion: 'pillo' }, { t: 'p66', pose: 'cruzados', expresion: 'contento' }] },
      flaco: { en: 'fila4', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p64', expresion: 'sorpresa', pose: 'arriba' }, { t: 'p66', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'banquero3', t: 'p62' },
      { tipo: 'exclamacion', sobre: 'gordo', t: 'p64' },
      { tipo: 'exclamacion', sobre: 'flaco', t: 'p66' },
    ],
  },

  // ---- P10 · banco · «Uno propuso: “¿Y si le preguntamos a Carnegie?”» ----
  {
    plato: 'banco-cleveland', de: 'p67', transicion: 'corte',
    camara: [
      { a: 'duo1', alto: 2.7, lado: -12, altura: 2, focal: 40, desplaza: [-0.12, 0.02], empuje: 0.04 },
    ],
    actores: {
      flaco: { en: 'duo1', mira: 'izq', pose: 'alto', expresion: 'nervioso', habla: ['p69', 'p74f'],
        acciones: [{ t: 'p72', expresion: 'pensativo' }] },
      gordo: { en: 'duo2', mira: 'izq', espaldas: true, pose: 'cruzados' },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'flaco', t: 'p72' }],
  },

  // ---- P11 · banco · «Su colega se rio: “¿Tú? ¿Y si se ofende? Yo quiero mi comisión”» ----
  {
    plato: 'banco-cleveland', de: 'p75', transicion: 'corte',
    camara: [
      { a: 'duo2', alto: 2.7, lado: 12, altura: 2, focal: 40, desplaza: [0.1, 0.02], empuje: 0.04 },
      { t: 'p84', a: ['duo2', 'duo1'], plano: 'americano', lado: 5, altura: 2, focal: 35, desplaza: [0, 0.05], dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      gordo: { en: 'duo2', mira: 'der', pose: 'jarras', expresion: 'neutro', habla: ['p79', 'p87f'],
        acciones: [{ t: 'p77', expresion: 'risa', bote: true }, { t: 'p79', expresion: 'risa' }, { t: 'p80', expresion: 'sospecha' },
          { t: 'p84', expresion: 'codicia', pose: 'frotar' }] },
      flaco: { en: 'duo1', mira: 'izq', pose: 'alto', expresion: 'nervioso',
        acciones: [{ t: 'p78', pose: 'encoger', expresion: 'nervioso' }, { t: 'p82', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'flaco', t: 'p82', hasta: 'p87' },
      { tipo: 'monedas', actor: 'gordo', ancla: 'manoDer', t: 'p87', n: 10 },
    ],
  },

  // ---- P12 · banco · «Así que le prestaron. Y otro banco. Y otro más» ----
  {
    plato: 'banco-cleveland', de: 'p88', transicion: 'corte',
    camara: [
      { a: ['publico1', 'cajero'], plano: 'americano', lado: -10, altura: 2, focal: 32, desplaza: [0, 0.07], empuje: 0.03 },
      { t: 'p92', a: ['cajero2', 'publico2'], plano: 'americano', lado: 0, altura: 2, focal: 32, desplaza: [0, 0.07], dur: 0.45, mov: 'suave', empuje: 0.03 },
      { t: 'p94f', a: ['publico3', 'cajero3'], plano: 'americano', lado: 8, altura: 2, focal: 32, desplaza: [0, 0.07], dur: 0.6, mov: 'suave', empuje: 0.03 },
    ],
    actores: {
      cassie: { en: 'publico1', mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p91', objeto: 'saco', mano: 'der', pose: 'sostener', expresion: 'contento' },
          { t: 'p92', anda: [-1.25, 0, 0.7], dur: 0.4, mira: 'izq' },
          { t: 'p94', expresion: 'codicia' },
          { t: 'p94f', anda: 'publico3', dur: 0.55 },
          { t: 'p97', expresion: 'contento', bote: true },
        ] },
      gordo: { en: 'cajero', mira: 'der', pose: 'ofrecer', objeto: 'saco', expresion: 'contento',
        acciones: [{ t: 'p91', objeto: null, pose: 'cruzados' }] },
      flaco: { en: 'cajero2', mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p93', pose: 'ofrecer', objeto: 'saco' }, { t: 'p94', objeto: null, pose: 'cruzados' }] },
      banquero3: { en: 'cajero3', mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p96', pose: 'ofrecer', objeto: 'saco' }, { t: 'p97', objeto: null, pose: 'cruzados' }] },
    },
    efectos: [
      { tipo: 'monedas', en: [0.3, 1.5, 0.3], t: 'p91', n: 10 },
      { tipo: 'monedas', en: [-1.25, 1.6, 0.7], t: 'p94', n: 14 },
      { tipo: 'monedas', en: [1.7, 1.6, 0.8], t: 'p97', n: 18 },
    ],
    // los sacos que Cassie va apilando (uno por ventanilla) sobre el brazo y la cabeza
    alFotograma(_, { t, piezas, camara }) {
      const pila = (id, desde, k) => {
        if (t < T(desde)) return;
        const c = anclaDe('cassie', 'pecho');
        lleva(piezas[id], [c[0] + 0.28, c[1] - 0.12 + k * 0.3, c[2] + 0.1], { camara, escala: 0.8 });
      };
      pila('saco1', 'p91', 0);
      pila('saco2', 'p94', 1);
      pila('saco3', 'p97', 2);
    },
  },
];
