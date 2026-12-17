// Acto 1 (planos 1-6, p0-p51): gancho y situación.
import { rampa } from '../ayudas.js';

export default [
  // 1 · el sótano: melena y gafas con la computadora de bolsillo y el relé pulsando solo
  { plato: 'sotano', de: 0, luz: 'interior_calido',
    camara: [{ a: ['melena', 'gafas'], alto: 2.3, altura: 6, lado: -8, empuje: 0.05 }],
    actores: {
      melena: { en: 'melena', mira: 'der', pose: 'teclear', expresion: 'contento',
        acciones: [{ t: 'p4', expresion: 'sorpresa' }, { t: 'p6', expresion: 'contento' }] },
      gafas: { en: 'gafas', mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [{ t: 'p4', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', en: [0, 1.15, -1.45], t: 'p4', dur: 1.2, escala: 1.2 }] },

  // 2 · el banco paga: la caja se abre sola y suelta billetes
  { plato: 'banco', de: 'p7', luz: 'dia', transicion: 'destello',
    camara: [
      { a: ['banquero', 'caja'], alto: 1.9, apunta: 0.6, lado: 8, empuje: 0.05 },
      { t: 'p10', a: ['banquero', 'caja'], alto: 1.6, apunta: 0.6, lado: -10, mov: 'rafaga', dur: 0.4 },
    ],
    actores: { banquero: { en: 'banquero', mira: 'izq', pose: 'abajo', expresion: 'contento',
      acciones: [{ t: 'p9', pose: 'alto', expresion: 'sorpresa' }, { t: 'p10', bote: true }] } },
    efectos: [
      { tipo: 'exclamacion', sobre: 'banquero', t: 'p9' },
      { tipo: 'billetes', en: [-1, 1.2, -1.0], t: 'p10', dur: 1.6, n: 14 },
    ],
    alFotograma(_, { t, piezas }) {
      const c = piezas.caja?.userData?.partes?.cajon;
      if (c) c.position.z += 0.24 * rampa(t, 'p9', 'p10');
    } },

  // 3 · ciento treinta y cuatro mil marcos: la calculadora y el banquero desesperado
  { plato: 'banco', de: 'p13', luz: 'dia',
    camara: [
      { a: 'calculadora', plano: 'primer', lado: -10, empuje: 0.1 },
      { t: 'p16', a: 'banquero', plano: 'medio', lado: 6, empuje: 0.06, dur: 0.35 },
    ],
    actores: { banquero: { en: 'banquero', mira: 'der', pose: 'taparse', expresion: 'grito',
      acciones: [{ t: 'p16', expresion: 'llorando' }] } },
    efectos: [
      { tipo: 'billetes', en: [1.3, 1.6, -1.0], t: 'p14', dur: 1.4, n: 10 },
      { tipo: 'sudor', sobre: 'banquero', t: 'p16', dur: 1.2 },
    ] },

  // 4 · Correos: el funcionario orgulloso ante su pantalla de pagos
  { plato: 'correos', de: 'p19', luz: 'dia', transicion: 'barrido',
    camara: [
      { a: ['funcionario', 'monitor'], plano: 'conjunto', lado: -14, altura: 3, empuje: 0.05 },
      { t: 'p24', a: 'funcionario', plano: 'americano', lado: 0, mov: 'suave', dur: 1.0 },
    ],
    actores: { funcionario: { en: 'funcionario', mira: 'der', pose: 'jarras', expresion: 'orgulloso',
      acciones: [{ t: 'p22', bote: true }] } },
    efectos: [{ tipo: 'brillos', en: [1.6, 1.4, -2.8], t: 'p24', dur: 1.0 }] },

  // 5 · «100 % SEGURO»
  { plato: 'correos', de: 'p27', luz: 'dia',
    camara: [{ a: ['funcionario', 'cartel'], alto: 4.4, altura: 3, lado: 6, empuje: 0.05 }],
    actores: { funcionario: { en: [-0.9, 0, -1.2], mira: 'izq', pose: 'senalar', expresion: 'orgulloso',
      acciones: [{ t: 'p33', bote: true }, { t: 'p36', expresion: 'contento' }] } },
    efectos: [{ tipo: 'brillos', en: [-0.9, 2.1, -2.8], t: 'p36', dur: 1.4, escala: 1.4 }] },

  // 6 · la calle: melena echa la carta en el buzón, gafas vigila
  { plato: 'calle', de: 'p39', luz: 'dia', transicion: 'corte',
    camara: [
      { a: ['melena', 'gafas'], alto: 3.0, lado: -12, sigue: true, empuje: 0.04 },
      { t: 'p44', a: ['melena', 'buzon'], alto: 2.6, lado: 14, sigue: true, mov: 'suave', dur: 1.0 },
    ],
    actores: {
      melena: { en: [1.2, 0, -0.5], mira: 'izq', pose: 'abajo', objeto: 'pergamino', expresion: 'serio',
        acciones: [
          { t: 'p41', anda: [-1.2, 0, -0.6], dur: 1.1 },
          { t: 'p45', expresion: 'sorpresa' },
          { t: 'p47', pose: 'ofrecer' },
          { t: 'p48', objeto: null, expresion: 'contento', bote: true },
        ] },
      gafas: { en: [0.5, 0, -0.3], mira: 'izq', pose: 'cruzados', expresion: 'sospecha',
        acciones: [{ t: 'p42', cara: [0.8, 0.1] }, { t: 'p48', cara: [-0.6, 0], expresion: 'pillo' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'melena', t: 'p45' }] },
];
