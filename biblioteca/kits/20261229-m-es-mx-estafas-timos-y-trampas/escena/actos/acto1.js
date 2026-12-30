// acto1 · gancho y situación (planos 1–7, palabras 0–70, 0,0–20,3 s) · plató campo, luz de día.
// El cartel «SE VENDE» solo sale en el plano 13: aquí se oculta en cada fotograma.
import { rampa, suave, lleva, anclaDe, porCamino } from '../ayudas.js';

const sinVende = (piezas) => { if (piezas.cartel_vende) piezas.cartel_vende.visible = false; };

// Una pieza suelta para un plano (carta que vuela, moneda): se crea la primera vez que hace falta y en reposo está oculta.
function suelta(plato, id, entrada) {
  let g = plato.piezas[id];
  if (!g) { g = plato.pon([entrada[0], { ...entrada[1], id }]); plato.reposo(g, { visible: false }); }
  g.visible = false;   // este fotograma: oculta salvo que el plano la lleve (lleva() la hace visible)
  return g;
}

export default [
  // 1 · «Cobró a miles de granjeros por reclamar» — la fila de granjeros paga a Oscar; Hiram deja el sobre con monedas.
  {
    plato: 'campo', de: 0,
    camara: [
      { pos: [0.9, 1.3, 3.6], mira: [-0.5, 1.15, -0.9], focal: 26, empuje: 0.05 },
    ],
    actores: {
      oscar: { en: [0.2, 0, -1.8], mira: 'izq', pose: 'ofrecer', expresion: 'contento',
        acciones: [{ t: 'p2', expresion: 'pillo', pose: 'abajo' }, { t: 'p4', pose: 'ofrecer' }] },
      hiram: { en: [-1.6, 0, -0.2], mira: 'der', pose: 'ofrecer', expresion: 'neutro',
        acciones: [{ t: 'p2', expresion: 'contento', pose: 'abajo' }, { t: 'p5', expresion: 'contento' }] },
    },
    efectos: [{ tipo: 'monedas', actor: 'hiram', ancla: 'manoDer', t: 'p2', n: 10 }],
    alFotograma(_, { piezas }) { sinVende(piezas); },
  },

  // 2 · «la herencia de un pirata muerto hace trescientos años» — cofre brillando → retrato con zetas; Oscar asoma y guiña.
  {
    plato: 'campo', multitudes: [], de: 'p7',
    transicion: 'corte',
    camara: [
      { a: 'cofre', alto: 3.0, lado: -8, altura: 8, apunta: 0.45, focal: 45, empuje: 0.06 },
      { t: 'p10', a: [2.6, 1.15, -2.4], alto: 4.0, lado: 8, focal: 45, dur: 0.45, mov: 'rafaga', empuje: 0.05 },
    ],
    actores: {
      oscar: { en: [0.9, 0, -2.3], mira: 'der', visible: false, expresion: 'pillo', pose: 'abajo',
        acciones: [
          { t: 'p13', visible: true, anda: [1.9, 0, -2.3], dur: 0.5 },
          { t: 'p13+0.4', mira: 'der', expresion: 'guino', pose: 'senalar' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [-3.4, 1.0, -1.8], t: 'p8', hasta: 'p11', n: 7, escala: 1.5 },
      { tipo: 'zetas', en: [3.2, 2.3, -2.3], t: 'p11', dur: 2.4, escala: 2.2 },
    ],
    alFotograma(_, { piezas }) { sinVende(piezas); },
  },

  // 3 · «Resulta que Oscar, un exgranjero de Iowa, les mandaba una carta» — Oscar escribe y dobla; la carta vuela al buzón.
  {
    plato: 'campo', multitudes: [], de: 'p16',
    camara: [
      { a: 'oscar', plano: 'medio', apunta: 0.75, focal: 40, empuje: 0.05 },
      { t: 'p24', a: 'buzon', alto: 2.8, lado: 25, apunta: 0.5, focal: 40, dur: 0.35, mov: 'rafaga', empuje: 0.05 },
    ],
    actores: {
      oscar: { en: [0.0, 0, -1.8], mira: 'der', pose: 'sostener', objeto: 'pergamino', mano: 'der', expresion: 'pillo',
        acciones: [
          { t: 'p19', expresion: 'contento', pose: 'ofrecer' },
          { t: 'p21', expresion: 'pillo', pose: 'sostener' },
          { t: 'p23', pose: 'ofrecer', objeto: null, expresion: 'guino' },
        ] },
    },
    efectos: [{ tipo: 'polvo', en: [3.4, 1.0, 0.55], t: 'p26', escala: 1.4 }],
    alFotograma(_, { t, plato, piezas, camara }) {
      sinVende(piezas);
      const carta = suelta(plato, 'a1_carta', ['sobres', { n: 1, tam: 1.5 }]);
      const k = rampa(t, 'p23', 'p26');
      if (k > 0 && k < 1) {
        const ini = anclaDe('oscar', 'manoDer');
        const p = porCamino([ini, [1.4, 1.9, -0.7], [2.9, 1.7, 0.2], [3.4, 1.25, 0.55]], suave(t, 'p23', 'p26'));
        lleva(carta, p, { camara, acerca: 0.1, gira: [90, 0, -18 + 360 * k], escala: 1 - 0.3 * k * k });
      }
    },
  },

  // 4 · «Decía que la fortuna de Francis Drake nunca llegó a sus herederos» — Hiram lee la carta; el cofre al fondo.
  {
    plato: 'campo', multitudes: [], de: 'p27',
    camara: [
      { a: 'hiram', plano: 'medio', lado: 28, apunta: 0.75, focal: 40, empuje: 0.05 },
      { t: 'p33', a: [-2.1, 0.4, -0.8], alto: 3.6, lado: 28, focal: 40, dur: 1.1, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      hiram: { en: [-1.0, 0, 0.4], mira: 'der', pose: 'sostener', objeto: 'pergamino', mano: 'der', expresion: 'neutro',
        acciones: [{ t: 'p27', expresion: 'sorpresa' }, { t: 'p34', expresion: 'pensativo' }, { t: 'p37', expresion: 'sorpresa' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'hiram', t: 'p27' }],
    alFotograma(_, { piezas }) { sinVende(piezas); },
  },

  // 5 · «y que ahora valía miles de millones» — el cofre desbordando monedas; Hiram con ojos de dinero.
  {
    plato: 'campo', multitudes: [], de: 'p39',
    camara: [
      { a: ['hiram', 'cofre'], plano: 'medio', lado: -10, focal: 40, empuje: 0.05 },
      { t: 'p41', a: 'cofre', alto: 2.4, lado: -8, altura: 18, apunta: 0.5, focal: 45, balanceo: -3, dur: 0.35, mov: 'rafaga', empuje: 0.07 },
      { t: 'p44', a: 'hiram', plano: 'primer', apunta: 0.8, lado: -10, focal: 50, balanceo: 3, dur: 0.3, mov: 'rafaga', empuje: 0.06 },
    ],
    actores: {
      hiram: { en: [-2.0, 0, -1.2], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p41', expresion: 'codicia', pose: 'frotar' }] },
    },
    efectos: [
      { tipo: 'monedas', en: [-3.3, 0.8, -1.9], t: 'p42', n: 16, escala: 1.4 },
      { tipo: 'brillos', en: [-3.3, 1.0, -1.8], t: 'p42', hasta: 'p46', n: 8, escala: 1.6 },
    ],
    alFotograma(_, { piezas }) { sinVende(piezas); },
  },

  // 6 · «Para cobrar su parte, solo había que pagar una cuotita para los abogados» — UNA moneda a la hucha; Oscar pillo ofrece el sobre.
  {
    plato: 'campo', multitudes: [], de: 'p46',
    camara: [
      { a: [-0.45, 1.0, -1.0], alto: 4.2, lado: 12, focal: 40, empuje: 0.05 },
      { t: 'p56', a: [-0.45, 1.05, -1.0], alto: 3.5, lado: 12, focal: 40, dur: 0.9, mov: 'suave', empuje: 0.06 },
    ],
    actores: {
      oscar: { en: [-0.1, 0, -1.8], mira: 'izq', pose: 'ofrecer', objeto: 'pergamino', mano: 'der', expresion: 'contento',
        acciones: [{ t: 'p53', expresion: 'pillo' }, { t: 'p56', pose: 'ofrecer', expresion: 'guino' }] },
      hiram: { en: [-1.0, 0, -0.65], mira: 'der', pose: 'ofrecer', objeto: 'moneda', mano: 'der', expresion: 'contento',
        acciones: [{ t: 'p53', objeto: null, pose: 'abajo' }, { t: 'p55', expresion: 'neutro' }] },
    },
    efectos: [{ tipo: 'brillos', en: [-0.55, 1.35, -0.95], t: 'p53+0.15', hasta: 'p54+0.2', n: 3, escala: 0.8 }],
    alFotograma(_, { t, plato, piezas, camara }) {
      sinVende(piezas);
      const m = suelta(plato, 'a1_moneda', ['moneda_gigante', { radio: 0.6 }]);
      const k = rampa(t, 'p52', 'p53+0.2');
      if (k > 0 && k < 1) {
        const ini = anclaDe('hiram', 'manoDer');
        lleva(m, porCamino([ini, [ini[0] + 0.15, ini[1] + 0.3, ini[2]], [-0.6, 1.2, -0.95]], k), { camara, acerca: 0.05, gira: [0, 0, 0], escala: 0.07 });
      }
    },
  },

  // 7 · «Los vecinos se reían: “¿Una fortuna de un pirata muerto? ¡Despierta, compadre!”» — el vecino se ríe y habla; Hiram suda.
  {
    plato: 'campo', multitudes: [], de: 'p59',
    camara: [
      { a: [0.1, 1.0, 0.5], alto: 3.9, focal: 40, empuje: 0.05 },
      { t: 'p68', a: 'hiram', plano: 'medio', lado: 10, focal: 40, dur: 0.3, mov: 'rafaga', empuje: 0.06 },
    ],
    actores: {
      vecino: { en: [0.85, 0, 0.5], mira: 'izq', pose: 'senalar', expresion: 'risa', habla: ['p63', 'p70f'],
        acciones: [{ t: 'p63', expresion: 'enfado', pose: 'senalar' }, { t: 'p66', pose: 'llamar' }, { t: 'p69', expresion: 'grito', pose: 'senalar' }] },
      hiram: { en: [-0.65, 0, 0.5], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p62', expresion: 'nervioso' }, { t: 'p66', pose: 'encoger' }, { t: 'p68', expresion: 'triste' }] },
    },
    efectos: [
      { tipo: 'enfado', junto: 'vecino', t: 'p63', dir: -1 },
      { tipo: 'sudor', sobre: 'hiram', t: 'p66', hasta: 'p70f' },
    ],
    alFotograma(_, { piezas }) { sinVende(piezas); },
  },
];
