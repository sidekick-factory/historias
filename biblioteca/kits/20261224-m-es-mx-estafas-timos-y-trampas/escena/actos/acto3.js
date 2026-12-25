// Acto 3 (planos 10 a 13, palabras 86-110): el ingeniero vendado, los brillos, los ricos que pagan y los primos que cobran.
import { rampa, suave, lleva, esconde, anclaDe } from '../ayudas.js';

export default [
  // ---- plano 10 · p86-p93 · «Llevan a un ingeniero con los ojos vendados» · cerro, día ----
  // La venda es la expresión `dormido` (ojos cerrados) con la cabeza algo inclinada; arnold y slack lo llevan, uno a cada lado.
  {
    plato: 'cerro', de: 'p86', transicion: 'fundido',
    alFotograma(_, { piezas, camara }) { lleva(piezas.venda, anclaDe('ingeniero', 'ojos'), { camara, acerca: 0.08 }); },
    camara: [
      { a: ['arnold', 'ingeniero', 'slack'], alto: 4.2, apunta: 0.5, lado: 32, altura: 5, focal: 35, desplaza: [0, 0.07], sigue: true, empuje: 0.03 },
    ],
    actores: {
      arnold: { en: [-3.9, 0, 1.2], mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [
          { t: 'p86', anda: [-1.2, 0, 1.0], dur: 2.0 },
          { t: 'p91', expresion: 'guino' },
        ] },
      ingeniero: { en: [-3.0, 0, 1.0], mira: 'der', pose: 'abajo', expresion: 'dormido', inclinacion: 4,
        acciones: [
          { t: 'p86', anda: [-0.3, 0, 0.9], dur: 2.0 },
          { t: 'p92', expresion: 'nervioso' },
        ] },
      slack: { en: [-2.1, 0, 0.8], mira: 'der', pose: 'ofrecer', expresion: 'contento',
        acciones: [
          { t: 'p86', anda: [0.5, 0, 0.7], dur: 2.0 },
          { t: 'p93', expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'polvo', actor: 'ingeniero', ancla: 'pies', t: 'p87' },
      { tipo: 'polvo', actor: 'arnold', ancla: 'pies', t: 'p88+0.2' },
      { tipo: 'polvo', actor: 'slack', ancla: 'pies', t: 'p90' },
      { tipo: 'polvo', actor: 'ingeniero', ancla: 'pies', t: 'p91+0.1' },
      { tipo: 'polvo', actor: 'arnold', ancla: 'pies', t: 'p92+0.2' },
      { tipo: 'sudor', sobre: 'ingeniero', t: 'p92', hasta: 'p94' },
    ],
  },

  // ---- plano 11 · p94-p98 · «hay diamantes por todas partes» · cerro, día ----
  // Se queda en su marca, abre los ojos (sorpresa -> codicia) y la cámara baja al suelo lleno de brillos.
  {
    plato: 'cerro', de: 'p94',
    camara: [
      { a: 'ingeniero', alto: 2.7, apunta: 0.55, lado: 6, altura: 10, focal: 35, empuje: 0.05 },
      { t: 'p96', a: [0, 0.5, 1.1], alto: 4.4, apunta: 0.5, lado: 4, altura: 26, focal: 30, dur: 0.45, empuje: 0.04 },
    ],
    actores: {
      ingeniero: { en: 'ingeniero', mira: 'der', pose: 'abajo', expresion: 'dormido', inclinacion: 4,
        acciones: [
          { t: 'p94+0.1', expresion: 'sorpresa', pose: 'arriba', inclinacion: 0, bote: true },
          { t: 'p95', expresion: 'codicia', pose: 'abrir' },
          { t: 'p97', expresion: 'codicia', cara: [0.2, -0.8] },
        ] },
      arnold: { en: [-1.0, 0, 0.7], mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p95', expresion: 'guino', pose: 'senalar' }] },
      slack: { en: [1.0, 0, 0.7], mira: 'izq', pose: 'ofrecer', expresion: 'contento',
        acciones: [{ t: 'p96', expresion: 'risa', pose: 'senalar' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'ingeniero', t: 'p94+0.1', hasta: 'p95' },
      { tipo: 'brillos', en: [0.15, 0.05, 1.5], t: 'p95', dur: 0.8, n: 10, escala: 1.3 },
      { tipo: 'brillos', en: [-0.9, 0.05, 1.6], t: 'p96', dur: 0.8, n: 10, escala: 1.3 },
      { tipo: 'brillos', en: [0.9, 0.05, 1.8], t: 'p97', dur: 0.8, n: 10, escala: 1.3 },
    ],
  },

  // ---- plano 12 · p99-p105 · «Veinticinco ricos ponen ochenta mil cada uno» · banco, interior cálido ----
  // El plató no trae multitud: cuatro ricos del reparto (banquero x3 y el dudoso) en fila tras la mesa, cada uno suelta su
  // fajo en su palabra y la pila de la mesa crece con cada uno.
  {
    plato: 'banco', de: 'p99', transicion: 'fundido',
    camara: [
      { pos: [0.0, 1.55, 3.6], mira: [0.0, 1.2, 0.0], focal: 20, empuje: 0.06 },
    ],
    actores: {
      banquero2: { en: [-1.4, 0, -0.3], mira: 'der', pose: 'abajo', objeto: 'bolsa', expresion: 'codicia',
        acciones: [
          { t: 'p99+0.1', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p103', expresion: 'risa', pose: 'jarras' },
        ] },
      banquero: { en: [-0.48, 0, -0.3], mira: 'der', pose: 'abajo', objeto: 'billete', expresion: 'codicia',
        acciones: [
          { t: 'p100+0.1', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p104', expresion: 'risa', pose: 'jarras' },
        ] },
      banquero3: { en: [0.48, 0, -0.3], mira: 'izq', pose: 'abajo', objeto: 'bolsa', expresion: 'codicia',
        acciones: [
          { t: 'p101', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p104', expresion: 'orgulloso', pose: 'jarras' },
        ] },
      dudoso: { en: [1.4, 0, -0.3], mira: 'izq', pose: 'abajo', objeto: 'billete', expresion: 'nervioso',
        acciones: [
          { t: 'p102', pose: 'ofrecer', objeto: null, bote: true },
          { t: 'p102+0.3', expresion: 'codicia' },
          { t: 'p105', expresion: 'contento' },
        ] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'banquero2', ancla: 'manoDer', t: 'p99+0.2', n: 8, desplaza: [0.3, -0.2, 0.3] },
      { tipo: 'billetes', actor: 'banquero', ancla: 'manoDer', t: 'p100+0.2', n: 8, desplaza: [0.2, -0.2, 0.4] },
      { tipo: 'billetes', actor: 'banquero3', ancla: 'manoIzq', t: 'p101', n: 14, desplaza: [-0.2, -0.2, 0.4] },
      { tipo: 'billetes', actor: 'dudoso', ancla: 'manoIzq', t: 'p102+0.1', n: 8, desplaza: [-0.3, -0.1, 0.4] },
      { tipo: 'monedas', en: [0, 0.9, 0.7], t: 'p103', n: 10 },
    ],
    alFotograma(_, { t, piezas }) {
      esconde(piezas.telegrama);
      // la pila de la mesa crece en escalones, uno por cada rico
      const k = suave(t, 'p99', 'p100') * 0.4 + suave(t, 'p100', 'p101') * 0.4 + suave(t, 'p101', 'p102') * 0.6 + suave(t, 'p102', 'p103') * 0.6;
      lleva(piezas.fajos_escritorio, [0.0, 0.76, 0.75], { escala: Math.max(0.01, 0.35 + k * 1.1) });
    },
  },

  // ---- plano 13 · p106-p110 · «los primos cobran seiscientos mil» · banco, interior cálido ----
  // Los primos salen corriendo hacia la puerta con dos maletines, riéndose; ráfaga a los maletines en «seiscientos».
  {
    plato: 'banco', de: 'p106',
    camara: [
      { a: ['arnold', 'slack'], alto: 4.3, apunta: 0.5, lado: 10, altura: 13, focal: 35, desplaza: [0, 0.06], sigue: true, empuje: 0.03 },
      { t: 'p108+0.2', a: ['arnold', 'slack'], alto: 3.9, apunta: 0.5, lado: 14, altura: 12, focal: 35, desplaza: [0, 0.07], sigue: true, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      arnold: { en: [-0.4, 0, 1.3], mira: 'izq', pose: 'sostener', objeto: 'maletin', mano: 'der', expresion: 'risa',
        acciones: [{ t: 'p106', anda: [-3.0, 0, 1.8], dur: 1.6 }] },
      slack: { en: [0.2, 0, 1.4], mira: 'izq', pose: 'sostener', objeto: 'maletin', mano: 'izq', expresion: 'risa',
        acciones: [{ t: 'p106', anda: [-2.4, 0, 1.9], dur: 1.6 }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'arnold', ancla: 'manoDer', t: 'p108', n: 10 },
      { tipo: 'monedas', actor: 'slack', ancla: 'manoIzq', t: 'p109', n: 10 },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.telegrama); },
  },
];
