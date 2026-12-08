// ACTO 1 · gancho y situación · planos 1-5 (p0-p48, 0 a 13,70 s). Entrega a acto2 en 'p49'.
import { rampa, suave, pulso, lleva, anclaDe } from '../ayudas.js';

const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];

export default [
  // 1 · p0-p7 · «Un profesor subastó un billete de veinte dólares» · el profe alza el billete gigante tras el atril SUBASTA
  {
    plato: 'aula', de: 0, luz: 'interior_calido',
    camara: [{ a: 'profe', alto: 4.6, apunta: 0.78, lado: -4, altura: 3, focal: 35, empuje: 0.08 }],
    actores: {
      profe: { en: 'profe', mira: 'der', pose: 'arriba', expresion: 'pillo', habla: false,
        acciones: [{ t: 'p2', bote: true }, { t: 'p4', expresion: 'contento' }, { t: 'p6', expresion: 'pillo' }] },
    },
    efectos: [{ tipo: 'brillos', en: [0, 3.0, -2.8], t: 'p4', hasta: 'p7f', escala: 1.4 }],
    alFotograma(_, { t, piezas, camara }) {
      const m = mid(anclaDe('profe', 'manoIzq'), anclaDe('profe', 'manoDer'));
      const bote = pulso(t, 'p2', 'p3');                 // el martillazo de la subasta (p2)
      lleva(piezas.billete20, [m[0], m[1] + 0.08 + 0.04 * bote, m[2]], { camara, acerca: 0.1, escala: 0.7, gira: [0, 0, 5 * Math.sin(t * 5)] });
    },
  },

  // 2 · p8-p13 · «y alguien le pagó doscientos cuatro» · lupe empuja la pila, aparece el marcador $204 (p12)
  {
    plato: 'aula', de: 'p8', luz: 'interior_calido', transicion: 'destello',
    camara: [
      { a: ['lupe', 'profe'], plano: 'conjunto', lado: 6, altura: 3, empuje: 0.05 },
      { t: 'p12', pos: [1.25, 1.9, 3.6], mira: [1.25, 1.9, -2.6], focal: 35, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      lupe: { en: [0.95, 0, -0.6], mira: 'izq', pose: 'empujar', expresion: 'nervioso',
        acciones: [{ t: 'p8', anda: [0.95, 0, -1.4], dur: 0.8 }, { t: 'p12', expresion: 'mareado', pose: 'abajo' }] },
      profe: { en: 'profe', mira: 'der', pose: 'frotar', expresion: 'codicia',
        acciones: [{ t: 'p12', bote: true, expresion: 'sorpresa' }, { t: 'p13', expresion: 'codicia' }] },
    },
    efectos: [
      { tipo: 'billetes', en: [0.0, 1.4, -1.5], t: 'p11', dur: 1.4, n: 14 },
      { tipo: 'exclamacion', sobre: 'profe', t: 'p12' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p8', 'p12');
      const p = piezas.pila;
      p.visible = true;
      p.position.set(0.0, 0, -0.8 - 0.7 * k);
      if (t >= window.__corto.tiempo('p12')) piezas.m204.visible = true;
    },
  },

  // 3 · p14-p23 · «Verás, es una clase de negocios llena de alumnos listos» · campus de día, fundido
  {
    plato: 'campus', de: 'p14', transicion: 'fundido',
    camara: [
      { pos: [0, 1.4, 11], mira: [0, 2.2, -14], focal: 30, empuje: 0.012 },
      { t: 'p20', a: ['beto', 'lupe'], plano: 'americano', lado: 0, altura: 4, empuje: 0.05 },
    ],
    actores: {
      beto: { en: 'beto', mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p20', bote: true }, { t: 'p22', expresion: 'contento' }] },
      lupe: { en: 'lupe', mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'contento',
        acciones: [{ t: 'p21', expresion: 'risa' }] },
    },
    multitudes: ['alumnos'],
    efectos: [{ tipo: 'brillos', sobre: 'beto', t: 'p20', dur: 0.8, escala: 0.8 }],
  },

  // 4 · p24-p33 · «El profe levanta el billete: ¿Quién me da un dólar?» · primer plano del profe, barrido
  {
    plato: 'aula', de: 'p24', luz: 'interior_calido', transicion: 'barrido',
    camara: [
      { a: 'profe', alto: 2.8, apunta: 0.82, lado: 12, empuje: 0.07 },
      { t: 'p29', a: 'profe', alto: 2.5, apunta: 0.84, lado: 9, empuje: 0.06, dur: 0.3 },
    ],
    actores: {
      profe: { en: [0.15, 0.5, -3], mira: 'izq', pose: 'arriba', expresion: 'contento', habla: ['p29', 'p33f'],
        acciones: [{ t: 'p26', bote: true }, { t: 'p29', bote: true, expresion: 'pillo' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'profe', t: 'p29', hasta: 'p33f' }],
    alFotograma(_, { t, piezas, camara }) {
      const m = mid(anclaDe('profe', 'manoIzq'), anclaDe('profe', 'manoDer'));
      const sacude = Math.sin(t * 16) * rampa(t, 'p26', 'p27');   // agita el billete desde que lo levanta
      lleva(piezas.billete20, [m[0] + 0.04 * sacude, m[1] + 0.08, m[2]], { camara, acerca: 0.1, escala: 0.55, gira: [0, 0, 14 * sacude] });
    },
  },

  // 5 · p34-p48 · «Una regla rara: el segundo lugar también paga su oferta, y se queda sin nada» · pizarra y el profe señala
  {
    plato: 'aula', de: 'p34', luz: 'interior_calido',
    camara: [
      { pos: [-0.9, 2.3, 1.2], mira: [-0.9, 2.2, -4.4], focal: 28, empuje: 0.03 },
      { t: 'p38', pos: [-0.8, 2.2, 0.8], mira: [-0.8, 2.15, -4.4], focal: 28, mov: 'suave', dur: 0.9, empuje: 0.03 },
      { t: 'p44', a: 'profe', plano: 'medio', lado: -10, altura: 3, apunta: 0.8, empuje: 0.07 },
    ],
    actores: {
      profe: { en: [0.05, 0.5, -3.4], mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [{ t: 'p38', bote: true }, { t: 'p44', expresion: 'contento' }, { t: 'p48', expresion: 'guino' }] },
    },
    efectos: [{ tipo: 'brillos', en: [-2.1, 2.2, -4.2], t: 'p38', dur: 1.0, escala: 0.9 }],
  },
];
