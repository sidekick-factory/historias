// acto2 — planos 6–10 (p45–p85): los amigos mandan y aprueban las facturas, el yesero cobra, el jefe se ríe del periódico.
// Junta (interior cálido) en 6, 9 y 10; obra (día) en 7 y 8.
import { T, limita, rampa, suave, anclaDe, lleva, porCamino } from '../ayudas.js';

// Cuerpo del sello: baja y estampa en cada instante de `golpes`; el resto del tiempo está levantado (0,16).
const SELLAZOS = ['p49', 'p49+0.4', 'p51+0.1', 'p53', 'p54'];
const alturaSello = (t) => {
  let s = 0;
  for (const g of SELLAZOS) {
    const ts = T(g);
    s = Math.max(s, rampa(t, ts - 0.12, ts) * (1 - rampa(t, ts, ts + 0.14)));
  }
  return 0.16 * (1 - s);
};

// Reloj de pared que se pone a correr en la obra (plano 8). Se crea la primera vez que hace falta y en reposo está oculto.
function relojDeObra(plato) {
  if (plato.piezas.reloj_corre) return plato.piezas.reloj_corre;
  const g = plato.pon(['reloj_pared', { id: 'reloj_corre', en: [4.45, 1.85, -0.16], radio: 0.4, hora: 9, anda: false }]);
  const p = plato.piezas.reloj_corre || g;
  plato.reposo(p, { visible: false });
  return p;
}

export default [
  // ───────────── 6 · p45–p54 · «His friends sent the bills, and his friends approved them» ─────────────
  {
    plato: 'junta', de: 'p45', transicion: 'corte',
    camara: [
      { pos: [0.5, 1.45, 2.8], mira: [0.5, 1.1, -0.8], focal: 24, empuje: 0.04 },
      { t: 'p53', a: 'sello', alto: 1.5, altura: 14, focal: 42, desplaza: [0, 0.1], dur: 0.3, empuje: 0.03 },
    ],
    actores: {
      yesero: { en: [-0.4, 0, -0.15], mira: 'der', pose: 'ofrecer', expresion: 'contento',
        acciones: [{ t: 'p47', pose: 'abajo', bote: true }, { t: 'p52', expresion: 'codicia' }] },
      oficinista: { en: [1.4, 0, -0.2], mira: 'izq', pose: 'abrir', expresion: 'serio',
        acciones: [{ t: 'p49', pose: 'empujar' }, { t: 'p53', expresion: 'contento', bote: true }] },
      jefe: { en: [0.3, 0, -1.6], mira: 'izq', pose: 'cruzados', expresion: 'pillo',
        acciones: [{ t: 'p53', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [0.6, 0.85, -0.9], t: 'p47', escala: 0.9 },
      { tipo: 'destello', en: [1.1, 0.95, -0.7], t: 'p53', escala: 0.55 },
      { tipo: 'destello', en: [1.1, 0.95, -0.7], t: 'p54', escala: 0.55 },
      { tipo: 'brillos', actor: 'jefe', ancla: 'pecho', t: 'p51', dur: 1.2, n: 4 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p45', 'p47');
      if (k < 1) lleva(piezas.facturas, porCamino([
        anclaDe('yesero', 'manoDer').map((v, i) => v + [0, 0.12, 0.1][i]),
        [-0.1, 1.55, -0.5], [0.6, 0.77, -1.0]], k));
      piezas.sello.userData.partes.cuerpo.position.y = alturaSello(t);
    },
  },

  // ───────────── 7 · p55–p58 · «One plasterer collected nearly» ─────────────
  {
    plato: 'obra', de: 'p55', transicion: 'corte', multitudes: [],
    camara: [
      { a: 'yesero', plano: 'medio', lado: -12, focal: 40, empuje: 0.05 },
      { t: 'p57', a: 'yesero', plano: 'primer', lado: -8, focal: 40, dur: 0.35 },
    ],
    actores: {
      yesero: { en: [2.5, 0, 0.9], mira: 'izq', pose: 'sostener', objeto: 'cubo', expresion: 'contento',
        acciones: [{ t: 'p56', expresion: 'orgulloso', bote: true }, { t: 'p58', expresion: 'codicia' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'yesero', t: 'p58' }],
  },

  // ───────────── 8 · p59–p66 · «three million dollars for two years of plastering» ─────────────
  {
    plato: 'obra', de: 'p59', transicion: 'corte', multitudes: [],
    camara: [
      { a: [3.0, 1.0, 1.5], alto: 3.9, focal: 40, empuje: 0.04 },
      { t: 'p60', a: [3.7, 0.95, 1.5], alto: 3.3, focal: 40, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      yesero: { en: [2.0, 0, 1.7], mira: 'der', pose: 'sostener', objeto: 'cubo', expresion: 'contento',
        acciones: [
          { t: 'p60', pose: 'celebrar', objeto: null, expresion: 'codicia', salta: 0.25 },
          { t: 'p64', pose: 'celebrar', expresion: 'codicia', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'monedas', en: [3.6, 1.3, 1.7], t: 'p60', n: 14 },
      { tipo: 'monedas', en: [3.9, 1.8, 1.7], t: 'p63', n: 12, semilla: 4 },
      { tipo: 'polvo', en: [3.4, 0.4, -0.1], t: 'p66', escala: 1.6 },
    ],
    alFotograma(_, { t, piezas, plato }) {
      // la pila de dinero crece de golpe mientras pasan los años
      const k = suave(t, 'p59', 'p66');
      piezas.pila_dinero.scale.setScalar(0.3 + 1.3 * k);
      // el reloj corre a toda prisa: 48 horas de aguja en 2,6 s
      const reloj = relojDeObra(plato);
      reloj.visible = true;
      const h = 9 + 48 * rampa(t, 'p59', 'p66');
      const P = reloj.userData.partes;
      P.horaria.rotation.z = -((h % 12) / 12) * Math.PI * 2;
      P.minutero.rotation.z = -(h % 1) * Math.PI * 2;
      // el muro blanco aparece de un solo pegote
      const capa = piezas.muro_yeso.userData.partes.capa;
      const m = suave(t, 'p65', 'p66+0.3');
      capa.scale.set(1, Math.max(0.001, m), 1);
    },
  },

  // ───────────── 9 · p67–p74 · «A newspaper asked about it, and the boss» ─────────────
  {
    plato: 'junta', de: 'p67', transicion: 'corte',
    camara: [
      { pos: [0.6, 1.4, 3.2], mira: [-0.3, 1.15, -0.7], focal: 28, empuje: 0.04 },
      { t: 'p73', a: 'jefe', plano: 'medio', focal: 40, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      editor: { en: [-1.0, 0, 0.5], mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'serio',
        habla: ['p69', 'p71f'],
        acciones: [{ t: 'p69', expresion: 'pensativo', bote: true }, { t: 'p73', expresion: 'sorpresa' }] },
      jefe: { en: [0.3, 0, -1.6], mira: 'izq', pose: 'cruzados', expresion: 'pillo',
        acciones: [{ t: 'p73', expresion: 'risa', bote: true }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'editor', t: 'p70' }],
  },

  // ───────────── 10 · p75–p85 · «just laughed. "Well, what are you going to do about it?"» ─────────────
  {
    plato: 'junta', de: 'p75', a: 'p86', transicion: 'corte',
    camara: [
      { a: 'jefe', plano: 'primer', altura: -4, focal: 40, empuje: 0.08 },
      { t: 'p77', a: 'jefe', plano: 'primer', altura: -4, lado: -6, focal: 52, dur: 0.25, empuje: 0.08 },
    ],
    actores: {
      jefe: { en: 'jefe', mira: 'der', pose: 'cruzados', expresion: 'risa',
        habla: [['p77', 'p85f']],
        acciones: [
          { t: 'p75', tiembla: true, dur: 0.9 },
          { t: 'p77', expresion: 'pillo', bote: true },
          { t: 'p84', expresion: 'risa' },
        ] },
    },
    efectos: [{ tipo: 'brillos', actor: 'jefe', ancla: 'pecho', t: 'p80', dur: 1.6, n: 6 }],
  },
];
