// acto2: el joven y la burla (planos 6-9, p42-p88). Todo en el cuarto, luz de atardecer.
// La laptop (marca `pc`) queda a la izquierda del joven; el colega entra por la derecha en el plano 9.
const PC = [-0.44, 0.924, -0.754];
// Frente de la pantalla (la laptop está girada 12°): normal y eje horizontal de la pantalla.
const N = [Math.sin(0.209), 0, Math.cos(0.209)];
const X = [Math.cos(0.209), 0, -Math.sin(0.209)];
const desdePc = (d, dx = 0, dy = 0) => [
  PC[0] + N[0] * d + X[0] * dx, PC[1] + dy, PC[2] + N[2] * d + X[2] * dx,
];
const enPc = (dx = 0, dy = 0) => [PC[0] + X[0] * dx, PC[1] + dy, PC[2] + X[2] * dx];

export default [
  // ───────── 6 · p42–p54 · «Un joven analista abre el virus en su cuarto y descubre algo raro»
  {
    plato: 'cuarto', de: 'p42', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { a: 'joven', plano: 'medio', apunta: 0.75, desplaza: [0.2, 0.04], lado: 22, altura: 4, focal: 38, empuje: 0.05 },
      { t: 'p47', a: 'joven', plano: 'medio', apunta: 0.78, desplaza: [0.17, 0.04], lado: 14, focal: 42, mov: 'suave', dur: 1.3, empuje: 0.05 },
      { t: 'p52', a: 'joven', alto: 2.1, apunta: 0.9, desplaza: [0, 0], lado: 5, focal: 40, empuje: 0.07 },
    ],
    actores: {
      joven: {
        en: 'joven', mira: 'izq', pose: 'teclear', expresion: 'pensativo', cara: [0.4, -0.2],
        acciones: [
          { t: 'p46', expresion: 'sospecha', pose: 'pensar', objeto: 'lupa', mano: 'der', cara: [0.7, -0.3] },
          { t: 'p52', expresion: 'sorpresa', pose: 'abajo', cara: [0.3, 0], bote: true },
          { t: 'p54', expresion: 'sospecha', cara: [0.7, -0.2] },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'joven', t: 'p52' },
      { tipo: 'interrogacion', junto: 'joven', t: 'p53', dir: 1 },
    ],
    alFotograma(_, { piezas }) { piezas.portatil.userData.fase(1); },
  },

  // ───────── 7 · p55–p66 · «Antes de atacar, el virus consulta una dirección hecha de puros garabatos»
  {
    plato: 'cuarto', de: 'p55', luz: 'atardecer',
    camara: [
      { pos: desdePc(0.95, -0.17, 0.1), mira: enPc(-0.17, 0.05), focal: 48, empuje: 0.04 },
      { t: 'p62', pos: desdePc(0.95, 0.18, 0.1), mira: enPc(0.18, 0.05), focal: 48, mov: 'lineal', dur: 2.3, empuje: 0.03 },
    ],
    actores: {
      joven: {
        en: 'joven', mira: 'izq', pose: 'pensar', expresion: 'sospecha', objeto: 'lupa', mano: 'der', cara: [0.7, -0.3],
        acciones: [{ t: 'p60', expresion: 'pensativo' }, { t: 'p66', expresion: 'sospecha' }],
      },
      // el virus, diminuto, pasea por el borde de arriba de la pantalla y toca la dirección
      ladron: {
        en: [enPc(-0.14, 0.12)[0], PC[1] + 0.12, PC[2] + 0.02], escala: 0.11, mira: 'der', pose: 'abajo', expresion: 'pillo', objeto: null,
        acciones: [
          { t: 'p62', anda: [enPc(0.15, 0.12)[0], PC[1] + 0.12, PC[2] + 0.02], dur: 3.3 },
          { t: 'p66', pose: 'senalar', expresion: 'codicia' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: desdePc(0.03, 0.17, 0.11), t: 'p66', dur: 0.9, escala: 0.3 },
    ],
    alFotograma(_, { piezas }) { piezas.portatil.userData.fase(1); },
  },

  // ───────── 8 · p67–p75 · «Esa dirección no existe, y nadie la ha comprado»
  {
    plato: 'cuarto', de: 'p67', luz: 'atardecer',
    camara: [
      { pos: desdePc(1.0, 0.0, 0.02), mira: enPc(0, 0), focal: 42, empuje: 0.05 },
      { t: 'p73', a: 'joven', plano: 'medio', apunta: 0.8, desplaza: [0.2, -0.02], lado: 18, altura: 3, focal: 40, empuje: 0.05 },
    ],
    actores: {
      joven: {
        en: 'joven', mira: 'izq', pose: 'pensar', expresion: 'pensativo', cara: [0.6, -0.2],
        acciones: [
          { t: 'p70', expresion: 'sospecha', cara: [0.8, -0.1] },
          { t: 'p73', pose: 'senalar', objeto: null, expresion: 'sorpresa', bote: true },
          { t: 'p75', expresion: 'pillo' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'joven', t: 'p73+0.1' },
      { tipo: 'brillos', en: desdePc(0.03, 0.05, -0.1), t: 'p75', dur: 0.9, escala: 0.5 },
    ],
    alFotograma(_, { piezas }) { piezas.portatil.userData.fase(2); },
  },

  // ───────── 9 · p76–p88 · «¿Diez dólares contra un ejército de computadoras?», se burla un colega. «¡Qué ridículo!»
  {
    plato: 'cuarto', de: 'p76', luz: 'atardecer',
    camara: [
      { a: ['joven', 'colega'], plano: 'conjunto', altura: 2, focal: 34, empuje: 0.04 },
      { t: 'p78', a: 'colega', plano: 'primer', lado: -8, focal: 40, empuje: 0.06 },
      { t: 'p83', a: 'joven', plano: 'primer', lado: 6, focal: 40, empuje: 0.05 },
      { t: 'p87', a: ['joven', 'colega'], plano: 'americano', altura: 2, focal: 34, empuje: 0.05 },
    ],
    actores: {
      joven: {
        en: 'joven', mira: 'der', pose: 'senalar', expresion: 'sorpresa', cara: [0.5, 0],
        acciones: [
          { t: 'p78', pose: 'abajo', expresion: 'serio' },
          { t: 'p83', expresion: 'triste' },
          { t: 'p86', expresion: 'enfado', pose: 'cruzados' },
        ],
      },
      colega: {
        en: 'colega', mira: 'izq', pose: 'senalar', expresion: 'risa', cara: [0.6, 0],
        habla: [['p76', 'p82f'], ['p87', 'p88f']],
        acciones: [
          { t: 'p83', pose: 'jarras', expresion: 'risa', bote: true },
          { t: 'p87', pose: 'senalar', expresion: 'risa', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'colega', t: 'p80', hasta: 'p82f' },
      { tipo: 'sudor', junto: 'joven', t: 'p83', hasta: 'p88f', dir: -1 },
      { tipo: 'enfado', junto: 'joven', t: 'p87+0.3', dir: 1 },
    ],
    alFotograma(_, { piezas }) { piezas.portatil.userData.fase(2); },
  },
];
