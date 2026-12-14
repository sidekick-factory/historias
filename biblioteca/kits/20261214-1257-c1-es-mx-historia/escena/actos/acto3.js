// acto3 — planos 10–15 (26.9–44.9 s): la estampida, los guardias ven las luces y la tropa corre; el truco de la noche.
import { T, rampa, suave } from '../ayudas.js';

// ---- plano 10: el rebaño galopa por la ladera de izquierda a derecha ----
const X0 = [-14, -11.5, -9.5, -7, -5, -2.5, 0, 2.5];       // salidas del plató
const Z0 = [-2.0, -3.6, -2.4, -4.4, -2.8, -4.9, -3.2, -4.6];
function estampida(t) {
  return (piezas) => {
    const k = Math.max(0, t - T('p90'));
    for (let i = 0; i < 8; i++) {
      const b = piezas['b' + (i + 1)];
      if (!b) continue;
      const lento = 0.9 + (i % 3) * 0.08;
      b.position.set(X0[i] - 7 + 8.2 * lento * k, 0.12 * Math.abs(Math.sin((k + i * 0.3) * 7.5)), Z0[i] * 0.8 - 0.6);
    }
  };
}

// ---- plano 15: hileras de llamas subiendo despacio por la ladera ----
function hileras(t) {
  return (piezas) => {
    const k = t - T('p135');
    for (let i = 0; i < 8; i++) {
      const b = piezas['b' + (i + 1)];
      if (!b) continue;
      const fila = i % 2;                 // dos hileras
      const j = Math.floor(i / 2);
      b.position.set(-12 + j * 4.2 + fila * 1.2 + 0.9 * k, 0.04 * Math.abs(Math.sin(k * 3 + i)), -3.6 - fila * 2.6 - j * 0.2);
    }
  };
}

export default [
  // 10 · los bueyes, aterrados, echaron a correr hacia el monte
  { plato: 'ladera', de: 'p90', transicion: 'corte',
    camara: [
      { a: [-1, 1, -3.5], alto: 9, apunta: 0.5, altura: 4, focal: 30, desplaza: [0, 0.12], empuje: 0.03 },
      { t: 'p93', a: [3, 1, -3.5], alto: 9, apunta: 0.5, altura: 4, focal: 30, desplaza: [0, 0.12], dur: 0.5, empuje: 0.03 },
    ],
    actores: {
      asistente1: { en: [-2.8, 0, -0.9], mira: 'der', pose: 'alto', expresion: 'sorpresa',
        acciones: [{ t: 'p92', cae: true, expresion: 'miedo', pose: 'taparse' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [-4, 0, -2.5], t: 'p90+0.2', dur: 1.2, n: 8 },
      { tipo: 'polvo', en: [-1, 0, -3.5], t: 'p91+0.2', dur: 1.2, n: 8 },
      { tipo: 'polvo', en: [2, 0, -3], t: 'p93', dur: 1.2, n: 8 },
      { tipo: 'polvo', en: [4.5, 0, -3.5], t: 'p95', dur: 1.2, n: 8 },
      { tipo: 'velocidad', en: [1, 1, -3], t: 'p92', hasta: 'p96', dir: 1 },
      { tipo: 'polvo', en: [-2.6, 0, -0.7], t: 'p92+0.1', dur: 1, n: 5 },
    ],
    alFotograma(_, { t, piezas }) { estampida(t)(piezas); },
  },

  // 11 · los guardias vieron muchísimas luces moviéndose en la oscuridad
  { plato: 'paso', de: 'p99', transicion: 'corte', multitudes: ['guardia'],
    camara: [
      { pos: [6, 1.0, 7.4], mira: [-11, 3.5, -17], focal: 30, empuje: 0.02 },
      { t: 'p104', a: 'centinela', plano: 'primer', lado: 0, focal: 50, mov: 'corte', empuje: 0.06 },
    ],
    actores: {
      centinela: { en: 'centinela', mira: 'izq', pose: 'senalar', espaldas: true, expresion: 'sorpresa',
        acciones: [{ t: 'p104', espaldas: false, expresion: 'miedo', pose: 'encoger' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'centinela', t: 'p103' }],
  },

  // 12 · «¡Es Aníbal! ¡Se escapa por la montaña!»
  { plato: 'paso', de: 'p108', transicion: 'corte', multitudes: ['guardia'],
    camara: [{ a: 'centinela', plano: 'primer', lado: -15, altura: 3, focal: 45, desplaza: [0, -0.09], empuje: 0.06 }],
    sacudidas: [{ t: 'p110', fuerza: 1.4 }],
    actores: {
      centinela: { en: [1.2, 0, 2], mira: 'izq', pose: 'senalar', expresion: 'grito', habla: true,
        acciones: [{ t: 'p110', pose: 'arriba' }, { t: 'p112', pose: 'senalar' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'centinela', t: 'p109' }],
  },

  // 13 · y los cuatro mil soldados abandonaron la salida y corrieron hacia las luces
  { plato: 'paso', de: 'p115', transicion: 'corte', multitudes: ['guardia_corre'],
    camara: [{ pos: [0.3, 1.9, 6.8], mira: [0.3, 1.7, -6], focal: 26, empuje: 0.05 }],
    actores: {
      centinela: { en: [-1.6, 0, -3.4], mira: 'izq', pose: 'senalar', expresion: 'grito',
        acciones: [{ t: 'p120', anda: [18, 0, -3.4], vel: 6.5, mira: 'der', pose: 'abajo' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [1, 0, -6], t: 'p119', dur: 1.5, n: 10 },
      { tipo: 'polvo', en: [4, 0, -6], t: 'p121', dur: 1.5, n: 10 },
      { tipo: 'polvo', en: [-1, 0, -6], t: 'p123', dur: 1.5, n: 8 },
    ],
  },

  // 14 · Espera, ¿cómo se creyeron algo tan tonto?
  { plato: 'ladera', de: 'p128', transicion: 'corte',
    camara: [
      { pos: [0.4, 1.3, 8.2], mira: [-0.3, 1.5, 2.5], focal: 28, empuje: 0.03 },
      { t: 'p131', a: [-0.2, 1.3, 2.8], alto: 5.4, apunta: 0.5, focal: 40, mov: 'corte', empuje: 0.03 },
    ],
    actores: {
      centinela: { en: [-1.3, 0, 3], mira: 'izq', pose: 'abajo', expresion: 'sorpresa', cara: [0.8, 0],
        acciones: [{ t: 'p130', mira: 'der', expresion: 'sorpresa' }, { t: 'p133', expresion: 'sospecha' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'centinela', t: 'p131' }],
    alFotograma(_, { t, piezas }) {
      const b = piezas.b1;
      if (!b) return;
      const k = t - T('p128');
      b.position.set(-6.5 + 5.6 * k, 0.05 * Math.abs(Math.sin(k * 6)), 1.2);
      for (let i = 2; i <= 8; i++) { const o = piezas['b' + i]; if (o) o.position.set(60, 0, -20); }
    },
  },

  // 15 · de noche no se ven los cuerpos, solo luces; ellos esperaban un ejército
  { plato: 'ladera', de: 'p135', transicion: 'corte',
    luz: { base: 'noche', sol: { fuerza: 0.08 }, ambiente: { cielo: [0.07, 0.07, 0.14], suelo: [0.03, 0.04, 0.07] }, niebla: { cerca: 6, lejos: 40 } },
    grado: { exposicion: 0.8, contraste: 1.3 },
    camara: [
      { pos: [0.5, 0.9, 7.5], mira: [0, 1.4, -10], focal: 30, empuje: 0.02 },
      { t: 'p141', pos: [-1.5, 1.1, 7.5], mira: [1.5, 1.5, -10], focal: 30, mov: 'suave', dur: 1.8, empuje: 0.015 },
      { t: 'p146', pos: [-0.9, 1.2, 6.4], mira: [-2.2, 1.25, 3], focal: 40, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      centinela: { en: 'centinela', mira: 'der', pose: 'pensar', expresion: 'pensativo', cara: [0.8, 0.1], visible: false,
        acciones: [{ t: 'p146', visible: true, expresion: 'sorpresa', pose: 'abajo' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.4, -4], t: 'p141', dur: 2, n: 14 },
      { tipo: 'brillos', en: [-3.8, 2.6, -4], t: 'p146', dur: 1.8, n: 12 },
    ],
    alFotograma(_, { t, piezas }) { hileras(t)(piezas); },
  },
];
