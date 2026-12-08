// acto2 · planos 6–9 (p43–p76): la burla del colega y la primera escalada del email. Plan en ../../planos.md.
import { suave, rampa, entre, T } from '../ayudas.js';

// El colega «sentado»: delante de su silla, agachado (no hay pose de sentado). Se cae hacia la derecha (lejos de la pantalla).
const COLEGA = [1.0, 0, -0.45];

export default [
  // ---- 6 · «His buddy nearly falls off his chair.» ----
  {
    plato: 'cuarto', de: 'p43', transicion: 'destello',
    camara: [
      { pos: [1.7, 1.2, 3.0], mira: [1.7, 0.55, -0.45], focal: 28, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p46+0.38', fuerza: 1.5 }],
    actores: {
      colega: {
        en: COLEGA, mira: 'izq', agachado: true, pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p44', expresion: 'risa', pose: 'abrir' },
          { t: 'p45', bote: true },
          { t: 'p46', cae: 'atras', agacha: false, expresion: 'risa', pose: 'arriba' },
          { t: 'p48', expresion: 'mareado' },
        ],
      },
      timador: { en: 'timador', mira: 'der', pose: 'teclear', expresion: 'pillo' },
    },
    efectos: [
      { tipo: 'notas', junto: 'colega', t: 'p44', dur: 0.9, dir: -1 },
      { tipo: 'polvo', en: [2.1, 0, -0.45], t: 'p46+0.38' },
      { tipo: 'estrellas', actor: 'colega', ancla: 'cabeza', t: 'p46+0.4', hasta: 'p50' },
    ],
    alFotograma(_, { t, piezas }) {
      // la silla de ruedas sale rodando y vuelca cuando él se cae
      const s = piezas.silla; if (!s) return;
      const k = suave(t, 'p46', 'p46+0.45');
      s.position.x += 0.75 * k;
      s.position.z -= 0.2 * k;
      s.position.y += 0.28 * k;
      s.rotation.z = -1.25 * k;
    },
  },

  // ---- 7 · «A prince? Who falls for that? You spelled 'money' wrong!» ----
  {
    plato: 'cuarto', de: 'p50',
    camara: [
      { pos: [0.7, 1.3, 3.3], mira: [0.5, 1.0, -0.8], focal: 24, empuje: 0.05 },
      { t: 'p56', pos: [0.12, 1.32, 0.05], mira: [0.12, 1.0, -1.71], focal: 40, empuje: 0.08 },
    ],
    actores: {
      colega: {
        en: [1.15, 0, 0.45], mira: 'izq', agachado: true, inclinacion: -18, pose: 'senalar', expresion: 'risa',
        habla: ['p50', 'p59f'],
        acciones: [
          { t: 'p52', bote: true, expresion: 'sorpresa' },
          { t: 'p53', expresion: 'risa' },
        ],
      },
      timador: {
        en: 'timador', mira: 'der', pose: 'cruzados', expresion: 'serio',
        acciones: [{ t: 'p58', expresion: 'pillo' }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'colega', t: 'p52' },
      { tipo: 'onda', en: 'pantalla_mony', desplaza: [0, 0, 0.05], t: 'p58' },
    ],
    alFotograma(_, { t, piezas }) {
      // «boing» en p58: el monitor bota (aplasta y estira)
      const p = piezas.pantalla; if (!p) return;
      const d = t - T('p58');
      if (d > 0 && d < 0.8) {
        const w = Math.sin(d * 22) * Math.exp(-d * 6) * 0.09;
        p.scale.y *= 1 + w; p.scale.x *= 1 - w * 0.6;
      }
    },
  },

  // ---- 8 · «He doesn't fix it. He makes it worse.» ----
  {
    plato: 'cuarto', de: 'p60',
    camara: [
      { pos: [-0.55, 1.55, 2.3], mira: [-0.5, 1.3, -1.2], focal: 30, empuje: 0.09 },
      { t: 'p65', pos: [-0.45, 1.5, 1.75], mira: [-0.4, 1.35, -1.5], focal: 26, balanceo: -6, empuje: 0.1 },
    ],
    sacudidas: [{ t: 'p65', fuerza: 0.8 }],
    actores: {
      timador: {
        en: 'timador', mira: 'der', pose: 'teclear', expresion: 'pillo',
        acciones: [
          { t: 'p62', tiembla: true, dur: 1.0 },
          { t: 'p65', expresion: 'codicia' },
          { t: 'p67', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'velocidad', en: 'teclado', t: 'p61', dur: 1.6 },
      { tipo: 'chispas', en: 'teclado', t: 'p62' },
      { tipo: 'chispas', en: 'teclado', t: 'p64' },
      { tipo: 'chispas', en: 'teclado', t: 'p66' },
      { tipo: 'brillos', en: 'pantalla', desplaza: [0, 0, 0.1], t: 'p67' },
    ],
    alFotograma(_, { t, piezas }) {
      // la pantalla parpadea entre los dos emails mientras teclea (p62–p65) y se queda en el peor
      const ps = piezas.pantalla?.userData?.partes; if (!ps) return;
      let dos = t >= T('p65');
      if (entre(t, 'p62', 'p65')) dos = Math.floor((t - T('p62')) / 0.12) % 2 === 1;
      ps.email1.visible = !dos;
      ps.email2.visible = dos;
    },
  },

  // ---- 9 · «More millions. A dead uncle. A box of gold.» ----
  {
    plato: 'palacio', de: 'p68', transicion: 'barrido',
    camara: [
      { pos: [0.95, 1.95, 1.6], mira: [0.85, 0.15, -1.8], focal: 26, empuje: 0.06 },
      { t: 'p70', pos: [-3.7, 2.1, -1.2], mira: [-3.7, 2.0, -5.5], focal: 45, empuje: 0.07 },
      { t: 'p73', pos: [-1.0, 1.65, 1.4], mira: [-0.9, 0.2, -1.2], focal: 24, empuje: 0.07 },
    ],
    sacudidas: [{ t: 'p71', fuerza: 0.7 }],
    actores: {
      principe: {
        en: 'principe', mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [
          { t: 'p69', salta: 0.35 },
          { t: 'p73', mira: 'izq', expresion: 'codicia' },
          { t: 'p74', salta: 0.3 },
          { t: 'p75', expresion: 'risa' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [1.75, 0.6, -1.2], t: 'p69', n: 16 },
      { tipo: 'brillos', en: [1.4, 0.9, -1.7], t: 'p68+0.3' },
      { tipo: 'brillos', en: [-1.55, 0.7, -1.0], t: 'p75' },
      { tipo: 'destello', en: [-1.55, 0.6, -1.0], t: 'p74' },
    ],
    alFotograma(_, { t, piezas }) {
      // golpe 1: aparece la pila nueva (con rebote) y las otras crecen
      const k = rampa(t, 'p68', 'p68+0.4');
      const e = k >= 1 ? 1 : 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;   // sale con rebote
      if (piezas.oro3) { piezas.oro3.visible = k > 0; piezas.oro3.scale.setScalar(Math.max(0.001, e)); }
      const g = 1 + 0.35 * suave(t, 'p68+0.15', 'p69');
      if (piezas.oro2) piezas.oro2.scale.multiplyScalar(g);
      if (piezas.oro1) piezas.oro1.scale.multiplyScalar(g);
      // golpe 2: el retrato tiembla con el «dong»
      if (piezas.retrato) {
        const d = t - T('p71');
        if (d > 0) piezas.retrato.rotation.z = Math.sin(d * 14) * Math.exp(-d * 3.5) * 0.12;
      }
      // golpe 3: el cofre se abre
      const tapa = piezas.cofre?.userData?.partes?.tapa;
      if (tapa) tapa.rotation.x = -1.2 * suave(t, 'p73', 'p74+0.1');
    },
  },
];
