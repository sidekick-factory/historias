// acto4 · el mecanismo (planos 17–21, p129–p168): la fricción en tierra, sobre troncos engrasados, el refrigerador de hoy
// (seco y enjabonado) y la galera que baja deslizándose al Cuerno de Oro. Planos de planos.md.
import { rampa, suave, pulso, T } from '../ayudas.js';
import { alto, angulo } from '../piezas/colina-loma.js';

const G = Math.PI / 180;
const r2 = (v) => Math.round(v * 100) / 100;

// Apoyo de una galera de calado 0 sobre la pista en x (la misma cuenta que usa el plató, TRONCO 0,26).
function apoyoPista(x) {
  const a = angulo(x) * G;
  return { x: x - 0.26 * Math.sin(a), y: alto(x) + 0.26 * Math.cos(a), a: angulo(x) };
}

// ---------- plano 17: la quilla atascada contra las rocas (tirones) ----------
// Cada tirón: la galera avanza un poco y se queda clavada (vuelve casi a su sitio).
const TIRONES = ['p131', 'p134', 'p136', 'p137'];
function tirones(t) {
  let d = 0;
  for (const p of TIRONES) d += 0.11 * pulso(t, p, p + '+0.32') ;
  return d;
}

// ---------- plano 18: el casco resbala sobre la pista (x de −21 a −14) ----------
const X18_0 = -21, X18_1 = -13.8;
const x18 = (t) => X18_0 + (X18_1 - X18_0) * (0.12 * rampa(t, 'p138', 'p143+0.4') + 0.88 * Math.pow(rampa(t, 'p138', 'p143+0.4'), 2.2));

// ---------- plano 21: galera3 baja por la ladera derecha y entra en el agua ----------
const X21_0 = 9.11;
function x21(t) {
  const k = rampa(t, 'p161', 'p168');
  return X21_0 + 7.2 * (0.18 * k + 0.82 * k * k) + 1.8 * suave(t, 'p168', 'p168+0.9');
}

export default [
  // 17 · En tierra, la madera se atora en cada piedra.
  {
    plato: 'colina', de: 'p129',
    camara: [
      { pos: [-17.0, 0.6, 9.2], mira: [-19.6, 0.55, 5.9], focal: 27, empuje: 0.04 },
    ],
    actores: {},
    sacudidas: ['p134', 'p137'],
    efectos: [
      { tipo: 'polvo', en: [-20.4, 0.15, 6.7], t: 'p134', dur: 0.9, escala: 1.2 },
      { tipo: 'polvo', en: [-18.4, 0.15, 6.7], t: 'p131', dur: 0.8, escala: 0.8 },
      { tipo: 'chispas', en: [-19.6, 0.3, 6.8], t: 'p137', dur: 0.7, escala: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      const g = piezas.galera_tierra;
      g.position.x += tirones(t);
      g.rotation.z += 0.012 * Math.sin(t * 30) * Math.min(1, tirones(t) * 20);
    },
  },

  // 18 · Sobre troncos engrasados, el casco resbala.
  {
    plato: 'colina', de: 'p138',
    camara: [
      { pos: [-18.7, 0.5, 3.5], mira: [-18.7, 0.3, 0], focal: 18, empuje: 0 },
      { t: 'p138', pos: [-16.5, 0.5, 3.5], mira: [-16.5, 0.3, 0], focal: 18, dur: 3.0, mov: 'lineal' },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-19.2, 0.45, 2.1], t: 'p140', dur: 1.0, escala: 1.4 },
      { tipo: 'brillos', en: [-17.6, 0.45, 2.1], t: 'p140+0.2', dur: 1.0, escala: 1.4 },
      { tipo: 'velocidad', en: [-16.0, 1.1, 2.4], t: 'p143', dur: 0.9, escala: 2 },
    ],
    alFotograma(_, { t, piezas }) {
      const g = piezas.galera_pista;
      g.position.x = x18(t);
    },
  },

  // 19 · ¿Alguna vez empujaste un refrigerador? En seco no se mueve;
  {
    plato: 'cocina', de: 'p144', transicion: 'fundido', luz: 'interior_calido',
    camara: [
      { pos: [-1.5, 1.2, 3.0], mira: [0.1, 0.65, -1.5], focal: 33, empuje: 0.03 },
      { t: 'p149', pos: [-1.2, 1.2, 2.4], mira: [0.1, 0.7, -1.5], focal: 33, dur: 0.3 },
    ],
    actores: {
      tu: {
        en: 'tu', mira: 'der', pose: 'empujar', expresion: 'serio', habla: false,
        acciones: [
          { t: 'p146', expresion: 'dolor' },
          { t: 'p149', tiembla: true, dur: 0.6, expresion: 'grito' },
          { t: 'p151', expresion: 'dolor' },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'tu', t: 'p149', hasta: 'p153f' },
    ],
    alFotograma(_, { t, piezas }) {
      // el refrigerador no se mueve: solo se estremece (rechina) con el esfuerzo
      const r = piezas.refri;
      const s = pulso(t, 'p146', 'p147') * 0.35 + pulso(t, 'p149', 'p150') + pulso(t, 'p151', 'p152');
      r.position.x += 0.012 * Math.sin(t * 38) * s;
    },
  },

  // 20 · en piso enjabonado, casi se va solo.
  {
    plato: 'cocina', de: 'p154', luz: 'interior_calido',
    camara: [
      { pos: [-0.5, 1.2, 3.6], mira: [-0.1, 0.6, -1.5], focal: 33, empuje: 0.02 },
      { t: 'p158', pos: [2.0, 1.4, 4.4], mira: [2.0, 0.6, -1.5], focal: 28, dur: 0.9, mov: 'suave' },
    ],
    actores: {
      tu: {
        en: 'tu', mira: 'der', pose: 'empujar', expresion: 'serio',
        acciones: [
          { t: 'p155', expresion: 'sorpresa' },
          { t: 'p158', anda: [0.3, 0, -1.3], dur: 0.45, expresion: 'sorpresa' },
          { t: 'p159', cae: true, expresion: 'mareado' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [1.2, 0.12, -0.6], t: 'p155', dur: 1.0, escala: 1.6 },
      { tipo: 'brillos', en: [2.4, 0.12, -0.6], t: 'p155+0.3', dur: 1.0, escala: 1.6 },
      { tipo: 'velocidad', en: [1.6, 1.0, -0.8], t: 'p158', dur: 0.8, escala: 2 },
      { tipo: 'estrellas', sobre: 'tu', t: 'p160', dur: 0.8 },
    ],
    sacudidas: [{ t: 'p160', fuerza: 1.2 }],
    alFotograma(_, { t, piezas }) {
      const esp = piezas.espuma;
      const k = suave(t, 'p155', 'p156+0.1');
      esp.visible = k > 0.001;
      if (esp.userData.partes && esp.userData.partes.burbujas) esp.userData.partes.burbujas.scale.setScalar(Math.max(0.001, k));
      esp.scale.set(0.3 + 0.7 * k, 1, 0.3 + 0.7 * k);
      // el refrigerador sale disparado hacia la derecha desde p158
      piezas.refri.position.x += 3.1 * Math.pow(rampa(t, 'p158', 'p160f'), 1.6);
    },
  },

  // 21 · La grasa vuelve la colina una pista resbalosa.
  {
    plato: 'colina', de: 'p161',
    camara: [
      { pos: [6.8, 8, 18], mira: [6.8, 0.5, 0], focal: 40, empuje: 0 },
      { t: 'p162', pos: [15.3, 8, 18], mira: [15.3, 0.5, 0], focal: 40, dur: 2.2, mov: 'suave' },
    ],
    actores: {
      sultan: {
        en: [4.8, alto(4.8, 4.6), 4.6], escala: 1.35, mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p165', expresion: 'contento' }, { t: 'p168', expresion: 'risa', pose: 'jarras' }],
      },
    },
    efectos: [
      { tipo: 'velocidad', en: [12.2, 3.2, 1.6], t: 'p165', dur: 0.8, escala: 2.2 },
      { tipo: 'salpicadura', en: [19.4, 0.0, 1.8], t: 'p168', dur: 1.3, escala: 9 },
      { tipo: 'salpicadura', en: [17.4, 0.0, 1.8], t: 'p168+0.1', dur: 1.2, escala: 7 },
    ],
    alFotograma(_, { t, piezas }) {
      const g = piezas.galera3;
      const x = x21(t);
      const a = angulo(Math.min(x, 14.5)) * (1 - suave(t, 'p167', 'p168+0.2'));
      const ar = a * G;
      const base = alto(Math.min(x, 15)) + 0.26 * Math.cos(ar);
      const hundida = suave(t, 'p167+0.1', 'p168+0.3');
      g.position.set(x - 0.26 * Math.sin(ar), base * (1 - hundida) + (-0.25) * hundida, 0);
      g.rotation.z = a * G;
    },
  },
];
