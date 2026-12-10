// Acto 4 · el mecanismo (planos 13-17, p125-p173).
import { rampa, suave, T } from '../ayudas.js';

const reloj = (pieza, t, desde, vel) => {
  const P = pieza && pieza.userData.partes; if (!P) return;
  const d = Math.max(0, t - T(desde));
  if (P.minutero) P.minutero.rotation.z -= d * vel;
  if (P.horaria) P.horaria.rotation.z -= d * vel / 12;
};

export default [
  // 13 · You see, to pin down one phone, the technicians need one long call.
  { plato: 'centralita', de: 'p135',
    camara: [
      { a: 'tec1', plano: 'entero', lado: 15, sigue: true },
      { t: 'p143', a: 'reloj_central', alto: 1.3, lado: 0 },
    ],
    actores: {
      tec1: { en: 'panel_ini', mira: 'der', expresion: 'serio', pose: 'sostener',
        acciones: [{ t: 'p135', anda: 'panel_fin', dur: 2.4 }] },
      tec2: { en: [0.3, 0, -1.2], mira: 'izq', expresion: 'aburrido' },
    },
    efectos: [{ tipo: 'sudor', sobre: 'tec1', t: 'p141', hasta: 'p146f' }],
    alFotograma(_, { t, piezas }) {
      reloj(piezas.reloj_central, t, 'p143', 10);
      if (piezas.mapa) piezas.mapa.userData.partes.punto.visible = false;
    } },

  // 14 · It's like ants in the kitchen: don't chase them, leave out honey.
  { plato: 'cocina', de: 'p147', transicion: 'fundido',
    camara: [
      { pos: [-0.25, 1.02, 0.85], mira: [0.1, 0.78, -0.02], focal: 30 },
      { t: 'p155', a: ['astro', 'miel'], plano: 'americano', lado: 8 },
    ],
    actores: {
      astro: { en: 'astro', mira: 'izq', expresion: 'pillo', pose: 'abajo',
        acciones: [{ t: 'p156', pose: 'ofrecer', expresion: 'guino', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', en: [0.18, 1.05, -0.04], t: 'p156' }] },

  // 15 · So he invents a top-secret missile project:
  { plato: 'laboratorio', de: 'p160', transicion: 'fundido', luz: 'noche',
    camara: [{ a: ['astro', 'carpeta'], plano: 'americano', lado: -22, empuje: 0.06 }],
    actores: {
      astro: { en: [-2.4, 0, 2.75], mira: 'izq', expresion: 'pillo', pose: 'arriba',
        acciones: [{ t: 'p164', pose: 'empujar', expresion: 'orgulloso', bote: true }] },
    },
    sacudidas: ['p164'],
    efectos: [{ tipo: 'destello', en: [-3.5, 1.25, 1.95], t: 'p164' }],
    alFotograma(_, { t, piezas }) {
      const s = piezas.carpeta && piezas.carpeta.userData.partes.sello;
      if (s) { s.visible = t >= T('p164'); const k = 1 + 0.6 * (1 - rampa(t, 'p164', 'p164+0.2')); s.scale.set(k, k, k); }
    } },

  // 16 · boring fake memos, and a secretary who doesn't exist.
  { plato: 'laboratorio', de: 'p167', luz: 'noche',
    camara: [
      { a: 'memos', plano: 'primer', lado: 12 },
      { t: 'p171', a: 'silla_vacia', plano: 'americano', lado: 0, apunta: 0.6 },
    ],
    actores: {
      astro: { en: [-1.9, 0, 3.0], mira: 'izq', expresion: 'aburrido',
        acciones: [{ t: 'p174', expresion: 'guino', bote: true }] },
    },
    efectos: [{ tipo: 'polvo', en: [-2.5, 0.8, 1.9], t: 'p167' }],
    alFotograma(_, { t, piezas }) {
      const m = piezas.memos && piezas.memos.userData.partes.monton;
      if (m) m.scale.y = 0.25 + 0.75 * suave(t, 'p167', 'p170f');
      if (piezas.silla_vacia) piezas.silla_vacia.rotation.y += Math.max(0, t - T('p171')) * 4;
    } },

  // 17 · The hacker bites, reads for over an hour,
  { plato: 'guarida', de: 'p178', transicion: 'destello',
    camara: [
      { pos: [-0.55, 1.45, 2.3], mira: [0.15, 1.18, 0.45], focal: 40 },
      { t: 'p182', a: 'reloj_guarida', alto: 1.5, lado: -14 },
    ],
    actores: { hacker: { en: 'hacker', mira: 'der', pose: 'teclear', expresion: 'codicia', acciones: [{ t: 'p180', bote: true }] } },
    efectos: [{ tipo: 'brillos', en: [0.36, 1.1, 0.25], t: 'p179' }],
    alFotograma(_, { t, piezas }) { reloj(piezas.reloj_guarida, t, 'p181', 14); } },
];
