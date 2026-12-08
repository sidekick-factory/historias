// Acto 4 · las consecuencias y el remate (planos 19–24, p159–p208): cuarto (amanecer), plaza, oficina (atardecer) y muro (amanecer).
import { T, rampa, entre } from '../ayudas.js';

// Cabeza que dice «no» (Gerardo tras la ventanilla): la cara va de un lado a otro, atada a las palabras.
const NO = [
  { t: 'p158', cara: [-1, 0] }, { t: 'p158+0.45', cara: [1, 0] }, { t: 'p159', cara: [-1, 0] },
  { t: 'p160', cara: [1, 0] }, { t: 'p161', cara: [-1, 0] }, { t: 'p162', cara: [1, 0] },
  { t: 'p163', cara: [-1, 0] }, { t: 'p164', cara: [0, 0] },
];

// Un sello que cae sobre su hoja: llega grande y de arriba, se clava y deja el RECHAZADO.
function sella(piezas, id, x, t, aqui) {
  const h = piezas[id];
  if (!h) return;
  if (t < T(aqui)) { h.visible = false; return; }
  const k = rampa(t, aqui, aqui + '+0.12');
  h.visible = true;
  h.position.x = x;
  h.position.y += 0.1 + (1 - k) * 0.35;
  h.scale.setScalar(1.25 * (1 + 0.5 * (1 - k)));
  const s = h.userData.partes && h.userData.partes.sello;
  if (s) s.visible = t >= T(aqui) + 0.1;
}

export default [
  // 19 · «ya le escribía pidiéndole detalles.» Khalil recibe el mensaje en el portátil y sonríe aliviado.
  {
    plato: 'cuarto', de: 'p153',
    luz: { base: 'amanecer', grado: { exposicion: 1.5, saturacion: 1.2 } },
    camara: [
      { pos: [0.2, 1.4, 2.0], mira: [0.2, 1.2, -1.8], focal: 35, empuje: 0.04 },
      { t: 'p155', pos: [0.15, 1.4, 1.3], mira: [0.2, 1.25, -1.8], focal: 35, empuje: 0.04, dur: 0.35 },
    ],
    actores: {
      khalil: {
        en: [0.45, 0, -1.4], mira: 'izq', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p155', pose: 'celebrar', expresion: 'risa', salta: 0.12 }],
      },
    },
    efectos: [{ tipo: 'corazones', sobre: 'khalil', t: 'p155', dur: 1.2 }],
    alFotograma(_, { piezas }) { piezas.portatil.userData.partes.chat.visible = true; },
  },

  // 20 · «Facebook no le pagó, pero internet juntó más de diez mil dólares.» Caja cerrada (NO) y barrido a la plaza.
  {
    plato: 'plaza', de: 'p158', transicion: 'fundido',
    camara: [
      { a: 'ventanilla', plano: 'conjunto', focal: 35, empuje: 0.04 },
      { t: 'p162', a: 'khalil', plano: 'entero', alto: 4.4, lado: 22, focal: 35, empuje: 0.05, dur: 0.6, mov: 'rafaga' },
    ],
    actores: {
      gerardo: { en: 'gerardo_caja', mira: 'der', pose: 'cruzados', expresion: 'serio', acciones: NO },
      khalil: { en: 'khalil_plaza', mira: 'izq', pose: 'celebrar', expresion: 'risa', acciones: [{ t: 'p164', salta: 0.15 }, { t: 'p167', salta: 0.15 }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'khalil', ancla: 'manoDer', t: 'p164', n: 14 },
      { tipo: 'billetes', actor: 'khalil', ancla: 'manoIzq', t: 'p166', n: 8 },
      { tipo: 'monedas', actor: 'khalil', ancla: 'manoDer', t: 'p167', n: 16 },
    ],
  },

  // 21 · «El equipo de seguridad quedó mal:» Gerardo e Inés, cabizbajos, con la luz de la tarde.
  {
    plato: 'oficina', de: 'p171', transicion: 'fundido',
    luz: 'atardecer',
    camara: [{ a: ['gerardo', 'ines'], alto: 3.6, lado: -10, focal: 38, empuje: 0.1 }],
    actores: {
      gerardo: { en: 'gerardo', mira: 'der', pose: 'abajo', expresion: 'triste', cara: [0.3, -0.8], acciones: [{ t: 'p174', expresion: 'dolor' }] },
      ines: { en: 'ines', mira: 'izq', pose: 'abajo', expresion: 'nervioso', cara: [0.3, -0.7], acciones: [{ t: 'p174', expresion: 'triste' }] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'gerardo', t: 'p174', hasta: 'p176' }],
    alFotograma(_, { piezas }) { piezas.rayo_sol.visible = true; },
  },

  // 22 · «hasta el jefe de seguridad admitió que le fallaron al responderle.» Sullivan ante su atril.
  {
    plato: 'oficina', de: 'p176',
    luz: 'atardecer',
    camara: [
      { a: 'sullivan', plano: 'medio', lado: 12, focal: 38, empuje: 0.07 },
      { t: 'p180', a: 'sullivan', plano: 'primer', lado: 12, focal: 38, empuje: 0.05, dur: 0.5, mov: 'suave' },
    ],
    actores: {
      sullivan: {
        en: 'sullivan', mira: 'der', pose: 'abrir', expresion: 'triste', habla: ['p176', 'p185f'],
        acciones: [{ t: 'p180', expresion: 'dolor', cara: [0.2, -0.6] }, { t: 'p183', expresion: 'triste' }],
      },
    },
    sacudidas: [{ t: 'p183', fuerza: 1.0 }],
    efectos: [{ tipo: 'sudor', sobre: 'sullivan', t: 'p180', hasta: 'p183' }],
    alFotograma(_, { piezas }) { piezas.rayo_sol.visible = true; },
  },

  // 23 · «Hicieron falta dos reportes rechazados» Dos hojas con sello sobre la mesa de Gerardo.
  {
    plato: 'oficina', de: 'p186',
    luz: 'atardecer',
    camara: [{ pos: [0.45, 1.5, 0.5], mira: [0.45, 1.15, -1.9], focal: 34, empuje: 0.04 }],
    sacudidas: ['p189', 'p190'],
    actores: {
      gerardo: {
        en: 'gerardo', mira: 'izq', pose: 'abajo', expresion: 'nervioso',
        acciones: [{ t: 'p189', expresion: 'dolor', pose: 'taparse' }, { t: 'p190', expresion: 'grito', pose: 'arriba' }],
      },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'gerardo', t: 'p189' },
      { tipo: 'estrellas', sobre: 'gerardo', t: 'p190', desplaza: [0.25, 0, 0] },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.rayo_sol.visible = true;
      sella(piezas, 'hoja_1', 0.15, t, 'p189');
      sella(piezas, 'hoja_2', 0.75, t, 'p190');
    },
  },

  // 24 · «y el muro del jefe para que, por fin, le creyeran.» Amanecer: el equipo lee la nota; el jefe se asusta; Khalil sonríe.
  {
    plato: 'muro', de: 'p191', transicion: 'fundido',
    luz: { base: 'amanecer', grado: { exposicion: 1.35, saturacion: 1.2 } },
    multitudes: [],
    camara: [
      { pos: [2.5, 1.5, 0.8], mira: [2.5, 1.4, -3.4], focal: 32, empuje: 0.06 },
      { t: 'p194', pos: [4.2, 1.5, 0.8], mira: [4.2, 1.4, -4.0], focal: 32, empuje: 0.05, dur: 0.35 },
      { t: 'p198', pos: [4.8, 1.5, 0.3], mira: [4.8, 1.3, -4.4], focal: 36, empuje: 0.09, dur: 0.45 },
    ],
    actores: {
      gerardo: { en: [1.8, 0, -3.4], mira: 'der', pose: 'abajo', expresion: 'sorpresa', cara: [0.8, 0.3] },
      ines: { en: [2.5, 0, -3.4], mira: 'der', pose: 'abajo', expresion: 'sorpresa', cara: [0.8, 0.3] },
      sullivan: { en: [3.2, 0, -3.4], mira: 'der', pose: 'abajo', expresion: 'serio', cara: [0.8, 0.3], acciones: [{ t: 'p198', expresion: 'sorpresa' }] },
      khalil: { en: [5.0, 0, -4.4], mira: 'izq', pose: 'cruzados', expresion: 'orgulloso', acciones: [{ t: 'p199', expresion: 'risa' }] },
      jefe: { en: [4.2, 0, -4.2], mira: 'der', pose: 'abajo', expresion: 'contento', acciones: [{ t: 'p194', expresion: 'miedo', pose: 'taparse' }, { t: 'p198', expresion: 'sorpresa', pose: 'abajo' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [3, 1.8, -5.7], t: 'p191', dur: 2.6 },
      { tipo: 'exclamacion', sobre: 'jefe', t: 'p195' },
    ],
  },
];
