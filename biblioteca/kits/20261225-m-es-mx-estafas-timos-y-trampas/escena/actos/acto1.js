// acto1: planos 1-5 (gancho y situación). p0 → p41.
// Plano 1-2: puente (dia). Planos 3-5: muelle (dia).

export default [
  // ── 1 · p0–p7 · «Le vendió el Puente de Brooklyn a inmigrantes» · Mateo clava un tablón de la caseta a medio armar
  {
    plato: 'puente', de: 'p0',
    camara: [
      { pos: [1.1, 0.7, 19.0], mira: [1.6, 1.9, 6.0], focal: 24, empuje: 0.04 },
      { t: 'p3', pos: [1.5, 0.8, 15.6], mira: [1.9, 1.6, 8.0], focal: 26, dur: 1.2, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      mateo: { en: [1.75, 0, 9.4], mira: 'der', pose: 'arriba', expresion: 'contento', objeto: 'martillo', mano: 'der',
        acciones: [
          { t: 'p3', pose: 'abajo' }, { t: 'p3+0.28', pose: 'arriba' },
          { t: 'p5', pose: 'abajo' }, { t: 'p5+0.28', pose: 'arriba' },
          { t: 'p7', pose: 'abajo' }, { t: 'p7+0.28', pose: 'arriba' },
        ] },
      lucia: { en: [0.9, 0, 9.5], mira: 'der', pose: 'alto', expresion: 'contento', objeto: 'pergamino',
        acciones: [{ t: 'p5', expresion: 'risa', bote: true }] },
    },
    efectos: [
      { tipo: 'polvo', en: [2.0, 0.9, 9.0], t: 'p3' },
      { tipo: 'polvo', en: [2.0, 0.9, 9.0], t: 'p5' },
      { tipo: 'polvo', en: [2.0, 0.9, 9.0], t: 'p7' },
    ],
    sacudidas: [{ t: 'p3', fuerza: 0.5 }, { t: 'p5', fuerza: 0.5 }, { t: 'p7', fuerza: 0.5 }],
    alFotograma(_, { plato, piezas }) {
      // la caseta a medio armar: sin techo ni cartel (el plano 2 la enseña completa) y con el tablón que Mateo clava
      const pa = piezas.caseta.userData.partes;
      pa.techo.visible = false; pa.cartel.visible = false;
      if (!piezas.tablonGancho) {
        const g = plato.pon(['caja', { tam: [0.2, 1.5, 0.06], tipo: 'madera', color: '#e8bd7a', en: [2.3, 0.3, 8.9], id: 'tablonGancho' }]);
        plato.reposo(g, { visible: false });
      }
      piezas.tablonGancho.visible = true;
    },
  },

  // ── 2 · p8–p13 · «y los compradores quisieron cobrar peaje» · primer plano de la caseta con el cartel PEAJE; Mateo, moneda y codicia
  {
    plato: 'puente', de: 'p8', transicion: 'destello',
    camara: [
      { pos: [2.3, 1.5, 13.4], mira: [2.3, 1.5, 8.8], focal: 28, empuje: 0.05 },
      { t: 'p13', pos: [3.0, 2.0, 11.6], mira: [3.0, 2.1, 8.8], focal: 36, dur: 0.25, empuje: 0.06 },
    ],
    actores: {
      mateo: { en: [1.45, 0, 10.0], mira: 'der', pose: 'ofrecer', expresion: 'contento', objeto: 'moneda', mano: 'der',
        acciones: [
          { t: 'p10', expresion: 'codicia', bote: true },
          { t: 'p12', pose: 'arriba' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'mateo', ancla: 'manoDer', t: 'p10' },
      { tipo: 'monedas', actor: 'mateo', ancla: 'manoDer', t: 'p12', n: 8 },
    ],
  },

  // ── 3 · p14–p19 · «Verás, lo conocían como George Parker» · Parker en el muelle; ráfaga a su cara en el nombre (p18)
  {
    plato: 'muelle', de: 'p14', transicion: 'fundido',
    camara: [
      { a: 'parker', plano: 'medio', lado: -30, altura: 3, apunta: 0.6, focal: 35, empuje: 0.04 },
      { t: 'p18', a: 'parker', plano: 'primer', lado: -18, altura: 2, apunta: 0.88, focal: 40, empuje: 0.05 },
    ],
    actores: {
      parker: { en: 'parker', mira: 'der', pose: 'abajo', expresion: 'sospecha', objeto: 'maletin', mano: 'izq', cara: [0.9, 0.05],
        acciones: [
          { t: 'p16', expresion: 'pillo' },
          { t: 'p18', expresion: 'pillo', cara: [0, 0], bote: true },
          { t: 'p19', expresion: 'guino' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'parker', t: 'p19' },
    ],
  },

  // ── 4 · p20–p27 · «y buscaba inmigrantes recién llegados a Nueva York» · la pareja baja por la pasarela; Parker los vigila
  {
    plato: 'muelle', de: 'p20', transicion: { tipo: 'fundido', fotogramas: 4 },
    camara: [
      { pos: [4.7, 2.3, 10.0], mira: [3.8, 1.9, 5.2], focal: 30, empuje: 0.03 },
      { t: 'p22', pos: [1.8, 2.1, 10.6], mira: [1.4, 1.0, 5.4], focal: 30, dur: 1.2, mov: 'suave', empuje: 0.03 },
      { t: 'p25', pos: [0.6, 2.5, 12.6], mira: [0.3, 1.0, 5.0], focal: 30, dur: 0.5, mov: 'suave', empuje: 0.03 },
    ],
    actores: {
      mateo: { en: [3.9, 1.3, 5.0], mira: 'izq', pose: 'abajo', expresion: 'sorpresa', objeto: 'maletin', mano: 'der',
        acciones: [
          { t: 'p20', anda: 'pasarela_pie', dur: 2.0 },
          { t: 'p26', anda: [0.7, 0, 6.6], dur: 0.9 },
        ] },
      lucia: { en: [4.7, 1.7, 5.3], mira: 'izq', pose: 'abajo', expresion: 'sorpresa', objeto: 'bolsa', mano: 'izq',
        acciones: [
          { t: 'p20', anda: [2.0, 0, 5.4], dur: 2.0 },
          { t: 'p26', anda: [-0.3, 0, 6.8], dur: 0.9 },
        ] },
      parker: { en: [0.2, 0, 2.8], mira: 'der', pose: 'cruzados', expresion: 'sospecha',
        acciones: [
          { t: 'p22', expresion: 'pillo', cara: [0.8, 0] },
          { t: 'p26', expresion: 'codicia' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'lucia', t: 'p21' },
      { tipo: 'interrogacion', sobre: 'mateo', t: 'p24' },
    ],
  },

  // ── 5 · p28–p41 · «El puente era lo primero enorme que veían, y él lo señalaba como suyo» · el puente al fondo a la izquierda
  {
    plato: 'muelle', de: 'p28',
    camara: [
      { pos: [2.9, 1.0, 12.6], mira: [-60, 15, -150], focal: 28, empuje: 0.002 },
      { t: 'p33', pos: [2.9, 3.4, 12.6], mira: [-105, 20, -175], focal: 55, dur: 0.3, empuje: 0 },
      { t: 'p37', a: 'parker', plano: 'medio', lado: 14, altura: -4, apunta: 0.65, focal: 35, empuje: 0.05 },
    ],
    actores: {
      mateo: { en: [1.0, 0, 8.0], mira: 'izq', pose: 'abajo', expresion: 'sorpresa', cara: [0.9, 0.5],
        acciones: [{ t: 'p31', pose: 'arriba', bote: true }, { t: 'p38', pose: 'abajo', expresion: 'contento' }] },
      lucia: { en: [0.1, 0, 8.3], mira: 'izq', pose: 'abajo', expresion: 'sorpresa', cara: [0.9, 0.5],
        acciones: [{ t: 'p31', pose: 'taparse' }, { t: 'p38', pose: 'abajo', expresion: 'contento' }] },
      parker: { en: [2.3, 0, 7.8], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p36', pose: 'senalar', bote: true }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'mateo', t: 'p31', dur: 0.45 },
      { tipo: 'exclamacion', sobre: 'lucia', t: 'p31+0.05', dur: 0.45 },
      { tipo: 'brillos', sobre: 'parker', t: 'p39' },
    ],
  },
];
