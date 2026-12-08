// acto5 (planos 20–25 · p152–p197 · 45,44 → 58,45 s): el cebo y el remate.
// guarida (20, 21) → centralita (22) → oficina de noche a amanecer (23, 24, 25).
import { rampa, suave, lleva, porCamino, anclaDe } from '../ayudas.js';

// dónde está el espía en la guarida (el mismo sitio en los planos 20 y 21)
const ESPIA = [-0.25, 0, -1.0];
// la carta: de la ranura (dentro de la puerta) al suelo y por el suelo hasta el pie de la mesa
const RANURA = [3.18, 0.3, 0.4];
const CARTA_FIN = [-0.1, 0.03, -0.9];
const RUTA_CARTA = [RANURA, [2.86, 0.3, 0.4], [2.6, 0.06, 0.42], [2.0, 0.03, 0.45], [1.2, 0.03, -0.1], CARTA_FIN];

export default [
  // ───────────────────────── 20 · guarida · «El intruso se tragó el anzuelo y pasó»
  {
    plato: 'guarida', de: 'p152', transicion: 'corte',
    camara: [
      { pos: [-0.05, 1.0, 1.5], mira: [-0.3, 1.0, -1.6], focal: 36, empuje: 0.1 },
      { t: 'p157', pos: [-0.05, 1.35, 0.5], mira: [-0.15, 1.4, -1.0], focal: 35, empuje: 0.1 },
    ],
    actores: {
      espia: { en: ESPIA, mira: 'der', cara: [0.9, 0], pose: 'teclear', expresion: 'sorpresa',
        acciones: [
          { t: 'p154', expresion: 'codicia' },
          { t: 'p157', expresion: 'risa', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'espia', t: 'p152+0.1' },
      { tipo: 'brillos', actor: 'espia', ancla: 'ojos', t: 'p157', n: 6 },
    ],
    alFotograma(_, { piezas }) {
      piezas.pantalla_sdinet.visible = true;
    },
  },

  // ───────────────────────── 21 · guarida · «más de una hora leyéndolos»
  {
    plato: 'guarida', de: 'p160',
    camara: [
      { a: 'reloj_guarida', plano: 'detalle', empuje: 0.08 },
      { t: 'p162', pos: [-0.2, 1.2, 0.9], mira: [-0.3, 1.3, -1.0], focal: 32, empuje: 0.08 },
    ],
    actores: {
      espia: { en: ESPIA, mira: 'der', cara: [0.9, 0], pose: 'pensar', expresion: 'sorpresa',
        acciones: [{ t: 'p162', expresion: 'aburrido' }] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'espia', t: 'p163' },
    ],
    alFotograma(_, { piezas }) {
      piezas.pantalla_sdinet.visible = true;
    },
  },

  // ───────────────────────── 22 · centralita · «Tiempo de sobra para seguir la cuerda hasta una casa en Hannover»
  {
    plato: 'centralita', de: 'p165', transicion: 'barrido',
    camara: [
      { pos: [0.75, 1.6, 5.0], mira: [0.75, 2.0, -3.4], focal: 30, empuje: 0.03 },
      { t: 'p172', pos: [0.75, 1.5, 4.4], mira: [0.75, 1.9, -3.4], focal: 30, empuje: 0.03 },
    ],
    actores: {
      astro: { en: [0.15, 0, 1.0], mira: 'der', pose: 'sostener', expresion: 'sospecha',
        acciones: [
          { t: 'p170', expresion: 'pensativo' },
          { t: 'p176', pose: 'celebrar', expresion: 'risa', salta: 0.3 },
        ] },
      tecnico: { en: [1.35, 0, 1.1], mira: 'izq', pose: 'cruzados', expresion: 'serio',
        acciones: [
          { t: 'p176', pose: 'celebrar', expresion: 'contento', salta: 0.25 },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: 'hannover', t: 'p176', n: 8 },
    ],
    alFotograma(tl, { t, piezas }) {
      piezas.mapa.userData.hasta(rampa(t, 'p165+0.15', 'p176'), tl);
    },
  },

  // ───────────────────────── 23 · oficina · «Meses después, un contacto húngaro de los espías escribió»
  {
    plato: 'oficina', de: 'p177', transicion: 'fundido',
    luz: { de: 'noche', a: 'amanecer', desde: 'p177', hasta: 'p185f' },
    camara: [
      { pos: [1.9, 0.55, 0.95], mira: [3.05, 0.3, 0.4], focal: 35, empuje: 0.04 },
      { t: 'p179+0.2', pos: [2.2, 0.45, 1.2], mira: [-0.9, 0.7, -0.7], focal: 24, dur: 0.45, empuje: 0.03 },
      { t: 'p183', pos: [-0.85, 1.2, 2.6], mira: [-0.85, 1.15, -0.8], focal: 26, dur: 0.5, empuje: 0.04 },
    ],
    actores: {
      astro: { en: 'cliff', mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p182', expresion: 'sorpresa', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'astro', t: 'p184' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      piezas.rayo_sol.visible = true;
      const k = suave(t, 'p178', 'p183');
      const p = porCamino(RUTA_CARTA, k);
      const caida = 1 - rampa(t, 'p178', 'p179+0.3');
      lleva(piezas.carta, p, { gira: [-90 + 55 * caida, 8 * (1 - k), 0] });
    },
  },

  // ───────────────────────── 24 · oficina · «a ese departamento pidiendo más información»
  {
    plato: 'oficina', de: 'p186',
    luz: 'amanecer',
    camara: [
      { a: 'astro', plano: 'medio', apunta: 0.8, lado: -8, desplaza: [0.14, 0], empuje: 0.05 },
      { t: 'p189', a: 'astro', plano: 'medio', apunta: 0.75, lado: -8, desplaza: [0.14, 0], dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      astro: { en: 'cliff', mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p190', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'astro', ancla: 'manoDer', t: 'p189', n: 6 },
    ],
    alFotograma(_, { piezas, camara }) {
      piezas.rayo_sol.visible = true;
      lleva(piezas.carta, anclaDe('astro', 'manoDer'), { camara, acerca: 0.06 });
    },
  },

  // ───────────────────────── 25 · oficina · «A un departamento que no existía.»
  {
    plato: 'oficina', de: 'p192',
    luz: 'amanecer',
    camara: { pos: [0.5, 1.2, 3.4], mira: [0.4, 1.3, -2.0], focal: 24, empuje: 0.04 },
    actores: {
      astro: { en: [0.0, 0, 0.8], mira: 'der', pose: 'ofrecer', expresion: 'contento',
        acciones: [{ t: 'p194', expresion: 'risa', bote: true }, { t: 'p196', bote: true }] },
    },
    efectos: [
      { tipo: 'destello', en: 'ventana', t: 'p197' },
    ],
    alFotograma(_, { piezas, camara }) {
      piezas.rayo_sol.visible = true;
      lleva(piezas.carta, anclaDe('astro', 'manoDer'), { camara, acerca: 0.06 });
    },
  },
];
