// acto3 · planos 12–15 (p97–p131): la bronca bajo la farola de Chicago, la «devolución» billete a billete y la vuelta
// triunfal del sheriff a su pueblo. Ver ../../planos.md.
import { entre, anclaDe, lleva, esconde, T } from '../ayudas.js';
import { Pieza } from '../motor/src/motor.js';

// La hoja en blanco («napkins») que el sheriff agita en la mano (plano 12): la misma que salía de la caja.
function hojaBlanca(plato) {
  if (!plato.piezas.acto3_hoja) {
    const g = plato.pon([() => { const p = new Pieza('acto3-hoja'); p.caja({ tam: [0.34, 0.44, 0.012], centro: true, color: '#fbf9f1' }); return p.fin(); }, { id: 'acto3_hoja' }]);
    plato.reposo(plato.piezas.acto3_hoja || g, { visible: false });
  }
  return plato.piezas.acto3_hoja;
}

// La pila de fajos que crece en las manos del sheriff (plano 14): tres montones creados la primera vez que hacen falta,
// ocultos en reposo; en cada fotograma se enseña el que toca según la palabra.
const PILAS = [['acto3_pila1', 1, 'p116+0.25', 'p120+0.25'], ['acto3_pila2', 2, 'p120+0.25', 'p122+0.25'], ['acto3_pila3', 4, 'p122+0.25', 999]];
function pilas(plato) {
  return PILAS.map(([id, n]) => {
    if (!plato.piezas[id]) {
      const p = plato.pon(['fajos', { id, n, tam: 0.18, semilla: 3 }]);
      plato.reposo(plato.piezas[id] || p, { visible: false });
    }
    return plato.piezas[id];
  });
}

// Donde se queda el sheriff tras echarse encima del Conde en «napkins» (p101): a 0,8 m de él, en los planos 13 y 14.
const CERCA = [-0.5, 0, -0.3];

export default [
  // ---- 12 · «Your magic box prints napkins, partner!» — el sheriff agita la hoja en blanco ante el Conde ----
  {
    plato: 'chicago', de: 'p99', transicion: 'corte',
    camara: [
      { a: ['sheriff', 'conde'], plano: 'medio', lado: 15, altura: 4, focal: 45, desplaza: [0.04, 0], empuje: 0.05 },
      { t: 'p103', a: ['sheriff', 'conde'], plano: 'medio', lado: 12, altura: 3, focal: 50, dur: 0.3, sigue: true, empuje: 0.08 },
    ],
    sacudidas: [{ t: 'p103', fuerza: 1.4 }],
    actores: {
      sheriff: {
        en: 'sheriff', mira: 'der', pose: 'sostener', expresion: 'enfado',
        habla: ['p99', 'p104f'],
        acciones: [
          { t: 'p101', pose: 'arriba' },
          { t: 'p103', anda: CERCA, dur: 0.35, expresion: 'grito' },
          { t: 'p104', mira: 'der', bote: true },
        ],
      },
      conde: {
        en: 'conde', mira: 'izq', pose: 'abajo', expresion: 'nervioso',
        acciones: [{ t: 'p103', pose: 'encoger', expresion: 'miedo', bote: true }],
      },
    },
    efectos: [
      { tipo: 'enfado', junto: 'sheriff', t: 'p99', dir: -1, dur: 2.0 },
      { tipo: 'sudor', sobre: 'conde', t: 'p102', dur: 1.8 },
    ],
    alFotograma(_, { t, plato, camara }) {
      const a = anclaDe('sheriff', 'manoDer');
      lleva(hojaBlanca(plato), [a[0] + 0.05, a[1] + 0.18, a[2]], { camara, acerca: 0.1, gira: [0, 0, Math.sin(t * 14) * 14] });
    },
  },

  // ---- 13 · «Sheriff, you must have turned the crank wrong.» — el Conde, tranquilísimo; el sheriff duda ----
  {
    plato: 'chicago', de: 'p105', transicion: 'corte',
    camara: [
      { a: 'conde', plano: 'primer', lado: -12, altura: 3, focal: 50, empuje: 0.05 },
      { t: 'p108', a: 'conde', plano: 'medio', lado: -14, altura: 3, focal: 50, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      conde: {
        en: 'conde', mira: 'izq', pose: 'pensar', expresion: 'contento', habla: ['p105', 'p111f'],
        acciones: [
          { t: 'p106', expresion: 'pillo' },
          { t: 'p108', pose: 'frotar', bote: true },
          { t: 'p109', pose: 'senalar' },
          { t: 'p110', pose: 'frotar', expresion: 'guino' },
          { t: 'p111', pose: 'senalar' },
        ],
      },
      sheriff: {
        en: CERCA, mira: 'der', pose: 'jarras', expresion: 'enfado',
        acciones: [{ t: 'p106', pose: 'cruzados', expresion: 'sospecha' }, { t: 'p110', pose: 'rascar', expresion: 'pensativo', bote: true }],
      },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'sheriff', t: 'p110' }],
  },

  // ---- 14 · «The Count apologizes and counts the money back, bill by bill.» ----
  {
    plato: 'chicago', de: 'p112', transicion: 'corte',
    camara: [
      { a: ['sheriff', 'conde'], plano: 'americano', altura: 6, focal: 40, empuje: 0.04 },
      { t: 'p116', a: [-0.2, 1.0, -0.3], apunta: 0, alto: 1.25, altura: 10, focal: 50, dur: 0.3, empuje: 0.05 },
      { t: 'p122', a: ['sheriff', 'conde'], plano: 'medio', altura: 6, focal: 45, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      sheriff: {
        en: CERCA, mira: 'der', pose: 'cruzados', expresion: 'sospecha',
        acciones: [
          { t: 'p115', pose: 'ofrecer' },
          { t: 'p120', expresion: 'contento', bote: true },
          { t: 'p122', expresion: 'risa' },
        ],
      },
      conde: {
        en: 'conde', mira: 'izq', pose: 'encoger', expresion: 'triste',
        acciones: [
          { t: 'p114', anda: [0.12, 0, -0.35], dur: 0.4 },
          { t: 'p116', pose: 'ofrecer', objeto: 'billete' },
          { t: 'p120', bote: true },
          { t: 'p122', bote: true, expresion: 'guino' },
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', actor: 'sheriff', ancla: 'manoDer', t: 'p116', n: 2, escala: 0.8, semilla: 2, desplaza: [0.1, -0.35, 0] },
      { tipo: 'billetes', actor: 'sheriff', ancla: 'manoDer', t: 'p120', n: 2, escala: 0.8, semilla: 5, desplaza: [0.1, -0.35, 0] },
      { tipo: 'billetes', actor: 'sheriff', ancla: 'manoDer', t: 'p122', n: 2, escala: 0.8, semilla: 7, desplaza: [0.1, -0.35, 0] },
      { tipo: 'brillos', actor: 'sheriff', ancla: 'manoDer', t: 'p122' },
    ],
    alFotograma(_, { t, plato, camara }) {
      const ps = pilas(plato);
      PILAS.forEach(([, , a, b], i) => {
        if (entre(t, a, b)) lleva(ps[i], anclaDe('sheriff', 'manoDer'), { camara, acerca: 0.08 });
        else esconde(ps[i]);
      });
    },
  },

  // ---- 15 · «The sheriff rides home grinning: nobody cons a Texas lawman.» — de vuelta en el pueblo, de día ----
  {
    plato: 'pueblo', de: 'p124', luz: 'dia', multitudes: [], transicion: 'barrido',
    camara: [
      { a: 'anden', plano: 'entero', apunta: 0.5, lado: -20, altura: -5, focal: 26, desplaza: [0, 0.05], empuje: 0.04 },
      { t: 'p130', a: 'anden', plano: 'entero', apunta: 0.5, lado: -14, altura: -7, focal: 30, desplaza: [0, 0.05], mov: 'suave', dur: 1.2, empuje: 0.05 },
    ],
    actores: {
      sheriff: {
        en: 'puerta_vagon', mira: 'der', pose: 'sostener', expresion: 'contento', objeto: 'saco', colorObjeto: '#d8b77d',
        acciones: [
          { t: 'p124+0.05', anda: 'anden', dur: 0.75 },
          { t: 'p128', expresion: 'orgulloso', pose: 'jarras', bote: true },
          { t: 'p133', pose: 'arriba', bote: true, expresion: 'risa' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', actor: 'sheriff', ancla: 'manoDer', t: 'p134' },
      { tipo: 'brillos', sobre: 'sheriff', t: 'p134' },
    ],
  },
];
