// Acto 1 (planos 1-5): el garaje de los radioaficionados, las cajas «44» y el arranque de la burla (oficina).
export default [
  // 1 · p0-p8 · la montaña de cajas «44» desde abajo, el aficionado delante
  {
    plato: 'garaje', de: 0, luz: 'interior_calido',
    camara: [
      { pos: [0.1, 0.4, 3.3], mira: [-1.6, 1.3, -1.8], focal: 26, empuje: 0.05 },
      { t: 'p4', pos: [-0.2, 0.5, 2.9], mira: [-1.8, 1.4, -1.8], focal: 26, mov: 'suave', dur: 2.4, empuje: 0.05 },
    ],
    actores: {
      aficionado: { en: 'aficionado', mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p3', expresion: 'sorpresa', pose: 'senalar' }, { t: 'p6', expresion: 'orgulloso', pose: 'jarras' }] },
      colega: { en: [0.2, 0, -1.7], mira: 'izq', pose: 'teclear', expresion: 'contento',
        acciones: [{ t: 'p4', expresion: 'risa' }] },
    },
    efectos: [{ tipo: 'brillos', en: [-2.4, 1.6, -1.6], t: 'p3', dur: 1.6, escala: 2.4 }],
  },
  // 2 · p9-p13 · primer plano de las cajas con polvo; el aficionado se encoge de hombros
  {
    plato: 'garaje', de: 'p9', luz: 'interior_calido',
    camara: [
      { pos: [0.2, 1.2, 2.4], mira: [-1.8, 1.2, -1.5], focal: 28, empuje: 0.07 },
    ],
    actores: {
      aficionado: { en: [-0.9, 0, -0.5], mira: 'izq', pose: 'encoger', expresion: 'aburrido',
        acciones: [{ t: 'p12', expresion: 'neutro', bote: true }] },
    },
    efectos: [{ tipo: 'polvo', en: [-2.0, 0.9, -1.0], t: 'p11', dur: 1.4, escala: 2.6 }],
  },
  // 3 · p14-p20 · «1981»: el colega entra por la puerta con un pergamino
  {
    plato: 'garaje', de: 'p14', luz: 'interior_calido',
    camara: [
      { pos: [-0.5, 1.4, 3.6], mira: [2.0, 1.3, 0.6], focal: 26, empuje: 0.04 },
      
    ],
    actores: {
      colega: { en: [4.6, 0, 0.8], mira: 'izq', pose: 'ofrecer', objeto: 'pergamino', expresion: 'contento',
        acciones: [{ t: 'p14', anda: [2.4, 0, 0.5], dur: 1.6 }, { t: 'p18', mira: 'izq', pose: 'ofrecer' }] },
      aficionado: { en: [1.1, 0, 0.1], mira: 'der', pose: 'jarras', expresion: 'neutro',
        acciones: [{ t: 'p16', expresion: 'sorpresa' }, { t: 'p20', expresion: 'contento', pose: 'senalar' }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'aficionado', t: 'p20' }],
  },
  // 4 · p21-p30 · se manda por radio: teclea, la antena lanza ondas
  {
    plato: 'garaje', de: 'p21', luz: 'interior_calido',
    camara: [
      { pos: [0.0, 1.5, 1.9], mira: [-0.1, 1.2, -2.0], focal: 26, empuje: 0.05 },
      { t: 'p26', pos: [2.4, 1.3, -1.5], mira: [6.3, 3.5, -1.8], focal: 26, dur: 0.35, empuje: 0.03 },
    ],
    actores: {
      aficionado: { en: [-0.85, 0, -1.6], mira: 'der', pose: 'teclear', expresion: 'contento',
        acciones: [{ t: 'p27', expresion: 'risa' }] },
      colega: { en: [0.5, 0, -1.2], mira: 'izq', pose: 'celebrar', expresion: 'contento' },
    },
    efectos: [
      { tipo: 'onda', en: [6.3, 4.2, -1.9], t: 'p27', dur: 1.4, escala: 2.2 },
      { tipo: 'notas', en: [6.0, 3.4, -1.6], t: 'p29', dur: 1.1, escala: 1.6 },
    ],
  },
  // 5 · p31-p39 · oficina: el burlón y la oficinista se parten de risa
  {
    plato: 'oficina', de: 'p31', luz: 'interior_frio', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [0.85, 1.3, 1.4], mira: [0.85, 1.1, -1.4], focal: 22, empuje: 0.05 },
      { t: 'p37', pos: [0.9, 1.4, 1.0], mira: [0.85, 1.2, -1.6], focal: 26, mov: 'suave', dur: 1.2, empuje: 0.06 },
    ],
    actores: {
      burlon: { en: 'tec', mira: 'der', pose: 'senalar', expresion: 'risa',
        acciones: [{ t: 'p36', pose: 'jarras', expresion: 'risa' }, { t: 'p39', pose: 'senalar', expresion: 'risa', bote: true }] },
      oficinista: { en: [1.3, 0, -0.9], mira: 'izq', pose: 'abajo', expresion: 'risa',
        acciones: [{ t: 'p35', expresion: 'llorando' }, { t: 'p38', bote: true }] },
    },
  },
];
