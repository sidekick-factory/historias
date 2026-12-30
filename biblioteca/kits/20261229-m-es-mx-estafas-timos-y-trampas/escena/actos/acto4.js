// acto4 — la condena y el remate (planos 20–23, p175 → final): tribunal (condena), tribunal (colecta), campo al amanecer
// (el cofre vacío), tribunal al amanecer (el abogado cuenta las monedas; Oscar se despide tras la reja).
import { T, suave, lleva } from '../ayudas.js';

// --- plano 21: el sombrero recorre la fila de derecha a izquierda (granjero1 → Hiram → vecino → abogado)
const FILA = { g1: [3.3, 2.8], hiram: [2.6, 2.7], vecino: [1.9, 2.8], abogado: [1.2, 2.7] };
const mano = ([x, z]) => [x - 0.05, 0.98, z - 0.38];
function rutaSombrero(t) {
  const tramos = [
    [T('p190'), mano(FILA.g1)], [T('p192'), mano(FILA.g1)],
    [T('p194'), mano(FILA.hiram)], [T('p195'), mano(FILA.hiram)],
    [T('p196+0.3'), mano(FILA.vecino)], [T('p197+0.5'), mano(FILA.vecino)],
    [T('p199+0.1'), mano(FILA.abogado)], [T('p202'), mano(FILA.abogado)],
  ];
  if (t <= tramos[0][0]) return tramos[0][1];
  for (let i = 0; i < tramos.length - 1; i++) {
    const [t0, a] = tramos[i], [t1, b] = tramos[i + 1];
    if (t < t1) {
      const k = suave(t, t0, t1), arco = Math.sin(Math.PI * k) * 0.22;
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + arco, a[2] + (b[2] - a[2]) * k];
    }
  }
  return tramos[tramos.length - 1][1];
}

export default [
  // 20 · p175: dos policías meten a Oscar esposado; el juez golpea con el mazo; «10 AÑOS» sobre el estrado
  {
    plato: 'tribunal', de: 'p175', transicion: 'fundido',
    camara: [
      { pos: [0.5, 1.7, 3.6], mira: [-0.2, 1.1, -1.5], focal: 20, empuje: 0.03 },
      { t: 'p183', pos: [-0.8, 3.2, 3.4], mira: [-0.8, 2.1, -2.6], focal: 46, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p188', fuerza: 1.8 }],
    actores: {
      juez: { en: 'juez', pose: 'sostener', expresion: 'serio', habla: ['p185', 'p189f'],
        acciones: [{ t: 'p187+0.1', pose: 'arriba' }, { t: 'p188', pose: 'abajo', expresion: 'enfado' }] },
      oscar: { en: [0, 0, 0.9], pose: 'atras', expresion: 'miedo',
        acciones: [{ t: 'p175', anda: [0, 0, -0.2], dur: 1.8 }, { t: 'p188', tiembla: true, dur: 0.6, expresion: 'grito' }] },
      policia1: { en: [-0.85, 0, 0.9], mira: 'der', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p175', anda: [-0.85, 0, -0.2], dur: 1.8 }] },
      policia2: { en: [0.85, 0, 0.9], mira: 'izq', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p175', anda: [0.85, 0, -0.2], dur: 1.8 }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'oscar', t: 'p177', hasta: 'p182' },
      { tipo: 'estrellas', en: [-0.2, 1.85, -2.1], t: 'p188', dur: 0.9, escala: 1.3 },
    ],
    alFotograma(_, { t, piezas }) {
      const m = piezas.mazo && piezas.mazo.userData.partes.mazo;
      if (m) m.rotation.z = -0.9 + 0.9 * suave(t, 'p187+0.15', 'p188') - 0.3 * suave(t, 'p188+0.15', 'p188+0.5');
    },
  },

  // 21 · p190: los granjeros, sonriendo, echan monedas en un sombrero que recorre la fila hasta el abogado
  {
    plato: 'tribunal', de: 'p190',
    camara: [
      { pos: [1.6, 1.5, 0.3], mira: [2.5, 1.2, 3.0], focal: 22, empuje: 0.04 },
      { t: 'p197', pos: [1.6, 1.4, 0.6], mira: [1.9, 1.2, 2.8], focal: 27, empuje: 0.04 },
    ],
    actores: {
      granjero1: { en: [3.3, 0, 2.8], pose: 'abajo', expresion: 'contento', mira: 'izq',
        acciones: [{ t: 'p191', pose: 'ofrecer', expresion: 'risa' }, { t: 'p193', pose: 'abajo', expresion: 'contento' }] },
      granjero2: { en: [2.3, 0, 3.55], pose: 'abajo', expresion: 'contento', mira: 'izq',
        acciones: [{ t: 'p195', expresion: 'risa', salta: 0.12 }] },
      hiram: { en: [2.6, 0, 2.7], pose: 'abajo', expresion: 'contento', mira: 'izq',
        acciones: [{ t: 'p193+0.2', pose: 'ofrecer', expresion: 'risa' }, { t: 'p195+0.3', pose: 'abajo', expresion: 'contento' }] },
      vecino: { en: [1.9, 0, 2.8], pose: 'abajo', expresion: 'contento', mira: 'izq',
        acciones: [{ t: 'p196+0.1', pose: 'ofrecer', expresion: 'risa' }, { t: 'p198', pose: 'abajo', expresion: 'contento' }] },
      abogado: { en: [1.2, 0, 2.7], pose: 'abajo', expresion: 'contento', mira: 'der',
        acciones: [{ t: 'p199', pose: 'frotar', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'granjero1', ancla: 'manoDer', t: 'p191+0.2', n: 6 },
      { tipo: 'corazones', sobre: 'hiram', t: 'p194', dur: 1.2 },
      { tipo: 'monedas', actor: 'hiram', ancla: 'manoDer', t: 'p194+0.4', n: 8 },
      { tipo: 'monedas', actor: 'vecino', ancla: 'manoDer', t: 'p197', n: 14 },
      { tipo: 'brillos', en: [1.2, 1.1, 2.4], t: 'p199+0.1', dur: 1 },
    ],
    alFotograma(_, { t, piezas }) {
      const s = piezas.sombrero; if (!s) return;
      lleva(s, rutaSombrero(t), { escala: 1.0 });
      s.userData.partes.monedas.scale.y = 0.15 + 0.85 * suave(t, 'p190', 'p199');
    },
  },

  // 22 · p202: el camino de tierra, el buzón vacío, el cofre de Drake abierto y vacío con su telaraña
  {
    plato: 'campo', de: 'p202', transicion: 'fundido', luz: 'amanecer', multitudes: [],
    camara: [
      { a: 'buzon', alto: 2.9, lado: 22, altura: 6, apunta: 0.5, focal: 40, empuje: 0.05 },
      { t: 'p205', a: 'cofre', plano: 'medio', lado: -10, altura: 22, focal: 40, empuje: 0.04 },
      { t: 'p207', a: 'cofre', alto: 1.6, lado: -6, altura: 50, apunta: 0.45, focal: 40, mov: 'suave', dur: 1.1, empuje: 0.05 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [3.1, 0.05, 0.9], t: 'p202+0.1' },
      { tipo: 'polvo', en: [-3.0, 0.1, -1.3], t: 'p205', dur: 1.6, escala: 1.4 },
      { tipo: 'polvo', en: [-2.6, 0.15, -1.9], t: 'p207+0.2', escala: 1.1 },
    ],
    alFotograma(_, { t, piezas }) {
      if (piezas.cartel_vende) piezas.cartel_vende.visible = false;
      const c = piezas.cofre && piezas.cofre.userData.partes;
      if (c) {
        c.oro.visible = false; c.telarana.visible = true;
        c.tapa.rotation.x += 0.05 * Math.sin((t - T('p202')) * 5);      // la tapa chirría con el viento
      }
    },
  },

  // 23 · p210: el abogado cuenta las monedas del sombrero; al fondo, tras la reja, Oscar sonríe y se despide
  {
    plato: 'tribunal', de: 'p210', transicion: 'fundido', luz: { base: 'amanecer', sol: { az: 250, el: 14, color: [1.0, 0.72, 0.5], fuerza: 1.0 } },
    camara: [
      { pos: [2.7, 1.7, 1.4], mira: [2.7, 1.45, -2.0], focal: 25, empuje: 0.03 },
      { t: 'p216', pos: [3.0, 1.6, 0.7], mira: [3.2, 1.55, -2.2], focal: 28, mov: 'suave', dur: 2.6, empuje: 0.03 },
    ],
    actores: {
      abogado: { en: [2.0, 0, -0.9], pose: 'sostener', objeto: 'moneda', mano: 'der', expresion: 'contento',
        acciones: [{ t: 'p217', pose: 'frotar', objeto: null, expresion: 'risa' }] },
      oscar: { en: [3.4, 0, -2.4], pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p216', pose: 'saludar', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'monedas', en: [0.95, 1.0, 0.1], t: 'p213', dur: 1.5, n: 8 },
      { tipo: 'brillos', en: [0.95, 1.0, 0.15], t: 'p217', dur: 1.2, escala: 1.3 },
    ],
    alFotograma(_, { piezas }) {
      if (piezas.mesaAcusado) piezas.mesaAcusado.position.x += 3.6;
      if (piezas.cartel_diez) piezas.cartel_diez.visible = false;
            // la mesa del abogado, junto a él, más cerca de la celda
      lleva(piezas.sombrero, [2.05, 0.78, -0.25], { escala: 1.2 });
    },
  },
];
