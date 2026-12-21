// Acto 5 (planos 20-23): la consecuencia y el remate. Garaje al amanecer, la oficina del burlón solo, y las cajas «44» reluciendo.
const AMANECER = { base: 'amanecer', sol: { az: 88, el: 9, fuerza: 1.3 } };
const sol = (_t, { piezas }) => { if (piezas.rayos) piezas.rayos.visible = true; };

export default [
  // 20 · p166-p175 · «Con ese dinero hoy pagan becas y proyectos de radio»: el aficionado entrega un portátil a la joven becaria
  {
    plato: 'garaje', de: 'p164', luz: AMANECER,
    camara: [
      { pos: [-0.1, 1.0, 4.1], mira: [-0.1, 1.0, 0.5], focal: 30, empuje: 0.04 },
      { t: 'p170', pos: [-0.35, 1.0, 3.5], mira: [-0.35, 1.05, 0.5], focal: 32, empuje: 0.06 },
    ],
    actores: {
      aficionado: { en: [-0.85, 0, 0.4], mira: 'der', pose: 'ofrecer', objeto: 'portatil', expresion: 'contento',
        acciones: [{ t: 'p170', objeto: null, pose: 'jarras', expresion: 'orgulloso', bote: true }] },
      joven: { en: [0.1, 0, 0.7], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p170', objeto: 'portatil', pose: 'sostener', expresion: 'contento', bote: true }, { t: 'p174', pose: 'celebrar', expresion: 'risa' }] },
      colega: { en: [0.95, 0, 0.1], mira: 'izq', pose: 'celebrar', expresion: 'contento',
        acciones: [{ t: 'p171', expresion: 'risa', bote: true }] },
    },
    efectos: [
      { tipo: 'corazones', sobre: 'joven', t: 'p171', dur: 1.4 },
      { tipo: 'brillos', sobre: 'joven', t: 'p174', dur: 1.4, escala: 1.4 },
    ],
    alFotograma: sol,
  },
  // 21 · p176-p183 · «Los que se burlaban se quedaron sin nada»: el burlón, solo, con los bolsillos vueltos
  {
    plato: 'oficina', de: 'p177', luz: 'interior_frio', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { a: 'burlon', plano: 'americano', lado: 6, focal: 35, empuje: 0.05 },
      { t: 'p181', a: 'burlon', plano: 'primer', lado: 10, focal: 40, empuje: 0.06 },
    ],
    actores: {
      burlon: { en: 'tec', mira: 'izq', pose: 'encoger', expresion: 'triste',
        acciones: [{ t: 'p181', expresion: 'dolor', bote: true }, { t: 'p183', expresion: 'triste' }] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'burlon', t: 'p181', hasta: 'p184f' }],
  },
  // 22 · p184-p191 · «y los de las antenas, con la razón»: los tres con los brazos arriba, la antena al fondo
  {
    plato: 'garaje', de: 'p185', luz: AMANECER, transicion: 'destello',
    camara: [
      { pos: [5.0, 0.4, 7.8], mira: [5.9, 2.4, 0.0], focal: 28, empuje: 0.03 },
      { t: 'p190', pos: [5.5, 0.4, 6.8], mira: [5.9, 2.5, 0.0], focal: 28, mov: 'suave', dur: 1.4, empuje: 0.03 },
    ],
    actores: {
      aficionado: { en: [4.9, 0, 3.4], mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p189', salta: 0.25, dur: 0.5 }] },
      joven: { en: [5.9, 0, 3.7], mira: 'der', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p190', salta: 0.2, dur: 0.5 }] },
      colega: { en: [6.6, 0, 3.3], mira: 'izq', pose: 'celebrar', expresion: 'risa',
        acciones: [{ t: 'p189', salta: 0.25, dur: 0.5 }] },
    },
    efectos: [
      { tipo: 'corazones', sobre: 'aficionado', t: 'p189', dur: 1.2 },
      { tipo: 'brillos', en: 'antena', t: 'p187', dur: 1.6, escala: 1.5, desplaza: [0, 2.6, 0] },
    ],
    alFotograma: (t, c) => {
      sol(t, c);
      const a = c.piezas.antena;
      if (a && a.userData && a.userData.partes && a.userData.partes.yagi) a.userData.partes.yagi.rotation.y = t * 1.2;
    },
  },
  // 23 · p192-p200 · el remate: las cajas «44» bañadas por el sol, y el aficionado tan tranquilo
  {
    plato: 'garaje', de: 'p194', luz: { ...AMANECER, grado: { exposicion: 1.1, resplandor: 0.8 } },
    camara: [
      { pos: [0.6, 0.55, 2.3], mira: [-2.3, 1.4, -1.0], focal: 30, empuje: 0.06 },
    ],
    actores: {
      aficionado: { en: [-1.55, 0, -0.5], mira: 'der', pose: 'cruzados', expresion: 'guino', inclinacion: -4,
        acciones: [{ t: 'p202', expresion: 'contento' }, { t: 'p209', expresion: 'guino' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-2.9, 1.6, -0.9], t: 'p202', hasta: 'p211f', escala: 1.8 },
      { tipo: 'brillos', en: [-1.6, 2.3, -0.9], t: 'p205', hasta: 'p211f', escala: 1.5 },
    ],
    alFotograma: sol,
  },
];
