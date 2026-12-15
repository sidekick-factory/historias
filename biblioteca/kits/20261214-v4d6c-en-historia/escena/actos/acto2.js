// acto2 — planos 5–9 (p43–p89): la burla en la colina y los bueyes en el campamento de Aníbal.
import { T } from '../ayudas.js';

// Los haces de leña de bc6, bc7 y bc8 vienen montados de fábrica: antes de «les ató leña» se esconden.
const haces = (piezas, ids, visible) => {
  for (const id of ids) for (const n of ['haz_i', 'haz_d']) { const h = piezas[id]?.userData?.partes?.[n]; if (h) h.visible = visible; }
};

export default [
  // ───────── 5 · «Sus propios soldados le gritaban: ¡Eres el niñero de Aníbal!» ─────────
  {
    plato: 'colina', de: 'p45', transicion: 'corte',
    camara: [
      { a: [1.4, 1.0, 1.8], alto: 6.0, lado: 0, altura: 4, focal: 35, empuje: 0.05 },
      { t: 'p48', a: 'centinela', plano: 'primer', focal: 45, apunta: 0.8, empuje: 0.04 },
    ],
    actores: {
      fabio: { en: 'fabio', agacha: true, mira: 'der', pose: 'abajo', expresion: 'serio',
        acciones: [{ t: 'p49', expresion: 'aburrido' }] },
      centinela: { en: [2.0, 0, 4.0], mira: 'izq', pose: 'arriba', objeto: null, expresion: 'enfado',
        habla: ['p48', 'p51f'],
        acciones: [{ t: 'p47', expresion: 'grito' }, { t: 'p51f', expresion: 'enfado' }] },
    },
    efectos: [{ tipo: 'enfado', junto: 'centinela', t: 'p48', dir: -1 }],
  },

  // ───────── 6 · «Y su oficial Minucio preguntaba: ¿Pensamos pelear, o nos vamos al cielo?» ─────────
  {
    plato: 'colina', de: 'p52', transicion: 'corte',
    camara: [
      { pos: [-1.5, 1.3, 4.0], mira: [-1.0, 1.25, 0.8], focal: 24, empuje: 0.01 },
      { t: 'p61', pos: [-1.7, 0.5, 3.8], mira: [-1.8, 1.9, 1.2], focal: 28, mov: 'suave', dur: 0.9, empuje: 0 },
    ],
    actores: {
      minucio: { en: [-1.7, 0, 1.2], mira: 'der', pose: 'jarras', expresion: 'enfado', habla: ['p57', 'p63f'],
        acciones: [{ t: 'p56', expresion: 'grito' }, { t: 'p61', pose: 'arriba', expresion: 'grito' }] },
      fabio: { en: 'fabio', agacha: true, mira: 'izq', pose: 'cruzados', expresion: 'aburrido',
        acciones: [{ t: 'p61', pose: 'encoger', expresion: 'aburrido' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'minucio', t: 'p61' }],
  },

  // ───────── 7 · «Mientras tanto, Aníbal juntó dos mil bueyes robados» ─────────
  {
    plato: 'campamento', de: 'p64', transicion: 'barrido',
    camara: [
      { pos: [1.0, 1.1, 9.8], mira: [2.0, 1.3, -1.8], focal: 24, empuje: 0.05 },
      { t: 'p66', pos: [0.4, 1.0, 6.8], mira: [1.6, 1.3, -1.5], focal: 25, mov: 'suave', dur: 1.2, empuje: 0.05 },
    ],
    actores: {
      aniba: { en: [0.2, 0, 2.6], mira: 'der', pose: 'senalar', expresion: 'pillo',
        acciones: [{ t: 'p65', expresion: 'pillo' }, { t: 'p68', pose: 'jarras', expresion: 'orgulloso' }] },
      asistente1: { en: [-1.6, 0, 3.4], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p64', anda: [-0.6, 0, 3.6], dur: 2.2 }] },
      asistente2: { en: 'asistente2', mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p66', pose: 'senalar', mira: 'der' }] },
    },
    efectos: [{ tipo: 'brillos', junto: 'aniba', t: 'p67', dur: 1.2 }],
    alFotograma(_, { piezas }) { haces(piezas, ['bc6', 'bc7', 'bc8'], false); },
  },

  // ───────── 8 · «y les ató leña seca a los cuernos. Nadie entendía nada» ─────────
  {
    plato: 'campamento', de: 'p71', transicion: 'corte',
    camara: [
      { pos: [2.3, 1.5, 3.7], mira: [2.4, 1.45, 0.6], focal: 28, empuje: 0.05 },
      { t: 'p79', pos: [2.0, 1.35, 5.6], mira: [2.0, 1.2, 2.6], focal: 30, empuje: 0.04 },
    ],
    actores: {
      asistente1: { en: [2.65, 0, 1.2], mira: 'izq', pose: 'abrir', expresion: 'serio',
        acciones: [
          { t: 'p73', pose: 'arriba' }, { t: 'p75', pose: 'abrir' }, { t: 'p77', pose: 'arriba' },
          { t: 'p78', anda: [1.5, 0, 2.6], dur: 0.9, mira: 'der' },
          { t: 'p79', expresion: 'sospecha', pose: 'rascar', mira: 'der' },
        ] },
      asistente2: { en: [4.8, 0, 2.5], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p78', anda: [2.6, 0, 2.6], dur: 0.9 },
          { t: 'p79', expresion: 'pensativo', pose: 'pensar', mira: 'izq' },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'asistente1', t: 'p79' },
      { tipo: 'interrogacion', sobre: 'asistente2', t: 'p80' },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.poste.position.x = -3.2;   // el poste de la antorcha se aparta del encuadre del buey
      // el haz izquierdo aparece con «cuernos» y el derecho un instante después
      haces(piezas, ['bc6'], false);
      const p = piezas.bc6.userData.partes;
      if (t >= T('p77')) p.haz_i.visible = true;
      if (t >= T('p78')) p.haz_d.visible = true;
    },
  },

  // ───────── 9 · «En plena noche, les prendieron fuego» ─────────
  {
    plato: 'campamento', de: 'p82', transicion: 'corte',
    camara: [
      { pos: [2.3, 1.8, 4.3], mira: [2.3, 1.9, 0.7], focal: 30, empuje: 0.07 },
    ],
    actores: {
      asistente1: { en: [2.9, 0, 0.9], mira: 'izq', pose: 'sostener', objeto: 'antorcha', mano: 'der', expresion: 'serio',
        acciones: [{ t: 'p82+0.1', pose: 'arriba' }, { t: 'p84', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'chispas', en: [2.2, 2.2, 0.5], t: 'p85', dur: 1.4 },
      { tipo: 'destello', en: [2.2, 2.25, 0.5], t: 'p85' },
      { tipo: 'chispas', en: [1.0, 2.2, -0.7], t: 'p85+0.05', dur: 1.0 },
      { tipo: 'chispas', en: [3.3, 2.2, -1.6], t: 'p85', dur: 1.0 },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.poste.position.x = -3.4;
      piezas.bc6.position.x = 0.75;
      piezas.bc7.position.set(-0.4, 0, -0.7);
      piezas.bc8.position.set(1.9, 0, -1.6); piezas.bc8.rotation.y = 0.1;
      const on = (id, n, desde) => { if (t >= T(desde)) { const l = piezas[id].userData.partes[n]; if (l) l.visible = true; } };
      on('bc6', 'llama_i', 'p85'); on('bc6', 'llama_d', 'p85+0.1');
      on('bc7', 'llama_i', 'p85+0.05'); on('bc7', 'llama_d', 'p85+0.15');
      on('bc8', 'llama_i', 'p85+0.1'); on('bc8', 'llama_d', 'p85+0.2');
    },
  },
];
