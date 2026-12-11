// acto2 — planos 7-12 (p53 a p99): el grito, la burla, el flashback del fraude y el experto.
import { T } from '../ayudas.js';

export default [
  // 7 · «Entonces grita: ¡Ese Vermeer lo pinté yo!» — comisaría, el pintor señala el cuadro de la pared
  {
    plato: 'comisaria', de: 'p53', transicion: 'corte',
    camara: [
      { a: [-1.5, 1.3, -1.6], alto: 4.0, lado: -10, altura: 0, apunta: 0, focal: 38, empuje: 0.04 },
      { t: 'p57', a: [-1.2, 1.3, -1.6], alto: 3.0, lado: -12, altura: 0, apunta: 0, focal: 38, dur: 0.5, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p55', fuerza: 1.4 }, { t: 'p58', fuerza: 1.0 }],
    actores: {
      pintor: { en: 'frente', mira: 'der', pose: 'senalar', expresion: 'grito', habla: ['p54', 'p59f'],
        acciones: [{ t: 'p57', pose: 'arriba', expresion: 'enfado' }, { t: 'p58', bote: true, pose: 'senalar' }] },
      policia1: { en: [-2.2, 0, -2.4], mira: 'der', pose: 'jarras', expresion: 'neutro',
        acciones: [{ t: 'p54', expresion: 'sorpresa', pose: 'abajo' }, { t: 'p58', bote: true }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'pintor', t: 'p54' },
      { tipo: 'enfado', junto: 'pintor', t: 'p57', dir: -1 },
      { tipo: 'brillos', en: 'cuadro_pared', t: 'p56', dur: 1.0, n: 6 },
    ],
  },

  // 8 · «Los policías se carcajean: Sí, claro.»
  {
    plato: 'comisaria', de: 'p60', transicion: 'corte',
    camara: [
      { a: [-2.6, 1.15, -1.2], alto: 4.7, lado: -3, altura: 2, apunta: 0, focal: 35, empuje: 0.04 },
      { t: 'p64', a: [-2.6, 1.15, -1.2], alto: 4.0, lado: -3, altura: 2, apunta: 0, focal: 35, dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      pintor: { en: [-2.6, 0, -1.0], mira: 'der', pose: 'cruzados', expresion: 'serio',
        acciones: [{ t: 'p64', expresion: 'enfado' }] },
      policia1: { en: [-1.3, 0, -1.2], mira: 'izq', pose: 'jarras', expresion: 'risa', habla: ['p64', 'p65f'],
        acciones: [{ t: 'p60', bote: true }, { t: 'p63', pose: 'frotar' }, { t: 'p64', pose: 'senalar' }] },
      policia2: { en: [-3.9, 0, -1.2], mira: 'der', pose: 'jarras', expresion: 'risa', habla: ['p64', 'p65f'],
        acciones: [{ t: 'p61', bote: true }, { t: 'p63', pose: 'taparse' }] },
    },
    efectos: [
      { tipo: 'notas', sobre: 'policia1', t: 'p60', dur: 1.6 },
      { tipo: 'notas', sobre: 'policia2', t: 'p61', dur: 1.6 },
      { tipo: 'exclamacion', sobre: 'pintor', t: 'p64+0.3' },
    ],
  },

  // 9 · «Un pintor mediocre engañó a los expertos»
  {
    plato: 'comisaria', de: 'p66', transicion: 'corte',
    camara: [
      { a: ['pintor', 'policia1'], plano: 'medio', lado: 0, altura: 0, apunta: 0.5, focal: 38, empuje: 0.05 },
      { t: 'p72', a: 'pintor', plano: 'primer', lado: 6, focal: 42, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      pintor: { en: [-2.0, 0, -1.2], mira: 'izq', pose: 'abajo', expresion: 'triste',
        acciones: [{ t: 'p69', cara: [0.2, -0.5] }, { t: 'p72', expresion: 'enfado', pose: 'jarras', cara: [0.3, 0] }] },
      policia1: { en: [-3.3, 0, -1.2], mira: 'der', pose: 'senalar', expresion: 'pillo', habla: ['p66', 'p72f'],
        acciones: [{ t: 'p67', bote: true }, { t: 'p70', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'pintor', t: 'p69', hasta: 'p72' },
      { tipo: 'enfado', junto: 'pintor', t: 'p72', dir: 1 },
    ],
  },

  // 10 · «Pero era cierto: pintó una Cena en Emaús» — flashback al taller de día
  {
    plato: 'taller', de: 'p73', transicion: 'fundido',
    camara: [
      { a: [-1.35, 1.35, -2.0], alto: 3.5, lado: 8, altura: 2, apunta: 0, focal: 35, empuje: 0.05 },
      { t: 'p78', a: [-1.3, 1.45, -2.0], alto: 3.0, lado: 5, altura: 1, apunta: 0, focal: 38, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      pintor: { en: [-0.9, 0, -1.6], mira: 'izq', pose: 'sostener', expresion: 'orgulloso',
        acciones: [{ t: 'p76', expresion: 'contento', bote: true }, { t: 'p78', pose: 'senalar' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.8, 1.5, -1.9], t: 'p80', dur: 1.2, n: 8 },
    ],
  },

  // 11 · «y la hizo pasar por un Vermeer perdido» — la firma en la esquina del lienzo y la cara pilla
  {
    plato: 'taller', de: 'p81', transicion: 'corte',
    camara: [
      { pos: [-1.2, 1.2, -0.45], mira: [-1.4, 1.15, -2.0], focal: 36, empuje: 0.03 },
      { t: 'p87', a: 'pintor', plano: 'primer', lado: 10, altura: 0, focal: 40, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      pintor: { en: [-0.75, 0, -1.7], mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [{ t: 'p87', expresion: 'guino', pose: 'sostener', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.55, 1.1, -1.9], t: 'p88', dur: 1.0, n: 8 },
    ],
    // la firma «Vermeer» se escribe en la esquina del lienzo entre p83 y p87
    alFotograma(_, { t, plato, piezas }) {
      let f = piezas.firma;
      if (!f) {
        f = plato.pon(['cartel', { tipo: 'pared', texto: 'Vermeer', ancho: 0.34, altoCartel: 0.08, fondo: '#3a2616', colorTexto: '#f1d27a', dosCaras: false, id: 'firma', en: [0, -50, 0] }]);
        plato.reposo(f, { visible: false });
      }
      const k = Math.max(0, Math.min(1, (t - T('p84')) / (T('p87') - T('p84'))));
      if (k <= 0) { f.visible = false; return; }
      f.visible = true;
      f.scale.set(Math.max(0.05, k), 1, 1);
      f.position.set(-1.72 + 0.17 * k, 1.07, -1.955);
    },
  },

  // 12 · «El mayor experto de Holanda declaró que era una obra maestra» — Bredius en el museo
  {
    plato: 'museo', de: 'p89', transicion: 'fundido',
    camara: [
      { a: [0.1, 1.4, -2.0], alto: 6.4, lado: 0, altura: 2, apunta: 0, focal: 30, empuje: 0.04 },
      { t: 'p93', a: 'bredius', plano: 'americano', lado: 6, altura: 1, apunta: 0.55, focal: 36, dur: 0.6, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      bredius: { en: 'bredius_cuadro', mira: 'der', pose: 'sostener', objeto: 'lupa', mano: 'der', expresion: 'sorpresa',
        acciones: [{ t: 'p94', expresion: 'orgulloso', cara: [0.5, 0.2] }, { t: 'p96', pose: 'celebrar', expresion: 'contento', bote: true }] },
      experto2: { en: [-1.15, 0, -1.3], mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [{ t: 'p96', pose: 'celebrar', bote: true }] },
      experto3: { en: [1.55, 0, -1.3], mira: 'izq', pose: 'cruzados', expresion: 'contento',
        acciones: [{ t: 'p96', pose: 'celebrar', bote: true }] },
    },
    efectos: [
      { tipo: 'corazones', sobre: 'bredius', t: 'p97' },
      { tipo: 'brillos', en: [0, 1.95, -2.8], t: 'p98', dur: 1.3, n: 10 },
    ],
  },
];
