// acto2: la escalada (planos 8-14, p71-p131): Londres, el sello «NO EXISTE», el coronel, el tribunal secreto, la crisis.
import { rampa, suave } from '../ayudas.js';

// Una pieza suelta para un plano: se crea la primera vez que hace falta y en reposo está oculta.
function suelta(plato, id, entrada) {
  let g = plato.piezas[id];
  if (!g) { g = plato.pon([entrada[0], { ...entrada[1], id }]); plato.reposo(g, { visible: false }); }
  return g;
}

export default [
  // ---- 8 · Oscar vive como un rey en Londres; llueve dinero en p80 ----
  {
    plato: 'londres', de: 'p71', transicion: 'fundido',
    camara: [
      { a: [0, 1.15, -1.3], apunta: 0, alto: 3.2, lado: 6, altura: 4, focal: 36, empuje: 0.04 },
      { t: 'p80', a: [-0.1, 1.3, -1.7], apunta: 0, alto: 3.9, lado: -16, altura: 6, focal: 32, dur: 0.35, empuje: 0.03 },
      { t: 'p84', a: [0, 1.15, -1.3], apunta: 0, alto: 3.2, lado: -8, altura: 3, focal: 38, dur: 0.6, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      oscar: {
        en: [0, 0, -1.0], mira: 'der', pose: 'sostener', mano: 'der', objeto: 'taza', expresion: 'orgulloso', cara: [0.3, 0.1],
        acciones: [
          { t: 'p76', expresion: 'contento', cara: [0.2, 0.2] },
          { t: 'p79', pose: 'jarras', expresion: 'orgulloso' },
          { t: 'p81', pose: 'sostener', expresion: 'codicia' },
          { t: 'p83', pose: 'ofrecer', expresion: 'pillo' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'oscar', t: 'p72', dur: 1.2, n: 6 },
      { tipo: 'billetes', en: [0, 1.1, -2.2], t: 'p80', dur: 3.2, n: 34, escala: 1.4 },
    ],
  },

  // ---- 9 · El funcionario estampa «NO EXISTE» ----
  {
    plato: 'despacho', de: 'p86', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { a: 'sello_goma', alto: 3.3, altura: 26, lado: 0, desplaza: [0, 0.2], focal: 40, empuje: 0.05 },
      { t: 'p92', a: 'sello_goma', alto: 3.0, altura: 22, lado: -6, desplaza: [0, 0.2], focal: 40, dur: 0.3, empuje: 0.03 },
    ],
    sacudidas: [{ t: 'p92', fuerza: 1.3 }],
    actores: {
      funcionario: {
        en: 'funcionario', mira: 'der', pose: 'empujar', expresion: 'serio', cara: [0.2, -0.3],
        acciones: [
          { t: 'p90', expresion: 'serio', cara: [0.1, -0.5] },
          { t: 'p92', expresion: 'orgulloso', cara: [0.2, -0.4] },
        ],
      },
    },
    efectos: [
      { tipo: 'polvo', en: [-0.1, 0.8, -1.25], t: 'p92', dur: 0.9 },
      { tipo: 'estrellas', en: [-0.1, 1.05, -1.2], t: 'p92', dur: 0.8, escala: 0.8 },
    ],
    alFotograma(_, { t, piezas }) {
      const sello = piezas.sello_goma && piezas.sello_goma.userData.partes.sello;
      if (sello) {
        const baja = suave(t, 'p91+0.1', 'p91+0.22');
        const sube = suave(t, 'p92+0.1', 'p92+0.3');
        sello.position.y = 0.22 * (1 - baja) + 0.2 * sube;
        sello.position.x = 0.45 * sube;
      }
      const marca = piezas.papel && piezas.papel.userData.partes.marca;
      if (marca) marca.visible = rampa(t, 'p92-0.02', 'p92-0.01') >= 1;
    },
  },

  // ---- 10 · Oscar señala el retrato del coronel Drake que no existía ----
  {
    plato: 'londres', de: 'p93',
    camara: [
      { a: [1.4, 1.1, -2.6], apunta: 0, alto: 4.8, lado: -6, altura: 2, focal: 32, empuje: 0.03 },
      { t: 'p100', a: [1.65, 1.35, -2.6], apunta: 0, alto: 3.8, lado: -8, focal: 40, dur: 0.3, empuje: 0.03 },
    ],
    actores: {
      oscar: {
        en: [1.2, 0, -1.9], mira: 'der', pose: 'jarras', expresion: 'pillo', cara: [0.4, 0.1],
        acciones: [
          { t: 'p96', pose: 'senalar', expresion: 'orgulloso', cara: [0.7, 0.4] },
          { t: 'p100', expresion: 'pillo' },
          { t: 'p103', expresion: 'guino' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', en: [2.1, 2.55, -3.3], t: 'p102', dur: 1.2, escala: 1.5 },
    ],
  },

  // ---- 11 · El tribunal secreto: tres encapuchados susurran ----
  {
    plato: 'secreta', de: 'p105', transicion: 'fundido',
    camara: [
      { a: [0, 1.5, -1.4], apunta: 0, alto: 5.4, lado: -12, focal: 35, empuje: 0.035 },
    ],
    actores: {
      enc1: {
        en: [-1.0, 0, -1.0], mira: 'der', pose: 'abajo', expresion: 'sospecha', cara: [0.7, 0], habla: [['p106', 'p108f']],
        acciones: [{ t: 'p110', expresion: 'serio', cara: [0, 0] }],
      },
      enc2: {
        en: 'enc2', mira: 'der', pose: 'cruzados', expresion: 'serio', cara: [0.6, 0], habla: [['p109', 'p112f']],
        acciones: [{ t: 'p107', cara: [-0.7, 0], expresion: 'sospecha' }, { t: 'p111', cara: [0.6, 0] }],
      },
      enc3: {
        en: [1.0, 0, -1.0], mira: 'izq', pose: 'abajo', expresion: 'sospecha', cara: [0.5, 0.1],
        acciones: [{ t: 'p109', expresion: 'serio', cara: [0, 0] }, { t: 'p111', expresion: 'sospecha', cara: [0.5, 0.1] }],
      },
    },
    efectos: [
      { tipo: 'humo', en: [-1.0, 1.3, -1.35], t: 'p105', dur: 2, n: 4, escala: 0.6 },
      { tipo: 'humo', en: [1.0, 1.3, -1.35], t: 'p105+0.3', dur: 2, n: 4, escala: 0.6 },
    ],
  },

  // ---- 12 · El sello de oro del rey, visto desde abajo ----
  {
    plato: 'secreta', de: 'p113',
    camara: [
      { a: [0, 1.4, -1.4], apunta: 0, alto: 5.2, lado: -6, altura: -10, focal: 35, empuje: 0.03 },
      { t: 'p115', a: [0, 2.0, -1.4], apunta: 0, alto: 5.6, altura: -25, lado: -4, focal: 35, dur: 0.45, empuje: 0.04 },
    ],
    actores: {
      enc1: { en: [-0.85, 0, -1.0], mira: 'der', pose: 'abajo', expresion: 'nervioso', cara: [0.3, 1], acciones: [{ t: 'p115', pose: 'taparse' }] },
      enc2: { en: 'enc2', mira: 'izq', pose: 'abajo', expresion: 'nervioso', cara: [0, 1], acciones: [{ t: 'p116', expresion: 'miedo', tiembla: true, dur: 0.6 }] },
      enc3: { en: [0.85, 0, -1.0], mira: 'izq', pose: 'abajo', expresion: 'nervioso', cara: [0.3, 1], acciones: [{ t: 'p117', pose: 'arriba' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'enc1', t: 'p115', hasta: 'p119f' },
      { tipo: 'sudor', sobre: 'enc3', t: 'p115+0.1', hasta: 'p119f' },
      { tipo: 'brillos', en: 'sello', t: 'p117', dur: 1.2, n: 8, escala: 1.4 },
    ],
  },

  // ---- 13 · La crisis de 1929: «SE VENDE», Hiram flaco y triste ----
  {
    plato: 'campo', de: 'p120', transicion: 'fundido', luz: 'atardecer', multitudes: [],
    camara: [
      { pos: [-2.4, 0.9, 4.2], mira: [0.6, 2.6, -8.5], focal: 26, empuje: 0.02 },
      { t: 'p124', a: 'hiram', plano: 'americano', lado: 12, altura: -4, focal: 38, dur: 0.5, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      hiram: {
        en: [-1.5, 0, 1.6], mira: 'der', pose: 'encoger', expresion: 'triste', cara: [0.2, 0.4],
        acciones: [{ t: 'p122', cara: [0, -0.4] }, { t: 'p126', expresion: 'llorando' }],
      },
      vecino: {
        en: [-0.35, 0, 0.2], mira: 'izq', pose: 'abajo', expresion: 'triste', cara: [0.3, 0],
        acciones: [{ t: 'p124', pose: 'cruzados', expresion: 'miedo' }],
      },
    },
    efectos: [
      { tipo: 'polvo', en: [0.4, 0.1, 1.0], t: 'p123', dur: 1.4, escala: 1.6 },
      { tipo: 'sudor', sobre: 'hiram', t: 'p125', hasta: 'p126f' },
    ],
  },

  // ---- 14 · Más dinero al buzón, que ya rebosa ----
  {
    plato: 'campo', de: 'p127', luz: 'atardecer', multitudes: [],
    camara: [
      { a: [3.5, 0.9, 0.5], apunta: 0, alto: 5.2, lado: -22, focal: 40, empuje: 0.04 },
      { t: 'p129', a: [3.5, 0.9, 0.5], apunta: 0, alto: 5.2, lado: -2, focal: 40, dur: 0.5, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      hiram: {
        en: [2.8, 0, 0.9], mira: 'der', pose: 'ofrecer', objeto: 'pergamino', mano: 'der', expresion: 'nervioso', cara: [0.5, 0],
        acciones: [{ t: 'p128', pose: 'arriba', expresion: 'codicia' }, { t: 'p130', pose: 'abajo', expresion: 'nervioso', objeto: null }],
      },
      vecino: {
        en: [4.2, 0, 0.9], mira: 'izq', pose: 'ofrecer', objeto: 'saco', mano: 'der', expresion: 'nervioso', cara: [0.5, 0],
        acciones: [{ t: 'p129', pose: 'arriba', expresion: 'codicia' }, { t: 'p130+0.3', pose: 'abajo', expresion: 'nervioso', objeto: null }],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [3.4, 1.3, 0.35], t: 'p128', n: 14, dur: 1.4 },
      { tipo: 'monedas', en: [3.4, 1.3, 0.35], t: 'p129+0.2', n: 10, dur: 1.4, semilla: 5 },
    ],
    alFotograma(_, { t, plato, piezas }) {
      if (piezas.cartel_vende) piezas.cartel_vende.visible = false;
      // el buzón rebosa: un montón de sobres encima, que crece con cada entrega
      const g = suelta(plato, 'sobres_buzon', ['sobres', { en: [3.38, 1.52, 0.3], n: 9, tam: 1.15, gira: 12 }]);
      g.visible = rampa(t, 'p128', 'p128+0.01') >= 1;
      const k = suave(t, 'p128', 'p130');
      g.scale.setScalar(0.7 + 0.45 * k);
    },
  },
];
