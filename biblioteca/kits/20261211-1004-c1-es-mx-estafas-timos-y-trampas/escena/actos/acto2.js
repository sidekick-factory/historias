// acto2 — planos 6 a 11 (p39–p94): reclutar y la burla. Calle (6, 7), campo de tiro (8), plaza (9), despacho (10, 11).

// ---------------------------------------------------------------------------------------------------------------------
// 6 · calle · día · p39–p49: cuatro soldados marchan de derecha a izquierda y se paran en seco ante el zapatero
// ---------------------------------------------------------------------------------------------------------------------
const SOLD4 = ['soldado', 'soldado2', 'soldado3', 'soldado4'];
const FIN4 = [1.3, 2.1, 2.9, 3.7];          // x donde se paran (el primero, en `soldados_fin`)
const marchan = (i) => ({
  en: [FIN4[i] + 3.0, 0, 0.6 + (i % 2) * 0.12], mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'serio',
  acciones: [
    { t: 'p39', anda: [FIN4[i], 0, 0.6 + (i % 2) * 0.12], dur: 1.55 },
    { t: 'p48', expresion: 'sorpresa', bote: true },
  ],
});

const plano6 = {
  plato: 'calle', de: 'p39', luz: 'dia', transicion: 'corte',
  camara: [
    { pos: [1.6, 1.3, 6.3], mira: [1.6, 0.55, 0.6], focal: 24, empuje: 0.015 },
    { t: 'p47', pos: [0.55, 1.2, 4.3], mira: [0.55, 0.85, 0.6], focal: 28, empuje: 0.03 },
  ],
  actores: {
    zapatero: {
      en: [-0.3, 0, 1.6], mira: 'der', pose: 'jarras', expresion: 'orgulloso',
      acciones: [
        { t: 'p41', expresion: 'nervioso' },                      // «mal»: el uniforme no le cierra
        { t: 'p43', pose: 'alto', expresion: 'orgulloso', bote: true },   // «paró»
      ],
    },
    ...Object.fromEntries(SOLD4.map((n, i) => [n, marchan(i)])),
  },
  efectos: [
    { tipo: 'polvo', en: [1.2, 0, 0.8], t: 'p48', escala: 1.3 },
    { tipo: 'exclamacion', sobre: 'soldado', t: 'p48+0.1' },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------
// 7 · calle · día · p50–p55: «¡Síganme!» y lo siguen
// ---------------------------------------------------------------------------------------------------------------------
const plano7 = {
  plato: 'calle', de: 'p50', luz: 'dia', transicion: 'corte',
  camara: [
    { a: 'zapatero', alto: 1.9, lado: -16, altura: 3, focal: 40, apunta: 0.62, empuje: 0.05 },
    { t: 'p53', pos: [1.6, 1.3, 6.7], mira: [1.6, 0.55, 0.6], focal: 24, empuje: 0 },
    { t: 'p53+0.25', pos: [0.2, 1.3, 6.7], mira: [0.2, 0.55, 0.6], focal: 24, mov: 'lineal', dur: 0.5 },
  ],
  actores: {
    zapatero: {
      en: [-0.3, 0, 1.6], mira: 'der', pose: 'senalar', expresion: 'grito', habla: ['p50', 'p52f'],
      acciones: [
        { t: 'p53', gira: true, pose: 'senalar', expresion: 'orgulloso' },
        { t: 'p53+0.15', anda: [-5.3, 0, 1.6], vel: 1.9 },
      ],
    },
    ...Object.fromEntries(SOLD4.map((n, i) => [n, {
      en: [FIN4[i], 0, 0.6 + (i % 2) * 0.12], mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'sorpresa',
      acciones: [
        { t: 'p51', expresion: 'serio', bote: true },
        { t: 'p53+' + (0.05 * i).toFixed(2), bote: 0.8, expresion: 'serio' },
        { t: 'p53+' + (0.15 + 0.05 * i).toFixed(2), anda: [FIN4[i] - 6.0, 0, 0.6 + (i % 2) * 0.12], vel: 1.9 },
      ],
    }])),
  },
  efectos: [
    { tipo: 'velocidad', sobre: 'zapatero', t: 'p51', dur: 0.8 },
    { tipo: 'exclamacion', sobre: 'soldado', t: 'p53+0.05' },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------
// 8 · campo · día · p56–p67: seis tiradores dejan de disparar al ver pasar al capitán; nadie pide un papel
// ---------------------------------------------------------------------------------------------------------------------
const TIR = [['soldado6', -2.125], ['soldado5', -1.275], ['soldado3', -0.425], ['soldado', 0.425], ['soldado2', 1.275], ['soldado4', 2.125]];
const X0 = 3.2, V8 = 2.4;
const tras = (x) => 'p56+' + Math.max(0, (X0 - x) / V8 - 0.1).toFixed(2);   // cuando el capitán ya ha pasado ante el tirador
const plano8 = {
  plato: 'campo', de: 'p56', luz: 'dia', transicion: 'corte',
  camara: [
    { pos: [0.2, 1.6, 8.4], mira: [0.2, 0.3, 0], focal: 28, empuje: 0.02 },
    { t: 'p64', pos: [0.85, 1.3, 3.8], mira: [0.85, 0.9, 0], focal: 30, empuje: 0.04 },
  ],
  actores: {
    zapatero: {
      en: [X0, 0, 1.9], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
      acciones: [
        { t: 'p56', anda: [-3.8, 0, 1.9], vel: V8 },
      ],
    },
    ...Object.fromEntries(TIR.map(([n, x], i) => [n, {
      en: [x, 0, 0], mira: i % 2 ? 'izq' : 'der', pose: 'sostener', objeto: 'lanza', expresion: 'serio',
      acciones: [
        { t: 'p56', expresion: 'sorpresa', mira: 'der' },
        { t: tras(x), pose: 'saludar', expresion: 'serio', mira: 'der', bote: true },
        ...(n === 'soldado6' ? [
          { t: 'p64', objeto: 'pergamino', pose: 'sostener', expresion: 'sospecha', mira: 'der' },
          { t: 'p66', pose: 'encoger', expresion: 'neutro' },
        ] : []),
        ...(n === 'soldado5' ? [{ t: 'p65', pose: 'encoger', expresion: 'nervioso' }] : []),
      ],
    }])),
  },
  efectos: [
    { tipo: 'exclamacion', sobre: 'soldado3', t: 'p56' },
    { tipo: 'exclamacion', sobre: 'soldado', t: 'p56+0.15' },
    { tipo: 'polvo', en: [2.4, 0, 1.9], t: 'p58', escala: 1.1 },
    { tipo: 'interrogacion', sobre: 'soldado5', t: 'p65+0.1' },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------
// 9 · plaza · día · p68–p73: la tropa marcha al ayuntamiento tras el zapatero
// ---------------------------------------------------------------------------------------------------------------------
const plano9 = {
  plato: 'plaza', de: 'p68', luz: 'dia', transicion: 'barrido', multitudes: ['tropa_marcha'],
  camara: [
    { pos: [6.5, 1.0, 4.8], mira: [-0.5, 1.3, 1.6], focal: 26, empuje: 0 },
    { t: 'p70', pos: [5.2, 1.0, 2.2], mira: [-0.6, 1.4, -0.4], focal: 26, mov: 'suave', dur: 1.8 },
  ],
  actores: {
    zapatero: {
      en: [0.2, 0, 2.7], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
      acciones: [
        { t: 'p68', anda: [0.2, 0, -0.9], vel: 1.8, mira: 'izq' },
        { t: 'p70', pose: 'senalar' },
      ],
    },
  },
  efectos: [
    { tipo: 'polvo', en: [0.4, 0, 3.4], t: 'p68+0.1', escala: 1.2 },
    { tipo: 'polvo', en: [-0.2, 0, 1.4], t: 'p69+0.3', escala: 1.2 },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------
// 10 · despacho · p74–p84: el alcalde, furioso, golpea la mesa
// ---------------------------------------------------------------------------------------------------------------------
const SOLD_DESP = {
  soldado: { en: 'sol_izq', mira: 'der', pose: 'sostener', objeto: 'lanza', expresion: 'serio' },
  soldado2: { en: 'sol_der', mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'serio' },
};
const plano10 = {
  plato: 'despacho', de: 'p74', luz: 'interior_calido', transicion: 'corte',
  camara: [
    { a: 'alcalde', plano: 'medio', lado: -12, focal: 35, empuje: 0.05 },
    { t: 'p78', a: ['alcalde', 'tesorero'], plano: 'americano', lado: -6, altura: 3, focal: 35, empuje: 0.04 },
    { t: 'p81', a: ['alcalde', 'zapatero'], plano: 'americano', lado: 10, altura: 2, focal: 35, empuje: 0.04 },
  ],
  sacudidas: [{ t: 'p78', fuerza: 1.4 }],
  actores: {
    alcalde: {
      en: 'alcalde', mira: 'der', pose: 'jarras', expresion: 'enfado', habla: ['p78', 'p84f'],
      acciones: [
        { t: 'p76', pose: 'abrir' },
        { t: 'p78', pose: 'senalar', bote: 1.4 },
        { t: 'p81', mira: 'der' },
      ],
    },
    tesorero: {
      en: 'tesorero', mira: 'izq', pose: 'encoger', expresion: 'nervioso',
      acciones: [{ t: 'p78', expresion: 'miedo', bote: true }, { t: 'p81', pose: 'taparse' }],
    },
    zapatero: {
      en: 'zapa', mira: 'izq', pose: 'jarras', expresion: 'neutro',
      acciones: [{ t: 'p82', expresion: 'serio' }],
    },
    ...SOLD_DESP,
  },
  efectos: [
    { tipo: 'enfado', junto: 'alcalde', t: 'p77', dur: 1.8 },
    { tipo: 'sudor', sobre: 'tesorero', t: 'p79', hasta: 'p84' },
    { tipo: 'estrellas', en: [-1.3, 0.9, -2.0], t: 'p78', escala: 0.7, dur: 0.5 },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------
// 11 · despacho · p85–p94: «Ellos son mi orden»
// ---------------------------------------------------------------------------------------------------------------------
const plano11 = {
  plato: 'despacho', de: 'p85', luz: 'interior_calido', transicion: 'corte',
  camara: [
    { a: ['zapatero', 'alcalde'], plano: 'medio', lado: 12, altura: 1, focal: 35, empuje: 0.045 },
    { t: 'p91', a: ['alcalde', 'zapatero', 'soldado'], plano: 'americano', lado: -6, altura: 1, focal: 32, mov: 'rafaga', empuje: 0.03 },
  ],
  actores: {
    zapatero: {
      en: 'zapa', mira: 'izq', pose: 'jarras', expresion: 'neutro', habla: ['p91', 'p94f'],
      acciones: [
        { t: 'p85', expresion: 'orgulloso' },
        { t: 'p87', pose: 'senalar', mira: 'izq' },
        { t: 'p90', pose: 'ofrecer', mira: 'der', bote: true },
        { t: 'p91', expresion: 'orgulloso' },
      ],
    },
    alcalde: {
      en: 'alcalde', mira: 'der', pose: 'senalar', expresion: 'enfado',
      acciones: [{ t: 'p88', expresion: 'sospecha', pose: 'jarras' }, { t: 'p91', expresion: 'sorpresa', pose: 'abajo', bote: true }, { t: 'p93', expresion: 'miedo' }],
    },
    tesorero: {
      en: 'tesorero', mira: 'izq', pose: 'encoger', expresion: 'miedo',
      acciones: [{ t: 'p91', pose: 'taparse', expresion: 'sorpresa' }],
    },
    soldado: { ...SOLD_DESP.soldado, acciones: [{ t: 'p88', bote: 0.8, expresion: 'serio' }, { t: 'p91', pose: 'sostener', bote: true }] },
    soldado2: { ...SOLD_DESP.soldado2, acciones: [{ t: 'p90', bote: 0.8 }, { t: 'p91', bote: true }] },
  },
  efectos: [
    { tipo: 'brillos', sobre: 'soldado', t: 'p88' },
    { tipo: 'exclamacion', sobre: 'alcalde', t: 'p92' },
    { tipo: 'sudor', sobre: 'tesorero', t: 'p91', hasta: 'p94f' },
  ],
};

export default [plano6, plano7, plano8, plano9, plano10, plano11];
