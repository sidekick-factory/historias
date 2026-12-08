// acto1: planos 1-6 (0 - p46): gancho, la moneda, el laboratorio, el reloj que cobra, el recibo y la silla fantasma. Plató: lab.
import { anclaDe, lleva, rampa } from '../ayudas.js';

export default [
  // 1 · p0-p9 · «Un astrónomo atrapó a un espía de la KGB»: el acto absurdo desde el primer fotograma
  {
    plato: 'lab', de: 0,
    camara: [{ a: ['astronomo', 'intruso'], alto: 2.4, lado: 14, focal: 35, empuje: 0.09, desplaza: [0, 0.04] }],
    actores: {
      astronomo: { en: [0.55, 0, 0.1], mira: 'der', pose: 'sostener', objeto: 'lupa', expresion: 'orgulloso',
        acciones: [{ t: 'p1', pose: 'senalar', bote: true }, { t: 'p2', anda: [0.95, 0, 0.0], dur: 0.5 }, { t: 'p5', bote: true }, { t: 'p8', expresion: 'risa', pose: 'sostener', bote: true }] },
      intruso: { en: [1.55, 0, -0.2], mira: 'izq', pose: 'alto', expresion: 'miedo',
        acciones: [{ t: 0.05, tiembla: true, dur: 1.5 }, { t: 'p8', expresion: 'grito' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'intruso', t: 'p2' },
      { tipo: 'sudor', sobre: 'intruso', t: 'p3', hasta: 'p9' },
    ],
    sacudidas: [{ t: 'p8', fuerza: 1.4 }],
  },

  // 2 · p9-p16 · «por culpa de setenta y cinco centavos»: la lupa sobre la moneda con «¢»
  {
    plato: 'lab', de: 'p9', transicion: { tipo: 'destello', fotogramas: 2 },
    camara: [
      { pos: [-1.3, 1.25, -0.2], mira: [-2.15, 1.2, -2.3], focal: 40, empuje: 0.05 },
      { t: 'p13', a: 'astronomo', plano: 'primer', lado: 0, focal: 40, empuje: 0.05 },
    ],
    actores: {
      astronomo: { en: [-1.7, 0, -1.65], mira: 'izq', pose: 'sostener', objeto: 'lupa', expresion: 'codicia',
        acciones: [{ t: 'p13', expresion: 'pensativo', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'moneda', t: 'p12', dur: 1.2 },
      { tipo: 'monedas', en: [-2.35, 1.2, -2.0], t: 'p15', n: 5, escala: 0.6 },
    ],
  },

  // 3 · p16-p21 · «Verás, él cuida las computadoras»: general del lab, el astrónomo pasea entre racks y mesas
  {
    plato: 'lab', de: 'p16',
    camara: [{ a: 'astronomo', alto: 4.4, lado: -8, altura: 6, focal: 30, sigue: true, empuje: 0.02 }],
    actores: {
      astronomo: { en: [1.0, 0, -0.9], mira: 'izq', pose: 'abajo', objeto: 'lupa', expresion: 'contento',
        acciones: [{ t: 'p16', anda: 'astro', dur: 1.5 }, { t: 'p20', pose: 'sostener', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [1.2, 1.5, -2.6], t: 'p18', dur: 1.0, escala: 0.8 },
      { tipo: 'brillos', en: [2.8, 1.2, -2.6], t: 'p19', dur: 1.0, escala: 0.8 },
    ],
  },

  // 4 · p21-p29 · «de un laboratorio donde cada segundo se cobra»: el reloj corre y el rack suelta monedas
  {
    plato: 'lab', de: 'p21', transicion: 'barrido',
    camara: [
      { pos: [1.6, 2.4, -0.5], mira: [2.0, 2.7, -3.4], focal: 45, empuje: 0.05 },
      { t: 'p24', pos: [1.0, 2.0, 0.0], mira: [1.5, 1.2, -3.2], focal: 35, empuje: 0.05 },
    ],
    actores: {
      astronomo: { en: [1.2, 0, -2.3], mira: 'der', pose: 'senalar', expresion: 'serio',
        acciones: [{ t: 'p24', pose: 'frotar', bote: true }, { t: 'p28', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'monedas', en: [2.0, 1.4, -2.5], t: 'p25', n: 14 },
      { tipo: 'onda', en: [2.0, 1.2, -2.2], t: 'p27', escala: 1.4 },
    ],
  },

  // 5 · p29-p35 · «Y este mes faltan esos centavos»: el recibo con «–0,75»; la luz se tuerce a atardecer
  {
    plato: 'lab', de: 'p29',
    luz: { de: 'dia', a: 'atardecer', desde: 'p31', hasta: 'p33' },
    camara: [{ pos: [3.0, 1.35, 1.9], mira: [2.9, 1.15, -0.6], balanceo: 4, focal: 40, empuje: 0.08 }],
    actores: {
      astronomo: { en: [2.75, 0, -0.5], mira: 'der', pose: 'sostener', expresion: 'triste',
        acciones: [{ t: 'p33', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'astronomo', t: 'p33' },
      { tipo: 'sudor', sobre: 'astronomo', t: 'p31', hasta: 'p35' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const m = anclaDe('astronomo', 'manoDer');
      lleva(piezas.recibo, [m[0] + 0.05, m[1] + 0.45, m[2]], { camara, acerca: 0.1 });
    },
  },

  // 6 · p35-p46 · «nueve segundos que usó alguien que no existe. Llama al FBI.»: la silla vacía y el teclado fantasma
  {
    plato: 'lab', de: 'p35', luz: 'atardecer',
    camara: [
      { pos: [-1.3, 1.9, 1.4], mira: [-3.0, 0.9, -2.0], focal: 32, empuje: 0.07 },
      { t: 'p43', a: 'astronomo', plano: 'medio', lado: 0, focal: 40, empuje: 0.06 },
    ],
    actores: {
      astronomo: { en: [-2.1, 0, -1.0], mira: 'izq', pose: 'encoger', expresion: 'miedo',
        acciones: [{ t: 'p43', pose: 'llamar', objeto: 'telefono', expresion: 'serio', bote: true }] },
    },
    efectos: [
      { tipo: 'interrogacion', en: [-4.05, 1.6, -1.95], t: 'p40' },
      { tipo: 'exclamacion', sobre: 'astronomo', t: 'p43' },
    ],
    alFotograma(tLocal, { piezas }) {
      if (piezas.teclado_astro) piezas.teclado_astro.userData.teclea(tLocal);
    },
  },
];
