// ACTO 5 · el remate (planos 20 y 21, p188–p203). Aula al amanecer: el ganador paga 204 por un billete de 20; el otro, 203 por nada.
// Escena: el atril en medio; el profe a la izquierda de la pantalla (sobre la tarima), el pagador a la derecha, y el marcador
// detrás de él (se recoloca en alFotograma para que quepa en el encuadre vertical).
import { T, rampa, suave, pulso, lleva, anclaDe, porCamino } from '../ayudas.js';

const LUZ = { base: 'amanecer', sol: { az: 268, el: 14 } };
const PROFE = [-0.55, 0.5, -2.9];
const PAGA = [0.6, 0.5, -2.55];
const MARC = [1.4, 0.5, -3.7];
const ATRIL_ARRIBA = [0.0, 1.12, -2.3];

// el marcador de la cifra: sale con un pequeño bote en su palabra
function marcador(pieza, t, palabra) {
  if (!pieza || t < T(palabra)) return;
  const bote = 1 + 0.3 * (1 - rampa(t, palabra, palabra + '+0.25'));
  pieza.visible = true;
  pieza.position.set(MARC[0], MARC[1], MARC[2]);
  pieza.scale.setScalar(0.75 * bote);
}

// la pila de fajos viaja del pagador al atril (en arco)
function pila(pieza, t, camara, quien, de, a) {
  const k = suave(t, de, a);
  const ini = anclaDe(quien, 'pecho');
  ini[0] -= 0.25; ini[1] -= 0.75; ini[2] += 0.1;
  const mid = [(ini[0] + ATRIL_ARRIBA[0]) / 2, ATRIL_ARRIBA[1] + 0.8, -2.2];
  lleva(pieza, porCamino([ini, mid, ATRIL_ARRIBA], k), { camara, escala: 0.5 });
}

export default [
  // ───────── 20 · «Uno paga doscientos cuatro dólares por el billete»
  {
    plato: 'aula', de: 'p188', luz: LUZ, transicion: 'fundido',
    camara: [
      { pos: [0.5, 1.4, 2.2], mira: [0.5, 0.35, -2.7], focal: 30, empuje: 0.05 },
      { t: 'p195', pos: [0.9, 1.3, 1.0], mira: [0.9, 0.94, -2.6], focal: 36, dur: 0.4, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p190', fuerza: 0.9 }],
    actores: {
      profe: {
        en: PROFE, mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [
          { t: 'p190', pose: 'frotar', expresion: 'codicia', bote: true },
          { t: 'p193', pose: 'ofrecer', expresion: 'contento' },
          { t: 'p195+0.4', pose: 'frotar', expresion: 'codicia' },
        ],
      },
      lupe: {
        en: PAGA, mira: 'izq', pose: 'ofrecer', expresion: 'nervioso',
        acciones: [
          { t: 'p190+0.1', pose: 'abajo', expresion: 'miedo' },
          { t: 'p195+0.4', pose: 'sostener', expresion: 'mareado' },
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [0.2, 1.7, -2.3], t: 'p190', dur: 1.2 },
      { tipo: 'exclamacion', sobre: 'profe', t: 'p190+0.1' },
      { tipo: 'brillos', en: [-0.2, 1.7, -2.5], t: 'p193+0.1', dur: 0.5 },
      { tipo: 'estrellas', sobre: 'lupe', t: 'p195+0.5', hasta: 'p196' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      marcador(piezas.m204, t, 'p190');
      pila(piezas.pila, t, camara, 'lupe', 'p188', 'p190');
      // el billete de 20: del soporte a la mano del profe y de ahí a la de lupe
      const stand = [-1.5, 0.9, -2.6];
      const manoP = anclaDe('profe', 'manoDer'); manoP[1] -= 0.25;
      const manoL = anclaDe('lupe', 'manoIzq'); manoL[1] -= 0.25;
      const k1 = suave(t, 'p192', 'p193+0.2');
      const k2 = suave(t, 'p195', 'p195+0.35');
      const p = k2 > 0 ? porCamino([manoP, [(manoP[0] + manoL[0]) / 2, manoP[1] + 0.2, -2.2], manoL], k2)
        : porCamino([stand, [-0.9, 1.8, -2.6], manoP], k1);
      const esc = k2 > 0 ? 0.5 : 1 - 0.5 * k1;
      lleva(piezas.billete20, p, { camara, acerca: k1 > 0 ? 0.08 : 0, escala: esc, gira: [0, 0, 6 * pulso(t, 'p195', 'p196')] });
    },
  },

  // ───────── 21 · «Y el otro paga doscientos tres... por nada»
  {
    plato: 'aula', de: 'p196', luz: LUZ,
    camara: [
      { pos: [0.5, 1.4, 2.2], mira: [0.5, 0.35, -2.7], focal: 30, empuje: 0.05 },
      { t: 'p202', a: 'beto', plano: 'primer', lado: -6, dur: 0.3, empuje: 0.06 },
    ],
    sacudidas: [{ t: 'p202', fuerza: 0.7 }],
    actores: {
      profe: {
        en: PROFE, mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p199', pose: 'frotar', expresion: 'codicia', bote: true },
        ],
      },
      beto: {
        en: PAGA, mira: 'izq', pose: 'ofrecer', expresion: 'nervioso',
        acciones: [
          { t: 'p199', pose: 'encoger', expresion: 'triste' },
          { t: 'p200', expresion: 'miedo', tiembla: true, dur: 0.4 },
          { t: 'p202', expresion: 'llorando' },
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [0.2, 1.7, -2.3], t: 'p199', dur: 1.0 },
      { tipo: 'exclamacion', sobre: 'profe', t: 'p199+0.1' },
      { tipo: 'sudor', sobre: 'beto', t: 'p200', hasta: 'p202' },
      { tipo: 'salpicadura', junto: 'beto', t: 'p203', dir: -1, dur: 0.6 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      marcador(piezas.m203, t, 'p200');
      pila(piezas.pila, t, camara, 'beto', 'p196', 'p199');
    },
  },
];
