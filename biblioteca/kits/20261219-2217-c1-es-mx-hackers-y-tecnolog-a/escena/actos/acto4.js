// Acto 4 (planos 16-19): la venta. Estacionamiento al atardecer (16, 17) y la sala de servidores de la nube (18, 19).
import { T, rampa, suave } from '../ayudas.js';

// la furgoneta: arranca en p150 desde su marca y cruza el lote hacia la derecha hasta p154 (acelera)
const FURGO_X0 = -3, FURGO_X1 = 4;
const furgoX = (t) => FURGO_X0 + (FURGO_X1 - FURGO_X0) * Math.pow(rampa(t, 'p150', 'p154'), 1.6);

export default [
  // ── 16 · «En dos mil diecinueve vendieron una cuarta parte:» ─────────────────────────────────────────────────
  {
    plato: 'estacionamiento', de: 'p142', luz: 'atardecer',
    camara: [
      { pos: [0.2, 3.0, 5.5], mira: [1.4, 0.8, -3.0], focal: 30, empuje: 0.04 },
      { t: 'p147', pos: [0.6, 2.2, 2.2], mira: [2.0, 1.1, -3.8], focal: 34, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      aficionado: { en: [-0.5, 0, -0.2], mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [{ t: 'p147', expresion: 'orgulloso', bote: true }] },
      colega: { en: [3.0, 0, -3.0], mira: 'izq', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p147', pose: 'celebrar', expresion: 'risa', salta: 0.3 }] },
    },
    efectos: [
      { tipo: 'destello', en: [1.75, 1.0, -4.0], t: 'p147', escala: 1.4 },
      { tipo: 'brillos', en: [1.75, 1.3, -4.0], t: 'p147+0.1', dur: 1.2 },
    ],
    sacudidas: [{ t: 'p147', fuerza: 0.8 }],
    alFotograma(_, { t, piezas }) {
      if (t >= T('p147') && piezas.vendido) piezas.vendido.visible = true;
    },
  },

  // ── 17 · «cuatro millones de direcciones.» ───────────────────────────────────────────────────────────────────
  {
    plato: 'estacionamiento', de: 'p150', luz: 'atardecer',
    camara: [
      { pos: [0.0, 1.7, 8.0], mira: [-0.9, 1.3, -1.5], focal: 28, empuje: 0 },
      { t: 'p150+0.1', pos: [0.0, 1.7, 8.0], mira: [0.0, 1.3, -1.5], focal: 28, dur: 1.0, mov: 'suave' },
      { t: 'p152+0.2', pos: [0.0, 1.7, 8.0], mira: [0.7, 1.3, -1.5], focal: 28, dur: 0.9, mov: 'suave' },
    ],
    actores: {
      aficionado: { en: [-1.3, 0, 3.0], mira: 'der', pose: 'saludar', expresion: 'contento' },
      colega: { en: [1.3, 0, 3.0], mira: 'der', pose: 'saludar', expresion: 'risa',
        acciones: [{ t: 'p151', expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [-1.4, 0, -1.5], t: 'p152', dur: 1.2 },
      { tipo: 'velocidad', en: [1.0, 1.0, -1.0], t: 'p152', dur: 1.0 },
    ],
    alFotograma(_, { t, piezas }) {
      const f = piezas.furgo;
      if (!f) return;
      f.visible = true;
      const x = furgoX(t);
      f.position.set(x, 0, -1.5);
      const giro = -(x - FURGO_X0) / 0.38;
      for (const r of ['rueda_di', 'rueda_dd', 'rueda_ti', 'rueda_td']) {
        const rp = f.userData.partes && f.userData.partes[r];
        if (rp) rp.rotation.z = giro;
      }
    },
  },

  // ── 18 · «El comprador fue Amazon, y pagó» ───────────────────────────────────────────────────────────────────
  {
    plato: 'nube', de: 'p154', luz: 'interior_frio', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [0.1, 1.5, 2.4], mira: [0.25, 0.95, -1.2], focal: 35, empuje: 0.05 },
    ],
    actores: {
      comprador: { en: [0.65, 0, -0.9], mira: 'izq', pose: 'jarras', expresion: 'orgulloso', habla: false,
        acciones: [{ t: 'p157', expresion: 'contento' }, { t: 'p159', expresion: 'orgulloso', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.0, -1.5], t: 'p157', dur: 1.0, escala: 0.7 },
    ],
  },

  // ── 19 · «unos ciento ocho millones de dólares.» ─────────────────────────────────────────────────────────────
  {
    plato: 'nube', de: 'p160', luz: 'interior_frio',
    camara: [
      { pos: [0.1, 1.8, 1.8], mira: [0.3, 0.95, -1.5], focal: 40, empuje: 0.04 },
    ],
    actores: {
      comprador: { en: [0.7, 0, -2.2], mira: 'der', pose: 'frotar', expresion: 'codicia',
        acciones: [{ t: 'p163', expresion: 'risa', pose: 'jarras' }] },
    },
    efectos: [
      { tipo: 'billetes', en: [0, 1.1, -1.5], t: 'p162', dur: 1.5 },
      { tipo: 'monedas', en: [0, 1.0, -1.5], t: 'p162', dur: 1.5, n: 14 },
      { tipo: 'brillos', en: [0, 1.0, -1.5], t: 'p163', dur: 1.5 },
    ],
    alFotograma(_, { t, piezas }) {
      const m = piezas.maletin;
      if (m && m.userData.partes && m.userData.partes.tapa) {
        m.userData.partes.tapa.rotation.x = -1.9 * suave(t, 'p160', 'p161');
      }
    },
  },
];
