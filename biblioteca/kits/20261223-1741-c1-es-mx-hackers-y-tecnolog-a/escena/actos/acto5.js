// acto5 (el remate): planos 20-24, p167-p204 (49,29 s -> 60,39 s)
//   20 calle/noche: la fila de virus tocando el timbre; todas las puertas se abren
//   21 calle noche->amanecer: estampida
//   22 cuarto/amanecer: el colega deja de reirse
//   23 calle/amanecer: el jefe escondido mira a los expertos
//   24 calle/amanecer: apagados por diez dolares (interruptor OFF + billete)
import reparto from '../reparto.js';
import '../piezas/acto5-interruptor.js';
import { suave, T } from '../ayudas.js';

// ---- figurantes extra del acto (el reparto solo trae un `ladron` y un `experto`; aqui se añaden SIN tocar reparto.js) ----
const capas = ['#5a2a8a', '#4a2a7a', '#3e2a74', '#62307e', '#4a2a7a', '#56308e'];
for (let i = 1; i <= 6; i++) {
  reparto['acto5_l' + i] = { ...reparto.ladron, ropa: { ...reparto.ladron.ropa, color: capas[i - 1] }, altura: 1.6 + (i % 3) * 0.05 };
}
reparto.acto5_experto2 = { ...reparto.experto, pelo: 'corto', colorPelo: '#3a2a1a', gafas: 'cuadradas', ropa: { ...reparto.experto.ropa, cuello: '#d6573a' } };

// ---- la fila de 8 fachadas del plato calle: x de -6 a 6; puerta en x-0.2, timbre en x+0.2 ----
const X = (i) => -6 + (i * 12) / 7;
const FILA = ['ladron', 'acto5_l1', 'jefe', 'acto5_l2', 'acto5_l3', 'acto5_l4', 'acto5_l5', 'acto5_l6'];   // casa i+1
const JOVEN_I = 4;                                                                                           // el joven abre la casa5
const XL = (i) => X(i) + 0.62;                                                                               // donde espera cada ladron (junto al timbre)
const ZL = -1.55;

// puertas, timbres y haz de luz de la fila (todo funcion pura de t)
function puertas(piezas, t, { pulsa = null, abre = null, abiertas = false }) {
  for (let i = 0; i < 8; i++) {
    const c = piezas['casa' + (i + 1)];
    if (!c) continue;
    const pa = c.userData.partes;
    if (pulsa) { const k = t - T(pulsa) - i * 0.03; if (k > 0 && k < 0.3) pa.pulsador.position.z -= 0.02; }
    const k = abiertas ? 1 : abre ? suave(t, abre, abre + '+0.22') : 0;
    pa.hoja.rotation.y = (-72 * Math.PI / 180) * k;
    pa.haz.visible = k > 0.02;
  }
}

// ======================================================================================================================
// PLANO 20 · p167-p181 · la fila de virus toca el timbre y todas las puertas se abren
// ======================================================================================================================
const actores20 = {};
FILA.forEach((n, i) => {
  actores20[n] = {
    en: [XL(i), 0, ZL + (i % 2) * 0.12], mira: 'izq', expresion: 'pillo', pose: 'abajo',
    acciones: [
      { t: 'p176+' + (0.04 * (i % 4)).toFixed(2), pose: 'senalar', expresion: 'contento' },
      { t: 'p181+' + (0.03 * (i % 3)).toFixed(2), pose: 'abajo', expresion: i % 2 ? 'sorpresa' : 'miedo', salta: 0.12, dur: 0.3 },
    ],
  };
});
actores20.joven = {
  en: [X(JOVEN_I) - 0.2, 0, -2.33], visible: false, mira: 'der', expresion: 'contento',
  acciones: [{ t: 'p181+0.12', visible: true, pose: 'saludar', expresion: 'contento' }],
};

const plano20 = {
  plato: 'calle', de: 'p174', luz: 'noche', transicion: 'corte',
  camara: [
    { a: [0.9, 0, -1.7], alto: 4.4, focal: 32, lado: -10, altura: 2, apunta: 0.3, empuje: 0.03 },
    { t: 'p181', a: [0.9, 0, -1.8], alto: 7.5, focal: 28, lado: -8, altura: 5, apunta: 0.3, dur: 0.4, empuje: 0.02 },
  ],
  actores: actores20,
  efectos: [
    // el ding-dong: notas junto a los timbres
    ...[1, 3, 4, 6].map((i) => ({ tipo: 'notas', en: [X(i) + 0.2, 1.7, -2.3], t: 'p176+' + (0.03 * i).toFixed(2), dur: 0.9 })),
    { tipo: 'sudor', sobre: 'jefe', t: 'p181+0.1', hasta: 'p182' },
    { tipo: 'destello', en: [X(JOVEN_I) - 0.2, 1.3, -2.2], t: 'p181', escala: 2.4 },
    { tipo: 'destello', en: [X(1) - 0.2, 1.3, -2.2], t: 'p181', escala: 1.8 },
    { tipo: 'destello', en: [X(6) - 0.2, 1.3, -2.2], t: 'p181', escala: 1.8 },
  ],
  alFotograma(_, { t, piezas }) {
    if (piezas.casa) piezas.casa.visible = false;
    puertas(piezas, t, { pulsa: 'p176', abre: 'p181' });
  },
};

// ======================================================================================================================
// PLANO 20a · p167-p173 · «En cuanto el joven compró la dirección»: el joven pulsa COMPRAR → ¡COMPRADO! (cuarto)
// ======================================================================================================================
const plano20a = {
  plato: 'cuarto', de: 'p167', luz: 'atardecer', transicion: 'corte',
  camara: [
    { pos: [-0.1, 1.35, 1.5], mira: [-0.25, 1.1, -1.0], focal: 32, empuje: 0.05 },
    { t: 'p171', pos: [-0.3, 1.1, 0.25], mira: 'pc', focal: 40, dur: 0.3, empuje: 0.05 },
  ],
  actores: {
    joven: {
      en: 'joven', mira: 'izq', pose: 'teclear', expresion: 'nervioso',
      acciones: [{ t: 'p171', expresion: 'pillo', pose: 'celebrar', bote: true }],
    },
  },
  efectos: [
    { tipo: 'brillos', en: 'pc', t: 'p171', dur: 1.2 },
    { tipo: 'monedas', actor: 'joven', ancla: 'manoDer', t: 'p171', n: 8 },
  ],
  alFotograma(_, { t, piezas }) { piezas.portatil.userData.fase(t >= T('p171') ? 3 : 0); },
};

// ======================================================================================================================
// PLANO 21 · p182-p185 · estampida (la luz pasa de noche a amanecer)
// ======================================================================================================================
const actores21 = {};
FILA.forEach((n, i) => {
  actores21[n] = {
    en: [XL(i), 0, ZL], mira: 'izq', expresion: 'miedo',
    acciones: [
      { t: 'p182+' + (0.04 * (i % 4)).toFixed(2), anda: [XL(i) + 11 + (i % 3) * 1.5, 0, 0.1 + (i % 4) * 0.35], dur: 1.3 + (i % 3) * 0.1, expresion: 'grito' },
    ],
  };
});
actores21.joven = {
  en: [X(JOVEN_I) - 0.2, 0, -2.33], mira: 'der', pose: 'saludar', expresion: 'contento',
  acciones: [{ t: 'p183', expresion: 'risa' }],
};

const plano21 = {
  plato: 'calle', de: 'p182', luz: { de: 'noche', a: 'amanecer', desde: 'p182', hasta: 'p185f' },
  camara: [
    { pos: [0.5, 3.0, 3.8], mira: [1.0, 0.9, -1.5], focal: 18 },
    { t: 'p183', pos: [1.8, 2.4, 5.0], mira: [8.0, 1.0, 0.3], focal: 26, balanceo: -5, mov: 'rafaga', dur: 0.55 },
  ],
  actores: actores21,
  efectos: [
    ...[0, 2, 3, 5, 7].map((i) => ({ tipo: 'polvo', en: [XL(i), 0.1, ZL + 0.2], t: 'p182+' + (0.04 * (i % 4)).toFixed(2), dur: 1.0 })),
    ...[1, 4, 6].map((i) => ({ tipo: 'velocidad', sobre: FILA[i], t: 'p182+0.15', hasta: 'p185f', dir: -1 })),
    { tipo: 'exclamacion', sobre: 'acto5_l2', t: 'p182+0.1', dur: 0.6 },
  ],
  alFotograma(_, { t, piezas }) {
    if (piezas.casa) piezas.casa.visible = false;
    puertas(piezas, t, { abiertas: true });
  },
};

// ======================================================================================================================
// PLANO 22 · p186-p191 · el colega deja de reirse (cuarto, amanecer)
// ======================================================================================================================
const plano22 = {
  plato: 'cuarto', de: 'p186', luz: 'amanecer', transicion: 'fundido',
  camara: [
    { a: 'colega', plano: 'primer', lado: 8, empuje: 0.05 },
    { t: 'p189', a: ['joven', 'colega'], alto: 4.4, apunta: 0.56, focal: 40, lado: -6, desplaza: [0.07, 0.02], dur: 0.35, empuje: 0.04 },
  ],
  actores: {
    colega: {
      en: 'colega', mira: 'izq', pose: 'abajo', expresion: 'risa',
      acciones: [
        { t: 'p187', expresion: 'sorpresa' },
        { t: 'p189', expresion: 'triste', tiembla: true, dur: 0.4 },
        { t: 'p190+0.1', expresion: 'asco' },
      ],
    },
    joven: {
      en: 'joven', mira: 'der', pose: 'abajo', expresion: 'neutro',
      acciones: [
        { t: 'p187+0.1', pose: 'pensar', expresion: 'pillo', miraA: 'colega' },
        { t: 'p189+0.1', bote: true },
      ],
    },
  },
  efectos: [
    { tipo: 'sudor', sobre: 'colega', t: 'p187+0.05', hasta: 'p191f' },
    { tipo: 'estrellas', sobre: 'colega', t: 'p189+0.1', dur: 1.0 },
    { tipo: 'brillos', junto: 'joven', t: 'p189+0.25', dur: 0.8, dir: -1 },
  ],
  alFotograma(_, { piezas }) {
    if (piezas.portatil && piezas.portatil.userData.fase) piezas.portatil.userData.fase(3);
  },
};

// ======================================================================================================================
// PLANO 23 · p192-p198 · el jefe escondido tras la fachada mira a los expertos
// ======================================================================================================================
const plano23 = {
  plato: 'calle', de: 'p192', luz: 'amanecer',
  camara: [
    { a: [0.1, 0, -0.5], alto: 9, focal: 35, lado: 8, altura: 10, apunta: 0.42, empuje: 0.04 },
    { t: 'p196', a: [0.9, 0, -0.8], alto: 4.8, focal: 35, lado: 6, altura: 8, apunta: 0.52, dur: 0.5, mov: 'suave', empuje: 0.03 },
  ],
  actores: {
    jefe: {
      en: [1.72, 0, -1.55], mira: 'izq', expresion: 'nervioso', pose: 'abajo',
      acciones: [
        { t: 'p194', cara: [0.9, 0], tiembla: true, dur: 0.4 },
        { t: 'p196', expresion: 'miedo', agacha: true },
        { t: 'p197+0.2', agacha: false, expresion: 'nervioso' },
      ],
    },
    experto: {
      en: [-2.5, 0, 1.2], mira: 'der', objeto: 'lupa', mano: 'der', expresion: 'serio', pose: 'sostener',
      acciones: [{ t: 'p192', anda: [0.5, 0, 1.2], dur: 2.0 }],
    },
    acto5_experto2: {
      en: [-3.3, 0, 1.9], mira: 'der', objeto: 'lupa', mano: 'der', expresion: 'serio', pose: 'sostener',
      acciones: [{ t: 'p192+0.15', anda: [-0.8, 0, 1.9], dur: 2.0 }],
    },
  },
  efectos: [
    { tipo: 'sudor', sobre: 'jefe', t: 'p193', hasta: 'p198f' },
    { tipo: 'interrogacion', sobre: 'experto', t: 'p197', dur: 0.9 },
  ],
  alFotograma() {},
};

// ======================================================================================================================
// PLANO 24 · p199-p204 · apagados por diez dolares (última imagen)
// ======================================================================================================================
const SW = [1.5, 0, -0.9];
const plano24 = {
  plato: 'calle', de: 'p199', luz: 'amanecer',
  camara: [
    { a: [0.45, 0, -0.4], alto: 7.6, focal: 35, lado: 0, altura: 8, apunta: 0.3, empuje: 0.03 },
    { t: 'p203', a: [0.9, 0, -0.5], alto: 6.4, focal: 35, lado: -4, altura: 6, apunta: 0.36, dur: 0.4, empuje: 0.03 },
  ],
  actores: {
    jefe: {
      en: [0.15, 0, -0.35], mira: 'der', expresion: 'orgulloso', pose: 'jarras',
      acciones: [
        { t: 'p201', expresion: 'dormido', pose: 'abajo', inclinacion: 8 },
      ],
    },
    ladron: {
      en: [-1.3, 0, -0.1], mira: 'der', expresion: 'pillo',
      acciones: [{ t: 'p201', expresion: 'dormido', cae: true }],
    },
    acto5_l1: {
      en: [-0.45, 0, 0.45], mira: 'izq', expresion: 'pillo',
      acciones: [{ t: 'p201+0.05', expresion: 'dormido', inclinacion: 14 }],
    },
    acto5_l2: {
      en: [-0.8, 0, -0.9], mira: 'der', expresion: 'pillo',
      acciones: [{ t: 'p201+0.1', expresion: 'dormido', inclinacion: -12 }],
    },
    joven: {
      en: [1.9, 0, 0.25], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
      acciones: [{ t: 'p203', pose: 'senalar', expresion: 'pillo', bote: true }],
    },
  },
  efectos: [
    ...['jefe', 'ladron', 'acto5_l1', 'acto5_l2'].map((n, i) => ({ tipo: 'zetas', sobre: n, t: 'p201+' + (0.1 * i).toFixed(2), dur: 3 })),
    { tipo: 'chispas', en: [SW[0], 1.3, SW[2] + 0.4], t: 'p201', dur: 0.5 },
    { tipo: 'billetes', en: [SW[0] - 0.6, 1.6, SW[2] + 0.5], t: 'p203', dur: 1.6 },
  ],
  alFotograma(_, { t, plato, piezas }) {
    let sw = piezas.acto5_interruptor;
    if (!sw) {
      sw = plato.pon(['acto5_interruptor', { en: SW, id: 'acto5_interruptor' }]);
      plato.reposo(sw, { visible: false });
    }
    let bi = piezas.acto5_billete;
    if (!bi) {
      bi = plato.pon(['billete', { ancho: 1.3, valor: '10', color: '#7ccf7a', en: [0.85, 0, -0.35], gira: -8, id: 'acto5_billete' }]);
      plato.reposo(bi, { visible: false });
    }
    sw.visible = true; bi.visible = t >= T('p202+0.1');
    bi.scale.setScalar(t >= T('p202+0.1') ? 0.6 + 0.4 * suave(t, 'p202+0.1', 'p203+0.25') : 1);
    // la palanca baja en «apagados» (p201): de ON (arriba) a OFF (abajo)
    sw.userData.partes.palanca.rotation.z = Math.PI * (1 - suave(t, 'p201', 'p201+0.25'));
  },
};

export default [plano20a, plano20, plano21, plano22, plano23, plano24];
