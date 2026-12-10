// Acto 1 · gancho y situación (planos 1-4, p0-p44). Laboratorio de día.
import { rampa, T } from '../ayudas.js';

// Lo del proyecto falso no existe todavía: fuera hasta el plano 15.
export const sinProyecto = (_, { piezas }) => { for (const k of ['carpeta', 'memos', 'carta', 'pizarra', 'silla_vacia']) if (piezas[k]) piezas[k].visible = false; };

export default [
  // 1 · He caught a spy because a computer bill was off by seventy-five cents.
  { plato: 'laboratorio', de: 0, luz: 'interior_calido', alFotograma: sinProyecto,
    camara: [
      { a: ['hacker', 'cuenta'], plano: 'americano', lado: -8, apunta: 0.6, empuje: 0.06 },
      { t: 'p11', a: ['astro', 'cuenta'], plano: 'medio', lado: -10, dur: 0.35 },
    ],
    actores: {
      astro: { en: [0.45, 0, 0.95], mira: 'der', objeto: 'lupa', pose: 'senalar', expresion: 'sospecha',
        acciones: [{ t: 'p14', expresion: 'orgulloso', bote: true }] },
      hacker: { en: [-1.05, 0, -0.35], mira: 'der', expresion: 'pillo',
        acciones: [{ t: 'p3', expresion: 'miedo', tiembla: true, dur: 0.7 }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'hacker', t: 'p3' },
      { tipo: 'sudor', sobre: 'hacker', t: 'p6', hasta: 'p11' },
      { tipo: 'brillos', en: [1.3, 0.75, 0.6], t: 'p14' },
    ] },

  // 2 · You see, he's an astronomer stuck running a lab's computers.
  { plato: 'laboratorio', de: 'p17', transicion: 'destello', luz: 'interior_calido', alFotograma: sinProyecto,
    camara: [
      { pos: [-1.5, 1.6, 1.0], mira: [-4.6, 1.1, -0.6], focal: 24 },
      { t: 'p23', a: 'astro', plano: 'medio', lado: 35, dur: 0.35 },
    ],
    actores: {
      astro: { en: [-3.8, 0, 0.35], mira: 'izq', expresion: 'contento', pose: 'arriba',
        acciones: [
          { t: 'p23', expresion: 'aburrido', mira: 'der', pose: 'abajo' },
          { t: 'p26', expresion: 'triste', pose: 'encoger' },
        ] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'astro', t: 'p25', hasta: 'p27f' }] },

  // 3 · His boss: "We're off by seventy-five cents. Find it."
  { plato: 'laboratorio', de: 'p29', luz: 'interior_calido', alFotograma: sinProyecto,
    camara: [
      { a: ['astro', 'jefe'], plano: 'americano', lado: 8 },
      { t: 'p36', a: 'jefe', plano: 'primer', lado: -8 },
    ],
    actores: {
      astro: { en: 'astro', mira: 'der', expresion: 'sorpresa' },
      jefe: { en: 'jefe', mira: 'izq', expresion: 'enfado', objeto: 'pergamino', habla: ['p31', 'p37f'],
        acciones: [{ t: 'p32', objeto: null, pose: 'jarras' }, { t: 'p36', pose: 'senalar', bote: true }] },
    },
    efectos: [{ tipo: 'polvo', en: [0.6, 0.76, 0.2], t: 'p32' }, { tipo: 'enfado', junto: 'jefe', t: 'p35', dir: 1 }] },

  // 4 · He finds nine seconds of computer time from an account nobody's paying for.
  { plato: 'laboratorio', de: 'p39', luz: 'interior_calido', alFotograma: sinProyecto,
    camara: [
      { a: 'terminal', plano: 'detalle', lado: 0, apunta: 0.45 },
      { t: 'p47', a: 'astro', plano: 'primer', lado: 18 },
    ],
    actores: {
      astro: { en: [-0.95, 0, 0.75], mira: 'der', objeto: 'lupa', expresion: 'pensativo',
        acciones: [{ t: 'p48', expresion: 'sospecha', bote: true }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'astro', t: 'p49' }] },
];
