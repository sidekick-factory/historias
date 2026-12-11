// Acto 3 (planos 10–14, p88–p134): la burla y la semana sin respuesta. Cocina de los Thompson y oficina de soporte.
import { T, rampa, entre, lleva, porCamino } from '../ayudas.js';

// La cocina del almacén trae un tarro de miel y hormigas de otra historia: se esconden en cada fotograma, y la primera
// vez se crean las piezas que esta historia necesita (vuelven solas a su reposo; las que sólo salen en un plano se
// crean ocultas y las saca ese plano).
function cocina({ plato, piezas }, { calendario = false, cartas = false } = {}) {
  if (piezas.miel) piezas.miel.visible = false;
  if (piezas.hormigas) piezas.hormigas.visible = false;
  if (!piezas.portatil) {
    plato.pon(['portatil', { en: [-0.15, 0.75, 0.2], id: 'portatil', pantalla: 'texto', texto: 'MAIL', acento: '#ffd84a', fondo: '#1b2a5a' }]);
  }
  if (!piezas.movil_mom) {
    plato.pon(['telefono', { en: [0.3, 0.75, 0.42], gira: -10, id: 'movil_mom', tumbado: true, alto: 0.6, texto: '0 CALLS', fondo: '#2a3a7a', acento: '#ffffff' }]);
  }
  if (calendario && !piezas.dia0) {
    ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((d, i) => {
      const c = plato.pon(['cartel', { tipo: 'pared', texto: d, ancho: 0.9, altoCartel: 0.7, fondo: i === 6 ? '#c0392b' : '#f6f3ea', colorTexto: i === 6 ? '#ffffff' : '#c0392b', en: [-0.2, 1.9, -2.48], id: 'dia' + i }]);
      plato.reposo(c, { visible: false });
    });
  }
  if (cartas && !piezas.carta0) {
    for (let i = 0; i < 4; i++) {
      const c = plato.pon(['contrato', { ancho: 0.28, id: 'carta' + i }]);
      plato.reposo(c, { visible: false });
    }
    const m = plato.pon(['contrato', { ancho: 0.34, tumbado: true, en: [0.16, 0.76, 0.52], gira: 25, id: 'papeles_mesa' }]);
    plato.reposo(m, { visible: false });
  }
}

export default [
  // ── 10 · p88–p94 · «His mom, a lawyer, tried to warn» ───────────────────────────────────────────
  {
    plato: 'cocina', de: 'p88', luz: 'interior_calido',
    camara: [{ pos: [-0.05, 1.0, 3.7], mira: [-0.05, 0.55, 0.7], focal: 24, empuje: 0.05 }],
    actores: {
      mom: { en: [0.6, 0, 0.6], mira: 'izq', pose: 'senalar', expresion: 'serio', habla: false,
        acciones: [{ t: 'p91', expresion: 'nervioso' }, { t: 'p93', pose: 'teclear', expresion: 'nervioso' }] },
      grant: { en: [-0.75, 0, 0.9], mira: 'der', pose: 'ofrecer', objeto: 'telefono', mano: 'der', expresion: 'pillo',
        acciones: [{ t: 'p92', expresion: 'contento' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'mom', t: 'p92' }],
    alFotograma(_, ctx) { cocina(ctx, { cartas: false }); },
  },

  // ── 11 · p95–p100 · «Apple. Support's answer, more or less:» ───────────────────────────────────
  {
    plato: 'apple', de: 'p95', luz: 'dia',
    camara: [
      { pos: [1.3, 1.3, 3.0], mira: [0.2, 1.2, -0.6], focal: 30, empuje: 0.03 },
      { t: 'p98', pos: [0.6, 1.35, 2.0], mira: [0, 1.3, -0.6], focal: 34, mov: 'suave', dur: 0.5, empuje: 0.05 },
    ],
    actores: {
      clerk: { en: 'clerk', mira: 'der', pose: 'cruzados', expresion: 'neutro',
        acciones: [{ t: 'p98', expresion: 'pillo', bote: true }] },
    },
  },

  // ── 12 · p101–p110 · «Report it as a developer, ma'am. Open an account first.» ─────────────────
  {
    plato: 'apple', de: 'p101', luz: 'dia',
    camara: [
      { pos: [0.7, 1.5, 1.8], mira: [-0.1, 1.35, -0.7], focal: 36, empuje: 0.05 },
      { t: 'p107', pos: [0.3, 1.55, 1.2], mira: [-0.1, 1.5, -0.6], focal: 40, empuje: 0.06 },
    ],
    actores: {
      clerk: { en: 'clerk', mira: 'izq', pose: 'cruzados', expresion: 'pillo', habla: ['p101', 'p110f'],
        acciones: [{ t: 'p105', pose: 'senalar' }, { t: 'p107', bote: true }] },
    },
  },

  // ── 13 · p111–p126 · «So she did. Then she wrote to Apple's lawyers, and sent a video of the bug» ─
  {
    plato: 'cocina', de: 'p111', luz: 'interior_calido',
    camara: [
      { pos: [0.35, 1.2, 2.7], mira: [0.3, 1.0, 0.4], focal: 28, empuje: 0.05 },
      { t: 'p118', pos: [0.4, 1.4, 3.0], mira: [0.4, 1.5, 0.3], focal: 28, empuje: 0.04 },
      { t: 'p121', pos: [0.5, 1.3, 2.9], mira: [0.45, 1.0, 0.4], focal: 28, empuje: 0.05 },
    ],
    actores: {
      mom: { en: [0.6, 0, 0.6], mira: 'izq', pose: 'teclear', expresion: 'enfado',
        acciones: [
          { t: 'p120', pose: 'ofrecer', objeto: 'telefono', mano: 'der', expresion: 'contento', mira: 'der' },
          { t: 'p123', expresion: 'orgulloso' },
        ] },
      grant: { en: [-0.9, 0, 0.9], mira: 'der', pose: 'abajo', expresion: 'pillo', visible: false },
    },
    efectos: [
      { tipo: 'enfado', junto: 'mom', t: 'p111', dir: 1 },
      { tipo: 'brillos', en: [-0.15, 1.0, 0.3], t: 'p121', escala: 1.4 },
    ],
    sacudidas: [{ t: 'p122', fuerza: 0.8 }],
    alFotograma(_, ctx) {
      cocina(ctx, { cartas: true });
      const { t, piezas, camara } = ctx;
      if (piezas.papeles_mesa) piezas.papeles_mesa.visible = true;
      // las cartas salen volando del portátil, una tras otra
      const inicio = T('p114');
      for (let i = 0; i < 4; i++) {
        const c = piezas['carta' + i];
        if (!c) continue;
        const k = rampa(t, inicio + i * 0.28, inicio + i * 0.28 + 0.9);
        if (k <= 0 || k >= 1) { c.visible = false; continue; }
        const dx = [1.2, -0.6, 1.8, 0.2][i];
        lleva(c, porCamino([[-0.15, 1.0, 0.3], [0.1 + dx * 0.2, 1.5, 0.5], [0.3 + dx * 0.7, 1.95, 0.2]], k), { camara, gira: [0, 0, k * 380 * (i % 2 ? -1 : 1)], escala: 1.4 - 0.3 * k, acerca: 0.1 });
      }
    },
  },

  // ── 14 · p127–p134 · «A whole week went by. Nobody called back.» ───────────────────────────────
  {
    plato: 'cocina', de: 'p127', luz: { de: 'interior_calido', a: 'noche', desde: 'p127', hasta: 'p132' },
    camara: [
      { pos: [0.0, 1.3, 3.8], mira: [0.0, 0.9, 0], focal: 26, empuje: 0.04 },
      { t: 'p131', pos: [0.15, 1.2, 3.2], mira: [0.15, 0.9, 0.3], focal: 28, mov: 'suave', dur: 1.1, empuje: 0.04 },
    ],
    actores: {
      mom: { en: [0.6, 0, 0.6], mira: 'der', pose: 'pensar', expresion: 'aburrido' },
      grant: { en: [-0.8, 0, 0.9], mira: 'der', pose: 'abajo', expresion: 'triste' },
    },
    efectos: [{ tipo: 'zetas', en: [0.3, 0.9, 0.42], t: 'p130', escala: 0.8, hasta: 'p134f' }, { tipo: 'sudor', sobre: 'mom', t: 'p132', hasta: 'p134f' }],
    alFotograma(_, ctx) {
      cocina(ctx, { calendario: true });
      const { t, piezas } = ctx;
      // el calendario pasa de hoja: siete días entre «A» y «by»
      const k = rampa(t, 'p127+0.1', 'p131f');
      const d = Math.min(6, Math.floor(k * 7));
      if (piezas['dia' + d]) piezas['dia' + d].visible = true;
    },
  },
];
