// acto5 — el remate (planos 20 a 24, p180 a p220): Intel cambia todos los chips, la factura, el profesor tenía razón,
// los veintisiete mil años duran un mes y las cinco casillas en blanco.
import { T, rampa, suave } from '../ayudas.js';
import { lleva, anclaDe } from '../ayudas.js';

export default [
  // ───────────────────────────── 20 · «Finally, Intel offered to replace every chip» ─────────────────────────────
  {
    plato: 'intel', de: 'p182', luz: { base: 'amanecer', grado: { exposicion: 1.06, saturacion: 1.3, contraste: 1.08, resplandor: 0.7 } }, transicion: 'fundido',
    multitudes: [],
    camara: [{ a: [1.2, 1.05, -1.6], alto: 4.4, apunta: 0, lado: 8, focal: 35, empuje: 0.03 }],
    actores: {
      jefe: {
        en: [0.5, 0, -1.6], mira: 'der', pose: 'ofrecer', expresion: 'triste',
        acciones: [
          { t: 'p184', expresion: 'triste', bote: true },
          { t: 'p187', cara: [0.8, -0.1] },
        ],
      },
      usuario: {
        en: [2.05, 0, -1.5], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p186', pose: 'ofrecer', expresion: 'contento' },
          { t: 'p188', salta: 0.12 },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'cajas', desplaza: [0, 1.2, 0.5], t: 'p187', dur: 1.4 },
      { tipo: 'sudor', sobre: 'jefe', t: 'p184', hasta: 'p186' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      // el jefe tiende un chip de la pila a su cliente
      const k = suave(t, 'p184', 'p186');
      const mano = anclaDe('jefe', 'manoDer');
      lleva(piezas.chip_pila, [mano[0], mano[1] - 0.12, mano[2]], { camara, acerca: 0.06, escala: 1.5 + 0.15 * k });
    },
  },

  // ───────────── 21 · «and the bill came to four hundred seventy-five million dollars» ─────────────
  {
    plato: 'intel', de: 'p192', luz: 'interior_frio',
    multitudes: [],
    camara: [
      { a: 'calculadora', alto: 1.5, lado: 14, focal: 35, empuje: 0.06, desplaza: [0, 0.12] },
      { t: 'p195', a: [0.1, 1.0, -1.2], alto: 3.4, lado: 0, focal: 35, empuje: 0.05, desplaza: [0, 0.1] },
    ],
    sacudidas: [{ t: 'p192', fuerza: 0.8 }, { t: 'p197', fuerza: 1.4 }],
    actores: {
      jefe: {
        en: 'jefe', mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p195', pose: 'taparse', expresion: 'miedo', tiembla: true, dur: 2.2 },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'calculadora', desplaza: [0, 0.6, 0.3], t: 'p192', dur: 1.2 },
      { tipo: 'billetes', sobre: 'jefe', t: 'p194+0.2', n: 14, semilla: 3, dur: 2.4 },
      { tipo: 'billetes', sobre: 'jefe', t: 'p197', n: 14, semilla: 8, dur: 2.0 },
      { tipo: 'sudor', sobre: 'jefe', t: 'p195', hasta: 'p199' },
    ],
    alFotograma(_, { t, piezas }) {
      // el montón de fajos de la mesa crece con la factura
      const k = rampa(t, 'p195', 'p199');
      piezas.fajos.scale.setScalar(1 + 0.9 * k);
    },
  },

  // ─────────────────────── 22 · «The professor was right, Intel was wrong» ───────────────────────
  {
    plato: 'oficina', de: 'p201', luz: { base: 'amanecer', grado: { exposicion: 1.06, saturacion: 1.3, contraste: 1.08, resplandor: 0.7 } }, transicion: 'fundido',
    camara: [{ a: [0.5, 1.05, -2.3], alto: 5.0, apunta: 0, lado: -6, focal: 35, empuje: 0.04 }],
    actores: {
      profesor: {
        en: 'prof', mira: 'izq', pose: 'celebrar', expresion: 'contento',
        acciones: [
          { t: 'p204', expresion: 'risa', salta: 0.3 },
          { t: 'p207', salta: 0.25, bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'profesor', t: 'p204', dur: 1.6 },
      { tipo: 'estrellas', sobre: 'profesor', t: 'p205', dur: 1.2, color: '#ffe36b' },
    ],
    alFotograma(_, { piezas }) {
      // el ordenador nuevo, por fin, da la respuesta buena
      const p = piezas.pc_nuevo.userData.partes;
      p.pant_a.visible = false;
      p.pant_b.visible = true;
    },
  },

  // ─────────── 23 · «and twenty-seven thousand years lasted about a month» ───────────
  {
    plato: 'intel', de: 'p208', luz: { base: 'amanecer', grado: { exposicion: 1.06, saturacion: 1.3, contraste: 1.08, resplandor: 0.7 } },
    multitudes: [],
    camara: [{ a: [-0.05, 0.9, -1.8], alto: 6.4, apunta: 0, lado: -6, focal: 35, empuje: 0.04 }],
    sacudidas: ['p208', { t: 'p210', fuerza: 1.6 }, { t: 'p212', fuerza: 1.2 }],
    actores: {
      jefe: {
        en: [-1.05, 0, -0.3], mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [
          { t: 'p210', expresion: 'miedo', tiembla: true, dur: 1.4 },
          { t: 'p212', expresion: 'triste', cae: true },
        ],
      },
    },
    efectos: [
      { tipo: 'polvo', en: [0, 1.5, -3.2], t: 'p210', escala: 1.6 },
      { tipo: 'chispas', en: [0, 1.5, -3.2], t: 'p210', dur: 0.8 },
      { tipo: 'exclamacion', sobre: 'jefe', t: 'p209' },
      { tipo: 'polvo', en: [-0.7, 0, -0.2], t: 'p212+0.3' },
    ],
    alFotograma(_, { t, piezas }) {
      // «27,000 YEARS» se viene abajo: se tuerce y se hunde en la pared
      if (piezas.cartel_cola) piezas.cartel_cola.visible = false;   // el cartel de la cola no asoma por la izquierda
      const m = piezas.monitor;
      const k = suave(t, 'p210', 'p210+0.3');
      const temblor = Math.sin((t - T('p210')) * 60) * 0.02 * (1 - rampa(t, 'p210', 'p211')) * (t >= T('p210') ? 1 : 0);
      m.rotation.z += -0.2 * k + temblor;
      m.position.y -= 0.18 * k;
    },
  },

  // ──────── 24 · «Five blank squares, and so much for nobody noticing.» ────────
  // Los tres ante la pizarra, un poco por delante y por debajo de los huecos; cámara alta, para ver la tabla por encima de sus cabezas.
  {
    plato: 'aula', de: 'p217', luz: { base: 'amanecer', grado: { exposicion: 1.06, saturacion: 1.3, contraste: 1.08, resplandor: 0.7 } },
    camara: [
      { a: [0.6, 1.5, -1.6], alto: 6.4, apunta: 0, lado: 0, altura: 18, focal: 35, desplaza: [0, 0.0], empuje: 0.03 },
      { t: 'p218', a: [0.6, 1.5, -1.6], alto: 5.6, apunta: 0, lado: 0, altura: 18, focal: 35, desplaza: [0, 0.0], empuje: 0.035 },
    ],
    sacudidas: [{ t: 'p217', fuerza: 0.7 }],
    actores: {
      profesor: {
        en: [0.6, 0, -0.4], mira: 'izq', pose: 'senalar', expresion: 'contento', cara: [0.2, 0.5],
        acciones: [
          { t: 'p220', bote: true, cara: [0, 0] },
          { t: 'p221', expresion: 'guino', pose: 'jarras' },
        ],
      },
      jefe: {
        en: [-0.05, 0, -0.4], mira: 'der', pose: 'cruzados', expresion: 'sorpresa', cara: [0.2, 0.5],
        acciones: [{ t: 'p219', expresion: 'asco' }],
      },
      tecnico: {
        en: [1.25, 0, -0.4], mira: 'izq', pose: 'abajo', expresion: 'neutro', cara: [0.2, 0.5],
        acciones: [{ t: 'p218', expresion: 'sorpresa', salta: 0.1 }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'hueco2', t: 'p219', dur: 1.8, escala: 1.6 },
      { tipo: 'destello', en: 'hueco2', t: 'p220' },
      { tipo: 'exclamacion', sobre: 'tecnico', t: 'p218' },
    ],
    alFotograma(_, { t, piezas }) {
      // los cinco huecos se encienden en rojo con «Five blank squares»
      const h = piezas.tabla.userData.partes;
      const t0 = T('p217');
      const retardos = [0, 0.18, 0.4, 0.62, 0.84];
      for (let k = 0; k < 5; k++) h['halo' + k].visible = t >= t0 + retardos[k];
    },
  },
];
