// acto1 — planos 1–4 (p0–p42): gancho de los bueyes con fuego, Aníbal atrapado en el valle, los romanos en la salida, Fabio esperando.
// Un buey desfila de izquierda a derecha por la ladera: posición = función pura del tiempo.
const BUEYES = [
  // [x0, z] al empezar el vídeo: ya dentro del encuadre, escalonados en profundidad
  [-6.0, -1.0], [-4.6, -2.8], [-3.3, -1.6], [-1.8, -3.6], [-0.6, -1.4], [0.9, -3.9], [2.2, -2.0], [3.6, -3.4],
];

export default [
  // 1 · ladera (noche) · «Prendió antorchas en los cuernos de dos mil bueyes, y así salvó a su ejército»
  {
    plato: 'ladera', de: 0,
    camara: [
      { pos: [1.5, 0.8, 4.8], mira: [0.2, 1.7, -2.6], focal: 30, empuje: 0.03 },
      { t: 'p9', a: 'aniba', plano: 'americano', lado: -14, altura: 3, focal: 40, apunta: 0.55, dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      aniba: {
        en: 'aniba', mira: 'izq', pose: 'jarras', expresion: 'neutro', visible: false,
        acciones: [{ t: 'p9', visible: true, expresion: 'orgulloso' }],
      },
    },
    efectos: [
      { tipo: 'chispas', en: [0, 1.6, -3.4], t: 0, dur: 2.3, n: 40, escala: 3 },
      { tipo: 'chispas', en: [2.2, 2.2, 3], t: 'p9+0.2', dur: 2, n: 14, escala: 1.4 },
    ],
    alFotograma(tl, { t, piezas }) {
      BUEYES.forEach(([x0, z], i) => {
        const b = piezas['b' + (i + 1)];
        if (!b) return;
        b.position.set(x0 + 2.6 * t, Math.abs(Math.sin(t * 9 + i)) * 0.07, z);
      });
    },
  },

  // 2 · valle (día) · «Verás, Aníbal estaba atrapado en un valle»
  {
    plato: 'valle', de: 'p16', transicion: 'destello',
    camara: [
      { pos: [0.5, 3.0, 14], mira: [-0.5, 1.2, -8], focal: 24, empuje: 0.05 },
      { t: 'p17', pos: [-0.2, 1.7, 6.4], mira: [-1, 1.1, 3], focal: 30, mov: 'suave', dur: 1.9 },
    ],
    actores: {
      aniba: {
        en: 'aniba', mira: 'der', pose: 'encoger', expresion: 'nervioso',
        acciones: [{ t: 'p17', mira: 'izq' }, { t: 'p21', expresion: 'miedo' }],
      },
    },
    efectos: [{ tipo: 'sudor', sobre: 'aniba', t: 'p19', hasta: 'p23' }],
  },

  // 3 · valle (día) · «y cuatro mil soldados romanos tapaban la salida»
  {
    plato: 'valle', de: 'p23',
    camara: [
      { pos: [0.5, 0.9, -16.5], mira: [0.0, 1.9, -26], focal: 28, empuje: 0.01 },
      { t: 'p26', pos: [0.2, 0.6, -17.5], mira: [0.0, 2.0, -26], focal: 26, balanceo: -4, dur: 0.3, empuje: 0.01 },
    ],
    actores: {
      aniba: {
        en: [-0.7, 0, -21], mira: 'der', pose: 'encoger', expresion: 'miedo', espaldas: true,
        acciones: [{ t: 'p27', tiembla: true, dur: 1, pose: 'taparse' }],
      },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'aniba', t: 'p27' }],
  },

  // 4 · colina (día) · «Su jefe, Fabio, no tenía prisa: acampó en una colina y esperó, tranquilo»
  {
    plato: 'colina', de: 'p31', transicion: 'barrido', multitudes: [],
    camara: [
      { pos: [0.5, 1.3, 3.6], mira: [0, 1.0, -1], focal: 28, empuje: 0.04 },
      { t: 'p37', a: 'fabio', plano: 'entero', lado: 8, altura: 2, focal: 40, apunta: 0.8, dur: 0.35, empuje: 0.02 },
    ],
    actores: {
      fabio: {
        en: [0, 0.1, -0.5], mira: 'der', pose: 'cruzados', expresion: 'aburrido', agachado: true,
        acciones: [{ t: 'p40', expresion: 'pensativo' }],
      },
    },
    efectos: [{ tipo: 'zetas', sobre: 'fabio', t: 'p39', hasta: 'p43f', escala: 1.5 }],
  },
];
