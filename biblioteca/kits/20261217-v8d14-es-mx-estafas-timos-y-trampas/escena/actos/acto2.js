// Acto 2 (planos 6-10): la pregunta, la burla y la entrega del reloj. Calle de Nueva York, 1849, luz de día.
// El reloj de oro (pieza `reloj_oro`) se crea la primera vez que hace falta y viaja: cadena del chaleco del señor (6-8),
// mano del señor -> palma del timador (9), mano del timador que se aleja (10).
// OJO: la pieza tiene el ORIGEN en la punta libre de la cadena y el reloj 0,35 m más arriba (la cadena cuelga bajo el
// reloj): `reloj()` coloca el CENTRO del reloj en un punto.
import { rampa, suave, anclaDe, lleva, porCamino } from '../ayudas.js';

const ESC = 0.6;                       // el reloj de atrezo es grande (0,3 m): a 0,6 se ve bien sin ser ridículo
const CENTRO = (0.35 + 0.15) * ESC;    // del origen al centro del reloj
const POS = { timador: [0.15, 0, 0.4], senor: [1.0, 0, 0.4] };

// Crea (una sola vez) el reloj, oculto en reposo, y lo devuelve.
function elReloj(plato) {
  let r = plato.piezas.reloj_atrezo;
  if (!r) {
    r = plato.pon(['reloj_oro', { id: 'reloj_atrezo', radio: 0.15, cadena: 0.35 }]);
    plato.reposo(r, { visible: false });
  }
  return r;
}
const suma = (a, d) => [a[0] + d[0], a[1] + d[1], a[2] + d[2]];
function reloj(r, centro, camara, o = {}) { lleva(r, suma(centro, [0, -CENTRO, 0]), { camara, acerca: 0.06, escala: ESC, ...o }); }
// Reloj en la cadena del chaleco del señor, con un balanceo suave.
function enChaleco(r, camara, t, k = 1) {
  reloj(r, suma(anclaDe('senor', 'pecho'), [-0.02, -0.02, 0]), camara, { gira: [0, 0, Math.sin(t * 2.6) * 4 * k] });
}

export default [
  // ---------------------------------------------------------------------------------------------------- plano 6
  {
    plato: 'calle', de: 'p54', transicion: 'corte',
    camara: [
      { a: 'timador', plano: 'primer', alto: 1.5, apunta: 0.8, lado: -8, empuje: 0.06, focal: 40 },
      { t: 'p56', a: [0.6, 0.95, 0.4], apunta: 0, alto: 2.6, lado: -6, empuje: 0.05, focal: 40, dur: 0.3 },
    ],
    actores: {
      timador: { en: POS.timador, mira: 'der', pose: 'abajo', expresion: 'pillo',
        habla: ['p56', 'p61f'],
        acciones: [
          { t: 'p55', expresion: 'sospecha' },
          { t: 'p56', pose: 'senalar', expresion: 'pillo' },
          { t: 'p59', expresion: 'contento' },
        ] },
      senor: { en: POS.senor, mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p56', expresion: 'sorpresa' },
          { t: 'p58', expresion: 'pensativo' },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'senor', t: 'p58', dur: 1.0 },
    ],
    alFotograma(_, { t, plato, camara }) {
      enChaleco(elReloj(plato), camara, t);
    },
  },

  // ---------------------------------------------------------------------------------------------------- plano 7
  {
    plato: 'calle', de: 'p62', transicion: 'corte',
    camara: [
      { a: [0.82, 1.0, 0.5], apunta: 0, alto: 1.2, lado: -4, empuje: 0.12, focal: 50, desenfoque: 16, foco: [0.9, 1.0, 0.5] },
    ],
    actores: {
      timador: { en: [0.3, 0, 0.45], mira: 'der', pose: 'ofrecer', expresion: 'pillo', habla: ['p62', 'p65f'],
        acciones: [{ t: 'p64', expresion: 'codicia' }] },
      senor: { en: POS.senor, mira: 'izq', pose: 'abajo', expresion: 'pensativo',
        acciones: [{ t: 'p63', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'senor', ancla: 'pecho', t: 'p63', dur: 1.0, desplaza: [0, 0, 0.1], n: 5 },
    ],
    alFotograma(_, { t, plato, camara }) {
      enChaleco(elReloj(plato), camara, t, 1.6);
    },
  },

  // ---------------------------------------------------------------------------------------------------- plano 8
  {
    plato: 'calle', de: 'p66', transicion: 'corte',
    camara: [
      { a: 'senor', plano: 'primer', alto: 1.5, apunta: 0.8, desplaza: [0.12, 0], lado: -6, empuje: 0.06, focal: 40, foco: 'senor' },
      { t: 'p73', a: 'senor', plano: 'medio', alto: 2.0, apunta: 0.7, desplaza: [0.1, 0], lado: 10, empuje: 0.05, focal: 40, foco: 'senor' },
    ],
    actores: {
      senor: { en: POS.senor, mira: 'izq', pose: 'abajo', expresion: 'neutro', habla: ['p73', 'p77f'],
        acciones: [
          { t: 'p68', expresion: 'risa', bote: true },
          { t: 'p73', pose: 'jarras', expresion: 'risa' },
        ] },
      timador: { en: [POS.senor[0] - 0.95, 0, 0.1], mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [{ t: 'p73', expresion: 'codicia' }] },
    },
    efectos: [
      { tipo: 'notas', junto: 'senor', t: 'p68', dur: 2.5, dir: 1, n: 4 },
    ],
    alFotograma(_, { t, plato, camara }) {
      enChaleco(elReloj(plato), camara, t, 1);
    },
  },

  // ---------------------------------------------------------------------------------------------------- plano 9
  {
    plato: 'calle', de: 'p79', transicion: 'corte',
    camara: [
      { a: [0.6, 1.0, 0.5], apunta: 0, alto: 1.1, lado: -15, altura: -4, empuje: 0.1, focal: 50, foco: [0.6, 1.0, 0.5] },
    ],
    actores: {
      timador: { en: [0.1, 0, 0.4], mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p84', expresion: 'contento' }] },
      senor: { en: POS.senor, mira: 'izq', pose: 'abajo', expresion: 'risa',
        acciones: [{ t: 'p80', pose: 'ofrecer' }, { t: 'p85', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'timador', ancla: 'manoDer', t: 'p83', dur: 1.2, n: 5 },
    ],
    alFotograma(_, { t, plato, camara }) {
      const r = elReloj(plato);
      const ini = suma(anclaDe('senor', 'pecho'), [-0.02, -0.02, 0]);
      // la mano del señor (la que más se acerca al timador) y la palma del timador (la más cercana al señor)
      const sI = anclaDe('senor', 'manoIzq'), sD = anclaDe('senor', 'manoDer');
      const tI = anclaDe('timador', 'manoIzq'), tD = anclaDe('timador', 'manoDer');
      const deSenor = sI[0] < sD[0] ? sI : sD;
      const palma = tI[0] > tD[0] ? tI : tD;
      const mano = suma(deSenor, [0, 0.02, 0.05]);
      const pal = suma(palma, [0, 0.03, 0.06]);
      const k1 = suave(t, 'p79', 'p82');
      const k2 = suave(t, 'p83', 'p84+0.2');
      const p = k2 > 0 ? porCamino([mano, suma(pal, [0.03, 0.1, 0]), pal], k2) : porCamino([ini, suma(ini, [-0.1, 0.1, 0.04]), mano], k1);
      reloj(r, p, camara, { gira: [0, 0, 8 * (1 - k2)] });
    },
  },

  // --------------------------------------------------------------------------------------------------- plano 10
  {
    plato: 'calle', de: 'p85', transicion: 'corte',
    camara: [
      { a: [0.62, 1.0, 0.5], apunta: 0, alto: 2.7, lado: 6, empuje: 0.05, focal: 40 },
      { t: 'p90+0.3', a: 'timador', plano: 'americano', apunta: 0.6, sigue: true, mov: 'suave', dur: 0.6, lado: 8, focal: 35 },
    ],
    actores: {
      timador: { en: [0.1, 0, 0.4], mira: 'der', pose: 'ofrecer', expresion: 'contento',
        acciones: [
          { t: 'p88', pose: 'saludar', expresion: 'guino', mano: 'der', cara: [0, 0] },
          { t: 'p91', pose: 'abajo', expresion: 'pillo', cara: [0.4, 0] },
          { t: 'p90+0.3', anda: [3.4, 0, 1.4], dur: 1.5 },
        ] },
      senor: { en: POS.senor, mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p89', pose: 'saludar', expresion: 'risa' },
          { t: 'p92', expresion: 'contento' },
        ] },
    },
    efectos: [
      { tipo: 'polvo', actor: 'timador', ancla: 'pies', t: 'p90+0.5', desplaza: [-0.3, 0, 0] },
      { tipo: 'brillos', actor: 'timador', ancla: 'manoIzq', t: 'p86', dur: 1.0, n: 3 },
    ],
    alFotograma(_, { t, plato, camara }) {
      const r = elReloj(plato);
      const mano = suma(anclaDe('timador', 'manoIzq'), [0, 0, 0.06]);
      reloj(r, mano, camara, { gira: [0, 0, Math.sin(t * 5) * 6] });
    },
  },
];
