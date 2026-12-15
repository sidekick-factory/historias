// ACTO 3 — el mecanismo (planos 13–18, p131–p186): el filtro es un portero con una lista; el navegador, un colega relajado.
// Discoteca (13–16), carretera con buzón (17), salón de la usuaria (18).
import { T, rampa, suave, limita, lleva, porCamino, anclaDe } from '../ayudas.js';

// Pone (una sola vez) una pieza de plano, oculta en reposo; cada plano la saca cuando la usa.
const asegura = (plato, id, entrada) => {
  let g = plato.piezas[id];
  if (!g) { g = plato.pon([entrada[0], { ...entrada[1], id }]); plato.reposo(g, { visible: false }); g.visible = false; }
  return g;
};
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => k * k * (3 - 2 * k);

// La lista de nombres prohibidos que sostiene el portero (un cartel grande en su mano).
const lista = (plato, camara) => {
  const g = asegura(plato, 'lista', ['cartel', { tipo: 'pared', texto: 'BANNED:\nJAVASCRIPT\n...', ancho: 0.7, altoCartel: 0.86, fondo: '#fff6dc', colorTexto: '#2a1a2e' }]);
  const m = anclaDe('portero', 'manoDer');
  lleva(g, [m[0] - 0.12, m[1] + 0.2, m[2] + 0.12], { camara, acerca: 0.25, escala: 1.0, gira: [0, 0, 4] });
};

// ---------------------------------------------------------------- plano 13
const p13 = {
  plato: 'discoteca', de: 'p131', transicion: 'fundido',
  camara: [
    { pos: [-2.0, 2.2, 10.5], mira: [-1.2, 1.9, -3], focal: 24, empuje: 0.03 },
    { t: 'p136', a: 'portero', alto: 3.2, apunta: 0.55, lado: -14, altura: 2, focal: 40, dur: 0.3, empuje: 0.04 },
    { t: 'p140', pos: [-0.6, 1.3, 3.2], mira: [1.0, 1.25, 0], focal: 36, dur: 0.25, empuje: 0.05 },
  ],
  actores: {
    portero: { en: 'portero', mira: 'izq', pose: 'sostener', expresion: 'serio',
      acciones: [
        { t: 'p137', cara: [0.5, -0.1] },
        { t: 'p140', expresion: 'sospecha', cara: [0.35, -0.55], bote: true },
        { t: 'p142', expresion: 'serio', cara: [0.6, 0], bote: true },
      ] },
  },
  efectos: [
    { tipo: 'brillos', en: [0, 3.4, -2.8], t: 'p131', dur: 1.2, n: 6 },
    { tipo: 'brillos', junto: 'portero', t: 'p140', dur: 0.9, n: 4 },
  ],
  sacudidas: [{ t: 'p142', fuerza: 0.8 }],
  alFotograma(_, { t, plato, camara }) { lista(plato, camara); },
};

// ---------------------------------------------------------------- plano 14: la palabra entera llega y el portero la rechaza
const p14 = {
  plato: 'discoteca', de: 'p144',
  camara: [
    { pos: [-0.5, 1.3, 4.9], mira: [0.2, 0.85, 0.5], focal: 28, empuje: 0.03 },
    { t: 'p149', pos: [-0.3, 1.2, 4.5], mira: [0.0, 0.9, 1.0], focal: 26, dur: 0.25, empuje: 0.05 },
  ],
  actores: {
    portero: { en: 'portero', mira: 'izq', pose: 'sostener', expresion: 'serio',
      acciones: [
        { t: 'p145', cara: [0.5, -0.5] },
        { t: 'p146', expresion: 'enfado', cara: [0.6, 0] },
        { t: 'p147', pose: 'alto', expresion: 'enfado', tiembla: true, dur: 0.4 },
      ] },
  },
  efectos: [
    { tipo: 'enfado', junto: 'portero', t: 'p146', dir: -1 },
    { tipo: 'estrellas', en: [-0.1, 1.0, 1.4], t: 'p147+0.15', n: 4 },
  ],
  alFotograma(_, { t, plato, camara }) {
    const g = asegura(plato, 'pal_entera', ['palabra-javascript', { partida: 0, escala1: 1 }]);
    const a = rampa(t, 'p144', 'p147'), r = rampa(t, 'p147+0.05', 'p148f');
    // llega desde la derecha (con su brinquito) y rebota al chocar con el brazo
    let x = lerp(3.6, -0.35, ease(a)) + 0.4 * ease(r), y = Math.abs(Math.sin(a * 11)) * 0.08 * (1 - r);
    let tilt = Math.sin(a * 11) * 5 * (1 - a) - 14 * Math.sin(r * Math.PI * 0.8);
    if (t < T('p147')) lista(plato, camara);
    lleva(g, [x, y + 0.32, 1.45], { camara, escala: 0.85, gira: [0, 0, tilt] });
  },
};

// ---------------------------------------------------------------- plano 15: el navegador, relajado
const p15 = {
  plato: 'discoteca', de: 'p151',
  camara: [
    { a: 'portero', plano: 'medio', lado: -22, apunta: 0.6, focal: 35, empuje: 0.02 },
    { t: 'p152', a: 'navegador', plano: 'medio', lado: 14, altura: -2, apunta: 0.6, focal: 38, dur: 0.3, empuje: 0.06 },
  ],
  actores: {
    portero: { en: 'portero', mira: 'izq', pose: 'alto', expresion: 'enfado' },
    navegador: { en: 'navegador', mira: 'der', pose: 'cruzados', expresion: 'contento', inclinacion: 4,
      acciones: [
        { t: 'p153', pose: 'abajo', cara: [0.4, 0.1] },
        { t: 'p155', expresion: 'guino', bote: true },
      ] },
  },
  efectos: [
    { tipo: 'brillos', junto: 'navegador', t: 'p153', dur: 1.2, n: 5 },
  ],
};

// ---------------------------------------------------------------- plano 16: la palabra partida pasa; el navegador la deja entrar
const p16 = {
  plato: 'discoteca', de: 'p157', transicion: 'barrido',
  camara: [
    { pos: [0.2, 1.35, 5.0], mira: [-0.7, 1.15, 0.9], focal: 30, empuje: 0.03 },
    { t: 'p163', pos: [-0.2, 1.4, 5.2], mira: [-0.2, 1.2, -3], focal: 22, mov: 'suave', dur: 1.5, empuje: 0.03 },
    { t: 'p168', pos: [-0.1, 1.4, 4.3], mira: [-0.1, 1.3, -3.4], focal: 22, mov: 'suave', dur: 0.9, empuje: 0.04 },
  ],
  actores: {
    navegador: { en: [-1.35, 0, 0.6], mira: 'der', pose: 'cruzados', expresion: 'contento',
      acciones: [
        { t: 'p160', cara: [0.5, -0.1] },
        { t: 'p164', pose: 'ofrecer', expresion: 'guino', bote: true },
        { t: 'p168', pose: 'saludar', expresion: 'contento' },
      ] },
    portero: { en: [0.95, 0, 0], mira: 'izq', pose: 'alto', expresion: 'enfado',
      acciones: [
        { t: 'p165', pose: 'abajo', expresion: 'serio' },
        { t: 'p168', expresion: 'sorpresa', bote: true },
      ] },
  },
  efectos: [
    { tipo: 'exclamacion', sobre: 'portero', t: 'p168+0.1' },
    { tipo: 'destello', en: [0, 1.5, -3.0], t: 'p169', escala: 0.9 },
    { tipo: 'brillos', en: [0, 1.5, -3.0], t: 'p169', dur: 1.0, n: 8 },
    { tipo: 'onda', en: [0, 1.3, -2.9], t: 'p167+0.1' },
  ],
  alFotograma(_, { t, plato, piezas, camara }) {
    const g = asegura(plato, 'pal_partida', ['palabra-javascript', { partida: 1, escala1: 1 }]);
    // la puerta se abre hacia dentro
    const a = suave(t, 'p167', 'p169') * 1.5;
    const pu = piezas.puerta.userData.partes;
    pu.hoja_izq.rotation.y = a; pu.hoja_der.rotation.y = -a;
    // camino: llega por la derecha, la leen, y entra por la puerta
    const ta = rampa(t, 'p157', 'p163'), tc = rampa(t, 'p164+0.1', 'p170f');
    let x = lerp(2.6, -0.3, ease(ta)), z = 1.3, y = 0;
    if (tc > 0) { const k = tc * tc * (3 - 2 * tc) * 0.4 + tc * 0.6; z = lerp(1.3, -4.2, k); x = lerp(-0.3, 0.05, tc); }
    y = (ta < 1 ? Math.abs(Math.sin(ta * 12)) * 0.07 : 0) + (tc > 0 ? Math.abs(Math.sin(tc * 14)) * 0.06 : 0);
    const espera = ta >= 1 && tc === 0 ? Math.sin((t - T('p163')) * 7) * 3 : 0;
    const tilt = (ta < 1 ? Math.sin(ta * 12) * 4 * (1 - ta) : espera) + (tc > 0 ? Math.sin(tc * 14) * 3 : 0);
    lleva(g, [x, y + 0.3, z], { camara, escala: 1.0, gira: [0, 0, tilt] });
    if (t > T('p170f') + 0.02) g.visible = false;
  },
};

// ---------------------------------------------------------------- plano 17: la carta en cadena sale del buzón
const BUZON = [-9, 1.05, 5.5];
const SALIDAS = ['p171+0.15', 'p174', 'p175', 'p176', 'p177', 'p177+0.35'];
const p17 = {
  plato: 'calle', de: 'p171', luz: 'atardecer', transicion: 'fundido',
  camara: [
    { pos: [-8.7, 1.25, 8.4], mira: [-9.0, 0.15, 4], focal: 28, empuje: 0.03 },
    { t: 'p175', pos: [-6.6, 1.8, 8.8], mira: [-4.6, 2.2, 2.5], focal: 28, mov: 'suave', dur: 1.5, empuje: 0.03 },
  ],
  actores: {},
  efectos: [
    { tipo: 'brillos', en: [-9, 1.3, 5.6], t: 'p175', dur: 1.2, n: 6 },
    { tipo: 'onda', en: [-9, 1.05, 5.7], t: 'p175' },
  ],
  alFotograma(_, { t, plato, piezas, camara }) {
    if (piezas.coche) piezas.coche.visible = false;
    SALIDAS.forEach((s, i) => {
      const g = asegura(plato, 'carta' + (i + 1), ['sobre', { escala: 1.2 }]);
      const k = (t - T(s)) / 1.5;
      if (k < 0 || k > 1.05) return;
      const w = (i % 3 - 1);
      const pts = [BUZON, [-8.4, 1.9 + w * 0.2, 5.1], [-6.4, 2.5 + w * 0.3, 4.0 + w * 0.4], [-3.0, 2.3 + w * 0.4, 2.2 + w * 0.5], [1.5, 2.7, 0.8], [8, 3.4, -1.2]];
      const kk = limita(k);
      const pop = Math.min(1, kk / 0.12);
      lleva(g, porCamino(pts, kk), { camara, escala: 1.9 * (0.3 + 0.7 * pop), gira: [0, 0, Math.sin(kk * 9 + i) * 14 - kk * 10] });
    });
  },
};

// ---------------------------------------------------------------- plano 18: el sobre se copia solo
const SOBRES = [['p180', [1.5, 1.8], 0], ['p182', [-1.6, 1.3], 1], ['p184', [0.4, 2.2], 2]];
const p18 = {
  plato: 'salon', de: 'p178',
  camara: [
    { pos: [0.3, 0.7, 2.0], mira: [-0.15, 0.55, -1.2], focal: 30, empuje: 0.04 },
    { t: 'p180', pos: [0.25, 0.8, 1.5], mira: [-0.1, 0.65, -1.1], focal: 30, dur: 0.3, empuje: 0.05 },
    { t: 'p184', pos: [0.55, 0.62, 1.5], mira: [0.1, 0.62, -0.8], focal: 32, dur: 0.3, empuje: 0.04 },
  ],
  actores: {
    chica: { en: 'vecina', mira: 'der', pose: 'sostener', expresion: 'sorpresa',
      acciones: [
        { t: 'p180', expresion: 'sorpresa', bote: true },
        { t: 'p184', expresion: 'contento', bote: true },
      ] },
  },
  efectos: [
    { tipo: 'brillos', actor: 'chica', ancla: 'manoDer', t: 'p180', dur: 0.7, n: 5 },
    { tipo: 'brillos', actor: 'chica', ancla: 'manoDer', t: 'p182', dur: 0.7, n: 5 },
    { tipo: 'brillos', actor: 'chica', ancla: 'manoDer', t: 'p184', dur: 0.7, n: 5 },
    { tipo: 'exclamacion', sobre: 'chica', t: 'p178+0.2' },
  ],
  alFotograma(_, { t, plato, piezas, camara }) {
    const m0 = anclaDe('chica', 'manoDer'), mano = [m0[0] + 0.18, m0[1] + 0.05, m0[2]];
    // el sobre de la mesa sube a su mano
    const sube = suave(t, 'p178', 'p179');
    const base = [piezas.sobre.position.x, piezas.sobre.position.y, piezas.sobre.position.z];
    const en = [lerp(base[0], mano[0], sube), lerp(base[1], mano[1] + 0.1, sube), lerp(base[2], mano[2] + 0.05, sube)];
    lleva(piezas.sobre, en, { camara, acerca: 0.1 * sube, escala: lerp(0.55, 0.8, sube), gira: [0, 0, -6] });
    // de él salen otros que vuelan fuera de plano
    SOBRES.forEach(([s, [dx, dy], i]) => {
      const g = asegura(plato, 'copia' + i, ['sobre', { escala: 1 }]);
      const k = (t - T(s)) / 0.8;
      if (k < 0 || k > 1) return;
      const e = 1 - (1 - k) * (1 - k);
      lleva(g, [mano[0] + dx * e * 0.8, mano[1] + 0.15 + dy * e * 0.9, mano[2] + 0.1 + 0.4 * e], { camara, escala: 0.4 + 0.6 * Math.min(1, k * 3), gira: [0, 0, dx * 18 * e] });
    });
    // en el portátil aparece su perfil, ya copiado
    const p = asegura(plato, 'perfil', ['cartel', { tipo: 'pared', texto: 'MY PROFILE\nsamy is my hero', ancho: 0.46, altoCartel: 0.3, fondo: '#7a1020', colorTexto: '#ffd23f' }]);
    if (t >= T('p182')) {
      const pop = 1 + 0.15 * Math.sin(Math.min(1, (t - T('p182')) / 0.25) * Math.PI);
      lleva(p, [0.19 + 0.012 * Math.sin(0.21) * 0, 0.68 + 0.005, -0.68 + 0.015], { gira: [-18, -12, 0], escala: pop });
    }
  },
};

export default [p13, p14, p15, p16, p17, p18];
