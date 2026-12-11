// acto 2 · la burla y la escalada (P06–P10, p47–p90): la tienda del zar (el príncipe vuelve riéndose, los generales brindan)
// y la colina por la mañana (las columnas rusas bajan por la ladera y la cima se queda vacía).
import { T, suave } from '../ayudas.js';
import { Multitud } from '../motor/src/multitud.js';
import { perfilColina } from '../piezas/colina-monte.js';

// altura real de la colina en (x, z) (la misma fórmula que el plató colina)
const hh = (x, z) => { const u = Math.hypot(x / 16, (z + 12) / 12); return u >= 1 ? 0 : perfilColina(u, 5); };
const sobre = (x, z, dy = 0) => [x, +(hh(x, z) + dy).toFixed(2), z];

// El plató fija la posición de una multitud en su definición y solo `mueve` (de plató) la desplaza. Aquí las columnas se
// colocan a mano en cada fotograma; para que un plano de otro acto que use la misma multitud no la herede desplazada
// (los fotogramas se piden salteados), cada fotograma empieza con ella en su sitio de montaje.
if (!Multitud.prototype.__reposoActo2) {
  const actualizar = Multitud.prototype.actualizar;
  Multitud.prototype.actualizar = function (...args) {
    if (!this.def.mueve && this.en) { this.grupo.position.set(this.en[0], this.en[1], this.en[2]); this.grupo.scale.set(1, 1, 1); }
    return actualizar.apply(this, args);
  };
  Multitud.prototype.__reposoActo2 = true;
}
const pon = (nombre, [x, y, z], k = 1) => {
  const m = window.__corto.multitudes['colina/' + nombre];
  m.grupo.position.set(x, y, z); m.grupo.scale.set(k, k, k); m.grupo.updateMatrixWorld(true);
};

// La columna rusa (14 filas de fondo; la fila de en medio queda a 2,73 m sobre el pie de la formación): baja por la
// ladera de la colina siguiendo el terreno, de p70 a p90, y se corre un poco hacia la derecha.
const COL = { z0: -8, vz: 1.34, x0: -4.6, vx: 0.8 };
const columna = (t) => {
  const s = Math.max(0, t - T('p70'));
  const x = COL.x0 + COL.vx * s, z = COL.z0 + COL.vz * s;
  return [x, hh(x, z) - 2.73 + 0.02, z];
};

export default [
  // ───────── P06 · p47–p55 · «El zar manda a un príncipe, que vuelve riéndose.»
  // El zar, en su trono, señala la puerta; el príncipe sale y en «vuelve» (p54) entra riendo a carcajadas.
  {
    plato: 'tienda', de: 'p47', transicion: 'fundido', luz: 'interior_calido',
    camara: [
      { pos: [-1.3, 1.6, 4.9], mira: [-2.7, 1.55, -0.6], focal: 27, empuje: 0.045 },
      { t: 'p54', a: 'principe', plano: 'medio', lado: -8, apunta: 0.75, sigue: true, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      zar: { en: 'zar', mira: 'izq', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p52', pose: 'cruzados', expresion: 'serio' }, { t: 'p54+0.1', expresion: 'sorpresa', bote: true }, { t: 'p55', expresion: 'sospecha' }] },
      principe: { en: [-1.5, 0, 1.2], mira: 'izq', pose: 'senalar', expresion: 'orgulloso',
        acciones: [
          { t: 'p49', anda: [-4.25, 0, 0.1], dur: 1.15 },
          { t: 'p51+0.2', visible: false },
          { t: 'p54', en: [-3.9, 0, 0.1], visible: true, mira: 'der', pose: 'encoger', expresion: 'risa', anda: [-1.1, 0, 1.3], dur: 1.0 },
          { t: 'p55', pose: 'senalar' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'zar', t: 'p54+0.15', dur: 0.8 },
      { tipo: 'notas', sobre: 'principe', t: 'p55', hasta: 'p56' },
    ],
  },

  // ───────── P07 · p56–p63 · «¡Napoleón está temblando! ¡Con nuestra vanguardia le basta!»
  // Primer plano del príncipe, nariz en alto, riéndose y señalando por encima del hombro; los generales le siguen la risa.
  {
    plato: 'tienda', de: 'p56', luz: 'interior_calido',
    camara: [
      { pos: [-0.9, 1.65, 4.3], mira: [0.7, 1.55, 1.0], focal: 40, empuje: 0.06 },
      { t: 'p59', pos: [-0.2, 1.5, 5.8], mira: [1.7, 1.45, 0.6], focal: 32, mov: 'suave', dur: 0.8, empuje: 0.05 },
    ],
    actores: {
      principe: { en: [0.5, 0, 1.0], mira: 'der', pose: 'senalar', expresion: 'risa', habla: ['p56', 'p63f'],
        acciones: [{ t: 'p58', expresion: 'orgulloso', bote: true }, { t: 'p61', expresion: 'risa', bote: true }] },
      general1: { en: [1.9, 0, 0.3], mira: 'izq', pose: 'arriba', expresion: 'risa',
        acciones: [{ t: 'p57', bote: true }, { t: 'p62', salta: 0.15 }] },
      general2: { en: [2.8, 0, 0.7], mira: 'izq', pose: 'abajo', expresion: 'risa',
        acciones: [{ t: 'p58', pose: 'encoger', bote: true }, { t: 'p61', bote: true }] },
      general3: { en: [3.3, 0, -0.2], mira: 'izq', pose: 'abajo', expresion: 'risa',
        acciones: [{ t: 'p59', bote: true }] },
    },
    efectos: [
      { tipo: 'notas', sobre: 'principe', t: 'p57', hasta: 'p60' },
      { tipo: 'notas', sobre: 'general1', t: 'p58', hasta: 'p60' },
      { tipo: 'exclamacion', sobre: 'principe', t: 'p62', dur: 0.8 },
    ],
  },

  // ───────── P08 · p64–p69 · «Los generales aliados se creen ganadores,»
  // Los tres generales ante la mesa del mapa brindan con copas doradas; el zar, al fondo, asiente contento.
  {
    plato: 'tienda', de: 'p64', luz: 'interior_calido',
    camara: [
      { pos: [1.0, 1.5, 4.4], mira: [2.5, 1.3, 0.3], focal: 32, empuje: 0.05 },
      { t: 'p67', pos: [4.7, 1.45, 5.4], mira: [0.0, 1.7, -1.4], focal: 28, dur: 0.4, empuje: 0.04 },
    ],
    actores: {
      general1: { en: [1.7, 0, 0.5], mira: 'der', pose: 'celebrar', expresion: 'risa', objeto: 'taza',
        acciones: [{ t: 'p64+0.1', salta: 0.12 }, { t: 'p67', pose: 'arriba', bote: true }] },
      general2: { en: [2.7, 0, 0.9], mira: 'izq', pose: 'celebrar', expresion: 'risa', objeto: 'taza', mano: 'der',
        acciones: [{ t: 'p66', salta: 0.12 }, { t: 'p67', pose: 'arriba', bote: true }] },
      general3: { en: [3.5, 0, 0.3], mira: 'izq', pose: 'celebrar', expresion: 'risa', objeto: 'taza',
        acciones: [{ t: 'p65', bote: true }, { t: 'p67', pose: 'arriba', bote: true }] },
      zar: { en: 'zar', mira: 'der', pose: 'cruzados', expresion: 'neutro',
        acciones: [{ t: 'p66', expresion: 'contento', bote: true }, { t: 'p68', expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'general1', ancla: 'manoDer', t: 'p67', dur: 0.8 },
      { tipo: 'brillos', actor: 'general2', ancla: 'manoDer', t: 'p67', dur: 0.8 },
      { tipo: 'brillos', actor: 'general3', ancla: 'manoDer', t: 'p67+0.1', dur: 0.8 },
    ],
  },

  // ───────── P09 · p70–p79 · «bajan de la colina y van por su flanco débil.»
  // Mañana: la columna rusa baja por la ladera hacia la derecha, de cara al pequeño grupo francés del flanco.
  {
    plato: 'colina', de: 'p70', luz: 'dia', transicion: { tipo: 'barrido', sentido: 'izq' }, multitudes: ['rusos', 'franceses'],
    camara: [
      { pos: [-7.5, 3.2, 17], mira: [1.5, 2.0, -4], focal: 26, empuje: 0.035 },
      { t: 'p76', pos: [-3.5, 2.6, 17], mira: [8.5, 1.4, -3], focal: 26, mov: 'suave', dur: 1.6, empuje: 0.03 },
    ],
    actores: {
      general1: { en: sobre(-4.3, 0.2), mira: 'der', pose: 'senalar', expresion: 'pillo',
        acciones: [{ t: 'p70', anda: sobre(-2.6, 2.4), dur: 2.2 }, { t: 'p78', expresion: 'codicia', bote: true }] },
    },
    efectos: [
      { tipo: 'polvo', en: sobre(-3.2, 1.2), t: 'p74', dur: 1.4, escala: 1.6 },
      { tipo: 'exclamacion', sobre: 'general1', t: 'p78', dur: 0.8 },
    ],
    alFotograma(_, { t }) {
      pon('rusos', columna(t));
      pon('franceses', [15.5, 0, -3.5], 0.55);
    },
  },

  // ───────── P10 · p80–p90 · «Cada columna rusa que baja deja un hueco en el centro.»
  // La cima vista de frente: la columna baja y la cumbre se va quedando vacía (el lazo desaparece con el último soldado).
  {
    plato: 'colina', de: 'p80', luz: 'dia', multitudes: ['rusos'],
    camara: [
      { pos: [0.6, 1.5, 15], mira: [0, 4.2, -10], focal: 24, empuje: 0.04 },
      { t: 'p87', pos: [0.2, 2.2, 7.5], mira: [0, 5.3, -12], focal: 26, dur: 0.45, empuje: 0.05 },
    ],
    actores: {
      general1: { en: sobre(1.6, -3), mira: 'izq', pose: 'abajo', expresion: 'sorpresa', cara: [0.2, 0.9],
        acciones: [{ t: 'p85', expresion: 'miedo', bote: true }, { t: 'p87', cara: [0, 0.2], pose: 'rascar', expresion: 'sospecha' }] },
    },
    efectos: [
      { tipo: 'polvo', en: sobre(-2.5, -2), t: 'p83', dur: 1.4, escala: 1.6 },
      { tipo: 'polvo', en: [0, 5.1, -12], t: 'p87', dur: 1.0, escala: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      pon('rusos', columna(t));
      // el lazo de la cima se va con el último soldado, en «hueco»
      const k = 1 - suave(t, 'p87', 'p87+0.25');
      if (piezas.lazo) { piezas.lazo.scale.setScalar(Math.max(0.001, k)); piezas.lazo.visible = k > 0.01; }
    },
  },
];
