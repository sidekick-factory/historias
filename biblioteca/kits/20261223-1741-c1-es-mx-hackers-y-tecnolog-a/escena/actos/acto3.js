// acto3 — la escalada y la pregunta (planos 10–13, p89–p120)
import { T, suave, rampa } from '../ayudas.js';
import { ponRojo } from '../platos/oficina.js';

export default [
  // ───────── 10 · hospital: cirugías canceladas, la ambulancia se va por la ventana ─────────
  {
    plato: 'hospital', de: 'p89', luz: 'atardecer', transicion: 'barrido',
    camara: [
      { pos: [0.9, 1.5, 3.4], mira: [2.4, 1.55, -3.5], focal: 26, empuje: 0.05 },
      // p94: ráfaga a la ventana, siguiendo a la ambulancia que se aleja
      { t: 'p94', pos: [2.1, 1.35, -2.4], mira: [8.0, 1.3, -7.1], focal: 28, empuje: 0, dur: 0.3 },
      { t: 'p95', pos: [2.1, 1.35, -2.4], mira: [11.5, 1.3, -7.1], focal: 28, mov: 'suave', dur: 0.8 },
    ],
    actores: {
      medico: {
        en: [1.0, 0, 0.1], mira: 'der', expresion: 'miedo',
        acciones: [{ t: 'p91', expresion: 'grito', pose: 'arriba' }],
      },
      medica: { en: [-0.9, 0, -0.3], mira: 'der', expresion: 'sorpresa', acciones: [{ t: 'p93', expresion: 'miedo', pose: 'taparse' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'medico', t: 'p90' },
      { tipo: 'sudor', sobre: 'medica', t: 'p92', hasta: 'p95f' },
      { tipo: 'polvo', en: [3.6, 0, -7.1], t: 'p93+0.1', dur: 1.2, escala: 1.6 },
      { tipo: 'polvo', en: [7, 0, -7.1], t: 'p94+0.1', dur: 1.2, escala: 1.6 },
    ],
    sacudidas: [{ t: 'p91', fuerza: 0.8 }],
    alFotograma(tl, { t, piezas }) {
      const a = piezas.ambulancia; if (!a) return;
      const r = rampa(t, 'p91+0.3', 'p96+0.6'), k = Math.pow(r, 1.7);
      a.position.x = 3.2 + 13 * k;
      const rot = -(13 * k) / 0.36;
      for (const r of ['rueda_di', 'rueda_dd', 'rueda_ti', 'rueda_td']) {
        const p = a.userData.partes[r]; if (p) p.rotation.z = rot;
      }
    },
  },

  // ───────── 11 · cuarto: «COMPRAR» → «¡COMPRADO!» ─────────
  {
    plato: 'cuarto', de: 'p96', luz: 'atardecer',
    camara: [
      { pos: [-0.1, 1.4, 1.6], mira: [-0.2, 1.1, -1.0], focal: 32, empuje: 0.05 },
      { t: 'p98', pos: [-0.3, 1.1, 0.25], mira: 'pc', focal: 40, empuje: 0.05, dur: 0.3 },
      { t: 'p103', a: 'joven', plano: 'primer', lado: 8, empuje: 0.05, dur: 0.3 },
    ],
    actores: {
      joven: {
        en: 'joven', mira: 'izq', pose: 'teclear', expresion: 'nervioso',
        acciones: [{ t: 'p98', expresion: 'pillo' }, { t: 'p100', pose: 'pensar' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'pc', t: 'p98', dur: 1.4 },
      { tipo: 'monedas', actor: 'joven', ancla: 'manoDer', t: 'p98', n: 10 },
    ],
    alFotograma(tl, { t, piezas }) {
      if (t >= T('p98')) piezas.portatil.userData.fase(3);
    },
  },

  // ───────── 12 · oficina: las pantallas nuevas ya no se ponen rojas ─────────
  {
    plato: 'oficina', de: 'p106', luz: 'atardecer',
    camara: [
      { a: 'ladron', plano: 'americano', lado: 42, apunta: 0.55, empuje: 0.04 },
      { t: 'p113', pos: [1.5, 3.0, 6.5], mira: [-2.0, 0.9, -3.0], focal: 24, dur: 0.4, empuje: 0.02 },
    ],
    actores: {
      ladron: {
        en: [-2.0, 0, -1.4], mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [
          { t: 'p108', pose: 'teclear', expresion: 'sorpresa' },
          { t: 'p110', pose: 'encoger', expresion: 'aburrido' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'ladron', t: 'p109+0.1' },
      { tipo: 'sudor', sobre: 'ladron', t: 'p111', hasta: 'p115f' },
      { tipo: 'brillos', en: [-3, 1.15, -1.7], t: 'p112', dur: 1.3, color: '#5cff9a', escala: 0.8 },
      { tipo: 'brillos', en: [-4.9, 1.15, -1.7], t: 'p113', dur: 1.2, color: '#5cff9a', escala: 0.8 },
    ],
    // ninguna pantalla roja: lo que dice la frase es que las nuevas NO se bloquean
  },

  // ───────── 13 · cuarto: «Espera, ¿qué? ¿Cómo es posible?» ─────────
  {
    plato: 'cuarto', de: 'p116', luz: 'atardecer',
    camara: [
      { a: ['joven', 'colega'], plano: 'medio', desplaza: [0, 0.12], empuje: 0.06 },
      { t: 'p118', a: 'colega', plano: 'primer', lado: -10, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      joven: { en: 'joven', mira: 'izq', expresion: 'sorpresa', pose: 'alto' },
      colega: { en: 'colega', mira: 'izq', expresion: 'sorpresa', pose: 'abajo', habla: ['p116', 'p120f'] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'joven', t: 'p116' },
      { tipo: 'exclamacion', sobre: 'colega', t: 'p117' },
      { tipo: 'interrogacion', sobre: 'joven', t: 'p119' },
    ],
    sacudidas: ['p116'],
    alFotograma(tl, { piezas }) {},
  },
];
