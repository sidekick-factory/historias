// Acto 5 · el remate (planos 22-24): el aserrín es gratis, los que se rieron se equivocaron, y Tudor se hace rico con basura.
import { rampa, pulso, lleva, anclaDe } from '../ayudas.js';

// La corona de hielo se crea la primera vez que hace falta, oculta en reposo, y se pone sobre la cabeza de Tudor.
function corona(plato, piezas, camara, t, desde, alto = 0.0) {
  let c = piezas.corona_hielo;
  if (!c) {
    c = plato.pon(['corona_hielo', { id: 'corona_hielo' }]);
    plato.reposo(c, { visible: false });
  }
  if (t < window.__corto.tiempo(desde)) return;
  const k = rampa(t, desde, desde + '+0.25');
  const p = anclaDe('tudor', 'tope');
  lleva(c, [p[0], p[1] - 0.14 + alto + (1 - k) * 0.5, p[2]], { camara, acerca: 0.05, escala: 0.8 + 0.2 * k, gira: [0, 0, Math.sin(t * 2.2) * 4] });
}

export default [
  // 22 · el aserradero regala el aserrín: «GRATIS»
  {
    plato: 'finca', de: 'p180', transicion: 'corte',
    camara: [
      { a: [-0.6, 0.5, 0.0], alto: 4.8, lado: 4, altura: 3, focal: 35, empuje: 0.03 },
      { t: 'p186', a: 'cartel_gratis', alto: 2.6, lado: -6, altura: 2, focal: 40, desplaza: [0, -0.04], dur: 0.25, empuje: 0.06 },
      { t: 'p188', a: [-0.5, 0.6, 0.0], alto: 4.4, lado: 6, altura: 3, focal: 38, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      aserrador: { en: [-1.3, 0, -0.1], mira: 'der', pose: 'ofrecer', expresion: 'contento', habla: false,
        acciones: [{ t: 'p182', bote: true }, { t: 'p184', bote: true }, { t: 'p187', expresion: 'serio', pose: 'cruzados' }] },
      tudor: { en: [0.1, 0, 0.4], mira: 'izq', pose: 'celebrar', expresion: 'contento', objeto: 'cubo',
        acciones: [{ t: 'p182', salta: 0.15, dur: 0.3 }, { t: 'p186', expresion: 'pillo' }, { t: 'p188', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [-2.0, 1.4, -1.6], t: 'p182', dur: 1.2, escala: 1.4 },
      { tipo: 'polvo', en: [-2.4, 1.0, -1.2], t: 'p184', dur: 1.0 },
      { tipo: 'brillos', en: 'cartel_gratis', t: 'p186', dur: 1.0, desplaza: [0, 0.4, 0.3] },
      { tipo: 'exclamacion', sobre: 'tudor', t: 'p188' },
    ],
    alFotograma(_, { t, piezas }) {
      // el montón mengua a paladas
      const k = rampa(t, 'p180', 'p189');
      if (piezas.montana_aserrin) piezas.montana_aserrin.scale.y = 1 - 0.10 * k - 0.025 * Math.sin(k * 25);
    },
  },

  // 23 · los que se rieron, cara de limón; Tudor sobre la montaña, con corona
  {
    plato: 'muelle', de: 'p190', transicion: 'fundido', luz: 'amanecer',
    camara: [
      { a: ['periodista', 'capitan'], plano: 'medio', lado: 8, focal: 35, empuje: 0.05 },
      { t: 'p196', a: 'tudor', plano: 'americano', apunta: 0.8, lado: 8, altura: -6, focal: 38, dur: 0.35, empuje: 0.04 },
    ],
    multitudes: ['multitud', 'multitud_izq'],
    actores: {
      periodista: { en: 'periodista', mira: 'der', pose: 'sostener', expresion: 'sospecha', objeto: 'pergamino', mano: 'izq',
        acciones: [{ t: 'p193', expresion: 'dolor' }, { t: 'p197', expresion: 'triste' }] },
      capitan: { en: [-0.9, 0, 1.7], mira: 'der', pose: 'cruzados', expresion: 'asco',
        acciones: [{ t: 'p194', expresion: 'dolor', pose: 'abajo' }] },
      tudor: { en: 'cima', mira: 'izq', pose: 'jarras', expresion: 'orgulloso', visible: false,
        acciones: [{ t: 'p196', visible: true, pose: 'arriba', expresion: 'orgulloso' }, { t: 'p199', pose: 'celebrar', expresion: 'contento', salta: 0.2, dur: 0.4 }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'periodista', t: 'p191', hasta: 'p194' },
      { tipo: 'sudor', sobre: 'capitan', t: 'p192', hasta: 'p195' },
      { tipo: 'estrellas', sobre: 'periodista', t: 'p193', dur: 1.2 },
      { tipo: 'brillos', sobre: 'tudor', t: 'p199', dur: 1.4, escala: 1.4 },
    ],
    sacudidas: [{ t: 'p193', fuerza: 0.8 }],
    alFotograma(_, { t, plato, piezas, camara }) { corona(plato, piezas, camara, t, 'p196'); },
  },

  // 24 · agua de estanque envuelta en basura: lluvia de billetes y el remate gráfico
  {
    plato: 'muelle', de: 'p202', transicion: 'corte', luz: 'amanecer',
    camara: [
      { a: 'tudor', plano: 'americano', apunta: 0.8, lado: -6, altura: -6, focal: 38, empuje: 0.04 },
      { t: 'p205', a: [4.0, 1.2, 1.5], alto: 4.6, lado: -6, altura: 2, focal: 40, desplaza: [0, 0.05], dur: 0.35, empuje: 0.03 },
    ],
    multitudes: [],
    actores: {
      tudor: { en: 'cima', mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p204', salta: 0.2, dur: 0.4 }, { t: 'p206', salta: 0.2, dur: 0.4 }] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'tudor', ancla: 'cabeza', t: 'p202', dur: 2.4, n: 14, desplaza: [0, 0.6, 0.2], semilla: 1 },
      { tipo: 'billetes', actor: 'tudor', ancla: 'cabeza', t: 'p204', dur: 2.4, n: 14, desplaza: [-0.3, 0.8, 0.2], semilla: 3 },
      { tipo: 'billetes', actor: 'tudor', ancla: 'cabeza', t: 'p206', dur: 2.4, n: 12, desplaza: [0.3, 0.8, 0.2], semilla: 6 },
      { tipo: 'billetes', en: [4.2, 2.6, 1.7], t: 'p206', dur: 2.4, n: 16, semilla: 5 },
      { tipo: 'billetes', en: [4.2, 2.6, 1.7], t: 'p209', dur: 2.4, n: 14, semilla: 8 },
      { tipo: 'brillos', en: [3.7, 1.0, 1.7], t: 'p209', dur: 1.5 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      corona(plato, piezas, camara, t, 'p196');
      let cb = piezas.cartel_basura;
      if (!cb) {
        cb = plato.pon(['cartel', { id: 'cartel_basura', en: [3.5, 0, 0.8], texto: 'BASURA', tipo: 'poste', ancho: 1.7, altoCartel: 0.6, alto: 2.3, fondo: '#2f7d3a', colorTexto: '#fff6dc' }]);
        plato.reposo(cb, { visible: false });
      }
      cb.visible = true;
      if (t >= window.__corto.tiempo('p206') && piezas.cartel_precio) {
        piezas.cartel_precio.visible = true;
        const s = 1 + 0.25 * pulso(t, 'p206', 'p206+0.35');
        piezas.cartel_precio.scale.setScalar(s);
      }
    },
  },
];
