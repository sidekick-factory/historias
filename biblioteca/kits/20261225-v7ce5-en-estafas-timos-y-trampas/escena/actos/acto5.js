// acto5 (el remate): planos 21-24. Juzgado (1928) → Sing Sing → el puente al amanecer, con la caseta vacía.
import { rampa, suave, pulso, T } from '../ayudas.js';
import '../piezas/acto5-telarana.js';

// La telaraña de la caseta (la del plató es un cuadrado opaco): dos esquinas de la ventanilla, creadas la primera vez
// que un plano las pide y ocultas en reposo para el resto de planos del plató.
function telaranas(plato) {
  for (const [id, x, espejo] of [['telaA5i', 2.5, false], ['telaA5d', 3.5, true]]) {
    let g = plato.piezas[id];
    if (!g) {
      g = plato.pon(['acto5_telarana', { en: [x, 1.92, 8.84], id, tam: 0.95 }]);
      if (espejo) g.scale.x = -1;
      plato.reposo(g, { visible: false });
    }
    g.visible = true;
  }
}

// luz del amanecer con más color (el preajuste solo es el más pálido del plató)
const AMANECER = { base: 'amanecer', grado: { saturacion: 1.32, contraste: 1.08, vineta: 0.22 } };

export default [
  // ───────── 21 · p181–p187 · «En mil novecientos veintiocho, un juez lo condenó» ─────────
  {
    plato: 'juzgado', de: 'p189', transicion: 'fundido',
    camara: [
      // la sala entera: el acusado de cara entre sus dos guardias y, al fondo, el juez bajo el calendario 1928
      { a: ['parker', 'guardia1', 'guardia2'], plano: 'americano', focal: 28, altura: 3, empuje: 0.05 },
      // al decir «un juez»: corte al medio del juez (calendario y bandera detrás); el mazo cae en «lo»
      { t: 'p192', mov: 'corte', a: 'juez', plano: 'medio', focal: 32, apunta: 0.8, desplaza: [-0.1, -0.02], empuje: 0.06 },
    ],
    sacudidas: [{ t: 'p194', fuerza: 1.8 }],
    actores: {
      juez: { en: 'juez', pose: 'sostener', expresion: 'serio', habla: ['p189', 'p195'],
        acciones: [{ t: 'p193', expresion: 'enfado' }] },
      parker: { en: 'parker', pose: 'abajo', expresion: 'miedo', miraA: 'juez',
        acciones: [{ t: 'p191', expresion: 'miedo', tiembla: true, dur: 0.8 }, { t: 'p194', pose: 'taparse', expresion: 'grito', tiembla: true, dur: 0.6 }] },
      guardia1: { en: [-0.95, 0, 1.15], mira: 'der', pose: 'jarras', expresion: 'serio' },
      guardia2: { en: [0.95, 0, 1.15], mira: 'izq', pose: 'jarras', expresion: 'serio' },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'parker', t: 'p189', hasta: 'p195' },
      { tipo: 'estrellas', en: [-0.55, 1.95, -2.1], t: 'p194', dur: 0.9, escala: 0.9 },
      { tipo: 'exclamacion', sobre: 'parker', t: 'p194+0.05' },
    ],
    alFotograma(_, { t, piezas }) {
      const m = piezas.mazo.userData.partes.mazo;
      const sube = suave(t, 'p190', 'p193f');
      if (t < T('p194')) m.rotation.z = -0.4 - 0.55 * sube;
      else m.rotation.z = -0.95 * (1 - rampa(t, 'p194', 'p194+0.07')) - 0.22 * pulso(t, 'p194+0.09', 'p194+0.32');
    },
  },

  // ───────── 22 · p188–p194 · «a cadena perpetua en Sing Sing» ─────────
  {
    plato: 'juzgado', de: 'p195',
    camara: [
      { a: ['parker', 'guardia1', 'guardia2'], plano: 'entero', focal: 30, altura: 3, empuje: 0.04 },
      // ráfaga hasta la reja: el cartel SING SING arriba, la hoja que se abre y Parker entrando
      { t: 'p197', pos: [3.4, 1.6, 2.8], mira: [3.4, 1.9, -1.8], focal: 30, mov: 'rafaga', dur: 0.45, empuje: 0.04 },
    ],
    actores: {
      parker: { en: [1.2, 0, 0.5], pose: 'taparse', expresion: 'llorando', mira: 'der',
        acciones: [{ t: 'p195+0.1', anda: [3.4, 0, -1.2], dur: 1.55 }, { t: 'p198', tiembla: true, dur: 0.8 }] },
      guardia1: { en: [0.35, 0, 0.9], mira: 'der', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p195+0.1', anda: [2.55, 0, -0.5], dur: 1.55 }] },
      guardia2: { en: [2.1, 0, 0.95], mira: 'der', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p195+0.1', anda: [4.15, 0, -0.55], dur: 1.55 }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'parker', t: 'p195', hasta: 'p200f' },
      { tipo: 'polvo', en: [3.4, 0, -1.0], t: 'p197+0.1', escala: 0.8 },
    ],
    alFotograma(_, { t, piezas }) {
      // la hoja de barrotes se abre hacia la sala al llegar Parker
      piezas.reja.userData.partes.hoja.rotation.y = -1.25 * suave(t, 'p196', 'p198');
    },
  },

  // ───────── 23 · p195–p203 · «Ninguno de esos compradores cobró ni un solo peaje» ─────────
  {
    plato: 'puente', de: 'p201', luz: AMANECER, transicion: 'fundido',
    camara: [
      { pos: [-3.4, 1.5, 17.0], mira: [1.0, 1.0, 9.0], focal: 28, empuje: 0.06 },
    ],
    actores: {
      mateo: { en: [1.25, 0, 9.5], mira: 'der', agachado: true, pose: 'abajo', expresion: 'triste',
        acciones: [{ t: 'p205', expresion: 'llorando' }, { t: 'p209', expresion: 'triste' }] },
      nuevo1: { en: [-2.3, 0, 5.6], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p201', anda: [-1.6, 0, 11.0], dur: 2.7 }] },
      nuevo2: { en: [-0.9, 0, 5.0], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p201+0.2', anda: [-0.3, 0, 10.8], dur: 2.5 }] },
      extra1: { en: [0.2, 0, 4.2], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p201', anda: [-1.1, 0, 10.4], dur: 2.7 }] },
      extra2: { en: [-3.4, 0, 6.8], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p201+0.4', anda: [-2.6, 0, 11.6], dur: 2.3 }] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'mateo', t: 'p202', hasta: 'p209f' },
      { tipo: 'polvo', en: [-0.6, 0, 10.6], t: 'p204', escala: 0.9 },
      { tipo: 'polvo', en: [-1.2, 0, 11.6], t: 'p206+0.1', escala: 0.9 },
    ],
    alFotograma(_, { plato }) { telaranas(plato); },
  },

  // ───────── 24 · p204–p215 · «Compraron el Puente de Brooklyn, y se llevaron solo un papel falso» ─────────
  {
    plato: 'puente', de: 'p211', luz: AMANECER,
    camara: [
      { a: ['mateo', 'lucia'], plano: 'medio', focal: 40, apunta: 0.8, empuje: 0.05 },
      // se abre despacio hasta el puente entero
      { t: 'p224', dur: 0.9, mov: 'suave', a: ['mateo', 'lucia'], plano: 'entero', lado: 0, apunta: 0.55, focal: 28, empuje: 0.01 },
    ],
    actores: {
      mateo: { en: [-1.0, 0, 10.5], mira: 'der', objeto: 'pergamino', mano: 'der', pose: 'sostener', expresion: 'triste',
        acciones: [{ t: 'p221', expresion: 'nervioso' }, { t: 'p226', expresion: 'risa' }] },
      lucia: { en: [-2.1, 0, 10.8], mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [{ t: 'p221', expresion: 'nervioso' }, { t: 'p226', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'mateo', t: 'p221', hasta: 'p227f' },
      { tipo: 'brillos', actor: 'lucia', ancla: 'coronilla', t: 'p227', escala: 0.9, dur: 0.5 },
    ],
    alFotograma(_, { plato }) { telaranas(plato); },
  },
];
