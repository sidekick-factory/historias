// acto3 · planos 13–18 (p98 → p147): el banco del pueblo, la herencia, Newton, la quiebra y la pregunta.
import { rampa, suave, entre, T, pulso } from '../ayudas.js';

const FILA = ['fila1', 'fila2', 'fila3', 'fila4'];

export default [
  // ---- 13 · «Hasta el presidente de un banco de pueblo le prestó su propio dinero» ----
  { plato: 'banco-pueblo', de: 'p98', luz: 'dia', transicion: 'fundido', multitudes: [],
    camara: [
      { a: [0.15, 0.7, -2.2], alto: 8.5, altura: 7, focal: 30, empuje: 0.03 },
      { t: 'p100', a: ['presidente', 'cassie'], plano: 'americano', lado: 8, altura: 3, focal: 35, empuje: 0.05, dur: 0.4 },
    ],
    actores: {
      presidente: { en: 'presidente', mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [
          { t: 'p102', mira: 'der', expresion: 'neutro' },
          { t: 'p107', pose: 'ofrecer', objeto: 'saco', mano: 'der', expresion: 'contento' },
          { t: 'p110', objeto: null, pose: 'abajo', expresion: 'contento', bote: true },
        ] },
      cassie: { en: 'cassie', mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p107', expresion: 'pillo' },
          { t: 'p110', objeto: 'saco', mano: 'izq', pose: 'sostener', expresion: 'risa', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'corazones', sobre: 'presidente', t: 'p109', hasta: 'p111' },
      { tipo: 'monedas', actor: 'presidente', ancla: 'manoDer', t: 'p110', n: 10 },
    ],
  },

  // ---- 14 · «Nadie exigía el pago: esperaban la herencia, cuatrocientos millones» ----
  { plato: 'banco-cleveland', de: 'p111', luz: 'interior_calido',
    camara: [
      { a: ['flaco', 'gordo', 'banquero3', 'banquero4'], plano: 'medio', lado: 0, altura: 0.5, focal: 34, empuje: 0.08, apunta: 0.8, desplaza: [0, -0.02] },
      { t: 'p118', a: [2.1, 1.0, 0.7], alto: 4.4, lado: 0, altura: 3, focal: 35, empuje: 0.05, dur: 0.5 },
    ],
    actores: {
      flaco: { en: [-2.0, 0, 1.9], mira: 'der', pose: 'cruzados', expresion: 'aburrido',
        acciones: [{ t: 'p118', expresion: 'sorpresa' }] },
      gordo: { en: [-1.1, 0, 1.9], mira: 'der', pose: 'cruzados', expresion: 'dormido',
        acciones: [{ t: 'p118', expresion: 'codicia' }] },
      banquero3: { en: [-0.2, 0, 1.9], mira: 'izq', pose: 'cruzados', expresion: 'aburrido',
        acciones: [{ t: 'p116', expresion: 'dormido' }, { t: 'p118', expresion: 'sorpresa', bote: true }] },
      banquero4: { en: [0.7, 0, 1.9], mira: 'izq', pose: 'cruzados', expresion: 'dormido',
        acciones: [{ t: 'p118', expresion: 'sorpresa' }] },
      cassie: { en: [2.5, 0, 0.8], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p118', expresion: 'risa', bote: true }] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'gordo', t: 'p113', hasta: 'p117' },
      { tipo: 'brillos', en: [1.55, 1.1, 0.7], t: 'p119', dur: 1.2, escala: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      // el reloj de pared corre (grande, para que se vea) y la calculadora de 400 millones aparece con la palabra
      const r = piezas.reloj;
      if (r) {
        r.scale.setScalar(2.4);
        r.position.x = 1.25;
        const p = r.userData.partes;
        if (p?.minutero) p.minutero.rotation.z = -(t - T('p111')) * 5;
        if (p?.horaria) p.horaria.rotation.z = -(t - T('p111')) * 5 / 12;
      }
      if (t >= T('p118')) {
        const c = piezas.calc400;
        c.visible = true;
        const k = rampa(t, 'p118', 'p118+0.25');
        c.scale.setScalar(1.5 * (0.4 + 0.6 * k + 0.15 * pulso(t, 'p118', 'p118+0.35')));
      }
    },
  },

  // ---- 15 · «Años después, un inversionista de Massachusetts pidió su dinero» ----
  { plato: 'oficina-newton', de: 'p120', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { a: 'newton', plano: 'medio', empuje: 0.05, apunta: 0.75 },
      { t: 'p126', a: 'newton', plano: 'medio', apunta: 0.75, empuje: 0.08, dur: 0.25, focal: 40 },
    ],
    actores: {
      newton: { en: 'newton', mira: 'der', pose: 'abajo', expresion: 'serio', habla: ['p123', 'p126f'],
        acciones: [
          { t: 'p122', pose: 'senalar', expresion: 'enfado' },
          { t: 'p126', pose: 'empujar', expresion: 'grito', bote: true },
        ] },
    },
    sacudidas: [{ t: 'p126', fuerza: 0.9 }],
    efectos: [
      { tipo: 'enfado', junto: 'newton', t: 'p126', dir: 1, dur: 1.2 },
      { tipo: 'polvo', en: [0, 0.8, -1.0], t: 'p126', escala: 0.6 },
    ],
    alFotograma(_, { t, piezas }) {
      const g = pulso(t, 'p126', 'p126+0.35');
      const sube = 0.07 * g;
      if (piezas.escritorio) piezas.escritorio.position.y += sube;
      if (piezas.libro) piezas.libro.position.y += sube * 1.8;
      if (piezas.calculadora) piezas.calculadora.position.y += sube * 2.2;
    },
  },

  // ---- 16 · «y ella no pudo pagar» ----
  { plato: 'oficina-newton', de: 'p127', luz: 'atardecer',
    camara: [
      { a: ['newton', 'cassie'], plano: 'americano', lado: 15, empuje: 0.04 },
      { t: 'p133', a: ['newton', 'cassie'], plano: 'americano', lado: 15, empuje: 0.09, dur: 0.3, desplaza: [0, 0] },
    ],
    actores: {
      newton: { en: 'newton', mira: 'izq', pose: 'jarras', expresion: 'enfado' },
      cassie: { en: [-0.6, 0, -0.1], mira: 'der', pose: 'encoger', expresion: 'nervioso',
        acciones: [
          { t: 'p129', expresion: 'miedo', tiembla: true, dur: 1.0 },
          { t: 'p133', expresion: 'grito', bote: true },
        ] },
    },
    sacudidas: [{ t: 'p133', fuerza: 1.1 }],
    efectos: [
      { tipo: 'sudor', sobre: 'cassie', t: 'p130', hasta: 'p134' },
      { tipo: 'exclamacion', sobre: 'newton', t: 'p133' },
    ],
  },

  // ---- 17 · «Todo se cayó, y el banco del pueblo quebró» ----
  { plato: 'banco-pueblo', de: 'p134', luz: 'atardecer', transicion: 'destello',
    camara: [
      { a: [0, 3.5, -6], alto: 17, lado: -12, altura: -9, apunta: 0.5, focal: 28, empuje: 0.03, desplaza: [0, 0.1] },
      { t: 'p141', a: [0, 3.5, -6], alto: 15, lado: -12, altura: -9, apunta: 0.5, focal: 28, empuje: 0.02, dur: 0.4, desplaza: [0, 0.1] },
    ],
    sacudidas: [{ t: 'p136', fuerza: 1.0 }, { t: 'p138', fuerza: 1.4 }, { t: 'p141', fuerza: 2.0 }],
    actores: {
      presidente: { en: [-2.4, 0, -1.6], mira: 'der', pose: 'arriba', expresion: 'sorpresa',
        acciones: [{ t: 'p136', expresion: 'grito', tiembla: true, dur: 1.6 }, { t: 'p141', expresion: 'miedo', cae: true }] },
    },
    efectos: [
      { tipo: 'polvo', en: [-3.2, 0.3, -4.2], t: 'p136+0.1', escala: 1.6 },
      { tipo: 'polvo', en: [3.2, 0.3, -4.2], t: 'p137+0.1', escala: 1.6 },
      { tipo: 'polvo', en: [0, 0.4, -3.6], t: 'p139', escala: 2.2 },
      { tipo: 'explosion', en: [0, 1.2, -5.2], t: 'p141', escala: 1.6 },
    ],
    alFotograma(_, { t, piezas }) {
      const b = piezas.banco;
      if (!b) return;
      const P = b.userData.partes;
      const grieta = t >= T('p134+0.25');
      for (const n of ['grietas_c', 'grietas_i', 'grietas_d']) if (P[n]) P[n].visible = grieta;
      const tiembla = 0.012 * Math.sin(t * 60) * rampa(t, 'p135', 'p136');
      const k = suave(t, 'p136', 'p141'), k2 = k * k;
      // el pórtico se hunde inclinado hacia delante; las alas se abren y caen cada una a su lado
      P.centro.position.y = -5.8 * k2;
      P.centro.rotation.z = 0.12 * k + tiembla;
      P.centro.rotation.x = 0.1 * k;
      P.ala_izq.position.y = -4.6 * k2;
      P.ala_izq.rotation.z = 0.26 * k + tiembla;
      P.ala_der.position.y = -4.6 * k2;
      P.ala_der.rotation.z = -0.2 * k - tiembla;
    },
  },

  // ---- 18 · «Espera, ¿cómo nadie lo comprobó?» ----
  { plato: 'banco-cleveland', de: 'p143',
    luz: { base: 'interior_frio', puntuales: 0.1, tarjeta: { dir: 0.3, amb: 1.4 }, sol: { fuerza: 0.9, el: 40 }, ambiente: { cielo: [0.3, 0.42, 1.0], suelo: [0.2, 0.26, 0.8] }, grado: { exposicion: 0.95, vineta: 0.4 } },
    transicion: 'fundido',
    camara: [
      { a: FILA, plano: 'medio', lado: 0, altura: 0.5, focal: 36, empuje: 0.08, apunta: 0.8, desplaza: [0, -0.02] },
    ],
    actores: {
      flaco: { en: 'fila1', mira: 'der', pose: 'cruzados', expresion: 'sorpresa',
        acciones: [{ t: 'p144', pose: 'rascar', expresion: 'pensativo' }] },
      gordo: { en: 'fila2', mira: 'der', pose: 'cruzados', expresion: 'sorpresa',
        acciones: [{ t: 'p144+0.05', pose: 'rascar', expresion: 'pensativo' }] },
      banquero3: { en: 'fila3', mira: 'izq', pose: 'cruzados', expresion: 'sorpresa',
        acciones: [{ t: 'p144+0.1', pose: 'rascar', expresion: 'pensativo' }] },
      banquero4: { en: 'fila4', mira: 'izq', pose: 'cruzados', expresion: 'sorpresa',
        acciones: [{ t: 'p144+0.15', pose: 'rascar', expresion: 'pensativo' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'flaco', t: 'p144' },
      { tipo: 'interrogacion', sobre: 'gordo', t: 'p144+0.05' },
      { tipo: 'interrogacion', sobre: 'banquero3', t: 'p144+0.1' },
      { tipo: 'interrogacion', sobre: 'banquero4', t: 'p144+0.15' },
    ],
  },
];
