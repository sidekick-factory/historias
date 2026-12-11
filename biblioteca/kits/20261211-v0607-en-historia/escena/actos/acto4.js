// acto4 — planos 19-24 (p147-p198, 41,28-55,40 s): la psicología de los expertos, el juicio, el remate y la plaza.
// Platós: museo (19, 20), tribunal (21), mina-goring (22), plaza (23, 24).
import { T, rampa, suave, lleva, anclaDe } from '../ayudas.js';

// El cuadro falso que el pintor levanta en la plaza: una pieza puesta desde el plano (se crea la primera vez que hace falta
// y vuelve oculta a su reposo en cada fotograma). Sigue a la mano del pintor: función pura del tiempo.
function cuadroEnMano(plato, camara, t, desde, hasta, fin = null) {
  let q = plato.piezas.cuadro_mano;
  if (!q) {
    q = plato.pon(['cuadro_vermeer', { id: 'cuadro_mano', ancho: 0.8, alto: 0.95, fresco: true, en: [0, -50, 0] }]);
    plato.reposo(q, { visible: false });
  }
  const k = suave(t, desde, hasta);
  if (k <= 0) { q.visible = false; return; }
  const m = anclaDe('pintor', 'manoDer');
  const alto = 0.6 * k;
  lleva(q, [m[0] - 0.02, m[1] + alto, m[2]], { camara, acerca: 0.1, escala: 0.8 + 0.25 * k });
}

export default [
  // ───────────── 19 · museo · «Y el otro truco era psicología» · p147-p153 ─────────────
  {
    plato: 'museo', de: 'p155', transicion: 'fundido',
    camara: [
      { a: ['experto2', 'bredius'], plano: 'americano', lado: -8, focal: 38, empuje: 0.05 },
      { t: 'p157', a: 'bredius', plano: 'primer', lado: -8, focal: 48, empuje: 0.05, dur: 0.7, mov: 'suave' },
    ],
    actores: {
      experto2: { en: 'trio_izq', mira: 'der', pose: 'sostener', expresion: 'neutro',
        acciones: [{ t: 'p155', expresion: 'codicia' }] },
      bredius: { en: 'trio_cen', mira: 'der', pose: 'sostener', objeto: 'lupa', expresion: 'neutro',
        acciones: [{ t: 'p155+0.1', expresion: 'codicia' }, { t: 'p159', salta: 0.12, dur: 0.25 }] },
      experto3: { en: 'trio_der', mira: 'izq', pose: 'sostener', expresion: 'neutro',
        acciones: [{ t: 'p156', expresion: 'codicia' }] },
    },
    efectos: [
      { tipo: 'corazones', sobre: 'bredius', t: 'p155' },
      { tipo: 'corazones', sobre: 'experto2', t: 'p156' },
      { tipo: 'brillos', en: [0, 1.95, -2.8], t: 'p158', dur: 1 },
    ],
  },

  // ───────────── 20 · museo · «los expertos querían tanto un Vermeer nuevo, que se engañaron solos» · p153-p164 ─────────────
  {
    plato: 'museo', de: 'p160',
    camara: [
      { a: [0.2, 0, -1.4], alto: 4.6, apunta: 0.4, lado: -6, altura: 3, focal: 35, empuje: 0.045 },
      { t: 'p168', pos: [1.1, 1.9, 0.3], mira: [0.2, 1.6, -2.8], focal: 35, empuje: 0.05, dur: 0.45 },
    ],
    actores: {
      experto2: { en: 'trio_izq', mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p162', salta: 0.2, dur: 0.4 }, { t: 'p166', salta: 0.2, dur: 0.4 }, { t: 'p168', anda: 'experto2', dur: 0.6, mira: 'der' }] },
      bredius: { en: 'trio_cen', mira: 'der', pose: 'celebrar', objeto: 'lupa', expresion: 'risa',
        acciones: [{ t: 'p164', salta: 0.2, dur: 0.4 }, { t: 'p165', anda: 'bredius_cuadro', dur: 1.2, mira: 'der' }, { t: 'p169', pose: 'sostener', expresion: 'codicia' }] },
      experto3: { en: 'trio_der', mira: 'izq', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p163', salta: 0.2, dur: 0.4 }, { t: 'p167', salta: 0.2, dur: 0.4 }, { t: 'p168', anda: 'experto3', dur: 0.6, mira: 'izq' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.95, -2.8], t: 'p165', dur: 1.2 },
      { tipo: 'corazones', sobre: 'experto3', t: 'p167' },
      { tipo: 'corazones', sobre: 'experto2', t: 'p167+0.15' },
    ],
  },

  // ───────────── 21 · tribunal · «En el juicio le dan solo un año, por falsificador» · p164-p174 ─────────────
  {
    plato: 'tribunal', de: 'p171',
    camara: [
      { pos: [0.5, 1.9, -0.5], mira: [0.15, 1.6, -3.4], focal: 33, empuje: 0.05 },
      { t: 'p178', a: 'acusado', plano: 'medio', lado: 8, focal: 42, empuje: 0.05, dur: 0.35 },
    ],
    sacudidas: [{ t: 'p177', fuerza: 1.2 }],
    actores: {
      juez: { en: 'juez', mira: 'der', pose: 'alto', expresion: 'serio', cara: [0, 0],
        acciones: [{ t: 'p177', pose: 'abajo', bote: true }] },
      pintor: { en: 'acusado', mira: 'izq', pose: 'cruzados', expresion: 'triste',
        acciones: [{ t: 'p177', tiembla: true, dur: 0.3 }, { t: 'p178', pose: 'abajo', expresion: 'contento', salta: 0.12, dur: 0.3 }] },
    },
    efectos: [
      { tipo: 'estrellas', en: [0.3, 1.45, -3.2], t: 'p177', dur: 0.8, n: 4 },
      { tipo: 'destello', en: [0.3, 1.4, -3.15], t: 'p177+0.05', escala: 0.5 },
      { tipo: 'sudor', sobre: 'pintor', t: 'p173', hasta: 'p177' },
      { tipo: 'brillos', sobre: 'pintor', t: 'p179', dur: 1 },
    ],
    alFotograma(_, { t, piezas }) {
      const m = piezas.mazo && piezas.mazo.userData.partes && piezas.mazo.userData.partes.martillo;
      if (!m) return;
      // sube mientras habla («En el juicio le») y cae de golpe en «dan»
      const sube = suave(t, 'p171+0.2', 'p174+0.1');
      const baja = rampa(t, 'p177', 'p177+0.08');
      m.rotation.z = 0.9 * sube * (1 - baja);
    },
  },

  // ───────────── 22 · mina-goring · «Los expertos y hasta Göring quedan como tontos» · p174-p182 ─────────────
  {
    plato: 'mina-goring', de: 'p183',
    luz: { base: 'interior_frio', ambiente: { cielo: [0.36, 0.27, 0.36], suelo: [0.2, 0.14, 0.27] }, grado: { vineta: 0.36 } },
    camara: [
      { pos: [0.1, 2.0, 2.5], mira: [-0.3, 1.25, -1.0], focal: 20, balanceo: 5, empuje: 0.04 },
      { t: 'p189', a: 'goring', plano: 'americano', lado: -10, balanceo: 8, focal: 40, empuje: 0.06, dur: 0.4 },
    ],
    sacudidas: [{ t: 'p185', fuerza: 0.8 }],
    actores: {
      experto2: { en: [-1.6, 0, -0.6], mira: 'der', pose: 'abajo', expresion: 'dolor',
        acciones: [{ t: 'p186', expresion: 'mareado', tiembla: true, dur: 0.5 }] },
      bredius: { en: [-0.8, 0, -0.9], mira: 'der', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p184', expresion: 'mareado' }, { t: 'p185', tiembla: true, dur: 0.5 }] },
      goring: { en: 'goring', mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p186', expresion: 'mareado' }, { t: 'p189', expresion: 'enfado', tiembla: true, dur: 0.4 }] },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'bredius', t: 'p185' },
      { tipo: 'estrellas', sobre: 'experto2', t: 'p186' },
      { tipo: 'estrellas', sobre: 'goring', t: 'p188' },
      { tipo: 'enfado', junto: 'goring', t: 'p189', dir: 1 },
    ],
    alFotograma(_, { t, piezas }) {
      if (t >= T('p185') && piezas.falso) piezas.falso.visible = true;
    },
  },

  // ───────────── 23 · plaza · «Para salvarse de traidor tuvo que probar que era un fraude» · p182-p193 ─────────────
  {
    plato: 'plaza', de: 'p193', transicion: 'fundido', multitudes: [],
    camara: [
      { a: [-0.5, 0, 0.35], alto: 4.2, apunta: 0.58, lado: 14, altura: 4, focal: 38, empuje: 0.02 },
    ],
    actores: {
      policia1: { en: 'poli', mira: 'der', pose: 'alto', objeto: 'llave', mano: 'der', expresion: 'serio',
        acciones: [{ t: 'p197', expresion: 'contento' }] },
      pintor: { en: 'pintor', mira: 'izq', pose: 'cruzados', expresion: 'triste',
        acciones: [{ t: 'p197+0.1', pose: 'arriba', expresion: 'sorpresa' }, { t: 'p199', pose: 'celebrar', expresion: 'orgulloso' }, { t: 'p201', salta: 0.15, dur: 0.3 }] },
    },
    efectos: [
      { tipo: 'chispas', actor: 'policia1', ancla: 'manoDer', t: 'p197', n: 6 },
      { tipo: 'brillos', sobre: 'pintor', t: 'p202', dur: 1.2 },
    ],
    alFotograma(_, { t, plato, camara }) { cuadroEnMano(plato, camara, t, 'p198', 'p199+0.4'); },
  },

  // ───────────── 24 · plaza + multitud · «y el fraude lo volvió héroe» · p193-fin ─────────────
  {
    plato: 'plaza', de: 'p204', transicion: 'destello', multitudes: ['multitud'],
    camara: [
      { a: [0, 0, 5.3], alto: 4.4, apunta: 0.45, lado: 0, altura: 12, focal: 30, empuje: 0.04 },
    ],
    actores: {
      policia1: { en: [-1.25, 0, 5.0], mira: 'der', pose: 'celebrar', expresion: 'contento' },
      pintor: { en: [0.15, 0, 5.4], mira: 'izq', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p204', salta: 0.5, dur: 0.6 }, { t: 'p206', salta: 0.6, dur: 0.6 }, { t: 'p208', salta: 0.7, dur: 0.7 }] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'pintor', t: 'p207', dur: 1.5 },
      { tipo: 'monedas', actor: 'pintor', ancla: 'manoDer', t: 'p208', n: 14 },
      { tipo: 'corazones', sobre: 'pintor', t: 'p208' },
    ],
  },
];
