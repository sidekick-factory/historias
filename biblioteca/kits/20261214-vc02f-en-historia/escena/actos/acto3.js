// acto3 · planos 12-16 (p103 → p139): la subida, el ruido, la pregunta, el cañoneo, el bostezo.
import { T } from '../ayudas.js';

const LUZ_CAMINO = { base: 'noche', sol: { az: 160, el: 30 }, niebla: { color: '#34429a', cerca: 14, lejos: 150 } };

// bocas de los cañones del campamento: k_n + [1.5, 0.9, -0.5]
const K = { k1: [-4.5, 0, -2.2], k2: [-2.0, 0, -2.0], k3: [0.5, 0, -2.0], k4: [3.0, 0, -2.3] };
const boca = (k) => [K[k][0] + 1.5, K[k][1] + 0.9, K[k][2] - 0.5];
const disparo = (k, t) => [
  { tipo: 'explosion', en: boca(k), t, escala: 1.5 },
  { tipo: 'destello', en: boca(k), t, escala: 1.8 },
  { tipo: 'humo', en: boca(k), t, dur: 1.6, escala: 2.2, desplaza: [0.4, 0.2, -0.2] },
];

export default [
  // 12 · miles de soldados suben el cerro con el fuerte desarmado
  {
    plato: 'camino', de: 'p100', luz: LUZ_CAMINO, transicion: 'fundido',
    camara: [
      { pos: [-5, 6.5, 14], mira: [3, 0.6, 0.5], focal: 26, empuje: 0.03 },
      { t: 'p105', a: 'putnam', plano: 'americano', lado: -14, focal: 30, sigue: true, mov: 'suave', dur: 1.2, empuje: 0.02 },
    ],
    multitudes: ['columna', 'columna_fondo', 'columna_lejos'],
    actores: {
      putnam: { en: [2.0, 0, 2.6], mira: 'der', pose: 'sostener', objeto: 'martillo', expresion: 'serio',
        acciones: [{ t: 'p100', anda: [5.6, 0, 2.6], dur: 3.1 }] },
    },
    efectos: [
      { tipo: 'polvo', en: [-3, 0.1, 1.6], t: 'p100+0.2', escala: 1.5 },
      { tipo: 'polvo', en: [2, 0.1, 1.6], t: 'p102', escala: 1.5 },
      { tipo: 'polvo', en: [6, 0.1, 2.4], t: 'p104+0.1', escala: 1.4 },
      { tipo: 'polvo', en: [-1, 0.1, 1.2], t: 'p106', escala: 1.5 },
      { tipo: 'polvo', en: [4, 0.1, 1.5], t: 'p108', escala: 1.5 },
    ],
    alFotograma(_, { t, piezas }) {
      const d = 1.4 * Math.max(0, t - T('p100'));
      if (piezas.carro1) {
        piezas.carro1.position.x += d;
        const p = piezas.carro1.userData.partes || {};
        if (p.rueda_izq) p.rueda_izq.rotation.z = -d / 0.55;
        if (p.rueda_der) p.rueda_der.rotation.z = -d / 0.55;
      }
      if (piezas.carreta2) {
        piezas.carreta2.position.x += d;
        const p = piezas.carreta2.userData.partes || {};
        if (p.rueda_izq) p.rueda_izq.rotation.z = -d / 0.55;
        if (p.rueda_der) p.rueda_der.rotation.z = -d / 0.55;
      }
    },
  },

  // 13 · pero cualquier ruido los delata
  {
    plato: 'camino', de: 'p110', luz: LUZ_CAMINO, transicion: 'corte', multitudes: [],
    camara: [
      { a: ['soldado1', 'soldado2'], plano: 'medio', focal: 40, empuje: 0.05 },
      { t: 'p112', a: ['soldado1', 'soldado2'], plano: 'primer', focal: 44, empuje: 0.07 },
    ],
    sacudidas: [{ t: 'p113', fuerza: 1.4 }],
    actores: {
      soldado1: { en: [-0.1, 0, 1.8], mira: 'der', pose: 'sostener', objeto: 'martillo', expresion: 'serio',
        acciones: [{ t: 'p110', pose: 'arriba' }, { t: 'p112', expresion: 'miedo' }] },
      soldado2: { en: [0.75, 0, 1.3], mira: 'izq', pose: 'sostener', expresion: 'nervioso',
        acciones: [{ t: 'p112', pose: 'alto', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'soldado1', t: 'p112' },
      { tipo: 'sudor', sobre: 'soldado1', t: 'p113', hasta: 'p116' },
      { tipo: 'sudor', sobre: 'soldado2', t: 'p113+0.2', hasta: 'p116' },
    ],
  },

  // 14 · espera, ¿cómo no los oyeron?
  {
    plato: 'puerto', de: 'p116', luz: 'noche', transicion: 'corte',
    alFotograma(_, { piezas }) { for (const k of ['fuerte_lejano', 'fuerte_lejano2', 'fuerte_lejano3']) if (piezas[k]) piezas[k].visible = false; },
    camara: [
      { a: 'centinela', plano: 'medio', altura: -12, lado: 8, desplaza: [0.18, 0], focal: 40, empuje: 0.05 },
      { t: 'p119', a: 'centinela', plano: 'primer', altura: -10, lado: 8, desplaza: [0.15, 0], focal: 44, empuje: 0.06 },
    ],
    actores: {
      centinela: { en: 'centinela', mira: 'izq', pose: 'sostener', objeto: 'lupa', expresion: 'sospecha', cara: [0.7, 0.2],
        acciones: [{ t: 'p117', pose: 'senalar', cara: [0.9, 0.3] }, { t: 'p119', expresion: 'pensativo' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'centinela', t: 'p117' }],
  },

  // 15 · llevaban tres noches cañoneando la ciudad
  {
    plato: 'campamento', de: 'p122', luz: 'noche', transicion: 'corte',
    camara: [{ pos: [0.4, 1.0, 5.2], mira: [0.3, 1.25, -1], focal: 26, empuje: 0.02 }],
    sacudidas: [{ t: 'p122', fuerza: 1.0 }, { t: 'p124', fuerza: 1.4 }, { t: 'p126', fuerza: 1.6 }],
    actores: {
      washington: { en: [-0.6, 0, 0.4], mira: 'der', pose: 'jarras', expresion: 'serio' },
      soldado1: { en: [-1.9, 0, 1.0], mira: 'der', pose: 'sostener', expresion: 'miedo',
        acciones: [{ t: 'p122', pose: 'taparse', expresion: 'grito' }, { t: 'p124', expresion: 'dolor' }, { t: 'p126', expresion: 'grito' }] },
      soldado2: { en: [0.6, 0, 1.1], mira: 'izq', pose: 'sostener', expresion: 'miedo',
        acciones: [{ t: 'p122', pose: 'taparse', expresion: 'dolor' }, { t: 'p124', expresion: 'grito' }, { t: 'p126', expresion: 'dolor' }] },
      soldado3: { en: [1.8, 0, 0.7], mira: 'izq', pose: 'sostener', expresion: 'miedo',
        acciones: [{ t: 'p122+0.05', pose: 'taparse', expresion: 'grito' }, { t: 'p125', expresion: 'dolor' }] },
    },
    efectos: [
      ...disparo('k1', 'p122'), ...disparo('k2', 'p122+0.08'),
      ...disparo('k3', 'p124'), ...disparo('k4', 'p124+0.08'),
      ...disparo('k1', 'p126'), ...disparo('k2', 'p126+0.05'), ...disparo('k3', 'p126+0.1'), ...disparo('k4', 'p126+0.15'),
    ],
  },

  // 16 · y los ingleses lo tomaron por otra noche más
  {
    plato: 'puerto', de: 'p129', luz: 'noche', transicion: 'corte',
    alFotograma(_, { piezas }) { for (const k of ['fuerte_lejano', 'fuerte_lejano2', 'fuerte_lejano3']) if (piezas[k]) piezas[k].visible = false; },
    camara: [
      { pos: [0.5, 1.2, 7], mira: [-13.8, 2.0, -30.4], focal: 30, empuje: 0.02 },
      { t: 'p132f', a: 'centinela', plano: 'medio', altura: -6, lado: 10, desplaza: [0.1, 0], focal: 38, empuje: 0.04, mov: 'corte' },
      { t: 'p135', a: 'howe', plano: 'americano', altura: -4, desplaza: [0, -0.08], focal: 36, empuje: 0.05, mov: 'suave', dur: 0.5 },
    ],
    actores: {
      centinela: { en: 'centinela', mira: 'izq', pose: 'sostener', objeto: 'lupa', expresion: 'aburrido', cara: [0.7, 0.2],
        acciones: [{ t: 'p133', inclinacion: 8 }, { t: 'p134', expresion: 'dormido', inclinacion: 14 }] },
      howe: { en: [3, 0.55, 1.5], mira: 'izq', agachado: true, pose: 'cruzados', expresion: 'dormido', inclinacion: 12 },
    },
    efectos: [
      { tipo: 'destello', en: [-25, 9, -80], t: 'p129', escala: 14 },
      { tipo: 'explosion', en: [-28, 9, -80], t: 'p132', escala: 10 },
      { tipo: 'destello', en: [-22, 9, -80], t: 'p134+0.3', escala: 12 },
      { tipo: 'zetas', sobre: 'centinela', t: 'p134', hasta: 'p135' },
      { tipo: 'zetas', sobre: 'howe', t: 'p135', hasta: 'p140' },
      { tipo: 'destello', en: [-24, 9, -80], t: 'p137', escala: 12 },
    ],
  },
];
