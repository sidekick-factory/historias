// Acto 3 (planos 12-15): el bloque vacío lleno de basura, la pregunta y el mecanismo (garaje de noche → estacionamiento).
import { Pieza } from '../motor/src/motor.js';
import { T, rampa, lleva } from '../ayudas.js';

// ---- la basura de internet que llueve sobre las cajas «44» (plano 12) ----------------------------------------------------
// 10 cosas (bolas de papel arrugado y cartelitos SPAM), creadas la primera vez que hacen falta y ocultas en reposo.
// Todo es función pura del tiempo: el reparto de sitios sale de una fórmula, no del azar.
const N = 10;
const hash = (i, k) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
const TEXTOS = ['SPAM', 'SPAM', 'PUBLI', 'FW: FW:', 'SPAM'];

function bola() {
  const p = new Pieza('bola_papel');
  p.esfera({ radio: 0.17, en: [0, 0.17, 0], color: '#f4efe2', plana: true });
  p.esfera({ radio: 0.11, en: [0.1, 0.22, 0.05], color: '#e5dfcf', plana: true });
  return p.fin();
}

function creaBasura(plato, piezas) {
  if (piezas.basura0) return;
  for (let i = 0; i < N; i++) {
    const esCartel = i % 2 === 1;
    const g = esCartel
      ? plato.pon(['cartel', { tipo: 'pared', texto: TEXTOS[(i >> 1) % TEXTOS.length], ancho: 0.62, altoCartel: 0.3, fondo: i % 4 === 1 ? '#d62f2f' : '#f2c230', colorTexto: i % 4 === 1 ? '#fff3cf' : '#3a1d0e', id: 'basura' + i }])
      : plato.pon([bola, { id: 'basura' + i }]);
    plato.reposo(g, { visible: false });
    g.visible = false;
  }
}

// sitio de salida y de caída de la cosa i, y cuándo cae (segundos absolutos)
const dondeCae = (i) => [-2.5 + hash(i, 1) * 2.1, 0.06 + (i % 2) * 0.01, 1.1 + hash(i, 2) * 0.5];
const cuandoCae = (i) => T('p105') - 0.15 + i * 0.15 + hash(i, 3) * 0.05;

function llueve(t, piezas, camara) {
  for (let i = 0; i < N; i++) {
    const g = piezas['basura' + i];
    if (!g) continue;
    const t0 = cuandoCae(i), dur = 0.7;
    if (t < t0) continue;
    const [x, y, z] = dondeCae(i);
    const k = Math.min(1, (t - t0) / dur);
    // sale de arriba, por detrás de las cajas, y cae en parábola hasta el suelo, delante
    const arriba = 3.05, zIni = -1.4 + hash(i, 4) * 0.6;
    const alto = arriba - (arriba - y) * (k * k);
    const rebote = k >= 1 ? Math.abs(Math.sin((t - t0 - dur) * 9)) * 0.14 * Math.exp(-(t - t0 - dur) * 6) : 0;
    const px = x + (hash(i, 5) - 0.5) * 0.6 * (1 - k);
    const pz = zIni + (z - zIni) * k;
    const gira = [0, 0, (hash(i, 6) - 0.5) * 540 * (1 - k * k)];
    if (i % 2 === 1) lleva(g, [px, alto + rebote + 0.15, pz], { camara, acerca: 0.02, gira });
    else lleva(g, [px, alto + rebote, pz], { gira: [gira[2], gira[2] * 0.6, 0] });
  }
}

export default [
  // ============================================================ 12 · p97 · el garaje de noche, llueve basura sobre las cajas
  {
    plato: 'garaje', de: 'p97', luz: { base: 'noche', grado: { exposicion: 0.55, saturacion: 1.05, contraste: 1.12, vineta: 0.5 } }, transicion: 'fundido',
    camara: [
      { pos: [-0.7, 1.5, 2.85], mira: [-1.0, 1.5, -1.6], focal: 24, empuje: 0.04 },
      { t: 'p104', pos: [-0.5, 1.55, 2.6], mira: [-0.9, 1.55, -1.6], focal: 24, mov: 'suave', dur: 2.0, empuje: 0.04 },
    ],
    actores: {
      aficionado: {
        en: 'silla', mira: 'izq', pose: 'abajo', expresion: 'dormido', agachado: true,
        acciones: [
          { t: 'p105+0.4', bote: true },
          { t: 'p108+0.2', expresion: 'dolor', bote: true },
          { t: 'p109', expresion: 'dormido' },
        ],
      },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'aficionado', t: 'p98', hasta: 'p110' },
      { tipo: 'polvo', en: [-2.1, 2.5, -1.2], t: 'p105', escala: 1.4 },
      { tipo: 'polvo', en: [-1.8, 0.2, 1.4], t: 'p108', escala: 0.9 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      creaBasura(plato, piezas);
      llueve(t, piezas, camara);
    },
  },

  // ============================================================ 13 · p110 · despierta y se pregunta qué vale una dirección sin uso
  {
    plato: 'garaje', de: 'p110', luz: { base: 'noche', grado: { exposicion: 0.62, saturacion: 1.05, contraste: 1.12, vineta: 0.5 } },
    camara: [
      { pos: [0.75, 1.55, 0.7], mira: [-0.2, 1.38, -0.9], focal: 36, empuje: 0.05 },
      { t: 'p116', pos: [0.55, 1.6, 0.6], mira: [-0.2, 1.42, -0.9], focal: 40, mov: 'suave', dur: 1.2, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p110', fuerza: 0.7 }],
    actores: {
      aficionado: {
        en: [-0.2, 0, -0.9], mira: 'izq', pose: 'abajo', expresion: 'dormido', cara: [0.3, 0],
        habla: [['p110', 'p112f'], ['p113', 'p117f']],
        acciones: [
          { t: 'p110', expresion: 'sorpresa', pose: 'arriba', bote: true },
          { t: 'p111', expresion: 'pensativo', pose: 'pensar', cara: [0.5, 0.2] },
          { t: 'p114', cara: [0.8, 0.45] },
          { t: 'p115+0.1', cara: [0.2, 0.3] },
          { t: 'p116', expresion: 'contento', cara: [0.5, 0.55] },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'aficionado', t: 'p111', hasta: 'p115' },
      { tipo: 'bombilla', sobre: 'aficionado', t: 'p116' },
    ],
  },

  // ============================================================ 14 · p118 · una dirección es como un lugar de estacionamiento
  {
    plato: 'estacionamiento', de: 'p118', luz: 'atardecer', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [1.45, 1.0, 4.65], mira: [0.1, 1.25, 1.0], focal: 25, empuje: 0.04 },
      { t: 'p124', pos: [1.2, 1.05, 4.3], mira: [0.05, 1.3, 1.0], focal: 27, mov: 'suave', dur: 1.2, empuje: 0.04 },
    ],
    actores: {
      aficionado: {
        en: [-0.75, 0, 1.0], mira: 'izq', pose: 'jarras', expresion: 'contento', habla: ['p118', 'p126f'],
        acciones: [
          { t: 'p121', pose: 'senalar', cara: [0.7, -0.2] },
          { t: 'p124', expresion: 'risa', bote: true },
        ],
      },
      colega: {
        en: [0.85, 0, 1.0], mira: 'izq', pose: 'jarras', expresion: 'neutro',
        acciones: [
          { t: 'p122', expresion: 'sospecha' },
          { t: 'p124', pose: 'senalar', expresion: 'contento', cara: [0.7, -0.2] },
          { t: 'p126', expresion: 'guino', bote: true },
        ],
      },
    },
  },

  // ============================================================ 15 · p127 · el lote vacío frente al estadio vale oro
  {
    plato: 'estacionamiento', de: 'p127', luz: 'atardecer',
    camara: [
      { pos: [0, 1.2, 7], mira: [0, 0.2, -3], focal: 28, empuje: 0.03 },
      { t: 'p134', pos: [0, 1.0, 4.8], mira: [0, 0.6, -3.4], focal: 28, mov: 'suave', dur: 3.4, empuje: 0.03 },
    ],
    actores: {
      aficionado: {
        en: [-0.9, 0, 0.4], mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [
          { t: 'p134', pose: 'senalar', cara: [0.7, 0.1] },
          { t: 'p141', expresion: 'codicia', pose: 'celebrar', salta: 0.25 },
        ],
      },
      colega: {
        en: [1.0, 0, 0.4], mira: 'izq', pose: 'cruzados', expresion: 'contento',
        acciones: [
          { t: 'p139', pose: 'senalar', cara: [0.7, 0.1] },
          { t: 'p141', expresion: 'codicia', pose: 'celebrar', salta: 0.25 },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'oro', t: 'p140+0.3', hasta: 'p142', escala: 1.6, desplaza: [0, 0.6, 0] },
      { tipo: 'monedas', en: 'oro', t: 'p141', n: 14, desplaza: [0, 0.8, 0] },
    ],
  },
];
