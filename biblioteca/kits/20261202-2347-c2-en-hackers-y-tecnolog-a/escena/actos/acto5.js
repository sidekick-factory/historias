// Acto 5 · la traza y el remate (planos 18-21, p174-p210).
import { rampa, suave, pulso, T } from '../ayudas.js';

export default [
  // 18 · and the trace lands in Hanover.
  { plato: 'centralita', de: 'p174',
    camara: [
      { pos: [1.2, 1.75, 1.8], mira: [1.35, 2.1, -3.45], focal: 34 },
      { t: 'p176', pos: [1.35, 2.45, -0.6], mira: [1.4, 2.6, -3.45], focal: 40, dur: 0.35 },
    ],
    actores: {
      tec1: { en: [0.1, 0, -1.4], mira: 'der', expresion: 'sorpresa', acciones: [{ t: 'p177', pose: 'celebrar', expresion: 'risa', salta: 0.4 }] },
      tec2: { en: [2.6, 0, -1.2], mira: 'izq', expresion: 'sorpresa', acciones: [{ t: 'p177', pose: 'celebrar', expresion: 'contento', salta: 0.4 }] },
    },
    efectos: [{ tipo: 'destello', en: [1.4, 2.7, -3.35], t: 'p177' }, { tipo: 'explosion', en: [1.4, 2.7, -3.35], t: 'p177', escala: 0.5 }],
    alFotograma(_, { t, piezas }) {
      const m = piezas.mapa; if (!m) return;
      m.userData.dibuja(0.85 + 0.15 * rampa(t, 'p174', 'p177'));
      const pu = m.userData.partes.punto;
      pu.visible = t >= T('p177');
      const k = 1 + 0.5 * pulso(t, 'p177', 'p178f'); pu.scale.set(k, k, k);
    } },

  // 19 · Turns out he's selling his finds to the KGB.
  { plato: 'guarida', de: 'p180', transicion: 'barrido',
    camara: [{ a: ['hacker', 'espia'], plano: 'conjunto', lado: -6, altura: 10, apunta: 0.42, focal: 28 }],
    actores: {
      hacker: { en: 'hacker', mira: 'der', objeto: 'libro', expresion: 'codicia', acciones: [{ t: 'p184', pose: 'ofrecer' }] },
      espia: { en: 'entrada', mira: 'izq', objeto: 'maletin', expresion: 'pillo',
        acciones: [{ t: 'p180', anda: 'espia', dur: 0.9 }, { t: 'p186', expresion: 'codicia', bote: true }] },
    },
    efectos: [{ tipo: 'billetes', actor: 'espia', ancla: 'manoDer', t: 'p186', n: 10 }] },

  // 20 · Months later, a letter arrives for the fake secretary, asking for more secrets.
  { plato: 'laboratorio', de: 'p189', transicion: 'fundido', luz: 'amanecer',
    camara: [
      { a: ['mesa_secre', 'astro'], plano: 'americano', lado: 10 },
      { t: 'p198', a: 'astro', plano: 'primer', lado: 10 },
    ],
    actores: {
      astro: { en: [-2.15, 0, 2.75], mira: 'izq', expresion: 'neutro',
        acciones: [{ t: 'p193', expresion: 'sorpresa' }, { t: 'p198', expresion: 'grito', salta: 0.35, pose: 'arriba' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'astro', t: 'p198' }],
    alFotograma(_, { t, piezas }) {
      const c = piezas.carta; if (!c) return;
      c.position.y += 1.6 * (1 - suave(t, 'p191', 'p193'));
      c.rotation.z += 0.6 * (1 - suave(t, 'p191', 'p193'));
    } },

  // 21 · And the FBI? Suddenly very interested in seventy-five cents.
  { plato: 'fbi', de: 'p202', transicion: 'destello', luz: 'amanecer',
    camara: [
      { a: ['agente', 'agente2', 'astro'], plano: 'americano', lado: 0 },
      { t: 'p208', a: 'monedas', plano: 'detalle', altura: 38, focal: 50, dur: 0.35 },
    ],
    actores: {
      agente: { en: 'agente', mira: 'der', objeto: 'lupa', pose: 'senalar', expresion: 'sorpresa', acciones: [{ t: 'p205', expresion: 'codicia', bote: true }] },
      agente2: { en: 'agente2', mira: 'izq', expresion: 'nervioso' },
      astro: { en: 'astro', mira: 'izq', pose: 'jarras', expresion: 'orgulloso' },
    },
    efectos: [{ tipo: 'sudor', sobre: 'agente2', t: 'p205' }, { tipo: 'brillos', en: [0, 0.85, 0.15], t: 'p209' }] },
];
