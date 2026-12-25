// Acto 1 (palabras 0–46): el gancho y la situación. Cerro (1, 2), banco (3, 4), Londres (5).
import { rampa, suave, pulso, esconde } from '../ayudas.js';

export default [
  // ───────── 1 · p0–p6 · «Dos mineros escondieron diamantes baratos en hormigueros» ─────────
  // Primer fotograma: el palo empuja la piedra brillante al agujero del hormiguero; detrás, los dos primos agachados.
  {
    plato: 'cerro', de: 0,
    camara: [
      { a: [-0.55, 0.5, 0.9], alto: 3.1, apunta: 0.5, lado: 8, altura: 10, focal: 36, desplaza: [0, 0.1], empuje: 0.05 },
      { t: 'p3', a: [-0.6, 0.45, 0.95], alto: 2.5, apunta: 0.5, lado: 5, altura: 12, focal: 40, desplaza: [0, 0.1], dur: 0.5, mov: 'suave', empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p3', fuerza: 0.5 }],
    actores: {
      arnold: { en: [-0.05, 0, -0.15], mira: 'izq', agachado: true, pose: 'empujar', expresion: 'pillo',
        acciones: [{ t: 'p4', expresion: 'risa' }] },
      slack: { en: [-1.1, 0, 0.1], mira: 'der', agachado: true, expresion: 'guino',
        acciones: [{ t: 'p2', expresion: 'pillo' }, { t: 'p5', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-0.6, 0.35, 1.0], t: 'p3', dur: 1.4 },
      { tipo: 'polvo', en: [-0.6, 0.1, 1.0], t: 'p5' },
    ],
    alFotograma(_, { t, piezas }) {
      const h = piezas.hormiguero && piezas.hormiguero.userData.partes;
      if (!h) return;
      const k = suave(t, 0.5, 1.4);                    // la piedra se hunde en el agujero
      const poke2 = pulso(t, 1.7, 2.4);                // un segundo empujoncito con el palo
      if (h.palo) {
        h.palo.rotation.z = -0.38 + 0.26 * k + 0.1 * poke2;
        h.palo.position.y -= 0.06 * k + 0.03 * poke2;
      }
      if (h.gema) {
        h.gema.position.y -= 0.11 * k;
        h.gema.scale.setScalar(1.8 * (1 - 0.4 * k));
      }
    },
  },

  // ───────── 2 · p7–p15 · «y los más ricos del país compraron el cerro» ─────────
  // Tres banqueros de chistera dan sacos de dinero a los primos, que sonríen.
  {
    plato: 'cerro', de: 'p7', transicion: 'destello',
    camara: [
      { a: [0.4, 1.0, 0.4], alto: 7, apunta: 0.5, lado: 6, altura: 4, focal: 35, empuje: 0.03 },
      { t: 'p12', a: [0.0, 1.1, 0.4], alto: 5.2, apunta: 0.5, lado: 8, altura: 4, focal: 35, dur: 0.5, mov: 'rafaga', empuje: 0.04 },
    ],
    actores: {
      arnold: { en: [-0.2, 0, 0.5], mira: 'der', expresion: 'contento', pose: 'ofrecer',
        acciones: [{ t: 'p13', objeto: 'saco', pose: 'sostener', expresion: 'pillo' }] },
      slack: { en: [-1.1, 0, 0.5], mira: 'der', expresion: 'contento',
        acciones: [{ t: 'p13', objeto: 'saco', expresion: 'guino' }] },
      banquero: { en: [0.85, 0, 0.7], mira: 'izq', pose: 'ofrecer', objeto: 'saco', expresion: 'codicia',
        acciones: [{ t: 'p13', objeto: null, pose: 'jarras', expresion: 'orgulloso' }] },
      banquero2: { en: [1.9, 0, 0.3], mira: 'izq', objeto: 'saco', expresion: 'codicia',
        acciones: [{ t: 'p13', objeto: null, expresion: 'contento' }] },
      banquero3: { en: [0.5, 0, -0.6], mira: 'izq', pose: 'cruzados', expresion: 'codicia',
        acciones: [{ t: 'p10', expresion: 'orgulloso' }, { t: 'p13', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'banquero', ancla: 'manoDer', t: 'p13', n: 14 },
    ],
  },

  // ───────── 3 · p16–p27 · «Verás, dos primos llegan a San Francisco con un costal de piedras» ─────────
  {
    plato: 'banco', de: 'p16', transicion: 'fundido',
    camara: [
      { pos: [-3.2, 1.5, 3.3], mira: [0.3, 1.1, -0.8], focal: 26, empuje: 0.04 },
      { t: 'p23', pos: [-2.4, 1.45, 3.2], mira: [-0.9, 1.2, 0.5], focal: 30, dur: 0.9, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      arnold: { en: [-3.0, 0, 1.3], mira: 'der', objeto: 'saco', expresion: 'pillo',
        acciones: [{ t: 'p16', anda: [-0.8, 0, 0.5], dur: 2.0 }, { t: 'p23', expresion: 'guino' }] },
      slack: { en: [-3.5, 0, 1.9], mira: 'der', expresion: 'guino',
        acciones: [{ t: 'p16+0.2', anda: [-1.9, 0, 1.0], dur: 2.0 }] },
      banquero: { en: [0.2, 0, -0.5], mira: 'izq', expresion: 'neutro', pose: 'cruzados',
        acciones: [{ t: 'p19', expresion: 'sospecha' }, { t: 'p25', expresion: 'sorpresa' }] },
      banquero2: { en: [1.3, 0, 0.3], mira: 'izq', expresion: 'neutro',
        acciones: [{ t: 'p19', expresion: 'sospecha' }, { t: 'p26', expresion: 'codicia' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'banquero', t: 'p25' },
      { tipo: 'brillos', actor: 'arnold', ancla: 'manoDer', t: 'p25', dur: 1.2 },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.costal); esconde(piezas.telegrama); },
  },

  // ───────── 4 · p28–p34 · «y un secreto: un campo de diamantes» ─────────
  {
    plato: 'banco', de: 'p28',
    camara: [
      { pos: [0.7, 1.4, 1.7], mira: [0.25, 1.3, -0.6], focal: 35, empuje: 0.04 },
      { t: 'p31', pos: [0.65, 1.45, 1.35], mira: [0.25, 1.3, -0.6], focal: 36, dur: 0.4, empuje: 0.04 },
    ],
    actores: {
      arnold: { en: [0.55, 0, -0.3], mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [{ t: 'p31', expresion: 'guino' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.2, -0.9], t: 'p31', dur: 1.6 },
      { tipo: 'destello', en: [0, 1.1, -0.85], t: 'p34', escala: 0.7 },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.telegrama); },
  },

  // ───────── 5 · p35–p46 · «Pero son piedras de saldo, compradas en Londres por veinte mil dólares» ─────────
  {
    plato: 'londres', de: 'p35', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [0.2, 1.5, 4.3], mira: [0, 1.0, -0.7], focal: 24, empuje: 0.04 },
      { t: 'p43', pos: [0.2, 1.4, 3.7], mira: [0, 1.0, -0.5], focal: 26, dur: 0.6, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      keller: { en: 'tendero', mira: 'izq', pose: 'ofrecer', objeto: 'saco', expresion: 'serio',
        acciones: [{ t: 'p40', objeto: null, pose: 'jarras' }, { t: 'p45', expresion: 'contento' }] },
      arnold: { en: [-0.8, 0, 0.5], mira: 'der', pose: 'jarras', expresion: 'pillo',
        acciones: [{ t: 'p40', objeto: 'saco', pose: 'sostener', expresion: 'guino' }] },
      slack: { en: [0.8, 0, 0.5], mira: 'izq', expresion: 'guino', pose: 'ofrecer', objeto: 'billete',
        acciones: [{ t: 'p46', expresion: 'pillo' }] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'slack', ancla: 'manoDer', t: 'p44', n: 10 },
    ],
  },
];
