// acto1 · el gancho y la situación (planos 1–5, p0–p45, 0–12,32 s). planos.md.
import { T, rampa, limita } from '../ayudas.js';

// La altura del sello del taller (plano 4) en el instante t: se levanta, golpea en p30, rebota y vuelve a golpear en p33.
const ALZADO = 0.22;
function alturaSello(t) {
  const g1 = T('p30'), g2 = T('p33');
  const golpe = (t0) => {                       // sube 0,1 antes y baja de golpe en 0,08 s; luego se queda abajo
    if (t < t0 - 0.35) return null;
    if (t < t0 - 0.08) return ALZADO + 0.12 * limita((t - (t0 - 0.35)) / 0.27);   // coge impulso
    if (t < t0) return (ALZADO + 0.12) * (1 - (t - (t0 - 0.08)) / 0.08);          // ¡pum!
    return 0;
  };
  // entre golpes: abajo un instante, se levanta, y vuelve a coger impulso para el segundo
  if (t >= g2 - 0.35) return golpe(g2);
  if (t >= g1 + 0.25) return ALZADO * limita((t - (g1 + 0.25)) / 0.35);
  const y1 = golpe(g1);
  return y1 === null ? ALZADO : y1;
}

export default [
  // ── 1 · «Él le vendió la Torre Eiffel a un chatarrero,» ─ el trato con la torre entera detrás
  {
    plato: 'torre', de: 0, multitudes: [], radioSombra: 60,
    camara: [
      // contrapicado bajo: la mira va cerca (en la misma línea que [0, 18.6, -40]) para que el empuje sea lento
      { pos: [0, 0.4, 4.5], mira: [0, 2.65, -1.07], focal: 18, empuje: 0.025 },
      { t: 'p5', pos: [0, 0.45, 3.75], mira: [0, 2.7, -1.3], focal: 18, dur: 0.35, empuje: 0.03 },   // crítica: empuje visible al pasar el contrato
    ],
    actores: {
      conde: { en: 'conde', mira: 'der', pose: 'ofrecer', objeto: 'pergamino', expresion: 'pillo',
        acciones: [{ t: 'p2', bote: true }, { t: 'p5', expresion: 'guino', objeto: null, pose: 'senalar', cara: [0, 0.6] }, { t: 'p8', expresion: 'pillo', pose: 'jarras' }] },
      chatarrero: { en: 'chatarrero', mira: 'izq', pose: 'frotar', expresion: 'codicia',
        acciones: [{ t: 'p2', anda: [0.45, 0, 2], dur: 0.4 }, { t: 'p5', objeto: 'pergamino', pose: 'sostener', bote: true }, { t: 'p8', bote: true, pose: 'arriba' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'conde', ancla: 'manoDer', t: 'p2', dur: 1.4, escala: 1.2 },
      { tipo: 'exclamacion', sobre: 'chatarrero', t: 'p8' },
    ],
  },

  // ── 2 · «y encima el chatarrero le pagó un soborno.» ─ el billete pasa de mano a escondidas
  {
    plato: 'torre', de: 'p9', transicion: 'destello', multitudes: [], radioSombra: 60,
    camara: [
      { pos: [0, 1.35, 5.4], mira: [0, 1.4, 2], focal: 28, empuje: 0.05 },
      { t: 'p16', pos: [0, 1.3, 4.85], mira: [0, 1.25, 2], focal: 28, empuje: 0.06 },
    ],
    actores: {
      conde: { en: [-0.65, 0, 2], mira: 'der', pose: 'ofrecer', objeto: 'pergamino', expresion: 'pillo',
        acciones: [
          { t: 'p12', expresion: 'codicia', cara: [0.6, -0.3] },
          { t: 'p14', objeto: 'billete', pose: 'ofrecer', bote: true },
          { t: 'p16', expresion: 'codicia', pose: 'frotar', objeto: null },
        ] },
      chatarrero: { en: [0.85, 0, 2], mira: 'izq', pose: 'sostener', objeto: 'billete', expresion: 'pillo',
        acciones: [
          { t: 'p10', anda: [0.5, 0, 2], dur: 0.45 },
          { t: 'p11', expresion: 'guino', pose: 'ofrecer' },
          { t: 'p14', objeto: null, pose: 'frotar' },
          { t: 'p16', expresion: 'guino', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'billetes', en: [0, 1.15, 2.1], t: 'p16', n: 14 },
    ],
  },

  // ── 3 · «Verás, es mil novecientos veinticinco, y mantener la torre cuesta una fortuna.» ─ la torre y el pintor
  {
    plato: 'torre', de: 'p17', transicion: 'barrido', multitudes: [], radioSombra: 60,
    camara: [
      { pos: [-4, 1.2, 4], mira: [-5, 9, -40], focal: 18, empuje: 0 },
      { t: 'p17', pos: [-4, 1.6, 4], mira: [-5, 24, -40], focal: 18, mov: 'suave', dur: 1.9, empuje: 0 },
      { t: 'p21', pos: [-9.3, 1.25, -24.2], mira: [-11.2, 1.35, -27], focal: 26, empuje: 0.05 },   // crítica: el obrero en plano medio
    ],
    actores: {
      obrero: { en: 'pata', mira: 'izq', pose: 'sostener', objeto: 'cubo', expresion: 'aburrido',
        acciones: [
          { t: 'p22', pose: 'arriba' }, { t: 'p24', pose: 'sostener' }, { t: 'p25', pose: 'arriba' },
          { t: 'p26', pose: 'encoger', expresion: 'nervioso', bote: true },
          { t: 'p28', pose: 'atras', expresion: 'miedo', cara: [0, 0.7] },
        ] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'obrero', ancla: 'manoDer', t: 'p26', n: 14, escala: 0.8 },
      { tipo: 'billetes', actor: 'obrero', ancla: 'pecho', t: 'p28', n: 24, escala: 1.0 },
      { tipo: 'sudor', sobre: 'obrero', t: 'p27', hasta: 'p29' },
    ],
  },

  // ── 4 · «Él falsifica papeles del gobierno» ─ el sello golpea el papel oficial
  {
    plato: 'taller', de: 'p29', transicion: 'fundido',
    camara: [
      { pos: [0, 2.35, 1.25], mira: [0, 0.85, -0.85], focal: 28, empuje: 0.05 },
    ],
    sacudidas: ['p30', { t: 'p33', fuerza: 0.8 }],
    actores: {
      conde: { en: 'conde', pose: 'sostener', expresion: 'pillo',
        acciones: [
          { t: 'p30', expresion: 'codicia', bote: true },
          { t: 'p31', expresion: 'pillo' },
          { t: 'p33', expresion: 'guino', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: 'mesa', t: 'p30', escala: 0.5 },
      { tipo: 'destello', en: 'mesa', t: 'p30', escala: 0.4 },
      { tipo: 'polvo', en: 'mesa', t: 'p33', escala: 0.45 },
    ],
    alFotograma(_, { t, piezas }) {
      const s = piezas.sello?.userData.partes;
      if (!s) return;
      s.cuerpo.position.y = alturaSello(t);
      s.marca.visible = t >= T('p30');
    },
  },

  // ── 5 · «y cita a los chatarreros de París en un hotel de lujo.» ─ la suite, el conde los recibe
  {
    plato: 'hotel', de: 'p34', transicion: 'barrido',
    camara: [
      { pos: [-0.8, 1.95, 5.2], mira: [-1.05, 1.4, -1.0], focal: 25, empuje: 0.04 },
      { t: 'p43', pos: [-1.0, 1.75, 2.2], mira: [-1.0, 1.6, -2.6], focal: 24, empuje: 0.04 },
    ],
    actores: {
      conde: { en: 'cabecera', pose: 'saludar', expresion: 'orgulloso',
        acciones: [
          { t: 'p38', pose: 'abrir', bote: true },
          { t: 'p43', pose: 'abrir', expresion: 'pillo', bote: true },
        ] },
      colega1: { en: 'colega1', mira: 'der', expresion: 'sorpresa',
        acciones: [{ t: 'p43', cara: [0, 0.8], bote: true }] },
      colega2: { en: 'colega2', mira: 'izq', expresion: 'sorpresa',
        acciones: [{ t: 'p43', cara: [0, 0.8], bote: true }] },
      colega3: { en: 'colega3', mira: 'der', expresion: 'sorpresa', cara: [0.4, 0.5] },
      chatarrero: { en: [1.6, 0, 2.1], mira: 'izq', expresion: 'sorpresa',
        acciones: [
          { t: 'p34', anda: [0.4, 0, 0.5], dur: 1.1 },
          { t: 'p38', mira: 'izq', pose: 'frotar', expresion: 'codicia' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.0, 2.75, -0.5], t: 'p43', dur: 1.2, escala: 1.4 },
    ],
  },
];
