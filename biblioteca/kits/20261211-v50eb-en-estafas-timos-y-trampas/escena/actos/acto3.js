// acto3 — planos 12 a 15 (p95–p128): el golpe y la pregunta. Despacho (arresto, cable, la caja) y plaza al atardecer.
import { rampa } from '../ayudas.js';

// atardecer con más aire: el preajuste solo sale oscuro y violeta en la plaza
const ATARDECER = { base: 'atardecer', grado: { exposicion: 1.35, saturacion: 1.12, vineta: 0.14 } };

export default [
  // ───────────────────────── 12 · despacho · arrestan al alcalde y al tesorero, cortan el teléfono ─────────────────────────
  {
    plato: 'despacho', de: 'p101', transicion: 'corte',
    camara: [
      { pos: [0, 1.5, 2.6], mira: [0, 1.2, -1.2], focal: 28, empuje: 0.03 },
      { t: 'p108', pos: [-0.1, 1.3, 0.2], mira: [0, 0.95, -2.4], focal: 50, mov: 'rafaga', dur: 0.25, empuje: 0.02 },
    ],
    actores: {
      alcalde: {
        en: [-0.8, 0, -0.8], mira: 'der', pose: 'arriba', expresion: 'grito', habla: ['p101', 'p103f'],
        acciones: [
          { t: 'p102', tiembla: true, dur: 1.2 },
          { t: 'p104', pose: 'abajo', expresion: 'enfado' },
          { t: 'p108', expresion: 'dolor' },
        ],
      },
      tesorero: {
        en: [1.1, 0, -0.8], mira: 'izq', pose: 'encoger', expresion: 'miedo', objeto: 'maletin',
        acciones: [
          { t: 'p105', tiembla: true, dur: 1.2 },
          { t: 'p107', expresion: 'llorando' },
        ],
      },
      soldado: {
        en: 'sol_izq', mira: 'der', pose: 'sostener', objeto: 'lanza', expresion: 'serio',
        acciones: [
          { t: 'p101+0.1', anda: [-1.55, 0, -0.8], dur: 0.55 },
          { t: 'p102+0.1', pose: 'empujar', objeto: null, mira: 'der' },
        ],
      },
      soldado2: {
        en: 'sol_der', mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'serio',
        acciones: [
          { t: 'p104+0.1', anda: [1.75, 0, -0.7], dur: 0.55 },
          { t: 'p105+0.1', pose: 'empujar', objeto: null, mira: 'izq' },
        ],
      },
      soldado3: {
        en: [1.4, 0, -1.5], mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'serio',
        acciones: [
          { t: 'p107+0.3', pose: 'atras', objeto: null },
          { t: 'p108+0.15', bote: true, expresion: 'enfado' },
          { t: 'p109+0.4', pose: 'jarras', expresion: 'serio' },
        ],
      },
    },
    efectos: [
      { tipo: 'enfado', junto: 'alcalde', t: 'p103', dir: -1 },
      { tipo: 'sudor', sobre: 'tesorero', t: 'p105', hasta: 'p108' },
      { tipo: 'exclamacion', sobre: 'soldado3', t: 'p108' },
      { tipo: 'chispas', en: [0.3, 0.95, -2.0], t: 'p108+0.25', dur: 0.7, n: 14 },
      { tipo: 'estrellas', sobre: 'tesorero', t: 'p109+0.2' },
    ],
    // el soldado arranca el cable del teléfono: sube y se suelta en p101, y desaparece en p102
    alFotograma(_, { t, piezas }) {
      const tel = piezas.tel;
      const c = tel && tel.userData.partes && tel.userData.partes.cable;
      if (!c) return;
      const k = rampa(t, 'p108', 'p109');
      c.position.x += k * 0.25;
      c.position.y += k * 0.4;
      c.position.z += k * 0.3;
      c.rotation.z += k * 1.1;
      c.rotation.x += k * 0.6;
      if (rampa(t, 'p109', 'p109+0.3') >= 1) c.visible = false;
      // el auricular se sacude un poco
      const au = tel.userData.partes.auricular;
      if (au) au.rotation.z += Math.sin(rampa(t, 'p108', 'p109') * Math.PI) * 0.5;
    },
  },

  // ───────────────────────── 13 · despacho · el zapatero sale con la caja ─────────────────────────
  {
    plato: 'despacho', de: 'p113', transicion: 'corte',
    camara: [
      { pos: [-1.2, 1.4, 0.4], mira: [2.2, 1.1, -1.4], focal: 28, empuje: 0.02 },
      { t: 'p118', a: 'zapatero', plano: 'americano', lado: -14, focal: 32, sigue: true, mov: 'rafaga', dur: 0.3, empuje: 0.03 },
    ],
    actores: {
      zapatero: {
        en: [1.4, 0, -2.1], mira: 'der', pose: 'sostener', expresion: 'pillo', objeto: 'saco', mano: 'der',
        acciones: [
          { t: 'p113+0.1', anda: [1.2, 0, 3.0], dur: 2.5 },
          { t: 'p118', expresion: 'contento' },
          { t: 'p120', expresion: 'orgulloso' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [2.9, 1.0, -2.7], t: 'p114', dur: 0.8, n: 8 },
      { tipo: 'monedas', actor: 'zapatero', ancla: 'manoDer', t: 'p118', n: 16 },
    ],
  },

  // ───────────────────────── 14 · plaza · atardecer · los soldados siguen vigilando ─────────────────────────
  {
    plato: 'plaza', de: 'p122', transicion: 'fundido', luz: ATARDECER, multitudes: ['tropa'],
    camara: [
      { pos: [0.2, 1.4, 6.8], mira: [0, 2.7, -1], focal: 24, empuje: 0.05 },
    ],
    actores: {
      soldado: {
        en: [-1.1, 0, 1.4], mira: 'der', pose: 'sostener', objeto: 'lanza', expresion: 'serio',
        acciones: [
          { t: 'p124', pose: 'rascar', expresion: 'aburrido' },
          { t: 'p125', expresion: 'dormido' },
        ],
      },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'soldado', t: 'p125' },
    ],
  },

  // ───────────────────────── 15 · plaza · atardecer · la pregunta: recorre los rostros ─────────────────────────
  {
    plato: 'plaza', de: 'p127', transicion: 'corte', luz: ATARDECER, multitudes: ['tropa'],
    camara: [
      { pos: [3.9, 1.5, 4.4], mira: [2.7, 1.45, 1.8], focal: 38, empuje: 0 },
      { t: 'p127+0.2', pos: [-0.2, 1.5, 4.4], mira: [-1.4, 1.45, 1.8], focal: 38, mov: 'lineal', dur: 3.0 },
      { t: 'p133', a: 'soldado', plano: 'primer', lado: 0, focal: 50, mov: 'rafaga', dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      soldado6: { en: [2.9, 0, 1.7], mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'nervioso',
        acciones: [{ t: 'p128', expresion: 'sospecha' }] },
      soldado4: { en: [0.5, 0, 1.7], mira: 'der', pose: 'sostener', objeto: 'lanza', expresion: 'sospecha',
        acciones: [{ t: 'p129', expresion: 'nervioso' }] },
      soldado5: { en: [-0.6, 0, 1.7], mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'nervioso',
        acciones: [{ t: 'p130', expresion: 'sospecha', cara: [0.6, 0] }] },
      soldado: { en: [-1.7, 0, 1.7], mira: 'der', pose: 'sostener', objeto: 'lanza', expresion: 'sospecha',
        acciones: [{ t: 'p132', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'soldado6', t: 'p127' },
      { tipo: 'interrogacion', sobre: 'soldado4', t: 'p128' },
      { tipo: 'interrogacion', sobre: 'soldado5', t: 'p130' },
      { tipo: 'interrogacion', sobre: 'soldado', t: 'p131' },
      { tipo: 'sudor', sobre: 'soldado', t: 'p132', hasta: 'p137' },
    ],
  },
];
