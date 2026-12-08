// acto1 · planos 1-5 (palabras 0-48): gancho, situación y burla. Todo en el salón (planos.md).
import { rampa } from '../ayudas.js';

const ELLA_CAJA = [-0.45, 0, -1.7];   // junto al canto izquierdo de la caja (la caja ocupa x 0..1,2; su frente en z -1,75)

export default [
  // 1 · «Ella sacó millones a los banqueros de París con una caja fuerte que nadie podía abrir.»
  { plato: 'salon', de: 0, multitudes: [],
    camara: [
      { a: ['ella', 'banquero'], plano: 'entero', lado: 10, empuje: 0.06 },
      { t: 'p8', a: 'caja', plano: 'americano', lado: -10, empuje: 0.05 },
    ],
    actores: {
      ella: { en: [-0.75, 0, -1.6], mira: 'der', pose: 'sostener', objeto: 'saco', expresion: 'codicia',
              acciones: [{ t: 'p12', expresion: 'pillo', pose: 'jarras', objeto: null }] },
      banquero: { en: [1.75, 0, -1.4], mira: 'izq', pose: 'ofrecer', objeto: 'maletin', expresion: 'contento',
                  acciones: [{ t: 'p12', pose: 'empujar', objeto: null, expresion: 'nervioso' }, { t: 'p15', tiembla: true, dur: 0.5 }] },
    },
    efectos: [
      { tipo: 'billetes', sobre: 'ella', t: 'p2', n: 18 },
      { tipo: 'sudor', sobre: 'banquero', t: 'p13', hasta: 'p15f' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = rampa(t, 'p12', 'p15f');
      if (k > 0 && k < 1) piezas.caja.rotation.z += Math.sin(t * 60) * 0.012;
    } },

  // 2 · «Verás, jura que un millonario americano le dejó»
  { plato: 'salon', de: 'p16', transicion: 'destello', multitudes: [],
    camara: [
      { a: 'ella', plano: 'primer', lado: -15 },
      { t: 'p20', a: 'retrato', plano: 'medio', lado: -12, empuje: 0.05 },
    ],
    actores: { ella: { en: [-1.2, 0, -1.5], mira: 'izq', pose: 'saludar', expresion: 'orgulloso', cara: [0.3, 0.4] } },
    efectos: [{ tipo: 'brillos', en: [-2.4, 2.6, -3.8], t: 'p20', n: 10 }] },

  // 3 · «cien millones de francos, y que están ahí adentro.»
  { plato: 'salon', de: 'p24', multitudes: [],
    camara: [
      { a: ['ella', 'caja'], plano: 'entero', lado: -18, empuje: 0.05 },
      { t: 'p30', a: 'caja', plano: 'medio', lado: -8 },
    ],
    actores: { ella: { en: ELLA_CAJA, mira: 'der', pose: 'senalar', expresion: 'codicia',
                       acciones: [{ t: 'p28', expresion: 'contento', bote: true }, { t: 'p31', pose: 'ofrecer' }] } },
    efectos: [
      { tipo: 'brillos', en: [0.6, 1.95, -2.0], t: 'p24', n: 14 },
      { tipo: 'monedas', en: [0.6, 1.8, -2.0], t: 'p26', n: 12 },
    ] },

  // 4 · «Un banquero se ríe en su cara:»
  { plato: 'salon', de: 'p33', multitudes: [],
    camara: [{ a: 'banquero', plano: 'primer', lado: 20, empuje: 0.06 }],
    actores: {
      banquero: { en: 'banquero', mira: 'izq', pose: 'jarras', expresion: 'risa', acciones: [{ t: 'p36', bote: true }] },
      ella: { en: ELLA_CAJA, mira: 'der', expresion: 'sospecha' },
    },
    sacudidas: [{ t: 'p36', fuerza: 0.6 }] },

  // 5 · «¿Cien millones? ¡Ábrala, y le presto lo que quiera!»
  { plato: 'salon', de: 'p40', multitudes: [],
    camara: [{ a: ['banquero', 'caja'], plano: 'medio', lado: 25, empuje: 0.05 }],
    actores: {
      banquero: { en: 'banquero', mira: 'izq', pose: 'jarras', expresion: 'pillo', habla: ['p40', 'p48f'],
                  acciones: [{ t: 'p42', pose: 'senalar', expresion: 'risa' }, { t: 'p45', pose: 'ofrecer', objeto: 'maletin', expresion: 'pillo', mira: 'izq' }] },
      ella: { en: ELLA_CAJA, mira: 'der', expresion: 'sospecha', pose: 'cruzados' },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'banquero', t: 'p40', hasta: 'p42' },
      { tipo: 'exclamacion', sobre: 'banquero', t: 'p42' },
    ] },
];
