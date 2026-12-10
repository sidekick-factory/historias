// acto2 · planos 7-12 (p46 → p87): la burla del FBI, las terminales, la impresora y el salto a los militares.
import { rampa, anclaDe, lleva, esconde, entre, T } from '../ayudas.js';

// ---- marcas del lab (para alFotograma, que no ve las marcas por nombre) ----
const TX6 = [0.36, 0.75, -1.58];       // terminal_login (la sexta de la mesa)

import '../piezas/acto2-torre.js';

export default [
  // ------------------------------------------------------------------ 7 · FBI: la burla
  {
    plato: 'fbi', de: 'p43', transicion: 'barrido',
    camara: { a: 'agente', plano: 'medio', lado: 6, focal: 35, desplaza: [0, -0.14], empuje: 0.025 },
    actores: {
      agente: {
        en: 'agente', mira: 'der', pose: 'llamar', objeto: 'telefono', expresion: 'risa', habla: ['p43', 'p50f'],
        acciones: [
          { t: 'p43+0.05', bote: true },
          { t: 'p46', expresion: 'aburrido', pose: 'jarras', objeto: null },
          { t: 'p50', pose: 'jarras', expresion: 'aburrido' },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: 'telefono_m', t: 'p43' },
      { tipo: 'enfado', junto: 'agente', t: 'p47', dir: 1 },
    ],
    sacudidas: [{ t: 'p43', fuerza: 0.6 }],
  },

  // ------------------------------------------------------------------ 8 · lab de noche: la pila de terminales
  {
    plato: 'lab', de: 'p51', luz: 'noche', transicion: 'fundido',
    camara: { a: 'astronomo', plano: 'entero', lado: 35, altura: 3, focal: 35, sigue: true, empuje: 0.03, desplaza: [0.12, 0.04] },
    actores: {
      astronomo: {
        en: [-2.6, 0, 1.2], mira: 'der', pose: 'sostener', expresion: 'nervioso',
        acciones: [
          { t: 'p51+0.1', anda: [-0.2, 0, -0.5], vel: 1.4 },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'astronomo', t: 'p55', hasta: 'p58' },
      { tipo: 'polvo', actor: 'astronomo', ancla: 'pies', t: 'p57' },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      // la torre de terminales la lleva el astrónomo a un lado del pecho (que se le vea la cara)
      let tor = plato.piezas.torre;
      if (!tor) { tor = plato.pon(['acto2_torre', { id: 'torre' }]); plato.reposo(tor, { visible: false }); }
      const a = anclaDe('astronomo', 'pecho');
      tor.visible = true;
      tor.scale.setScalar(0.8);
      tor.position.set(a[0] + 0.85, a[1] - 0.8 + 0.04 * Math.sin(t * 9), a[2] + 0.15);
      tor.rotation.set(0, 0, 0.03 * Math.sin(t * 9));
      if (piezas.pila) piezas.pila.visible = false;
    },
  },

  // ------------------------------------------------------------------ 9 · lab de noche: se enciende LOGIN, entra el intruso
  {
    plato: 'lab', de: 'p60', luz: 'noche',
    camara: { pos: [0.6, 1.3, 3.5], mira: [0.6, 0.8, -1.5], focal: 24, empuje: 0.06 },
    actores: {
      astronomo: { en: [-0.2, 0, -0.5], mira: 'der', pose: 'cruzados', expresion: 'sospecha',
        acciones: [{ t: 'p66', expresion: 'sorpresa' }] },
      intruso: { en: [3.3, 0, -0.4], mira: 'izq', pose: 'abajo', expresion: 'pillo',
        acciones: [{ t: 'p62f', anda: [1.25, 0, -0.4], dur: 0.85 }] },
    },
    efectos: [
      { tipo: 'destello', en: [0.36, 1.0, -1.45], t: 'p64', escala: 0.7 },
      { tipo: 'exclamacion', sobre: 'astronomo', t: 'p66' },
    ],
    alFotograma(_, { t, piezas }) {
      const on = t >= T('p64');
      if (on) {
        piezas.terminales.userData.partes.t6.visible = false;
        piezas.terminal_login.visible = true;
        piezas.terminal_login.position.set(...TX6);
      }
    },
  },

  // ------------------------------------------------------------------ 10 · la impresora escupe lo que teclea
  {
    plato: 'lab', de: 'p67', luz: 'noche',
    camara: { pos: [2.65, 1.4, 2.0], mira: [2.65, 1.1, -1.0], focal: 24, empuje: 0.05 },
    actores: {
      astronomo: { en: [2.05, 0, -0.45], mira: 'der', pose: 'celebrar', expresion: 'contento',
        acciones: [{ t: 'p70', bote: true }, { t: 'p72', salta: 0.15 }] },
    },
    efectos: [
      { tipo: 'polvo', en: [3.2, 0.95, -0.9], t: 'p69', dur: 1.4 },
      { tipo: 'brillos', sobre: 'astronomo', t: 'p71' },
    ],
    sacudidas: [{ t: 'p69', fuerza: 0.35 }, { t: 'p70+0.25', fuerza: 0.35 }, { t: 'p71+0.5', fuerza: 0.35 }],
    alFotograma(_, { t, plato, piezas }) {
      // la impresora escupe hojas hacia el astrónomo
      if (!plato._hojas) {
        plato._hojas = [];
        for (let i = 0; i < 9; i++) {
          const h = plato.pon(['caja', { tam: [0.26, 0.012, 0.34], color: '#ffffff' }]);
          plato.reposo(h, { visible: false });
          plato._hojas.push(h);
        }
      }
      const t0 = T('p69');
      plato._hojas.forEach((h, i) => {
        const k = (t - (t0 + i * 0.11)) / 0.75;
        if (k < 0 || k > 1) { h.visible = false; return; }
        const ang = i * 2.399;
        const fin = [2.1 + 0.5 * Math.sin(ang), 1.25 + 0.35 * Math.cos(ang * 1.7), -0.2 + 0.4 * Math.sin(ang * 2.3)];
        const x = 3.0 + (fin[0] - 3.0) * k, z = -0.95 + (fin[2] + 0.95) * k;
        const y = 0.95 + (fin[1] - 0.95) * k + Math.sin(k * Math.PI) * 0.45 - 0.5 * k * k;
        h.visible = true; h.position.set(x, y, z);
        h.rotation.set(k * (4 + i % 3), k * 5 + i, k * 3);
      });
    },
  },

  // ------------------------------------------------------------------ 11 · guarida: salta a los militares
  {
    plato: 'guarida', de: 'p75', transicion: 'fundido',
    camara: [
      { pos: [-0.3, 1.9, 2.4], mira: [-0.4, 1.8, -2.3], focal: 24, empuje: 0.05 },
      { t: 'p78', a: 'intruso', plano: 'medio', lado: -8, focal: 35, sigue: true },
    ],
    actores: {
      intruso: { en: [-0.9, 0, -1.5], mira: 'izq', pose: 'teclear', expresion: 'pillo',
        acciones: [
          { t: 'p76', salta: 0.25, anda: [-0.1, 0, -1.5], dur: 0.45, mira: 'der' },
          { t: 'p77+0.1', salta: 0.25, anda: [0.7, 0, -1.5], dur: 0.45 },
          { t: 'p78+0.3', mira: 'izq', pose: 'teclear', expresion: 'codicia' },
        ] },
    },
    efectos: [
      { tipo: 'chispas', actor: 'intruso', ancla: 'manoDer', t: 'p78' },
      { tipo: 'exclamacion', sobre: 'intruso', t: 'p80' },
    ],
  },

  // ------------------------------------------------------------------ 12 · guarida: «nuclear»
  {
    plato: 'guarida', de: 'p83',
    camara: { pos: [-0.95, 1.35, 1.1], mira: [-1.1, 1.2, -2.2], focal: 35, empuje: 0.08 },
    actores: {
      intruso: { en: [-0.75, 0, -1.6], mira: 'izq', pose: 'teclear', expresion: 'codicia', cara: [0.8, 0] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'intruso', t: 'p86' },
      { tipo: 'onda', sobre: 'intruso', t: 'p86' },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.silla_intruso); },
  },
];
