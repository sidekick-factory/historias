// ACTO 3 · la escalada (planos 11-13, palabras 99-125): el señor espera en vano; el timador lo hace otra vez, y otra, y otra.
import { T, rampa, anclaDe, lleva, esconde, porCamino } from '../ayudas.js';

// --- plano 13: la fila de señores y los relojes que vuelan al saco ---------------------------------------------------
const X_RICOS = [0, 1.5, 3, 4.5, 6, 7.5, 9];            // la fila de la multitud `ricos` (fila_ini → fila_fin, 7 señores)
const X0 = -0.8, X1 = 7.6, ZT = 1.9;                    // por dónde corre el timador (delante de la fila)
const N_RELOJES = 7;                                     // uno por señor: el último lo tiene en la mano y no lo suelta aún
const llegada = (i) => ((X_RICOS[i] - X0) / (X1 - X0)) * 2.6 + 0.15;   // segundos desde p112 hasta que el timador pasa por el señor i

function relojes(plato, piezas, t, camara) {
  const t0 = T('p112');
  const saco = piezas.saco;
  // el saco del plató va colgado de la mano del timador mientras corre
  const mano = anclaDe('timador', 'manoDer');
  lleva(saco, [mano[0] + 0.05, Math.max(0, mano[1] - 0.52), mano[2] + 0.12], { camara, acerca: 0.05, escala: 0.85 });
  for (let i = 0; i < N_RELOJES; i++) {
    const id = 'reloj_a3_' + i;
    if (!piezas[id]) { const p = plato.pon(['reloj_oro', { id, escala: 0.8 }]); plato.reposo(p, { visible: false }); }
    const r = piezas[id];
    const ini = [X_RICOS[i] - 0.38, 1.22, 1.1];       // la mano extendida del señor
    if (i === N_RELOJES - 1) { lleva(r, ini, { camara, acerca: 0.04, escala: 0.8 }); continue; }
    const fin = [mano[0] + 0.05, mano[1] + 0.12, mano[2] + 0.1];
    const a = t0 + llegada(i), k = rampa(t, a - 0.45, a);
    if (k >= 1) { esconde(r); continue; }
    const p = porCamino([ini, [(ini[0] + fin[0]) / 2, Math.max(ini[1], fin[1]) + 0.35, (ini[2] + fin[2]) / 2 + 0.2], fin], k);
    lleva(r, p, { camara, acerca: 0.05, escala: 0.8, gira: [0, 0, Math.sin(k * Math.PI) * 25] });
  }
}

const monedasDelSaco = [0, 1, 2, 3, 4, 5].map((i) => ({
  tipo: 'monedas', actor: 'timador', ancla: 'manoDer', t: 'p112+' + (llegada(i)).toFixed(2), n: 5, dur: 0.6, escala: 0.8,
}));

export default [
  // ============================================================================================ 11 · «Next day, no stranger, no watch.»
  {
    plato: 'calle', de: 'p99', luz: 'atardecer',
    transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { a: 'senor', alto: 3.1, apunta: 0.5, altura: -7, lado: -9, focal: 35, balanceo: 4, desplaza: [0, 0.08], empuje: 0.05 },
      { t: 'p102', a: 'senor', alto: 2.9, apunta: 0.5, altura: -7, lado: -9, focal: 35, balanceo: 4, dur: 0.5, mov: 'suave', desplaza: [0, 0.08], empuje: 0.06 },
      { t: 'p103', a: 'senor', alto: 2.5, apunta: 0.55, altura: -6, lado: -5, focal: 35, balanceo: 3, desplaza: [0, 0.06], empuje: 0.08 },
    ],
    sacudidas: [{ t: 'p103', fuerza: 1.2 }],
    actores: {
      senor: {
        en: 'senor', mira: 'izq', pose: 'abajo', expresion: 'triste', cara: [0.7, 0],
        acciones: [
          { t: 'p100+0.1', mira: 'der', cara: [0.7, 0.05] },                       // mira a un lado...
          { t: 'p101', mira: 'izq', cara: [0.7, 0] },                              // ...y al otro
          { t: 'p101+0.35', pose: 'frotar', expresion: 'pensativo', mira: 'der', cara: [0.3, -0.4] },   // se palpa el chaleco
          { t: 'p102', expresion: 'sorpresa', bote: true },                        // la cadena cuelga vacía
          { t: 'p103', pose: 'arriba', expresion: 'miedo', bote: true, tiembla: true, dur: 0.6 },
          { t: 'p104', pose: 'encoger', expresion: 'triste' },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'senor', t: 'p102', hasta: 'p105' },
      { tipo: 'exclamacion', sobre: 'senor', t: 'p103', escala: 1.1 },
    ],
  },

  // ============================================================================================ 12 · «So he does it again. And again.»
  {
    plato: 'avenida', de: 'p105',
    transicion: 'fundido', multitudes: [],
    camara: [
      { a: ['timador', 'senor'], alto: 4.6, apunta: 0.45, altura: 8, lado: -10, focal: 35, sigue: true, desplaza: [0, -0.2], empuje: 0.03 },
      { t: 'p110', a: ['timador', 'senor'], alto: 3.6, apunta: 0.5, altura: 6, lado: 6, focal: 35, sigue: true, dur: 0.45, mov: 'suave', desplaza: [0, -0.2], empuje: 0.05 },
    ],
    actores: {
      timador: {
        en: [0.1, 0, 1], mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [
          { t: 'p105', anda: [2.15, 0, 1], dur: 1.15 },
          { t: 'p110', pose: 'abrir', expresion: 'risa', bote: true },                // abre los brazos (otra vez)
          { t: 'p111', pose: 'senalar', expresion: 'pillo' },                         // señala su reloj
        ],
      },
      senor: {
        en: [3.9, 0, 1], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p109', expresion: 'sorpresa' },
          { t: 'p110', expresion: 'contento', pose: 'saludar', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'senor', t: 'p109' },
      { tipo: 'polvo', en: [-0.2, 0, 1.2], t: 'p105+0.1', escala: 0.8 },
    ],
  },

  // ============================================================================================ 13 · «For months, rich men keep handing him watches, and each thinks it's a joke.»
  {
    plato: 'avenida', de: 'p112',
    camara: [
      { a: 'timador', alto: 3.4, apunta: 0.42, altura: 8, lado: -16, focal: 30, sigue: true, desplaza: [0, -0.2], empuje: 0.02 },
      { t: 'p112', a: 'timador', alto: 3.4, apunta: 0.42, altura: 8, lado: 14, focal: 30, sigue: true, mov: 'lineal', dur: 2.6, desplaza: [0, -0.2] },
      { t: 'p120', a: 'senor', plano: 'primer', apunta: 0.8, lado: -8, altura: -2, focal: 40, empuje: 0.07 },
    ],
    sacudidas: [{ t: 'p120', fuerza: 0.9 }],
    actores: {
      timador: {
        en: [X0, 0, ZT], mira: 'der', pose: 'abajo', expresion: 'codicia',
        acciones: [
          { t: 'p112', anda: [X1, 0, ZT], dur: 2.6 },                                 // recorre la fila a la carrera
          { t: 'p114', expresion: 'pillo' },
          { t: 'p117', expresion: 'contento', bote: true },
          { t: 'p119', expresion: 'codicia' },
        ],
      },
      // el último señor de la fila (tapa al del grupo en fila_fin): se parte de risa en p120
      senor: {
        en: [9, 0, 1.15], mira: 'izq', pose: 'ofrecer', expresion: 'contento',
        acciones: [
          { t: 'p120', expresion: 'risa', bote: true, tiembla: true, dur: 1.0 },
          { t: 'p123', pose: 'celebrar', bote: true },
        ],
      },
    },
    efectos: [
      ...monedasDelSaco,
      { tipo: 'brillos', actor: 'timador', ancla: 'manoDer', t: 'p116', dur: 1.2, escala: 0.8 },
      { tipo: 'notas', junto: 'senor', t: 'p120+0.1', hasta: 'p126', dir: 1, n: 7 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) { relojes(plato, piezas, t, camara); },
  },
];
