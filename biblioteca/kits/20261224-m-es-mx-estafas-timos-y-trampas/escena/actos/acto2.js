// Acto 2 (planos 6-9, palabras 47-85): Tiffany tasa las piedras, el banquero se burla de los dudosos y los primos fingen irse.
import { esconde } from '../ayudas.js';

// En el banco, el telegrama (plano 19) y el costal del escritorio (lo llevan los primos en el 9) no salen aquí.
// El suelo del plató acaba en z = 3,5 y detrás de la cámara no hay nada: un trozo de suelo más lo tapa (`camino`, una vez).
const alargaSuelo = (plato, textura, color, z = 9.5) => {
  if (!plato.piezas.sueloExt) plato.pon(['camino', { id: 'sueloExt', en: [0, 0, z], largo: 12, ancho: 26, textura, color }]);
};
const sinTelegrama = (_, { piezas, plato }) => { esconde(piezas.telegrama); alargaSuelo(plato, 'tablones', '#c0803f'); };

export default [
  // ---- plano 6 · joyería · «El joyero Tiffany las mira: Esta décima parte vale ciento cincuenta mil dólares» ----
  { plato: 'joyeria', de: 'p47', transicion: 'corte',
    alFotograma: (_, { plato }) => alargaSuelo(plato, 'baldosa', '#f6f0e2', 9),
    camara: [
      { pos: [0.0, 1.5, 5.4], mira: [0.0, 0.7, -1.0], focal: 21, empuje: 0.04 },                          // conjunto: Tiffany y los dos banqueros
      { t: 'p52', a: 'tiffany', alto: 2.7, focal: 36, altura: 10, apunta: 0.65, desplaza: [-0.1, 0], empuje: 0.06 },   // medio a Tiffany
      { t: 'p56', a: 'tiffany', plano: 'primer', focal: 50, empuje: 0.05 },                                // «ciento cincuenta»: primer
      { t: 'p58', pos: [0.0, 1.5, 5.4], mira: [0.0, 0.7, -1.0], focal: 21, empuje: 0.05 },                // «mil dólares»: todos
    ],
    actores: {
      tiffany: { en: 'tiffany', mira: 'der', pose: 'sostener', objeto: 'lupa', mano: 'izq', expresion: 'serio',
        habla: ['p52', 'p59f'],
        acciones: [
          { t: 'p50', expresion: 'sospecha', pose: 'alto' },
          { t: 'p52', expresion: 'orgulloso', mira: 'izq', pose: 'alto' },
          { t: 'p56', bote: true },
        ] },
      banquero: { en: [-1.65, 0, 0.6], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p51', expresion: 'sorpresa', pose: 'taparse' }, { t: 'p58', expresion: 'codicia', pose: 'abajo', bote: true }] },
      banquero2: { en: [1.65, 0, 0.6], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p51+0.1', expresion: 'sorpresa' }, { t: 'p58', expresion: 'codicia', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.45, 1.25, -1.4], t: 'p47', dur: 1.2 },
      { tipo: 'exclamacion', sobre: 'banquero', t: 'p57' },
      { tipo: 'exclamacion', sobre: 'banquero2', t: 'p57+0.1' },
      { tipo: 'brillos', en: [0.0, 1.5, -1.8], t: 'p58', dur: 0.9, n: 14 },
      { tipo: 'monedas', en: [0.0, 1.9, -1.4], t: 'p58+0.1', n: 12 },
    ],
    sacudidas: [{ t: 'p58', fuerza: 0.6 }],
  },

  // ---- plano 7 · banco · «Un banquero se ríe de los dudosos» ----
  { plato: 'banco', de: 'p60', transicion: 'corte', alFotograma: sinTelegrama,
    camara: [
      { a: ['banquero', 'dudoso'], alto: 3.3, focal: 35, altura: 3, apunta: 0.55, empuje: 0.09 },
    ],
    actores: {
      banquero: { en: [0.6, 0, 1.8], mira: 'izq', pose: 'jarras', expresion: 'contento',
        acciones: [
          { t: 'p61', expresion: 'risa', pose: 'abajo', bote: true },
          { t: 'p63', bote: true },
          { t: 'p65', bote: true, inclinacion: -6 },
        ] },
      dudoso: { en: [-0.75, 0, 1.8], mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [
          { t: 'p63', pose: 'encoger' },
          { t: 'p65', expresion: 'miedo', tiembla: true, dur: 0.6 },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'dudoso', t: 'p65', hasta: 'p66f' },
      { tipo: 'notas', junto: 'banquero', t: 'p62', dur: 1.2, n: 4 },
    ],
  },

  // ---- plano 8 · banco · «¿Dudar? ¡Si ya las vio Tiffany!» ----
  { plato: 'banco', de: 'p67', transicion: 'corte', alFotograma: sinTelegrama,
    camara: [
      { a: 'banquero', alto: 2.0, focal: 40, lado: 14, apunta: 0.8, empuje: 0.06 },
      { t: 'p71', a: 'dudoso', alto: 1.8, focal: 40, lado: -8, apunta: 0.8, empuje: 0.05 },
    ],
    actores: {
      banquero: { en: [0.6, 0, 1.8], mira: 'izq', pose: 'senalar', expresion: 'enfado', habla: ['p67', 'p72f'],
        acciones: [{ t: 'p70', expresion: 'risa', bote: true }] },
      dudoso: { en: [-0.75, 0, 1.8], mira: 'der', pose: 'encoger', expresion: 'miedo',
        acciones: [{ t: 'p71', expresion: 'nervioso', tiembla: true, dur: 0.6 }] },
    },
    efectos: [
      { tipo: 'enfado', junto: 'banquero', t: 'p67', dir: 1 },
      { tipo: 'exclamacion', sobre: 'dudoso', t: 'p71' },
    ],
    sacudidas: ['p67', { t: 'p69', fuerza: 1.2 }],
  },

  // ---- plano 9 · banco · «Los primos fingen no querer vender, y los banqueros se mueren por comprar» ----
  { plato: 'banco', de: 'p73', transicion: 'corte',
    alFotograma: (_, { piezas, plato }) => { sinTelegrama(_, { piezas, plato }); esconde(piezas.costal); },
    camara: [
      { a: ['arnold', 'slack', 'banquero', 'banquero2'], alto: 4.6, focal: 28, altura: 3, sigue: true, apunta: 0.5, desplaza: [0.02, 0], empuje: 0.03 },
      { t: 'p79', a: ['arnold', 'slack', 'banquero', 'banquero2'], alto: 7.0, focal: 24, altura: 5, lado: -10, sigue: true, apunta: 0.4, desplaza: [0.02, 0], dur: 0.6, mov: 'suave', empuje: 0.03 },
    ],
    actores: {
      arnold: { en: [-0.7, 0, 1.8], mira: 'izq', pose: 'sostener', objeto: 'saco', expresion: 'serio',
        acciones: [{ t: 'p73', anda: [-3.3, 0, 1.8], dur: 3.3 }] },
      slack: { en: [0.0, 0, 1.8], mira: 'izq', pose: 'abajo', expresion: 'serio',
        acciones: [{ t: 'p73', anda: [-2.5, 0, 1.8], dur: 3.3 }, { t: 'p78', cara: [0.6, 0.2] }] },
      banquero: { en: [0.8, 0, 1.8], mira: 'izq', pose: 'sostener', objeto: 'saco', expresion: 'codicia',
        acciones: [{ t: 'p79', anda: [-1.5, 0, 1.8], dur: 1.5 }] },
      banquero2: { en: [1.5, 0, 1.8], mira: 'izq', pose: 'sostener', objeto: 'saco', expresion: 'codicia',
        acciones: [{ t: 'p79+0.15', anda: [-0.5, 0, 1.8], dur: 1.5 }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'banquero', ancla: 'manoDer', t: 'p79', n: 10, hasta: 'p85' },
      { tipo: 'monedas', actor: 'banquero2', ancla: 'manoDer', t: 'p80', n: 10, hasta: 'p85' },
      { tipo: 'polvo', en: [-0.5, 0, 1.8], t: 'p79' },
    ],
    sacudidas: [{ t: 'p79', fuerza: 0.5 }, { t: 'p82', fuerza: 0.5 }],
  },
];
