// acto2 (planos 6-11): la burla y la escalada. Oficina (6, 7, 10, 11) y calle (8, 9).
// p40 «Dieciséis millones…» → justo antes de p97 («Pero buena parte…», acto3).

// la pizarra con las antenas del plano 7: no existe en el plató, se crea la primera vez y vive oculta en reposo
const pizarraDe = (plato, piezas) => {
  if (!piezas.pizarra) {
    const g = plato.pon(['pizarra', { texto: '1 ANTENNA = 1 IP', pie: true, en: [-0.6, 0, -0.95], escala: 0.8, gira: 8, id: 'pizarra' }]);
    plato.reposo(g, { visible: false });
    // tres antenitas parabólicas encima de la pizarra, «una a cada antena»
    for (const [i, x] of [-0.4, 0, 0.4].entries()) {
      const a = plato.pon(['antena', { en: [-0.6 + x, 1.1, -0.95], escala: 0.34, id: 'pizarra_antena' + i }]);
      plato.reposo(a, { visible: false });
    }
  }
  return piezas.pizarra;
};

export default [
  // ---- 6 · p40–p48 · primer del burlón, señalando a cámara
  {
    plato: 'oficina', de: 'p43',
    camara: [
      { a: 'burlon', alto: 1.6, lado: 15, apunta: 0.86, desplaza: [0, 0.14], focal: 40, empuje: 0.06 },
      { t: 'p47', a: 'burlon', alto: 1.6, lado: -14, apunta: 0.86, desplaza: [0, 0.14], focal: 40, empuje: 0.08, dur: 0.25 },   // «tipos con antenas»: golpe
    ],
    actores: {
      burlon: { en: 'tec', pose: 'senalar', expresion: 'sospecha', habla: ['p43', 'p49f'],
        acciones: [{ t: 'p47', expresion: 'risa', mira: 'izq' }] },
      oficinista: { en: [1.7, 0, -1.0], expresion: 'risa', mira: 'izq' },
    },
  },

  // ---- 7 · p49–p56 · «¿Les van a poner una a cada antena?»: pizarra, burlón señala, la oficinista llora de risa
  {
    plato: 'oficina', de: 'p50',
    camara: [
      { pos: [-0.05, 2.3, 2.5], mira: [-0.05, 0.8, -1.4], focal: 24, empuje: 0.03 },
      { t: 'p53', pos: [0.05, 2.1, 2.0], mira: [0.05, 0.9, -1.4], focal: 24, empuje: 0.03, dur: 0.35 },
    ],
    actores: {
      burlon: { en: 'tec', pose: 'senalar', expresion: 'risa', mira: 'izq', habla: ['p50', 'p56f'],
        acciones: [{ t: 'p53', pose: 'jarras', expresion: 'guino', mira: 'izq' }] },
      oficinista: { en: [1.25, 0, -1.2], mira: 'izq', expresion: 'risa',
        acciones: [{ t: 'p55', expresion: 'llorando', tiembla: true, dur: 1.0 }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'burlon', t: 'p53' },
    ],
    sacudidas: [{ t: 'p56', fuerza: 0.7 }],
    alFotograma(tl, { plato, piezas }) {
      pizarraDe(plato, piezas);
      for (const id of ['pizarra', 'pizarra_antena0', 'pizarra_antena1', 'pizarra_antena2']) if (piezas[id]) piezas[id].visible = true;
    },
  },

  // ---- 8 · p57–p66 · calle de día: cada celular y cada cámara pedía la suya (cada uno con su «!»)
  {
    plato: 'calle', de: 'p57', transicion: 'fundido', luz: 'dia',
    camara: [
      { pos: [-1.7, 1.5, 7.3], mira: [-1.7, 0.9, 0], focal: 35, empuje: 0.02 },
      { t: 'p59+0.1', pos: [1.4, 1.5, 7.3], mira: [1.4, 0.9, 0], focal: 35, mov: 'suave', dur: 1.2, empuje: 0.02 },
    ],
    multitudes: [],
    actores: {
      peaton1: { en: 'peaton1', mira: 'der', objeto: 'telefono', pose: 'sostener', expresion: 'neutro',
        acciones: [{ t: 'p58', expresion: 'sorpresa' }, { t: 'p62', expresion: 'miedo' }] },
      peaton2: { en: 'peaton2', mira: 'izq', objeto: 'telefono', pose: 'sostener', expresion: 'neutro',
        acciones: [{ t: 'p60+0.2', expresion: 'sorpresa' }, { t: 'p62', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'peaton1', t: 'p58' },
      { tipo: 'exclamacion', sobre: 'peaton2', t: 'p60+0.2' },
      { tipo: 'exclamacion', en: [2.5, 4.35, -1.0], t: 'p61', escala: 1.2 },     // la cámara de la farola
      { tipo: 'exclamacion', en: [-3.0, 2.8, -1.0], t: 'p62', escala: 1.3 },    // el router del buzón
    ],
    sacudidas: [{ t: 'p62', fuerza: 0.5 }],
    alFotograma(tl, { piezas }) { if (piezas.cifra) piezas.cifra.visible = false; },   // la cifra se descubre en el plano 9
  },

  // ---- 9 · p67–p78 · «el mundo solo tenía un poco más de cuatro mil millones»: la cifra, de día a atardecer
  {
    plato: 'calle', de: 'p65',
    luz: { de: 'dia', a: 'atardecer', desde: 'p65', hasta: 'p70' },
    camara: [
      { a: 'peaton2', plano: 'medio', lado: -12, altura: 4, apunta: 0.75, desplaza: [0, 0.1], focal: 35, empuje: 0.05 },
      { t: 'p69', pos: [0.4, 1.2, 5.5], mira: [0, 3.6, -4], focal: 28, mov: 'suave', dur: 1.4, empuje: 0.02 },
      { t: 'p72', pos: [0, 1.3, 4.6], mira: [0, 0.7, -4], focal: 18, empuje: 0.015, dur: 0.3 },
    ],
    actores: {
      peaton1: { en: [-1.5, 0, 1.2], mira: 'der', objeto: 'telefono', pose: 'sostener', expresion: 'miedo',
        acciones: [{ t: 'p68', cara: [0.6, 0.9] }, { t: 'p72', expresion: 'sorpresa' }] },
      peaton2: { en: 'peaton2', mira: 'izq', objeto: 'telefono', pose: 'sostener', expresion: 'miedo', cara: [0.2, 0.2],
        acciones: [{ t: 'p67', cara: [0.5, 1.0], expresion: 'sorpresa' }, { t: 'p72', expresion: 'grito' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'peaton2', t: 'p67' },
      { tipo: 'brillos', en: 'cifra', t: 'p73', dur: 2, n: 9 },
    ],
    sacudidas: [{ t: 'p72', fuerza: 1.4 }],
  },

  // ---- 10 · p79–p87 · «En dos mil once se acabó la reserva central»: 0 LIBRES en rojo de alarma
  {
    plato: 'oficina', de: 'p75', transicion: 'destello',
    luz: { base: 'interior_frio', sol: { color: [1.0, 0.32, 0.28], fuerza: 0.55 }, ambiente: { cielo: [0.5, 0.13, 0.17], suelo: [0.34, 0.08, 0.12] }, grado: { saturacion: 1.25, vineta: 0.38 } },
    camara: [
      { pos: [-0.55, 1.25, -0.5], mira: [-0.55, 1.0, -2.5], focal: 35, empuje: 0.1 },
      { t: 'p79', pos: [0.05, 1.5, 1.0], mira: [0.05, 1.1, -2.0], focal: 35, empuje: 0.06, dur: 0.25 },
    ],
    actores: {
      burlon: { en: [0.1, 0, -1.9], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p79', expresion: 'miedo', tiembla: true, dur: 1.0 }] },
      oficinista: { en: [0.6, 0, -1.4], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p79', expresion: 'grito', pose: 'taparse' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'burlon', t: 'p79' },
      { tipo: 'sudor', sobre: 'burlon', t: 'p81', hasta: 'p83f' },
    ],
    sacudidas: [{ t: 'p79', fuerza: 1.6 }],
  },

  // ---- 11 · p88–p96 · «Las empresas nuevas ya tenían que comprarlas o esperar»: EN ESPERA y el comprador aburrido
  {
    plato: 'oficina', de: 'p84',
    camara: [
      { pos: [-0.6, 1.4, 0.6], mira: [-0.6, 1.15, -2.0], focal: 35, empuje: 0.05 },
      { t: 'p89', a: 'comprador', plano: 'medio', lado: 10, altura: 2, apunta: 0.8, focal: 40, empuje: 0.05, dur: 0.3 },
    ],
    actores: {
      comprador: { en: [-0.85, 0, -1.0], mira: 'izq', objeto: 'maletin', pose: 'abajo', expresion: 'aburrido',
        acciones: [{ t: 'p89', expresion: 'nervioso', pose: 'cruzados' }, { t: 'p91', expresion: 'aburrido' }] },
      burlon: { en: [0.4, 0, -2.2], mira: 'izq', pose: 'cruzados', expresion: 'sospecha',
        acciones: [{ t: 'p87', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'comprador', t: 'p89', hasta: 'p92f' },
      { tipo: 'exclamacion', sobre: 'burlon', t: 'p87' },
    ],
  },
];
