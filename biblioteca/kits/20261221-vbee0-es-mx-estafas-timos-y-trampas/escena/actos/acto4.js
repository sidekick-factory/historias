// ACTO 4 — el mecanismo (planos 16–19, p125–p171, 34,2–47,0 s): todos cobran más si la factura es mayor.
// 16–17: junta de noche azul (interior_frio); 18–19: el restaurante de las langostas y el contribuyente que paga.
import { suave, rampa, esconde, lleva } from '../ayudas.js';

// ---------------------------------------------------------------- plano 16: la factura que crece
const PASOS16 = ['p126', 'p128', 'p131', 'p134', 'p136', 'p138'];   // cada paso la agranda de golpe (con su rebote)
const INC16 = [0.18, 0.2, 0.22, 0.22, 0.22, 0.3];
const manos = (actor, t, n, semilla) => ({ tipo: 'monedas', actor, ancla: 'manoDer', t, n, semilla });
const lluvia16 = [];
for (const [i, p] of ['p128', 'p131', 'p134', 'p136', 'p138'].entries()) {
  for (const [j, a] of ['yesero', 'jefe', 'oficinista'].entries()) lluvia16.push(manos(a, p + (j ? '+0.06' : ''), 8 + i * 2, 3 + i + j * 5));
}

const plano16 = {
  plato: 'junta', de: 'p125', luz: 'interior_frio', transicion: 'corte',
  camara: [
    { pos: [0.2, 1.45, 4.9], mira: [0.2, 1.2, 0], focal: 22, empuje: 0.03 },                                   // conjunto: los tres y la factura pequeña
    { t: 'p128', pos: [0.1, 1.4, 3.9], mira: [0.1, 1.3, 0.2], focal: 24, empuje: 0.05 },                       // ráfaga a la factura
    { t: 'p134', pos: [0.3, 0.85, 3.9], mira: [0.3, 1.45, 0.2], focal: 22, balanceo: -3, empuje: 0.04 },       // a las manos: contrapicado
    { t: 'p138', pos: [0.2, 1.3, 5.7], mira: [0.2, 1.4, 0.2], focal: 22, empuje: 0.02 },                       // «bigger»: se aleja y se ve enorme
  ],
  actores: {
    yesero: { en: [-1.75, 0, 0.7], mira: 'der', pose: 'celebrar', expresion: 'sorpresa', acciones: [
      { t: 'p128', expresion: 'codicia', bote: true }, { t: 'p131', bote: true }, { t: 'p134', bote: true }, { t: 'p136', bote: true },
      { t: 'p138', salta: 0.35, dur: 0.5 }] },
    jefe: { en: [1.25, 0, 0.0], mira: 'izq', pose: 'celebrar', expresion: 'contento', acciones: [
      { t: 'p128', expresion: 'codicia', bote: true }, { t: 'p131', bote: true }, { t: 'p134', bote: true }, { t: 'p136', bote: true },
      { t: 'p138', salta: 0.35, dur: 0.5 }] },
    oficinista: { en: [2.3, 0, 0.8], mira: 'izq', pose: 'celebrar', expresion: 'sorpresa', acciones: [
      { t: 'p128', expresion: 'codicia', bote: true }, { t: 'p131', bote: true }, { t: 'p134', bote: true }, { t: 'p136', bote: true },
      { t: 'p138', salta: 0.35, dur: 0.5 }] },
  },
  efectos: [...lluvia16,
    { tipo: 'brillos', en: [0, 1.7, 0.3], t: 'p138', dur: 1.4, n: 8, escala: 1.6 }],
  sacudidas: [{ t: 'p138', fuerza: 0.9 }],
  alFotograma(_, { t, piezas }) {
    const f = piezas.factura_gigante;
    let k = 0.5;
    PASOS16.forEach((p, i) => { k += INC16[i] * 4 * suave(t, p, p + '+0.35'); });   // INC16 en fracción: 0,18·4 … → ver abajo
    k = 0.5 + PASOS16.reduce((s, p, i) => s + INC16[i] * suave(t, p, p + '+0.35') * 5.2 / 1.0 * 0.2, 0);
    lleva(f, [-0.15, 0, 0.2], { gira: [0, 0, 0], escala: k });
    f.rotation.set(0, 0, 0);
  },
};

// ---------------------------------------------------------------- plano 17: nadie quería una cifra menor
const plano17 = {
  plato: 'junta', de: 'p139', luz: 'interior_frio', transicion: 'corte',
  camara: [
    { a: 'yesero', plano: 'medio', focal: 40, lado: 8, empuje: 0.05 },                                  // p140 «contractor»
    { t: 'p141', a: 'oficinista', plano: 'medio', focal: 40, lado: -8, empuje: 0.05 },                   // p142 «clerk»
    { t: 'p143', a: 'jefe', plano: 'medio', focal: 40, lado: -6, empuje: 0.06 },                         // p144 «boss»
    { t: 'p145', pos: [0.1, 1.5, 4.9], mira: [0.1, 1.2, 0], focal: 22, empuje: 0.03 },                  // p146 conjunto con la pizarra
  ],
  actores: {
    yesero: { en: [-1.95, 0, 0.45], mira: 'der', pose: 'sostener', objeto: 'billete', expresion: 'neutro', acciones: [
      { t: 'p140', expresion: 'codicia', pose: 'celebrar', bote: true },
      { t: 'p145', pose: 'senalar', objeto: null, expresion: 'asco', bote: true },
      { t: 'p147', expresion: 'enfado' }] },
    oficinista: { en: [1.95, 0, 0.5], mira: 'izq', pose: 'sostener', objeto: 'billete', expresion: 'neutro', acciones: [
      { t: 'p142', expresion: 'codicia', pose: 'celebrar', bote: true },
      { t: 'p145', pose: 'senalar', objeto: null, expresion: 'asco', bote: true },
      { t: 'p147', expresion: 'enfado' }] },
    jefe: { en: [1.0, 0, 0.0], mira: 'izq', pose: 'sostener', objeto: 'billete', expresion: 'neutro', acciones: [
      { t: 'p144', expresion: 'codicia', pose: 'celebrar', bote: true },
      { t: 'p145', pose: 'senalar', objeto: null, expresion: 'enfado', bote: true },
      { t: 'p147', expresion: 'enfado' }] },
  },
  efectos: [
    { tipo: 'brillos', sobre: 'yesero', t: 'p140', dur: 0.9, n: 4 },
    { tipo: 'brillos', sobre: 'oficinista', t: 'p142', dur: 0.9, n: 4 },
    { tipo: 'brillos', sobre: 'jefe', t: 'p144', dur: 0.9, n: 4 },
    { tipo: 'enfado', junto: 'yesero', t: 'p147', dir: -1 },
    { tipo: 'enfado', junto: 'oficinista', t: 'p147', dir: 1 },
    { tipo: 'enfado', junto: 'jefe', t: 'p147', dir: 1 },
  ],
  sacudidas: [{ t: 'p145+0.1', fuerza: 1.1 }],
  alFotograma(_, { t, piezas }) {
    const pz = piezas.pizarra_sistema;
    pz.position.set(-0.55, 0, -0.45); pz.rotation.y = 0; pz.scale.setScalar(1.4);
    const pa = pz.userData.partes;
    pa.cifra.scale.setScalar(1.8);
    const k = suave(t, 'p145+0.15', 'p145+0.4');                                  // el tachón cae sobre la cifra
    pa.tachon.scale.setScalar(Math.max(0.001, k * 1.8 * (1 + 0.15 * Math.sin(k * Math.PI))));
  },
};

// ---------------------------------------------------------------- plano 18: el restaurante, las tres langostas
const plano18 = {
  plato: 'restaurante', de: 'p153', transicion: 'fundido',
  camara: [
    { pos: [0, 1.35, 4.4], mira: [0, 1.1, -1.0], focal: 24, empuje: 0.03 },                             // conjunto de los tres
    { t: 'p159', pos: [0.1, 1.5, 2.5], mira: [0, 0.9, -0.95], focal: 30, empuje: 0.05 },                // ráfaga a las langostas
  ],
  actores: {
    jefe: { en: 'jefe', mira: 'der', pose: 'jarras', expresion: 'contento', acciones: [
      { t: 'p156', expresion: 'pillo' },
      { t: 'p159', pose: 'celebrar', expresion: 'codicia', bote: true }] },
    yesero: { en: 'yesero', mira: 'der', pose: 'cruzados', expresion: 'contento', acciones: [
      { t: 'p156', expresion: 'pillo' },
      { t: 'p159+0.1', pose: 'celebrar', expresion: 'codicia', bote: true }] },
    oficinista: { en: 'oficinista', mira: 'izq', pose: 'frotar', expresion: 'contento', acciones: [
      { t: 'p156', expresion: 'pillo' },
      { t: 'p159+0.2', pose: 'celebrar', expresion: 'codicia', bote: true }] },
  },
  efectos: [
    { tipo: 'brillos', en: [0, 1.0, -0.9], t: 'p160', dur: 1.6, n: 8, escala: 1.5 },
    { tipo: 'destello', en: [0, 1.0, -0.9], t: 'p159', dur: 0.34, escala: 1.2 },
  ],
  alFotograma(_, { t, piezas }) {
    // las tres langostas llegan a la mesa de una en una (p161, p162, p163), con un botecito
    ['langostas0', 'langostas1', 'langostas2'].forEach((id, i) => {
      const p = piezas[id];
      if (!p) return;
      const k = suave(t, `p${161 + i}`, `p${161 + i}+0.3`);
      if (k <= 0) { esconde(p); return; }
      p.scale.multiplyScalar(k * (1 + 0.25 * Math.sin(k * Math.PI)));
    });
  },
};

// ---------------------------------------------------------------- plano 19: quien pagaba era el contribuyente
const plano19 = {
  plato: 'restaurante', de: 'p163', transicion: { tipo: 'barrido', sentido: 'izq' },
  camara: [
    { pos: [3.3, 1.35, 5.0], mira: [3.3, 0.95, 1.4], focal: 28, empuje: 0.04 },                         // el contribuyente y la cuenta
    { t: 'p166', a: 'contribuyente', plano: 'medio', lado: -12, focal: 40, empuje: 0.06 },              // ráfaga: «somebody else»
  ],
  actores: {
    contribuyente: { en: 'contribuyente', mira: 'izq', pose: 'sostener', expresion: 'triste', acciones: [
      { t: 'p165', expresion: 'miedo', tiembla: true, dur: 0.6 },
      { t: 'p168', expresion: 'dolor', bote: true },
      { t: 'p170', expresion: 'triste' }] },
  },
  efectos: [
    { tipo: 'sudor', sobre: 'contribuyente', t: 'p165', hasta: 'p170f' },
    { tipo: 'monedas', actor: 'contribuyente', ancla: 'pecho', desplaza: [0.2, -0.4, 0.1], t: 'p168', n: 12, semilla: 2 },
    { tipo: 'monedas', actor: 'contribuyente', ancla: 'pecho', desplaza: [0.2, -0.4, 0.1], t: 'p169', n: 12, semilla: 5 },
    { tipo: 'monedas', actor: 'contribuyente', ancla: 'pecho', desplaza: [0.2, -0.4, 0.1], t: 'p170', n: 14, semilla: 9 },
  ],
  alFotograma(_, { t, piezas, camara }) {
    const k = suave(t, 'p163+0.2', 'p165');
    lleva(piezas.cuenta, [2.2, 0, 1.9], { camara, escala: 0.5 + 0.45 * k });
  },
};

export default [plano16, plano17, plano18, plano19];
