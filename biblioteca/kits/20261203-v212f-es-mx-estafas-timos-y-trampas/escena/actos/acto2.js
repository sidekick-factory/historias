// acto2 · planos 6–9 (p43–p76): la burla del colega y la primera escalada del email. Plan en ../../planos.md.
import { suave, rampa, entre, T } from '../ayudas.js';

// El colega «sentado»: delante de su silla, agachado (no hay pose de sentado). Se cae hacia la derecha (lejos de la pantalla).
const COLEGA = [1.0, 0, -0.45];

export default [
  // ---- 6 · «His buddy nearly falls off his chair.» ----
  {
    plato: 'cuarto', de: 'p46', transicion: 'destello',
    camara: [
      { pos: [1.7, 1.2, 3.0], mira: [1.7, 0.55, -0.45], focal: 28, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p49+0.38', fuerza: 1.5 }],
    actores: {
      colega: {
        en: COLEGA, mira: 'izq', agachado: true, pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p47', expresion: 'risa', pose: 'abrir' },
          { t: 'p48', bote: true },
          { t: 'p49', cae: 'atras', agacha: false, expresion: 'risa', pose: 'arriba' },
          { t: 'p51', expresion: 'mareado' },
        ],
      },
      timador: { en: 'timador', mira: 'der', pose: 'teclear', expresion: 'pillo' },
    },
    efectos: [
      { tipo: 'notas', junto: 'colega', t: 'p47', dur: 0.9, dir: -1 },
      { tipo: 'polvo', en: [2.1, 0, -0.45], t: 'p49+0.38' },
      { tipo: 'estrellas', actor: 'colega', ancla: 'cabeza', t: 'p49+0.4', hasta: 'p54' },
    ],
    alFotograma(_, { t, piezas }) {
      // la silla de ruedas sale rodando y vuelca cuando él se cae
      const s = piezas.silla; if (!s) return;
      const k = suave(t, 'p49', 'p49+0.45');
      s.position.x += 0.75 * k;
      s.position.z -= 0.2 * k;
      s.position.y += 0.28 * k;
      s.rotation.z = -1.25 * k;
    },
  },

  // ---- 7 · «A prince? Who falls for that? You spelled 'money' wrong!» ----
  {
    plato: 'cuarto', de: 'p54',
    camara: [
      { pos: [0.7, 1.3, 3.3], mira: [0.5, 1.0, -0.8], focal: 24, empuje: 0.05 },
      { t: 'p59', pos: [0.12, 1.32, 0.05], mira: [0.12, 1.0, -1.71], focal: 40, empuje: 0.08 },
    ],
    actores: {
      colega: {
        en: [1.15, 0, 0.45], mira: 'izq', agachado: true, inclinacion: -18, pose: 'senalar', expresion: 'risa',
        habla: ['p54', 'p62f'],
        acciones: [
          { t: 'p55', bote: true, expresion: 'sorpresa' },
          { t: 'p56', expresion: 'risa' },
        ],
      },
      timador: {
        en: 'timador', mira: 'der', pose: 'cruzados', expresion: 'serio',
        acciones: [{ t: 'p61', expresion: 'pillo' }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'colega', t: 'p55' },
      { tipo: 'onda', en: 'pantalla_mony', desplaza: [0, 0, 0.05], t: 'p61' },
    ],
    alFotograma(_, { t, piezas }) {
      // «boing» en p58: el monitor bota (aplasta y estira)
      const p = piezas.pantalla; if (!p) return;
      const d = t - T('p61');
      if (d > 0 && d < 0.8) {
        const w = Math.sin(d * 22) * Math.exp(-d * 6) * 0.09;
        p.scale.y *= 1 + w; p.scale.x *= 1 - w * 0.6;
      }
    },
  },

  // ---- 8 · «He doesn't fix it. He makes it worse.» ----
  {
    plato: 'cuarto', de: 'p63',
    camara: [
      { pos: [-0.55, 1.55, 2.3], mira: [-0.5, 1.3, -1.2], focal: 30, empuje: 0.09 },
      { t: 'p66', pos: [-0.45, 1.5, 1.75], mira: [-0.4, 1.35, -1.5], focal: 26, balanceo: -6, empuje: 0.1 },
    ],
    sacudidas: [{ t: 'p66', fuerza: 0.8 }],
    actores: {
      timador: {
        en: 'timador', mira: 'der', pose: 'teclear', expresion: 'pillo',
        acciones: [
          { t: 'p64', tiembla: true, dur: 1.0 },
          { t: 'p66', expresion: 'codicia' },
          { t: 'p68', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'velocidad', en: 'teclado', t: 'p63', dur: 1.6 },
      { tipo: 'chispas', en: 'teclado', t: 'p64' },
      { tipo: 'chispas', en: 'teclado', t: 'p66' },
      { tipo: 'chispas', en: 'teclado', t: 'p67' },
      { tipo: 'brillos', en: 'pantalla', desplaza: [0, 0, 0.1], t: 'p68' },
    ],
    alFotograma(_, { t, piezas }) {
      // la pantalla parpadea entre los dos emails mientras teclea (p62–p65) y se queda en el peor
      const ps = piezas.pantalla?.userData?.partes; if (!ps) return;
      let dos = t >= T('p66');
      if (entre(t, 'p64', 'p66')) dos = Math.floor((t - T('p64')) / 0.12) % 2 === 1;
      ps.email1.visible = !dos;
      ps.email2.visible = dos;
    },
  },

  // ---- 9 · «More millions. A dead uncle. A box of gold.» ----
  {
    plato: 'palacio', de: 'p69', transicion: 'barrido',
    camara: [
      { pos: [0.95, 1.95, 1.6], mira: [0.85, 0.15, -1.8], focal: 26, empuje: 0.06 },
      { t: 'p71', pos: [-3.7, 2.1, -1.2], mira: [-3.7, 2.0, -5.5], focal: 45, empuje: 0.07 },
      { t: 'p74', pos: [-1.0, 1.65, 1.4], mira: [-0.9, 0.2, -1.2], focal: 24, empuje: 0.07 },
    ],
    sacudidas: [{ t: 'p72', fuerza: 0.7 }],
    actores: {
      principe: {
        en: 'principe', mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [
          { t: 'p70', salta: 0.35 },
          { t: 'p74', mira: 'izq', expresion: 'codicia' },
          { t: 'p75', salta: 0.3 },
          { t: 'p76', expresion: 'risa' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [1.75, 0.6, -1.2], t: 'p70', n: 16 },
      { tipo: 'brillos', en: [1.4, 0.9, -1.7], t: 'p69+0.3' },
      { tipo: 'brillos', en: [-1.55, 0.7, -1.0], t: 'p76' },
      { tipo: 'destello', en: [-1.55, 0.6, -1.0], t: 'p75' },
    ],
    alFotograma(_, { t, piezas }) {
      // golpe 1: aparece la pila nueva (con rebote) y las otras crecen
      const k = rampa(t, 'p69', 'p69+0.4');
      const e = k >= 1 ? 1 : 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2;   // sale con rebote
      if (piezas.oro3) { piezas.oro3.visible = k > 0; piezas.oro3.scale.setScalar(Math.max(0.001, e)); }
      const g = 1 + 0.35 * suave(t, 'p69+0.15', 'p70');
      if (piezas.oro2) piezas.oro2.scale.multiplyScalar(g);
      if (piezas.oro1) piezas.oro1.scale.multiplyScalar(g);
      // golpe 2: el retrato tiembla con el «dong»
      if (piezas.retrato) {
        const d = t - T('p72');
        if (d > 0) piezas.retrato.rotation.z = Math.sin(d * 14) * Math.exp(-d * 3.5) * 0.12;
      }
      // golpe 3: el cofre se abre
      const tapa = piezas.cofre?.userData?.partes?.tapa;
      if (tapa) tapa.rotation.x = -1.2 * suave(t, 'p74', 'p75+0.1');
    },
  },
];
