// acto3 · la escalada · planos 10-15 del plan · p89-p145 (24,66 → 41,26 s)
//   10 granja de noche: las válvulas de t2     11 el aceite pasa de tanque en tanque    12 banco: la montaña de recibos
//   13 banco: la pizarra «más que el país»      14 bolsa: sube y se hunde               15 granja al atardecer: los prestamistas
import { T, rampa, suave } from '../ayudas.js';

const MONTANA_TECHO = 5.6;   // scale.y de `montana` que llega al techo (ver platos/banco.js)

export default [
  // ───────── 10 · p89–p96 · «On weekends, his crew pumps the same oil» · noche, la válvula de t2 ─────────
  {
    plato: 'granja', de: 'p86', luz: 'noche', transicion: 'fundido', multitudes: [],
    camara: [
      { a: [-21.2, 0.55, 4.5], alto: 8.6, lado: -25, altura: 8, focal: 35, empuje: 0.05 },
      { t: 'p91', a: [-21.0, 0.6, 4.6], alto: 7.6, lado: -18, altura: 6, focal: 35, dur: 0.35, empuje: 0.05 },   // el chirrido de la válvula: ráfaga corta
    ],
    actores: {
      obrero:  { en: [-22.7, 0, 4.5], mira: 'der', pose: 'empujar', expresion: 'nervioso',
                 acciones: [{ t: 'p91', tiembla: true, dur: 0.5 }, { t: 'p94', expresion: 'serio' }] },
      obrero2: { en: [-21.2, 0, 4.5], mira: 'izq', pose: 'empujar', expresion: 'nervioso',
                 acciones: [{ t: 'p91', tiembla: true, dur: 0.5 }] },
      prota:   { en: [-20.4, 0, 5.0], mira: 'izq', pose: 'jarras', expresion: 'pillo',
                 acciones: [{ t: 'p93', expresion: 'codicia' }, { t: 'p94', bote: true }] },
    },
    efectos: [
      { tipo: 'chispas', en: [-22, 1.0, 3.75], t: 'p91', dur: 0.8, escala: 0.8 },
      { tipo: 'sudor', sobre: 'obrero', t: 'p88', hasta: 'p91' },
    ],
    alFotograma: (tl, { piezas }) => {
      // los dos obreros giran el volante de la válvula de t2 (más rápido cuando el chirrido, p93)
      piezas.t2.userData.partes.valvula.rotation.z = tl * 2.4;
    },
  },

  // ───────── 11 · p97–p104 · «from tank to tank, ahead of the inspectors» · el aceite corre por la tubería ─────────
  {
    plato: 'granja', de: 'p96', luz: 'noche', multitudes: [],
    camara: [
      { a: [-17.0, 0.5, 1.6], alto: 8, lado: 0, altura: 6, focal: 35, empuje: 0.03 },
      { t: 'p96', a: [-16.2, 0.5, 1.6], alto: 8, lado: 0, altura: 6, focal: 35, dur: 1.2, mov: 'lineal', empuje: 0.03 },   // sigue el brillo
    ],
    actores: {
      inspector: { en: [-19.8, 0, 2.7], mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'aburrido', visible: false,
                   acciones: [
                     { t: 'p99', visible: true },
                     { t: 'p99', anda: [-16.6, 0, 2.7], dur: 2.1 },
                     { t: 'p103', expresion: 'contento' },
                   ] },
      obrero: { en: [-15.0, 0, 2.6], mira: 'izq', pose: 'cruzados', expresion: 'nervioso',
                acciones: [{ t: 'p101', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'obrero', t: 'p101', hasta: 'p104' },
      { tipo: 'interrogacion', sobre: 'inspector', t: 'p103+0.2', dur: 0.8, escala: 0.8 },
    ],
    alFotograma: (tl, { t, piezas }) => {
      // el aceite dorado avanza tramo a tramo de t2 a t3
      const P = piezas.tubo23.userData.partes;
      for (let k = 0; k < 6; k++) P['tramo' + k].visible = tl > 0.15 + k * 0.28;
    },
  },

  // ───────── 12 · p105–p118 · «But it gets weirder. His receipts add up to one point eight billion pounds» ─────────
  {
    plato: 'banco', de: 'p106', transicion: 'barrido',
    camara: [
      { pos: [0.5, 1.5, 3.9], mira: [0.1, 1.3, -1.2], focal: 30, empuje: 0.03 },
      { t: 'p111', pos: [0.0, 2.2, 2.9], mira: [-0.15, 2.1, -1.2], focal: 28, dur: 0.6, empuje: 0.03 },   // la ráfaga sigue la pila hacia arriba
    ],
    actores: {
      jefe: { en: 'jefe', mira: 'izq', pose: 'cruzados', expresion: 'aburrido',
              acciones: [{ t: 'p113', expresion: 'neutro' }, { t: 'p118', expresion: 'aburrido' }] },
      empleado: { en: 'escalera', mira: 'der', pose: 'alto', expresion: 'sorpresa',
                  acciones: [{ t: 'p112', expresion: 'nervioso' }, { t: 'p118', expresion: 'mareado', tiembla: true, dur: 1.0 }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'empleado', t: 'p114', hasta: 'p118' },
      { tipo: 'estrellas', sobre: 'empleado', t: 'p118', dur: 1.6 },
    ],
    alFotograma: (tl, { t, piezas }) => {
      // la montaña de recibos crece de la mesa al techo
      piezas.montana.scale.y = 1 + (MONTANA_TECHO - 1) * suave(t, 'p106+0.2', 'p117');
    },
  },

  // ───────── 13 · p119–p124 · «more than the entire country has» · la pizarra ─────────
  {
    plato: 'banco', de: 'p121',
    camara: [
      { pos: [1.7, 1.55, 3.4], mira: [2.0, 1.45, -1.2], focal: 28, empuje: 0.1 },
    ],
    actores: {
      empleado: { en: 'grafica', mira: 'der', pose: 'senalar', expresion: 'sorpresa', acciones: [{ t: 'p125', expresion: 'miedo' }] },
      jefe: { en: 'jefe', mira: 'der', pose: 'encoger', expresion: 'neutro', acciones: [{ t: 'p123', expresion: 'sospecha' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'empleado', t: 'p124' },
    ],
    alFotograma: (tl, { t, piezas }) => {
      piezas.montana.scale.y = MONTANA_TECHO;
      // la barra RECEIPTS salta del marco (pop en p121)
      const k = rampa(t, 'p122+0.1', 'p123+0.25');
      piezas.grafica.userData.partes.receipts.scale.y = Math.max(0.001, 1 - Math.pow(1 - k, 3));
    },
  },

  // ───────── 14 · p125–p133 · «Then he bets oil prices will rise. They crash,» · la bolsa ─────────
  {
    plato: 'bolsa', de: 'p128', transicion: 'destello',
    camara: [
      { a: 'prota', plano: 'americano', lado: 0, altura: -12, apunta: 0.6, focal: 28, empuje: 0.04 },
      { t: 'p137+0.25', a: 'prota', plano: 'primer', lado: -8, focal: 50, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      prota: { en: 'prota', mira: 'der', pose: 'arriba', expresion: 'codicia',
               acciones: [{ t: 'p136', pose: 'taparse', expresion: 'miedo', tiembla: true, dur: 1.2 }] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'prota', ancla: 'manoDer', t: 'p130', n: 16 },
      { tipo: 'sudor', sobre: 'prota', t: 'p136', hasta: 'p138' },
    ],
    sacudidas: [{ t: 'p136', fuerza: 2.4 }],
    alFotograma: (tl, { t, piezas }) => {
      // la pantalla verde que sube se cambia por la roja que baja
      if (t >= T('p136')) { piezas.sube.visible = false; piezas.baja.visible = true; }
      // los operadores dejan de vitorear: se encogen detrás del foso
      window.__corto.multitudes['bolsa/operadores'].grupo.scale.y = 1 - 0.5 * suave(t, 'p136', 'p136+0.4');
    },
  },

  // ───────── 15 · p134–p145 · «and the banks come knocking. Wait, how does water pass for oil?» ─────────
  {
    plato: 'granja', de: 'p138', luz: 'atardecer', transicion: 'barrido',
    camara: [
      { pos: [-4.6, 1.25, 12.4], mira: [-4.2, 1.1, 6.5], focal: 28, empuje: 0.04 },
      { t: 'p144', a: 'jefe', plano: 'primer', lado: -8, focal: 45, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      jefe: { en: [-4.1, 0, 9.8], mira: 'izq', pose: 'llamar', expresion: 'enfado',
              acciones: [{ t: 'p144', pose: 'pensar', expresion: 'pensativo' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'jefe', t: 'p144' },
    ],
    multitudes: ['prestamistas'],
  },
];
