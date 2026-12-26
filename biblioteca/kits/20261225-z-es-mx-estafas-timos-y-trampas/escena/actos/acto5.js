// acto5 · planos 22–24 (p176 → final): «y que no firmaba un pagaré desde hacía treinta años» (despacho de Carnegie, amanecer),
// «Los banqueros, tan listos, nunca se lo preguntaron» y el remate «Les costó más de un millón… no hacer una sola pregunta».
import { rampa, pulso, T } from '../ayudas.js';

// P23: los cuatro, más juntos que en la marca (alternan z) para que se vean grandes en vertical
const F = [[-1.0, 0, 1.75], [-0.33, 0, 2.15], [0.33, 0, 1.75], [1.0, 0, 2.15]];
const AMANECER = { base: 'amanecer', sol: { az: -38, el: 20 } };

export default [
  // ───────── P22 · p176 «y que no firmaba un pagaré desde hacía treinta años» ─────────
  // Detalle del tintero seco con telarañas y el pagaré sin firma; en p183 ráfaga a Carnegie, que se encoge de hombros.
  {
    plato: 'despacho-carnegie', de: 'p176', transicion: 'corte',
    camara: [
      { a: 'tintero', alto: 1.25, apunta: 0.4, lado: 14, altura: 20, focal: 50, desplaza: [-0.14, 0.04], empuje: 0.06 },
      { t: 'p183', a: 'carnegie', plano: 'medio', apunta: 0.7, lado: 6, altura: 2, focal: 40, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      carnegie: {
        en: 'carnegie', mira: 'izq', pose: 'alto', expresion: 'serio', habla: ['p176', 'p185f'],
        acciones: [
          { t: 'p179', expresion: 'neutro' },
          { t: 'p183', pose: 'encoger', expresion: 'neutro' },
        ],
      },
    },
    efectos: [
      { tipo: 'polvo', en: 'tintero', t: 'p180', n: 7, escala: 1.4 },
      { tipo: 'brillos', en: 'contrato', t: 'p181', dur: 1.6, n: 4, escala: 0.8 },
    ],
    // el pagaré tiembla un poco al decir «pagaré» (p181) y la pluma seca se menea
    alFotograma(tl, { t, piezas }) {
      const k = pulso(t, 'p181', 'p182+0.2');
      const hoja = piezas.contrato?.userData?.partes?.hoja;
      if (hoja) hoja.rotation.z = Math.sin(t * 38) * 0.05 * k;
      const pluma = piezas.tintero?.userData?.partes?.pluma;
      if (pluma) pluma.rotation.z = -0.35 + Math.sin(t * 20) * 0.04 * pulso(t, 'p179', 'p181');
    },
  },

  // ───────── P23 · p186 «Los banqueros, tan listos, nunca se lo preguntaron» ─────────
  // Los cuatro banqueros en fila, de frente, cara larga y sudor, con la luz del amanecer en las ventanas.
  {
    plato: 'banco-cleveland', de: 'p186', luz: AMANECER, transicion: 'fundido',
    camara: [
      { a: [0, 0.55, 1.95], alto: 5.7, lado: 0, altura: 0, focal: 30, empuje: 0.04 },
    ],
    actores: {
      flaco:     { en: F[0], mira: 'der', pose: 'abajo', expresion: 'neutro',
                   acciones: [{ t: 'p188', expresion: 'triste' }, { t: 'p193', expresion: 'nervioso' }] },
      gordo:     { en: F[1], mira: 'der', pose: 'cruzados', expresion: 'neutro',
                   acciones: [{ t: 'p188', expresion: 'aburrido' }, { t: 'p190', expresion: 'triste' }] },
      banquero3: { en: F[2], mira: 'izq', pose: 'cruzados', expresion: 'neutro',
                   acciones: [{ t: 'p189', expresion: 'aburrido' }, { t: 'p191', pose: 'encoger', expresion: 'triste' }] },
      banquero4: { en: F[3], mira: 'izq', pose: 'abajo', expresion: 'neutro',
                   acciones: [{ t: 'p188', expresion: 'triste' }, { t: 'p192', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'flaco', t: 'p190', hasta: 'p194', escala: 1.2 },
      { tipo: 'sudor', sobre: 'banquero4', t: 'p191', hasta: 'p194', escala: 1.2 },
      { tipo: 'sudor', sobre: 'gordo', t: 'p192', hasta: 'p194', escala: 1.2 },
    ],
  },

  // ───────── P24 · p194 «Les costó más de un millón de dólares no hacer una sola pregunta» ─────────
  // El flaco abre las manos, vuelan los billetes (p198), la calculadora marca «-1.000.000» (p199) y, en p205, un «?» enorme sobre él.
  {
    plato: 'banco-cleveland', de: 'p194', luz: AMANECER, transicion: 'corte',
    camara: [
      { a: ['cliente', 'calc'], alto: 3.8, lado: -5, altura: 3, focal: 35, empuje: 0.05 },
      { t: 'p199', a: 'calc', alto: 2.6, apunta: 0.5, lado: -8, altura: 4, focal: 35, dur: 0.3, empuje: 0.05 },
      { t: 'p205', a: [0.6, 0.85, 0.6], alto: 3.9, lado: 0, altura: 0, focal: 38, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      flaco: { en: 'cliente', mira: 'der', pose: 'abajo', expresion: 'triste', habla: false,
               acciones: [
                 { t: 'p197', pose: 'abrir', expresion: 'miedo' },
                 { t: 'p199', tiembla: true, dur: 0.5 },
                 { t: 'p204', expresion: 'sorpresa' },
               ] },
      gordo: { en: 'cajero', mira: 'der', pose: 'abajo', expresion: 'neutro',
               acciones: [{ t: 'p196', expresion: 'sorpresa' }, { t: 'p199', pose: 'taparse', expresion: 'grito' }] },
    },
    efectos: [
      { tipo: 'billetes', sobre: 'flaco', t: 'p198', dur: 1.7, n: 12, escala: 1.1, semilla: 3 },
      { tipo: 'monedas', actor: 'flaco', ancla: 'manoDer', t: 'p199', n: 8 },
      { tipo: 'interrogacion', sobre: 'flaco', t: 'p205', dur: 8, escala: 2.3 },
    ],
    // la calculadora de atrezo sale oculta: aparece con «millón» (p199) con un pequeño bote
    alFotograma(tl, { t, piezas }) {
      const c = piezas.calcmenos;
      if (!c) return;
      if (t >= T('p199')) {
        c.visible = true;
        const k = rampa(t, 'p199', 'p199+0.25');
        const s = 1.5 * (0.6 + 0.4 * k + 0.12 * Math.sin(k * Math.PI));
        c.scale.setScalar(s);
      }
    },
  },
];
