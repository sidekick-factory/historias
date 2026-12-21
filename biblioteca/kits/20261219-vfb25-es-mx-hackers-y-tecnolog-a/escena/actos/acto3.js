// acto3 — planos 12 a 17 (palabras 93 a 136): el libro, la pregunta y el columpio.
import { rampa, suave, esconde } from '../ayudas.js';

// Las palabras de la voz, para colgar el balanceo del columpio de sus palabras (si se regenera la voz, el «hangs still» sigue ahí).
const PAL = await (await fetch('./palabras.json')).json();
const ini = (i) => PAL[i].ini, fin = (i) => PAL[i].fin;

// ---------------------------------------------------------------------------------------------------------------------------
// El columpio. Pivote del péndulo en (4.8, 3, -8), cadena de 2,45 m; el asiento va dentro del péndulo.
// θ(t): balanceo que crece de ±0,3 a ±0,9 rad hasta «hangs still» (p132-p133), se queda casi quieto arriba ~0,4 s y vuelve.
const PIVOTE = [4.8, 3.0, -8], CADENA = 2.45;
const T_INI = ini(121), T_PICO = (ini(132) + fin(133)) / 2, T_FIN = ini(137);
const A0 = 0.3, A1 = 0.9, OMEGA = 3.7, RETENCION = 0.25;
function theta(t) {
  const amp = A0 + (A1 - A0) * suave(t, T_INI, T_PICO);
  const u = t - T_PICO;
  const up = (u * u * u) / (u * u + RETENCION * RETENCION);   // tiempo «frenado» cerca del pico: ahí casi se para
  return amp * Math.cos(OMEGA * up);
}
// Posición de los pies de la niña sentada: sobre el asiento, que cuelga del péndulo (inclinada con las cadenas).
const ASIENTO = { dy: -0.06 };
function nina(t) {
  const th = theta(t);
  const x = PIVOTE[0] + CADENA * Math.sin(th), y = PIVOTE[1] - CADENA * Math.cos(th) + ASIENTO.dy;
  return { th, pos: [x, y, PIVOTE[2]], incl: -th * (180 / Math.PI) * 0.45 };
}
// una acción por fotograma (30 fps): la niña va donde el péndulo la lleva
function acciones(desde, hasta) {
  const L = [];
  for (let j = Math.floor(desde * 30); j <= Math.ceil(hasta * 30); j++) {
    const t = j / 30, n = nina(t);
    L.push({ t: t - 1e-4, en: n.pos, inclinacion: n.incl });
  }
  return L;
}

// la tapa del libro se abre de p102 a p104
const abreLibro = (t) => Math.PI * suave(t, 'p112', 'p114');
const quitaFechas = (piezas) => {   // el calendario de pared sale en cuadro: sin las casillas ni la hoja de «DEC»
  const c = piezas.calendario.userData.partes;
  esconde(c.casilla_dic21); esconde(c.casilla_dic25); esconde(c.hoja9);
};

const nina0 = nina(T_INI).pos, nina1 = nina(ini(130)).pos;

export default [
  // ===== 12 · «The oldest calendar listing both parties is one book» — el libro cerrado en la mesa ====================
  {
    plato: 'scriptorio', de: 'p102', transicion: 'corte',
    camara: [
      { pos: [0.55, 1.55, 0.6], mira: [-0.35, 0.95, -1.8], focal: 30, empuje: 0.03 },                  // vec a la derecha, el libro en la mesa
      { t: 'p108', pos: [-1.0, 1.7, -0.75], mira: [-1.0, 0.82, -1.75], focal: 35, dur: 0.45, empuje: 0.06 },  // «is one book»: al primer del libro
    ],
    sacudidas: [{ t: 'p111', fuerza: 0.6 }],
    actores: {
      vec: { en: 'vec', mira: 'izq', pose: 'senalar', expresion: 'serio', objeto: null,
        acciones: [{ t: 'p107', expresion: 'pensativo' }, { t: 'p111', expresion: 'contento', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', en: [-1.0, 1.0, -1.75], t: 'p110', dur: 1.2 }],
    alFotograma(_, { piezas }) { quitaFechas(piezas); },
  },

  // ===== 13 · «from the year three fifty-four» — el libro se abre: un sol y una cruz en la misma línea, «354» ============
  {
    plato: 'scriptorio', de: 'p112', transicion: 'corte',
    camara: [
      { pos: [-1.0, 1.7, -0.75], mira: [-1.0, 0.82, -1.75], focal: 35, empuje: 0.03 },
      { t: 'p112', pos: [-1.2, 1.85, -1.05], mira: [-1.2, 0.8, -1.75], focal: 35, dur: 0.6, mov: 'suave', empuje: 0 },   // se abre: caben las dos páginas
      { t: 'p114+0.1', pos: [-1.0, 1.42, -1.35], mira: [-1.0, 0.8, -1.72], focal: 35, dur: 0.5, empuje: 0.07 },        // y a la página con el sol y la cruz
    ],
    actores: {},
    efectos: [{ tipo: 'brillos', en: [-1.0, 0.95, -1.75], t: 'p115', dur: 1.3, escala: 0.8 }],
    alFotograma(_, { t, piezas }) {
      quitaFechas(piezas);
      piezas.libro.userData.partes.tapa.rotation.z = abreLibro(t);
    },
  },

  // ===== 14 · «Wait, so who copied who?» — se señalan el uno al otro ================================================
  {
    plato: 'calle', de: 'p118', transicion: 'corte',
    camara: [
      { a: ['sen', 'vec'], plano: 'americano', lado: -6, altura: 3, focal: 40, balanceo: -3, empuje: 0.04 },
      { t: 'p121', a: ['sen', 'vec'], plano: 'medio', lado: 8, altura: 3, focal: 40, balanceo: 4, dur: 0.3, empuje: 0.06 },   // ráfaga entre ambos
    ],
    sacudidas: [{ t: 'p120', fuerza: 0.5 }],
    actores: {
      sen: { en: 'sen', mira: 'der', pose: 'senalar', expresion: 'sospecha', habla: ['p118', 'p120f'],
        acciones: [{ t: 'p121', expresion: 'sorpresa', pose: 'encoger' }] },
      vec: { en: 'vec', mira: 'izq', pose: 'encoger', expresion: 'sorpresa', objeto: null, habla: ['p121', 'p122f'],
        acciones: [{ t: 'p121', pose: 'senalar', expresion: 'sospecha' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'sen', t: 'p119' },
      { tipo: 'interrogacion', sobre: 'vec', t: 'p121' },
    ],
  },

  // ===== 15 · «You see, the sun's date was not random either» — el sol, de pie en la colina ===========================
  {
    plato: 'prado', de: 'p123', transicion: 'corte',
    camara: [
      { pos: [-0.5, 2.6, 2.0], mira: [0, 6.8, -20], focal: 28, empuje: 0.03 },
      { t: 'p124', pos: [0.2, 3.2, -9.0], mira: [0, 7.9, -20], focal: 34, dur: 2.2, mov: 'suave', empuje: 0.03 },   // se acerca a la cima
    ],
    actores: {
      sol: { en: 'sol', mira: 'der', pose: 'jarras', expresion: 'pillo', cara: [0.45, 0.7],
        acciones: [
          { t: 'p127', pose: 'senalar', mira: 'izq', cara: [0.5, 0.8] },
          { t: 'p130', expresion: 'guino', pose: 'jarras', mira: 'der', cara: [0.3, 0.1], bote: true },
        ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'sol', t: 'p123', dur: 1.2 },
      { tipo: 'bombilla', sobre: 'sol', t: 'p130' },
    ],
  },

  // ===== 16 · «Picture a kid on a swing. At the very» — la niña en el columpio, cada vez más alto ======================
  {
    plato: 'prado', de: 'p132', transicion: 'corte',
    camara: [
      { pos: [4.2, 1.4, -2.4], mira: [4.8, 1.6, -8], focal: 34, empuje: 0.02 },   // de lado, fuera del armazón, la niña con el asiento
    ],
    alFotograma(_, { t, piezas }) { piezas.columpio.userData.partes.pendulo.rotation.z = theta(t); },
    actores: {
      nina: { en: nina0, mira: 'der', pose: 'arriba', expresion: 'risa', agachado: true,
        acciones: acciones(ini(121), ini(130)) },
    },
    efectos: [
      { tipo: 'velocidad', junto: 'nina', t: 'p135', hasta: 'p140', dir: -1 },
    ],
  },

  // ===== 17 · «top, she hangs still, then swings back» — arriba se queda quieta un instante y vuelve ===================
  {
    plato: 'prado', de: 'p140', transicion: 'corte',
    camara: [
      { pos: [4.2, 1.1, -2.4], mira: [4.8, 1.6, -8], focal: 34, empuje: 0.02 },
      { t: 'p141', pos: [4.8, 1.0, -2.6], mira: [5.6, 1.8, -8], focal: 32, dur: 0.5, empuje: 0.02 },       // quieta en lo alto
      { t: 'p144+0.1', pos: [4.2, 1.1, -2.4], mira: [4.8, 1.6, -8], focal: 34, dur: 0.5, empuje: 0 },      // y vuelve con ella
    ],
    alFotograma(_, { t, piezas }) { piezas.columpio.userData.partes.pendulo.rotation.z = theta(t); },
    actores: {
      nina: { en: nina1, mira: 'der', pose: 'arriba', expresion: 'sorpresa', agachado: true,
        acciones: [
          ...acciones(ini(130), ini(137)),
          { t: 'p144', expresion: 'risa', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'nina', t: 'p142', dur: 0.9, escala: 0.8 },
      { tipo: 'velocidad', junto: 'nina', t: 'p145', hasta: 'p147', dir: 1 },
    ],
  },
];
