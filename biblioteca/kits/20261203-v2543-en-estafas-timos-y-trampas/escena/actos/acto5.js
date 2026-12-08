// Acto 5 · el pago, la vergüenza y el remate (planos 20–24, p164–p207). Calle de París (día y noche) y el Campo de Marte
// al amanecer.
import { suave, rampa, pulso } from '../ayudas.js';

const NOCHE = 'noche';
const AMANECER = 'amanecer';

export default [
  // 20 · «El chatarrero paga, y él se larga a Viena con el dinero.»
  {
    plato: 'calle', de: 'p170', transicion: 'barrido',
    camara: [
      { pos: [0.05, 2.0, 3.6], mira: [0.6, 1.2, -6], focal: 26, empuje: 0.03 },
      // el pago: se acerca al maletín que cambia de manos
      { t: 'p171', pos: [0.0, 1.75, 3.3], mira: [0.0, 1.15, -1.5], focal: 30, mov: 'suave', dur: 0.8, empuje: 0.04 },
      // se larga: la cámara corre detrás del conde hacia la flecha VIENA
      { t: 'p174', a: 'conde', plano: 'conjunto', lado: 4, altura: 6, apunta: 0.45, desplaza: [-0.12, 0], focal: 30, sigue: true, mov: 'suave', dur: 0.7, empuje: 0 },
    ],
    actores: {
      chatarrero: { en: 'chatarrero', mira: 'der', pose: 'ofrecer', objeto: 'maletin', expresion: 'contento',
        acciones: [
          { t: 'p172', objeto: null, pose: 'frotar', expresion: 'risa', bote: true },   // ya es dueño de la torre
          { t: 'p176', pose: 'saludar', expresion: 'contento' },                       // le dice adiós, feliz
        ] },
      conde: { en: 'conde', mira: 'izq', pose: 'abajo', expresion: 'codicia',
        acciones: [
          { t: 'p172', objeto: 'maletin', mano: 'der', pose: 'sostener', expresion: 'risa', bote: true },
          { t: 'p173', mira: 'der', expresion: 'pillo' },
          { t: 'p173+0.15', anda: [3.3, 0, -15.5], dur: 1.75, expresion: 'risa' },        // sale corriendo
        ] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'conde', ancla: 'manoDer', t: 'p172', n: 8, dur: 0.9, escala: 0.5, desplaza: [0, -0.8, 0.3] },
      { tipo: 'velocidad', actor: 'conde', ancla: 'pecho', t: 'p176', hasta: 'p182' },
      { tipo: 'polvo', en: [0.9, 0, 0.1], t: 'p173+0.2' },
    ],
  },

  // 21 · «¿Y la policía? Nada: le»
  {
    plato: 'calle', de: 'p182', luz: NOCHE, transicion: 'fundido',
    camara: [
      { pos: [-1.0, 1.45, -5.75], mira: [-6.6, 1.55, -6.55], focal: 34, empuje: 0.05 },
      { t: 'p185', pos: [-1.9, 1.5, -6.2], mira: [-6.4, 1.55, -7.0], focal: 36, empuje: 0.08 },   // «Nada»: al gendarme
    ],
    actores: {
      gendarme: { en: 'gendarme', mira: 'der', pose: 'cruzados', expresion: 'dormido',
        acciones: [
          { t: 'p184', inclinacion: 7 },                          // da una cabezada
          { t: 'p185', inclinacion: -3, bote: true },             // ronquido
          { t: 'p186', inclinacion: 9, cara: [0.2, -0.4] },       // y vuelve a caer
        ] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'gendarme', t: 'p182', hasta: 'p188' },
      { tipo: 'zetas', sobre: 'gendarme', t: 'p185', escala: 1.4 },
    ],
  },

  // 22 · «da vergüenza confesar que sobornó al gobierno para comprar la Torre Eiffel.»
  {
    plato: 'calle', de: 'p188', luz: NOCHE,
    camara: [
      { pos: [2.3, 1.4, -8.5], mira: [4.4, 1.5, -14.3], focal: 45, empuje: 0.04 },   // crítica: el chatarrero más al centro
      { t: 'p191', pos: [2.75, 1.45, -9.5], mira: [4.5, 1.5, -14.3], focal: 45, mov: 'suave', dur: 1.2, empuje: 0.05 },  // «sobornó»
      // «la Torre Eiffel»: la cámara sube a la torre iluminada
      { t: 'p196', pos: [2.6, 2.2, -8.0], mira: [32, 50, -135], focal: 40, mov: 'suave', dur: 0.75, empuje: 0.006 },
    ],
    actores: {
      chatarrero: { en: 'esconde', mira: 'izq', pose: 'taparse', expresion: 'nervioso',
        acciones: [
          { t: 'p189', expresion: 'llorando' },
          { t: 'p191', tiembla: true, dur: 0.6, expresion: 'llorando' },
          { t: 'p193', cara: [-0.7, 0.1], expresion: 'nervioso' },   // mira de reojo por si alguien lo ve (sin girar la tarjeta)
          { t: 'p194', cara: [0, 0], expresion: 'llorando' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'chatarrero', t: 'p188', hasta: 'p196' },
      { tipo: 'brillos', en: [32, 50, -135], t: 'p197', escala: 6 },
    ],
  },

  // 23 · «Así que, meses después, vuelve a París»
  {
    plato: 'torre', de: 'p200', luz: AMANECER, transicion: 'fundido', multitudes: [], radioSombra: 60,
    camara: [
      { a: 'conde', plano: 'entero', altura: -10, apunta: 0.5, focal: 22, sigue: true, empuje: 0 },   // crítica: más cerca y siguiéndolo
      { t: 'p205', a: 'conde', plano: 'americano', altura: -12, apunta: 0.55, focal: 22, sigue: true, dur: 0.4, empuje: 0 },
    ],
    actores: {
      conde: { en: [-0.25, 0, -10.6], mira: 'der', objeto: 'maletin', mano: 'der', pose: 'sostener', expresion: 'pillo',
        acciones: [
          { t: 'p200', anda: [0, 0, -8.0], dur: 2.9 },             // vuelve por el camino, hacia cámara
          { t: 'p205', expresion: 'orgulloso', bote: true },
          { t: 'p207', expresion: 'pillo', cara: [0, 0.2] },
        ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'conde', ancla: 'manoDer', t: 'p205', n: 8 },
    ],
    // el cartel SE VENDE aún no está: lo vuelve a colgar en el plano 24
    alFotograma(_, { piezas }) { if (piezas.cartel) piezas.cartel.visible = false; },
  },

  // 24 · «con el mismo truco, a venderla otra vez.» El cartel SE VENDE vuelve a su sitio; la cola de chatarreros nuevos.
  {
    plato: 'torre', de: 'p208', luz: AMANECER, multitudes: ['cola'], radioSombra: 60,
    camara: [
      { pos: [2.1, 1.7, -18.3], mira: [2.0, 2.8, -30.5], focal: 22, empuje: 0.03 },   // crítica: la cola entera a la derecha
      // remate: ráfaga corta hacia el conde que guiña, con la cola aún en cuadro
      { t: 'p215', pos: [1.9, 1.6, -20.6], mira: [1.9, 2.5, -30.5], focal: 22, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p211', fuerza: 0.8 }],
    actores: {
      conde: { en: [0.3, 0, -27.4], mira: 'der', pose: 'arriba', expresion: 'pillo',
        acciones: [
          { t: 'p211', pose: 'jarras', expresion: 'orgulloso', bote: true },   // el cartel ya cuelga
          { t: 'p215', pose: 'senalar', mira: 'der', expresion: 'guino', cara: [0, 0.15], bote: true },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [-2.8, 0, -31], t: 'p211' },
      { tipo: 'polvo', en: [2.8, 0, -31], t: 'p211' },
      { tipo: 'brillos', en: [0, 5.2, -30.8], t: 'p212', escala: 1.6 },
      { tipo: 'exclamacion', en: [2.6, 2.05, -28.6], t: 'p215' },
      { tipo: 'monedas', en: [3.6, 2.0, -30.2], t: 'p215+0.1', n: 10 },
    ],
    // el cartel baja del cielo hasta su sitio (entre p200 y p202) con un pequeño rebote
    alFotograma(_, { t, piezas }) {
      const c = piezas.cartel;
      if (!c) return;
      const k = suave(t, 'p208', 'p211');
      const rebote = pulso(t, 'p211', 'p211+0.28') * 0.25;
      c.position.y = 7.5 * (1 - k) + rebote;
      c.rotation.z = (1 - rampa(t, 'p208', 'p211')) * 0.12;
    },
  },
];
