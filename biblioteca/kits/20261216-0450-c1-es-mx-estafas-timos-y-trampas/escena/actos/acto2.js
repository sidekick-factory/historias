// ACTO 2 · planos 9–14 (p80–p124): el cambio de pelotas, los cómplices, 666 y el premio.
//   9 estudio  · p80   el tramoyista entra de puntillas       10 estudio · p86  cambia las pelotas buenas por las pintadas
//  11 tienda   · p93   los cómplices compran                  12 tienda  · p100 miles de boletos de cuatros y seises
//  13 estudio  · p106  seis, seis, seis                       14 estudio · p110 el premio de 3.500.000
// Las pelotas viven en la máquina (partes b<d>_<n>, orden de las coordenadas: locales de la máquina). Lo que este acto
// cambia de ellas lo hace `alFotograma` (función pura de t): las naranjas se quitan y se ponen pelotas azules pintadas
// (piezas `az<d>_<n>`, creadas la primera vez que hacen falta, ocultas en reposo).
import { T, suave, rampa, limita, anclaDe, esconde, lleva } from '../ayudas.js';

const MQ = [0, 0, -3.0];
const X = [-1.2, 0, 1.2];
const YC = 1.62, BOCA_Y = 2.98, RI = 0.375;
const PESADAS = [0, 1, 2, 3, 5, 7, 8, 9];           // los números que se pintan (el 4 y el 6 se quedan naranjas)
const lerp = (a, b, k) => a + (b - a) * k;
const mezcla = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const aLocal = (p) => [p[0] - MQ[0], p[1] - MQ[1], p[2] - MQ[2]];
const BOCA_TAPA = [1.2, 1.3, 0.56];                  // la trampilla del bombo derecho (locales)

// las mismas fórmulas que la máquina (estudio-sorteo_maquina.js), para que la pelota salga de donde está
function remolino(n, t, d) {
  const ph = n * 0.63 + d * 1.9, w = 0.9 + 0.22 * ((n * 7 + d * 3) % 6), r = 0.13 + 0.026 * ((n * 3 + d) % 10);
  const a = t * w + ph;
  const x = r * 1.25 * Math.cos(a), z = r * 1.25 * Math.sin(a * 0.9 + 0.4), y = r * 1.1 * Math.sin(a * 0.7 + ph * 1.3) - 0.04;
  const len = Math.hypot(x, y, z), k = len > RI ? RI / len : 1;
  return [X[d] + x * k, YC + y * k, z * k];
}
function monton(h, t, d) {
  let r;
  if (h < 6) { const a = (h / 6) * Math.PI * 2 + d + t * 0.4, rho = 0.29; r = [rho * Math.cos(a), -Math.sqrt(RI * RI - rho * rho) + 0.005 * Math.sin(t * 5 + h), rho * Math.sin(a)]; }
  else if (h === 6) r = [0.03 * Math.cos(t), -RI, 0.03 * Math.sin(t)];
  else r = [0.02, -RI + 0.26, 0];
  return [X[d] + r[0], YC + r[1], r[2]];
}
const parte = (piezas, d, n) => piezas.maquina.userData.partes[`b${d}_${n}`];
function azul(plato, d, n) {
  const id = `az${d}_${n}`;
  if (!plato.piezas[id]) {
    const g = plato.pon(['pelota', { n, radio: 0.13, pintada: true, id }]);
    plato.reposo(g, { visible: false });
  }
  return plato.piezas[id];
}
const ponAzul = (plato, d, n, loc) => { const g = azul(plato, d, n); g.visible = true; g.position.set(MQ[0] + loc[0], MQ[1] + loc[1], MQ[2] + loc[2]); };
// bombo d con las pelotas ya cambiadas: azules en el montón del fondo, naranjas fuera
function bomboPintado(plato, piezas, t, d) {
  PESADAS.forEach((n, h) => { parte(piezas, d, n).visible = false; ponAzul(plato, d, n, monton(h, t, d)); });
}
// la 6 del bombo d sube por su tubo y llega a la boca en la palabra `p`
function subeSeis(piezas, t, d, p) {
  const k = suave(t, T(p) - 0.5, p);
  if (k <= 0) return;
  const sw = remolino(6, t, d), fin = [X[d], BOCA_Y + 0.02, 0];
  const kx = Math.min(1, k * 2.2);
  parte(piezas, d, 6).position.set(lerp(sw[0], fin[0], kx), lerp(sw[1], fin[1], k), lerp(sw[2], fin[2], kx));
}

const plano9 = {
  plato: 'estudio', de: 'p80', transicion: { tipo: 'barrido', sentido: 'izq' },
  camara: [
    { pos: [1.2, 1.1, 3.7], mira: [3.3, 1.2, -0.6], focal: 20, empuje: 0.05 },
    { t: 'p84', pos: [3.6, 1.5, 0.9], mira: [2.2, 1.2, -2.0], focal: 35, mov: 'suave', dur: 0.5, empuje: 0.05 },
  ],
  actores: {
    tramoyista: {
      en: [5.0, 0, 1.5], mira: 'izq', pose: 'sostener', expresion: 'nervioso', objeto: 'bolsa', mano: 'izq',
      acciones: [
        { t: 'p80', anda: [2.2, 0, -2.0], dur: 1.55 },
        { t: 'p84+0.1', expresion: 'miedo', mira: 'der', cara: [0.9, 0.2] },
        { t: 'p85+0.1', expresion: 'sospecha', mira: 'izq', cara: [0.9, 0] },
      ],
    },
  },
  efectos: [
    { tipo: 'sudor', sobre: 'tramoyista', t: 'p83', hasta: 'p86' },
    { tipo: 'exclamacion', sobre: 'tramoyista', t: 'p85' },
  ],
  alFotograma(_, { piezas }) { esconde(piezas.camara_tv2); },   // la cámara de TV tapaba la entrada
};

const plano10 = {
  plato: 'estudio', de: 'p86',
  camara: [
    { pos: [2.75, 2.2, 1.2], mira: [1.7, 1.35, -2.8], focal: 35, empuje: 0.05 },
    { t: 'p91', a: 'tramoyista', plano: 'medio', lado: 12, altura: 4, focal: 40, dur: 0.3, empuje: 0.05 },
  ],
  actores: {
    tramoyista: {
      en: [2.2, 0, -2.0], mira: 'izq', pose: 'abrir', expresion: 'nervioso', objeto: 'bolsa', mano: 'izq',
      acciones: [
        { t: 'p87', pose: 'sostener' },
        { t: 'p89', pose: 'abrir', expresion: 'miedo' },
        { t: 'p91', expresion: 'pillo' },
        { t: 'p92+0.2', pose: 'celebrar' },
      ],
    },
  },
  efectos: [
    { tipo: 'sudor', sobre: 'tramoyista', t: 'p86', hasta: 'p89' },
    { tipo: 'humo', en: [1.2, 1.35, -2.45], t: 'p89', dur: 1.3, n: 4, escala: 0.6 },
    { tipo: 'brillos', en: [1.2, 1.6, -2.7], t: 'p92', dur: 0.9, escala: 0.8 },
  ],
  alFotograma(_, { t, plato, piezas, camara }) {
    const maq = piezas.maquina.userData.partes;
    // trampilla del bombo derecho: se abre en p86 y se cierra tras la última pelota azul
    maq.tapa2.rotation.y = -1.7 * suave(t, 'p86', 'p86+0.35') * (1 - suave(t, 'p92', 'p92+0.3'));
    const bolsa = aLocal(anclaDe('tramoyista', 'manoIzq'));
    bolsa[1] += 0.12;
    PESADAS.forEach((n, h) => {
      const sal = T('p87') + h * 0.1, ent = T('p89') + h * 0.115;
      const naranja = parte(piezas, 2, n);
      // las naranjas salen por la trampilla y caen a la bolsa
      if (t >= sal) {
        const a = rampa(t, sal, sal + 0.22), b = rampa(t, sal + 0.22, sal + 0.62);
        if (b >= 1) naranja.visible = false;
        else {
          const sw = remolino(n, sal, 2);
          let p = b > 0 ? mezcla(BOCA_TAPA, bolsa, b) : mezcla(sw, BOCA_TAPA, suave(a, 0, 1));
          if (b > 0) p[1] += 0.18 * Math.sin(b * Math.PI);
          naranja.position.set(p[0], p[1], p[2]);
        }
      }
      // las azules entran de la bolsa y se quedan abajo
      if (t >= ent) {
        const a = rampa(t, ent, ent + 0.3), b = rampa(t, ent + 0.3, ent + 0.55);
        const fin = monton(h, t, 2);
        const p = b > 0 ? mezcla(BOCA_TAPA, fin, suave(b, 0, 1)) : mezcla(bolsa, BOCA_TAPA, suave(a, 0, 1));
        if (b === 0) p[1] += 0.16 * Math.sin(a * Math.PI);
        ponAzul(plato, 2, n, p);
      }
    });
  },
};

const plano11 = {
  plato: 'tienda', de: 'p93', transicion: 'fundido',
  camara: [{ a: ['complice', 'complice2'], plano: 'medio', lado: 22, focal: 35, foco: 'complice', empuje: 0.06 }],
  actores: {
    complice: {
      en: 'complice', mira: 'der', pose: 'ofrecer', expresion: 'neutro', objeto: 'billete', mano: 'der',
      acciones: [
        { t: 'p95', expresion: 'codicia' },
        { t: 'p97', pose: 'ofrecer', expresion: 'risa', bote: true },
      ],
    },
    complice2: {
      en: 'complice2', mira: 'izq', pose: 'ofrecer', expresion: 'neutro', objeto: 'billete', mano: 'izq',
      acciones: [
        { t: 'p95', expresion: 'pillo' },
        { t: 'p97', expresion: 'guino', bote: true },
      ],
    },
  },
  efectos: [
    { tipo: 'billetes', actor: 'complice', ancla: 'cabeza', t: 'p96', n: 9, semilla: 3 },
    { tipo: 'billetes', actor: 'complice2', ancla: 'cabeza', t: 'p96+0.15', n: 9, semilla: 7 },
    { tipo: 'brillos', actor: 'complice2', ancla: 'manoIzq', t: 'p97', dur: 0.8 },
  ],
  alFotograma(_, { piezas }) { esconde(piezas.tablero); },
};

const plano12 = {
  plato: 'tienda', de: 'p100',
  camara: [
    { pos: [1.0, 1.5, 1.9], mira: [0.7, 1.35, 0.25], focal: 35, foco: [0.75, 1.3, 0.25], empuje: 0.05 },
    { t: 'p102', pos: [0.5, 1.7, 6.0], mira: [0.5, 1.3, 1.0], focal: 30, mov: 'suave', dur: 0.7, empuje: 0.04 },
  ],
  actores: {
    complice: {
      en: [-0.5, 0, 1.5], mira: 'der', pose: 'ofrecer', expresion: 'codicia', objeto: 'billete', mano: 'der',
      acciones: [{ t: 'p104', expresion: 'risa', pose: 'celebrar', bote: true }],
    },
    complice2: {
      en: [1.5, 0, 1.5], mira: 'izq', pose: 'jarras', expresion: 'pillo',
      acciones: [{ t: 'p103', expresion: 'codicia', pose: 'ofrecer' }, { t: 'p105', expresion: 'risa', bote: true }],
    },
  },
  efectos: [
    { tipo: 'boletos', en: [0.75, 1.0, 0.35], t: 'p100', dur: 2.4, n: 12, semilla: 2, escala: 1.1 },
    { tipo: 'boletos', en: [0.2, 1.0, 0.5], t: 'p101', dur: 2.2, n: 9, semilla: 5 },
    { tipo: 'brillos', en: [0.45, 1.75, 0.3], t: 'p103', dur: 0.8 },
    { tipo: 'brillos', en: [1.1, 1.75, 0.3], t: 'p105', dur: 0.8 },
  ],
  alFotograma(_, { piezas, plato, t }) {
    esconde(piezas.tablero);
    // las torres de boletos crecen al decir «miles»
    const k = 1 + 0.35 * suave(t, 'p100', 'p105');
    for (const id of ['boletos2', 'boletos3']) if (piezas[id]) piezas[id].scale.set(1.4, 1.4 * k, 1.4);
  },
};

const plano13 = {
  plato: 'estudio', de: 'p106', transicion: 'destello',
  camara: [
    { pos: [0, 2.2, 3.9], mira: [0, 2.7, -3.0], focal: 40, empuje: 0.04 },
    { t: 'p109', pos: [0.3, 2.3, 3.5], mira: [0.4, 2.8, -3.0], focal: 40, dur: 0.25, empuje: 0.04 },
  ],
  actores: {
    presentador: {
      en: [-1.5, 0, -1.2], mira: 'der', pose: 'celebrar', expresion: 'sorpresa',
      acciones: [{ t: 'p107', expresion: 'contento' }, { t: 'p109', expresion: 'risa', salta: 0.3 }],
    },
  },
  efectos: [
    { tipo: 'brillos', en: [-1.2, 3.0, -2.9], t: 'p107', dur: 0.8, escala: 0.9 },
    { tipo: 'brillos', en: [0, 3.0, -2.9], t: 'p108', dur: 0.8, escala: 0.9 },
    { tipo: 'brillos', en: [1.2, 3.0, -2.9], t: 'p109', dur: 0.9, escala: 1.1 },
    { tipo: 'destello', en: [1.2, 3.0, -2.6], t: 'p109', escala: 0.8 },
  ],
  sacudidas: ['p107', 'p108', { t: 'p109', fuerza: 1.6 }],
  alFotograma(_, { t, plato, piezas }) {
    for (let d = 0; d < 3; d++) bomboPintado(plato, piezas, t, d);
    subeSeis(piezas, t, 0, 'p107');
    subeSeis(piezas, t, 1, 'p108');
    subeSeis(piezas, t, 2, 'p109');
  },
};

const plano14 = {
  plato: 'estudio', de: 'p110',
  camara: [
    { pos: [2.4, 1.3, 1.9], mira: [4.3, 1.7, -0.5], focal: 30, empuje: 0.05 },
    { t: 'p119', pos: [2.6, 1.4, 1.8], mira: [4.5, 1.8, -0.6], focal: 30, dur: 0.35, empuje: 0.05 },
  ],
  actores: {
    presentador: {
      en: [3.9, 0, -0.3], mira: 'der', pose: 'ofrecer', expresion: 'contento',
      acciones: [
        { t: 'p111', expresion: 'sorpresa' },
        { t: 'p114', expresion: 'contento', pose: 'senalar' },
        { t: 'p119', expresion: 'risa', pose: 'celebrar', salta: 0.25 },
      ],
    },
  },
  efectos: [
    { tipo: 'brillos', en: [5.0, 2.7, -1.0], t: 'p111', dur: 1.0, escala: 1.0 },
    { tipo: 'monedas', actor: 'presentador', ancla: 'manoDer', t: 'p119', n: 14 },
    { tipo: 'billetes', en: [4.8, 1.7, -0.2], t: 'p119', n: 10, semilla: 4, escala: 1.2 },
    { tipo: 'billetes', en: [4.8, 1.7, -1.8], t: 'p119+0.2', n: 10, semilla: 9, escala: 1.2 },
    { tipo: 'monedas', en: [4.6, 1.2, -1.0], t: 'p120', n: 16, semilla: 6 },
  ],
  alFotograma(_, { t, plato, piezas }) {
    for (let d = 0; d < 3; d++) bomboPintado(plato, piezas, t, d);
    for (let d = 0; d < 3; d++) subeSeis(piezas, t, d, 'p110');
  },
};

export default [plano9, plano10, plano11, plano12, plano13, plano14];
