// Acto 3 (planos 10 a 13, palabras 86-110): el ingeniero vendado, los brillos, los ricos que pagan y los primos que cobran.
import { rampa, suave, lleva, esconde, anclaDe } from '../ayudas.js';

export default [
  // ---- plano 10 · p86-p93 · «Llevan a un ingeniero con los ojos vendados» · cerro, día ----
  // La venda es la expresión `dormido` (ojos cerrados) con la cabeza algo inclinada; arnold y slack lo llevan, uno a cada lado.
  {
    plato: 'cerro', de: 'p93', transicion: 'fundido',
    alFotograma(_, { piezas, camara }) { lleva(piezas.venda, anclaDe('ingeniero', 'ojos'), { camara, acerca: 0.08 }); },
    camara: [
      { a: ['arnold', 'ingeniero', 'slack'], alto: 4.2, apunta: 0.5, lado: 32, altura: 5, focal: 35, desplaza: [0, 0.07], sigue: true, empuje: 0.03 },
    ],
    actores: {
      arnold: { en: [-3.9, 0, 1.2], mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [
          { t: 'p93', anda: [-1.2, 0, 1.0], dur: 2.0 },
          { t: 'p96', expresion: 'guino' },
        ] },
      ingeniero: { en: [-3.0, 0, 1.0], mira: 'der', pose: 'abajo', expresion: 'dormido', inclinacion: 4,
        acciones: [
          { t: 'p93', anda: [-0.3, 0, 0.9], dur: 2.0 },
          { t: 'p97', expresion: 'nervioso' },
        ] },
      slack: { en: [-2.1, 0, 0.8], mira: 'der', pose: 'ofrecer', expresion: 'contento',
        acciones: [
          { t: 'p93', anda: [0.5, 0, 0.7], dur: 2.0 },
          { t: 'p98', expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'polvo', actor: 'ingeniero', ancla: 'pies', t: 'p93' },
      { tipo: 'polvo', actor: 'arnold', ancla: 'pies', t: 'p94+0.2' },
      { tipo: 'polvo', actor: 'slack', ancla: 'pies', t: 'p96' },
      { tipo: 'polvo', actor: 'ingeniero', ancla: 'pies', t: 'p96+0.1' },
      { tipo: 'polvo', actor: 'arnold', ancla: 'pies', t: 'p97+0.2' },
      { tipo: 'sudor', sobre: 'ingeniero', t: 'p97', hasta: 'p99' },
    ],
  },

  // ---- plano 11 · p94-p98 · «hay diamantes por todas partes» · cerro, día ----
  // Se queda en su marca, abre los ojos (sorpresa -> codicia) y la cámara baja al suelo lleno de brillos.
  {
    plato: 'cerro', de: 'p99',
    camara: [
      { a: 'ingeniero', alto: 2.7, apunta: 0.55, lado: 6, altura: 10, focal: 35, empuje: 0.05 },
      { t: 'p100', a: [0, 0.5, 1.1], alto: 4.4, apunta: 0.5, lado: 4, altura: 26, focal: 30, dur: 0.45, empuje: 0.04 },
    ],
    actores: {
      ingeniero: { en: 'ingeniero', mira: 'der', pose: 'abajo', expresion: 'dormido', inclinacion: 4,
        acciones: [
          { t: 'p99+0.1', expresion: 'sorpresa', pose: 'arriba', inclinacion: 0, bote: true },
          { t: 'p99', expresion: 'codicia', pose: 'abrir' },
          { t: 'p101', expresion: 'codicia', cara: [0.2, -0.8] },
        ] },
      arnold: { en: [-1.0, 0, 0.7], mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p99', expresion: 'guino', pose: 'senalar' }] },
      slack: { en: [1.0, 0, 0.7], mira: 'izq', pose: 'ofrecer', expresion: 'contento',
        acciones: [{ t: 'p100', expresion: 'risa', pose: 'senalar' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'ingeniero', t: 'p99+0.1', hasta: 'p99' },
      { tipo: 'brillos', en: [0.15, 0.05, 1.5], t: 'p99', dur: 0.8, n: 10, escala: 1.3 },
      { tipo: 'brillos', en: [-0.9, 0.05, 1.6], t: 'p100', dur: 0.8, n: 10, escala: 1.3 },
      { tipo: 'brillos', en: [0.9, 0.05, 1.8], t: 'p101', dur: 0.8, n: 10, escala: 1.3 },
    ],
  },

  // ---- plano 12 · p99-p105 · «Veinticinco ricos ponen ochenta mil cada uno» · banco, interior cálido ----
  // El plató no trae multitud: cuatro ricos del reparto (banquero x3 y el dudoso) en fila tras la mesa, cada uno suelta su
  // fajo en su palabra y la pila de la mesa crece con cada uno.
  {
    plato: 'banco', de: 'p103', transicion: 'fundido',
    camara: [
      { pos: [0.0, 1.55, 3.6], mira: [0.0, 1.2, 0.0], focal: 20, empuje: 0.06 },
    ],
    actores: {
      banquero2: { en: [-1.4, 0, -0.3], mira: 'der', pose: 'abajo', objeto: 'bolsa', expresion: 'codicia',
        acciones: [
          { t: 'p103+0.1', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p107', expresion: 'risa', pose: 'jarras' },
        ] },
      banquero: { en: [-0.48, 0, -0.3], mira: 'der', pose: 'abajo', objeto: 'billete', expresion: 'codicia',
        acciones: [
          { t: 'p104+0.1', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p108', expresion: 'risa', pose: 'jarras' },
        ] },
      banquero3: { en: [0.48, 0, -0.3], mira: 'izq', pose: 'abajo', objeto: 'bolsa', expresion: 'codicia',
        acciones: [
          { t: 'p105', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p108', expresion: 'orgulloso', pose: 'jarras' },
        ] },
      dudoso: { en: [1.4, 0, -0.3], mira: 'izq', pose: 'abajo', objeto: 'billete', expresion: 'nervioso',
        acciones: [
          { t: 'p106', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p106+0.3', expresion: 'codicia' },
          { t: 'p110', expresion: 'contento' },
        ] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'banquero2', ancla: 'manoDer', t: 'p103+0.2', n: 8, desplaza: [0.3, -0.2, 0.3] },
      { tipo: 'billetes', actor: 'banquero', ancla: 'manoDer', t: 'p104+0.2', n: 8, desplaza: [0.2, -0.2, 0.4] },
      { tipo: 'billetes', actor: 'banquero3', ancla: 'manoIzq', t: 'p105', n: 14, desplaza: [-0.2, -0.2, 0.4] },
      { tipo: 'billetes', actor: 'dudoso', ancla: 'manoIzq', t: 'p106+0.1', n: 8, desplaza: [-0.3, -0.1, 0.4] },
      { tipo: 'monedas', en: [0, 0.9, 0.7], t: 'p107', n: 10 },
    ],
    alFotograma(_, { t, piezas }) {
      esconde(piezas.telegrama);
      // la pila de la mesa crece en escalones, uno por cada rico
      const k = suave(t, 'p103', 'p104') * 0.4 + suave(t, 'p104', 'p105') * 0.4 + suave(t, 'p105', 'p106') * 0.6 + suave(t, 'p106', 'p107') * 0.6;
      lleva(piezas.fajos_escritorio, [0.0, 0.76, 0.75], { escala: Math.max(0.01, 0.35 + k * 1.1) });
    },
  },

  // ---- plano 13 · p106-p110 · «los primos cobran seiscientos mil» · banco, interior cálido ----
  // Los primos salen corriendo hacia la puerta con dos maletines, riéndose; ráfaga a los maletines en «seiscientos».
  {
    plato: 'banco', de: 'p111',
    camara: [
      { a: ['arnold', 'slack'], alto: 4.3, apunta: 0.5, lado: 10, altura: 13, focal: 35, desplaza: [0, 0.06], sigue: true, empuje: 0.03 },
      { t: 'p113+0.2', a: ['arnold', 'slack'], alto: 3.9, apunta: 0.5, lado: 14, altura: 12, focal: 35, desplaza: [0, 0.07], sigue: true, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      arnold: { en: [-0.4, 0, 1.3], mira: 'izq', pose: 'sostener', objeto: 'maletin', mano: 'der', expresion: 'risa',
        acciones: [{ t: 'p111', anda: [-3.0, 0, 1.8], dur: 1.6 }] },
      slack: { en: [0.2, 0, 1.4], mira: 'izq', pose: 'sostener', objeto: 'maletin', mano: 'izq', expresion: 'risa',
        acciones: [{ t: 'p111', anda: [-2.4, 0, 1.9], dur: 1.6 }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'arnold', ancla: 'manoDer', t: 'p113', n: 10 },
      { tipo: 'monedas', actor: 'slack', ancla: 'manoIzq', t: 'p114', n: 10 },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.telegrama); },
  },
];
