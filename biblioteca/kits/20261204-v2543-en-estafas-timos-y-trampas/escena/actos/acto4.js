// Acto 4 · el mecanismo (planos 15–19, p121–p163). planos.md.
// 15–16: el rincón de la ventana del hotel, de noche (el conde en `rincon_conde`, el chatarrero en `rincon_chatarrero`).
// 17–19: la comparación en el taller mecánico, bajo el cartel «SIEMPRE CON FACTURA».
import { rampa, suave, pulso } from '../ayudas.js';

const RAD = Math.PI / 180;

export default [
  // 15 · «Pero el chatarrero piensa: ningún estafador pediría eso,» — se lo piensa, la torre iluminada en la ventana
  {
    plato: 'hotel', de: 'p122', luz: 'noche', transicion: 'corte',
    camara: [
      { pos: [2.98, 1.6, -0.6], mira: [3.2, 1.47, -2.75], focal: 35, empuje: 0.06 },
      { t: 'p127', pos: [2.445, 1.55, -1.08], mira: [2.15, 1.5, -2.75], focal: 40, dur: 0.25, empuje: 0.07 },   // crítica: «estafador» → el conde, mano tendida
      { t: 'p128+0.15', pos: [3.0, 1.62, -0.8], mira: [3.22, 1.49, -2.75], focal: 35, dur: 0.25, empuje: 0.06 },
    ],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p127', expresion: 'codicia', bote: true }, { t: 'p128', expresion: 'pillo' }] },
      chatarrero: {
        en: 'rincon_chatarrero', mira: 'izq', pose: 'pensar', expresion: 'pensativo', cara: [0.4, 0.1],
        acciones: [
          { t: 'p125', cara: [0.2, 0.6], bote: true },                      // «piensa»: mira arriba
          { t: 'p127', expresion: 'sospecha', cara: [0.6, 0] },              // «estafador»: de reojo al conde
          { t: 'p128', pose: 'rascar', expresion: 'pensativo', cara: [0.1, 0.5] },   // se rasca la cabeza
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'chatarrero', t: 'p125', hasta: 'p129f' },
    ],
  },

  // 16 · «solo un funcionario de verdad es tan corrupto.» — la bombilla, y le da la mano
  {
    plato: 'hotel', de: 'p130', luz: 'noche', transicion: 'corte',
    camara: [
      { pos: [2.7, 1.45, 0.3], mira: [2.7, 1.35, -2.75], focal: 35, empuje: 0.05 },
      { t: 'p135', pos: [2.62, 1.47, -0.25], mira: [2.62, 1.38, -2.75], focal: 35, empuje: 0.06 },   // «tan corrupto»
    ],
    actores: {
      conde: {
        en: 'rincon_conde', mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [
          { t: 'p132', expresion: 'contento', bote: true },
          { t: 'p134', bote: true },
          { t: 'p135', expresion: 'orgulloso', bote: true },
        ],
      },
      chatarrero: {
        en: 'rincon_chatarrero', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p130', expresion: 'sorpresa', pose: 'arriba', bote: true },  // ¡la bombilla!
          { t: 'p131', anda: [2.82, 0, -2.75], dur: 0.45, expresion: 'contento' },
          { t: 'p132', pose: 'ofrecer', mira: 'izq', expresion: 'risa' },   // le estrecha la mano
          { t: 'p134', bote: true },
          { t: 'p135', bote: true, expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'chatarrero', t: 'p130', hasta: 'p134' },
      { tipo: 'brillos', en: [2.5, 1.0, -2.6], t: 'p132+0.1', dur: 1.0, escala: 0.8 },
    ],
  },

  // 17 · «Es como el mecánico que te dice que sin factura sale más barato:»
  {
    plato: 'mecanico', de: 'p138', transicion: 'barrido',
    camara: [
      { pos: [1.6, 1.9, 2.4], mira: [0.4, 1.4, -2.4], focal: 24, empuje: 0.05 },   // crítica: más cerca, el cartel entero
      { t: 'p144', pos: [0.95, 1.55, 0.7], mira: [0.9, 1.5, -2.4], focal: 35, empuje: 0.05 },
    ],
    actores: {
      mecanico: {
        en: 'mecanico', mira: 'der', pose: 'abajo', expresion: 'neutro', objeto: 'llave',
        habla: ['p144', 'p151f'],
        acciones: [
          { t: 'p141', pose: 'sostener', expresion: 'pillo', bote: true },   // «mecánico»: la llave en alto (clank)
          { t: 'p144', pose: 'llamar', inclinacion: 12 },                     // se acerca a hablar bajito
          { t: 'p146', pose: 'frotar', expresion: 'guino' },                  // «sin factura»
          { t: 'p150', expresion: 'pillo' },
        ],
      },
      cliente: {
        en: 'cliente', mira: 'izq', expresion: 'contento',
        acciones: [
          { t: 'p144', inclinacion: 10, cara: [0.6, 0] },                     // pone la oreja
          { t: 'p147', expresion: 'sorpresa' },                                // «factura»
          { t: 'p150', expresion: 'codicia', bote: true },                     // «más barato»
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [0.9, 1.35, -2.3], t: 'p149', n: 7, escala: 0.6 },
    ],
  },

  // 18 · «le crees, porque rompe una regla contigo.» — se dan la mano bajo el cartel
  {
    plato: 'mecanico', de: 'p152', transicion: 'corte',
    camara: [
      { pos: [0.9, 1.35, 1.2], mira: [0.9, 1.62, -2.4], focal: 36, empuje: 0.05 },
      { t: 'p155', pos: [0.9, 1.45, 0.75], mira: [0.9, 1.75, -2.4], focal: 36, empuje: 0.08 },   // «rompe»
    ],
    actores: {
      mecanico: {
        en: [0.5, 0, -2.4], mira: 'der', pose: 'ofrecer', expresion: 'guino', objeto: 'llave', mano: 'izq',
        acciones: [
          { t: 'p153', bote: true },
          { t: 'p155', expresion: 'pillo', bote: true },
          { t: 'p157', expresion: 'guino' },
        ],
      },
      cliente: {
        en: [1.3, 0, -2.4], mira: 'izq', pose: 'ofrecer', expresion: 'contento',
        acciones: [
          { t: 'p153', bote: true, expresion: 'risa' },
          { t: 'p155', bote: true },
          { t: 'p157', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0.9, 1.05, -2.3], t: 'p153', dur: 1.2, escala: 0.8 },
    ],
    // «rompe una regla»: el cartel se descuelga de un lado y se queda torcido
    alFotograma(_, { t, piezas }) {
      const c = piezas.cartel;
      if (!c) return;
      const k = rampa(t, 'p155', 'p155+0.5');
      const vaiven = Math.sin(rampa(t, 'p155', 'p158f') * Math.PI * 5) * (1 - rampa(t, 'p155', 'p158f')) * 3;
      c.rotation.z = (-7 * suave(t, 'p155', 'p155+0.25') + vaiven * k) * RAD;
    },
  },

  // 19 · «Y de paso, ya eres su cómplice.» — la cámara de seguridad te graba; el cliente se da cuenta
  {
    plato: 'mecanico', de: 'p160', transicion: 'corte',
    camara: [
      { pos: [3.0, 2.15, -2.4], mira: [3.64, 3.2, -3.75], focal: 40, empuje: 0.08 },
      { t: 'p163', pos: [0.9, 1.4, 0.9], mira: [0.9, 1.45, -2.4], focal: 36, dur: 0.3, empuje: 0.08 },   // crítica: los dos; el mecánico lo abraza
    ],
    actores: {
      mecanico: { en: [0.5, 0, -2.4], mira: 'der', pose: 'frotar', expresion: 'pillo', objeto: 'llave', mano: 'izq',
        acciones: [{ t: 'p163', pose: 'llamar', expresion: 'guino', inclinacion: 10, bote: true }, { t: 'p165', expresion: 'pillo' }] },
      cliente: {
        en: [1.3, 0, -2.4], mira: 'izq', pose: 'ofrecer', expresion: 'contento',
        acciones: [
          { t: 'p163', expresion: 'contento', pose: 'abajo', cara: [-0.3, 0.2] },
          { t: 'p164', expresion: 'nervioso', cara: [0.5, 0.5] },   // mira arriba, a la cámara del techo
          { t: 'p165', expresion: 'miedo' },
          { t: 'p165+0.1', tiembla: true, dur: 0.9 },
          { t: 'p166', pose: 'atras', expresion: 'miedo' },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: [3.66, 3.18, -3.6], t: 'p161', escala: 0.4 },
      { tipo: 'sudor', sobre: 'cliente', t: 'p164', hasta: 'p166f' },
      { tipo: 'exclamacion', sobre: 'cliente', t: 'p166' },
    ],
    // el piloto rojo, fijo; y la cámara se gira despacio hacia el cliente
    alFotograma(_, { t, piezas }) {
      const cam = piezas.camara;
      if (!cam) return;
      const p = cam.userData.partes;
      if (p.piloto) p.piloto.visible = true;
      if (p.cabeza) p.cabeza.rotation.y += -16 * RAD * suave(t, 'p160', 'p162f') + 2 * RAD * pulso(t, 'p162f', 'p163');
    },
  },
];
