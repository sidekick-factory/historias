// acto3 — la escalada y la pregunta (planos 10–13, p89–p120)
import { T, suave, rampa } from '../ayudas.js';
import { ponRojo } from '../platos/oficina.js';

export default [
  // ───────── 10 · hospital: cirugías canceladas, la ambulancia se va por la ventana ─────────
  {
    plato: 'hospital', de: 'p86', luz: 'atardecer', transicion: 'barrido',
    camara: [
      { pos: [0.9, 1.5, 3.4], mira: [2.4, 1.55, -3.5], focal: 26, empuje: 0.05 },
      // p94: ráfaga a la ventana, siguiendo a la ambulancia que se aleja
      { t: 'p90', pos: [2.1, 1.35, -2.4], mira: [8.0, 1.3, -7.1], focal: 28, empuje: 0, dur: 0.3 },
      { t: 'p91', pos: [2.1, 1.35, -2.4], mira: [11.5, 1.3, -7.1], focal: 28, mov: 'suave', dur: 0.8 },
    ],
    actores: {
      medico: {
        en: [1.0, 0, 0.1], mira: 'der', expresion: 'miedo',
        acciones: [{ t: 'p87', expresion: 'grito', pose: 'arriba' }],
      },
      medica: { en: [-0.9, 0, -0.3], mira: 'der', expresion: 'sorpresa', acciones: [{ t: 'p89', expresion: 'miedo', pose: 'taparse' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'medico', t: 'p86' },
      { tipo: 'sudor', sobre: 'medica', t: 'p88', hasta: 'p91f' },
      { tipo: 'polvo', en: [3.6, 0, -7.1], t: 'p89+0.1', dur: 1.2, escala: 1.6 },
      { tipo: 'polvo', en: [7, 0, -7.1], t: 'p90+0.1', dur: 1.2, escala: 1.6 },
    ],
    sacudidas: [{ t: 'p87', fuerza: 0.8 }],
    alFotograma(tl, { t, piezas }) {
      const a = piezas.ambulancia; if (!a) return;
      const r = rampa(t, 'p87+0.3', 'p92+0.6'), k = Math.pow(r, 1.7);
      a.position.x = 3.2 + 13 * k;
      const rot = -(13 * k) / 0.36;
      for (const r of ['rueda_di', 'rueda_dd', 'rueda_ti', 'rueda_td']) {
        const p = a.userData.partes[r]; if (p) p.rotation.z = rot;
      }
    },
  },

  // ───────── 11 · cuarto: «COMPRAR» → «¡COMPRADO!» ─────────
  {
    plato: 'cuarto', de: 'p92', luz: 'atardecer',
    camara: [
      { pos: [-0.1, 1.4, 1.6], mira: [-0.2, 1.1, -1.0], focal: 32, empuje: 0.05 },
      { t: 'p94', pos: [-0.3, 1.1, 0.25], mira: 'pc', focal: 40, empuje: 0.05, dur: 0.3 },
      { t: 'p99', a: 'joven', plano: 'primer', lado: 8, empuje: 0.05, dur: 0.3 },
    ],
    actores: {
      joven: {
        en: 'joven', mira: 'izq', pose: 'teclear', expresion: 'nervioso',
        acciones: [{ t: 'p94', expresion: 'pillo' }, { t: 'p96', pose: 'pensar' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'pc', t: 'p94', dur: 1.4 },
      { tipo: 'monedas', actor: 'joven', ancla: 'manoDer', t: 'p94', n: 10 },
    ],
    alFotograma(tl, { t, piezas }) {
      if (t >= T('p94')) piezas.portatil.userData.fase(3);
    },
  },

  // ───────── 12 · oficina: las pantallas nuevas ya no se ponen rojas ─────────
  {
    plato: 'oficina', de: 'p103', luz: 'atardecer',
    camara: [
      { a: 'ladron', plano: 'americano', lado: 42, apunta: 0.55, empuje: 0.04 },
      { t: 'p108', pos: [1.5, 3.0, 6.5], mira: [-2.0, 0.9, -3.0], focal: 24, dur: 0.4, empuje: 0.02 },
    ],
    actores: {
      ladron: {
        en: [-2.0, 0, -1.4], mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [
          { t: 'p104', pose: 'teclear', expresion: 'sorpresa' },
          { t: 'p106', pose: 'encoger', expresion: 'aburrido' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'ladron', t: 'p105+0.1' },
      { tipo: 'sudor', sobre: 'ladron', t: 'p107', hasta: 'p110f' },
      { tipo: 'brillos', en: [-3, 1.15, -1.7], t: 'p107', dur: 1.3, color: '#5cff9a', escala: 0.8 },
      { tipo: 'brillos', en: [-4.9, 1.15, -1.7], t: 'p108', dur: 1.2, color: '#5cff9a', escala: 0.8 },
    ],
    // ninguna pantalla roja: lo que dice la frase es que las nuevas NO se bloquean
  },

  // ───────── 13 · cuarto: «Espera, ¿qué? ¿Cómo es posible?» ─────────
  {
    plato: 'cuarto', de: 'p111', luz: 'atardecer',
    camara: [
      { a: ['joven', 'colega'], plano: 'medio', desplaza: [0, 0.12], empuje: 0.06 },
      { t: 'p113', a: 'colega', plano: 'primer', lado: -10, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      joven: { en: 'joven', mira: 'izq', expresion: 'sorpresa', pose: 'alto' },
      colega: { en: 'colega', mira: 'izq', expresion: 'sorpresa', pose: 'abajo', habla: ['p111', 'p115f'] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'joven', t: 'p111' },
      { tipo: 'exclamacion', sobre: 'colega', t: 'p112' },
      { tipo: 'interrogacion', sobre: 'joven', t: 'p114' },
    ],
    sacudidas: ['p111'],
    alFotograma(tl, { piezas }) {},
  },
];
