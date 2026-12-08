// Acto 1 · gancho, situación y burla: planos 1–7 (p0 → p52; el acto 2 empieza en p53).
import { rampa, suave } from '../ayudas.js';

// —— plano 1: el barco cruza el mar (x de X1A a X1B entre p0 y p9)
const X1A = -0.2, X1B = 0.5, D1 = 2.2;
const barcoX = (t) => X1A + (X1B - X1A) * Math.min(1, t / D1);
const P5_X = X1A + (X1B - X1A) * (0.903 / D1);      // dónde va el barco cuando dice «ochenta» (p5)
const P8_X = X1A + (X1B - X1A) * (1.82 / D1);       // y cuando dice «hielo» (p8)

// —— plano 2: barco_sale de x S2A a S2B entre p9 y p16
const S2A = -3, S2B = 17;
const salX = (k) => S2A + (S2B - S2A) * k;
const K12 = (2.394 - 2.202) / (3.69 - 2.202);       // p12 dentro del plano

export default [
  // 1 · «Él llenó un barco con ochenta toneladas de hielo»
  {
    plato: 'caribe', de: 0,
    camara: [{ pos: [-0.2, 0.7, -5], mira: [-0.2, 3.3, -20], focal: 27, empuje: 0.025 }],
    actores: {},
    efectos: [
      { tipo: 'salpicadura', en: [P5_X + 4.4, 0.1, -19.4], t: 'p5', dur: 0.9, escala: 1.8 },
      { tipo: 'brillos', en: [P8_X - 0.5, 3.4, -19.4], t: 'p8', dur: 0.8, escala: 1.6 },
    ],
    alFotograma(tl, { t, piezas }) {
      piezas.pila_caribe.visible = false;
      piezas.charco.visible = false;
      const b = piezas.barco;
      b.position.set(barcoX(t), 0.06 * Math.sin(t * 3.2), -20);
      b.scale.setScalar(1.1);
      b.rotation.z = 0.025 * Math.sin(t * 2.6);
    },
  },

  // 2 · «y lo mandó a vender al Caribe»
  {
    plato: 'muelle', de: 'p9', multitudes: [],
    camara: [
      { a: 'tudor', plano: 'entero', lado: -20, focal: 40, apunta: 0.5 },
      { t: 'p13', pos: [-2.6, 1.5, 7], mira: [5, 2.4, -9], focal: 28, dur: 0.45 },
    ],
    actores: {
      tudor: {
        en: 'tudor', mira: 'der', espaldas: true, pose: 'saludar', expresion: 'contento',
        acciones: [{ t: 'p11', expresion: 'orgulloso', bote: true }, { t: 'p15', expresion: 'pillo' }],
      },
    },
    efectos: [{ tipo: 'brillos', en: [salX(K12), 2.0, -12], t: 'p12', dur: 1, escala: 2 }],
    alFotograma(tl, { t, piezas }) {
      piezas.montana_hielo.visible = false;
      piezas.montana_fondo.visible = false;
      const k = rampa(t, 'p9', 'p17');
      piezas.barco_sale.position.x = salX(k);
      piezas.barco_sale.position.y += 0.05 * Math.sin(t * 3);
    },
  },

  // 3 · «Verás, es Boston, mil ochocientos seis,»
  {
    plato: 'finca', de: 'p17', transicion: 'destello',
    camara: [
      { pos: [0.6, 1.2, 7.8], mira: [2.2, 0.8, -4], focal: 28, empuje: 0.03 },
      { t: 'p20', a: 'tudor', plano: 'americano', lado: -12, focal: 35, apunta: 0.55, dur: 0.9, mov: 'suave' },
    ],
    actores: {
      tudor: {
        en: 'tudor_hielo', mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [{ t: 'p20', expresion: 'pillo', pose: 'jarras' }],
      },
    },
    efectos: [{ tipo: 'humo', en: [7.9, 4.6, -14.3], t: 'p17', dur: 3, escala: 2 }],
    alFotograma(tl, { piezas }) { piezas.cartel_boston.position.set(0.6, 0, 4); },
  },

  // 4 · «y su familia tiene un estanque congelado»
  {
    plato: 'finca', de: 'p23',
    camara: [
      { a: 'tudor', plano: 'americano', lado: 14, altura: 4, focal: 35, apunta: 0.55 },
      { t: 'p27', a: [2.7, -0.3, -2.0], alto: 4.8, lado: 14, altura: 4, focal: 35, dur: 0.35 },
    ],
    actores: {
      tudor: {
        en: 'tudor_hielo', mira: 'der', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p28', expresion: 'contento', bote: true }],
      },
    },
    efectos: [{ tipo: 'brillos', en: [3.6, 0.9, -2.2], t: 'p28', dur: 1.1, escala: 2 }],
  },

  // 5 · «Ningún capitán quiere cargarlo, así que se compra un barco»
  {
    plato: 'muelle', de: 'p30', multitudes: [],
    camara: [
      { a: ['capitan', 'tudor'], plano: 'medio', focal: 35 },
      { t: 'p34', a: 'tudor', alto: 3.8, lado: -25, apunta: 0.5, focal: 35, dur: 0.4 },
    ],
    actores: {
      capitan: {
        en: 'capitan', mira: 'der', pose: 'cruzados', expresion: 'asco',
        acciones: [
          { t: 'p32', pose: 'atras', expresion: 'enfado', bote: true },
          { t: 'p34', anda: [-5.5, 0, 2.6], dur: 1.6 },
        ],
      },
      tudor: {
        en: 'tudor', mira: 'izq', pose: 'ofrecer', expresion: 'nervioso', objeto: 'saco',
        acciones: [
          { t: 'p34', mira: 'der', pose: 'sostener', expresion: 'pensativo' },
          { t: 'p38', expresion: 'contento', pose: 'celebrar', bote: true },
        ],
      },
    },
    alFotograma(tl, { piezas }) { piezas.montana_hielo.visible = false; piezas.montana_fondo.visible = false; },
    efectos: [
      { tipo: 'enfado', junto: 'capitan', t: 'p31', dir: -1, dur: 1 },
      { tipo: 'monedas', actor: 'tudor', ancla: 'manoDer', t: 'p38', n: 12 },
    ],
  },

  // 6 · «El periódico se burla: “No es broma.”»
  {
    plato: 'muelle', de: 'p42', multitudes: [], transicion: 'barrido',
    camara: [
      { a: 'periodista', alto: 3.4, lado: 4, focal: 40, apunta: 0.6, desplaza: [-0.2, 0], empuje: 0.05 },
    ],
    actores: {
      periodista: {
        en: 'periodista', mira: 'der', pose: 'sostener', expresion: 'sospecha', objeto: 'pergamino', mano: 'izq',
        habla: ['p46', 'p48f'],
        acciones: [{ t: 'p44', expresion: 'risa' }, { t: 'p46', pose: 'senalar', expresion: 'risa', bote: true }],
      },
      tudor: { en: [-1.25, 0, 0.2], mira: 'izq', pose: 'abajo', expresion: 'triste' },
    },
    alFotograma(tl, { piezas }) { piezas.montana_hielo.visible = false; piezas.montana_fondo.visible = false; },
    efectos: [{ tipo: 'exclamacion', sobre: 'periodista', t: 'p46' }],
  },

  // 7 · «Esperamos que no resulte un negocio resbaloso.»
  {
    plato: 'muelle', de: 'p49', multitudes: [],
    camara: [
      { pos: [0.8, 1.7, 7.5], mira: [-0.6, 1.0, 1.5], focal: 30, empuje: 0.03 },
      { t: 'p55', pos: [0.6, 1.3, 5.6], mira: [-0.3, 1.1, 1.9], focal: 30, balanceo: -5, dur: 0.3 },
    ],
    sacudidas: [{ t: 'p55', fuerza: 1.4 }],
    actores: {
      periodista: {
        en: 'periodista', mira: 'der', pose: 'sostener', expresion: 'risa', objeto: 'pergamino', habla: ['p49', 'p55f'],
        acciones: [{ t: 'p55', pose: 'senalar', expresion: 'sorpresa' }],
      },
      capitan: {
        en: [-2.6, 0, 1.9], mira: 'der', pose: 'abajo', expresion: 'serio',
        acciones: [
          { t: 'p49+0.2', anda: [0, 0, 1.9], dur: 1.4 },
          { t: 'p55', cae: 'atras', expresion: 'dolor' },
        ],
      },
      tudor: {
        en: [0.4, 0, 2.3], mira: 'izq', pose: 'jarras', expresion: 'nervioso',
        acciones: [{ t: 'p52', expresion: 'enfado' }],
      },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'capitan', t: 'p55+0.2', dur: 1 },
    ],
    alFotograma(tl, { t, piezas }) {
      piezas.montana_hielo.visible = false;
      piezas.montana_fondo.visible = false;
      const k = suave(t, 'p55', 'p55+0.5');
      piezas.hielo_suelto.position.set(0.1 + 1.2 * k, 0, 1.9);
      piezas.hielo_suelto.rotation.y += 0.8 * k;
    },
  },
];
