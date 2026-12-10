// Acto 3 · escalada y pregunta (planos 9-12, p82-p124).
import { rampa, T } from '../ayudas.js';
import { sinProyecto } from './acto1.js';

const reloj = (pieza, t, desde, vel) => {
  const P = pieza && pieza.userData.partes; if (!P) return;
  const d = Math.max(0, t - T(desde));
  if (P.minutero) P.minutero.rotation.z -= d * vel;
  if (P.horaria) P.horaria.rotation.z -= d * vel / 12;
};

export default [
  // 9 · He watches him try four hundred fifty computers, mostly military,
  { plato: 'laboratorio', de: 'p96', luz: 'noche',
    camara: [
      { a: 'astro', plano: 'medio', lado: -18 },
      { t: 'p99', a: 'pantalla_grande', alto: 2.2, lado: -12 },
    ],
    actores: {
      astro: { en: [3.0, 0, -2.6], mira: 'der', expresion: 'miedo',
        acciones: [{ t: 'p102', expresion: 'nervioso' }] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'astro', t: 'p96', hasta: 'p99' }, { tipo: 'exclamacion', en: [3.9, 2.5, -4.3], t: 'p102' }],
    alFotograma: sinProyecto },

  // 10 · hunting for words like "nuclear."
  { plato: 'guarida', de: 'p104', transicion: 'destello',
    camara: [{ pos: [-0.72, 1.5, 2.75], mira: [-0.02, 1.22, 0.9], focal: 38, empuje: 0.06 }],
    actores: { hacker: { en: 'hacker', mira: 'der', pose: 'teclear', expresion: 'codicia' } },
    efectos: [{ tipo: 'brillos', en: [0.3, 1.1, 1.05], t: 'p106' }] },

  // 11 · The trace leads to Germany, but his calls are too short to find the house.
  { plato: 'centralita', de: 'p109', transicion: 'barrido',
    camara: [
      { pos: [0.6, 1.75, 3.2], mira: [1.0, 1.8, -3.4], focal: 26 },
      { t: 'p116', a: ['tec1', 'tec2'], plano: 'americano', lado: 0 },
    ],
    actores: {
      tec1: { en: [-0.9, 0, -0.4], mira: 'der', expresion: 'contento', acciones: [{ t: 'p117', expresion: 'triste', pose: 'encoger' }] },
      tec2: { en: [1.9, 0, -0.2], mira: 'izq', expresion: 'contento', acciones: [{ t: 'p117', expresion: 'enfado', pose: 'jarras' }] },
    },
    efectos: [{ tipo: 'humo', en: [1.45, 2.7, -3.35], t: 'p117', escala: 0.6 }, { tipo: 'interrogacion', sobre: 'tec1', t: 'p119' }],
    alFotograma(_, { t, piezas }) {
      const m = piezas.mapa; if (!m) return;
      const k = 0.85 * rampa(t, 'p110', 'p114') * (1 - rampa(t, 'p117', 'p120'));
      m.userData.dibuja(k);
      m.userData.partes.punto.visible = false;
    } },

  // 12 · So how do you keep a spy on the line for an hour?
  { plato: 'laboratorio', de: 'p124', luz: 'noche',
    camara: [{ a: 'astro', alto: 2.7, apunta: 1.0, lado: -12, empuje: 0.05 }],
    actores: { astro: { en: [0.2, 0, -2.6], mira: 'izq', objeto: 'telefono', pose: 'pensar', expresion: 'pensativo' } },
    efectos: [{ tipo: 'interrogacion', sobre: 'astro', t: 'p124' }],
    alFotograma(_, a) { sinProyecto(_, a); reloj(a.piezas.reloj_lab, a.t, 'p124', 6); } },
];
