// Acto 4 · EL MECANISMO (planos 18-21, p136-p179): la bodega del barco. Cómo aguanta el hielo cuatro meses de calor.
// 18 pregunta (el calor se acerca al bloque) · 19 lo entierra en aserrín · 20 el aserrín frena el calor · 21 la cobija.
import { rampa, suave, T } from '../ayudas.js';

const L = 1.4;                                   // largo de cada onda de calor
const lerp = (a, b, k) => a + (b - a) * k;
const salida = (k) => 1 - (1 - k) * (1 - k);     // frena al final

// Coloca las tres ondas: punta de cada onda en `punta(k, i)` (x) y escala `esc(k, i)` (1 = entera); la pivota en su origen,
// así que la posición se compensa para que se apaguen CONTRA lo que chocan (la punta queda quieta).
function ondas(piezas, { y, z, ey = 1, punta, esc = () => 1 }) {
  const c = piezas.calor;
  c.position.set(-3, y, z);
  c.scale.set(1, ey, 1);
  const partes = c.userData.partes;
  for (let i = 0; i < 3; i++) {
    const q = partes['onda' + i];
    const s = Math.max(0.0001, esc(i));
    const tip = punta(i);
    q.scale.set(s, s, s);
    q.position.x = tip + 3 - L * s;
  }
}

export default [
  // ───────────── 18 · «¿Cómo aguanta el hielo cuatro meses de calor?» · el bloque solo y el calor que se acerca
  {
    plato: 'bodega', de: 'p142', transicion: 'fundido', luz: 'noche',
    camara: [
      { pos: [0.35, 0.95, 5.0], mira: [0.3, 0.75, 0.4], focal: 40, empuje: 0.05 },
      { t: 'p146', pos: [0.4, 0.95, 4.4], mira: [0.35, 0.75, 0.4], focal: 40, mov: 'suave', dur: 1.2, empuje: 0.05 },
    ],
    actores: {
      tudor: { en: [1.15, 0, 0.1], mira: 'izq', pose: 'cruzados', expresion: 'pensativo',
        acciones: [{ t: 'p146', expresion: 'sospecha' }, { t: 'p148', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'tudor', t: 'p142', dur: 1.2 },
      { tipo: 'sudor', sobre: 'tudor', t: 'p146', hasta: 'p149f' },
    ],
    alFotograma(_, { t, piezas }) {
      const r = rampa(t, 'p142', 'p149f'), k = 0.5 * r + 0.5 * salida(r);
      // las ondas llegan despacio desde la izquierda hasta rozar la cara izquierda del bloque (x = -0.5)
      piezas.bloque.position.set(0.35, 0, 0);          // más a la derecha: deja sitio para ver llegar el calor
      ondas(piezas, { y: 0.45, z: 0.1, ey: 0.8, punta: () => lerp(-1.4, -0.2, k) });
    },
  },

  // ───────────── 19 · «Resulta que lo entierra en aserrín y paja.» · Tudor echa aserrín y el montón crece
  {
    plato: 'bodega', de: 'p150', transicion: 'corte', luz: 'noche',
    camara: [
      { pos: [0.6, 1.1, 4.6], mira: [0.55, 0.9, 0.6], focal: 40, empuje: 0.05 },
      { t: 'p154', pos: [0.1, 0.8, 3.0], mira: [0.1, 0.45, 0.3], focal: 40, empuje: 0.06 },
    ],
    actores: {
      tudor: { en: [1.2, 0, 0.7], mira: 'izq', pose: 'sostener', objeto: 'cubo', mano: 'izq', expresion: 'contento',
        acciones: [
          { t: 'p152+0.1', inclinacion: 22 },       // se vuelca el cubo sobre el bloque
          { t: 'p155', inclinacion: 0, expresion: 'orgulloso' },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [0.2, 1.1, 0.4], t: 'p153', dur: 1.4, n: 14, escala: 0.35 },
      { tipo: 'brillos', en: [0.1, 1.0, 0.5], t: 'p156', dur: 1.0, n: 8, escala: 0.8 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p153', 'p156');
      // el bloque está ahí; el montón crece a su alrededor hasta taparlo casi del todo
      const m = piezas.monton;
      m.visible = k > 0.02;
      const s = Math.max(0.02, k);
      m.scale.set(lerp(0.5, 1, k) * s ** 0.35, s, lerp(0.5, 1, k) * s ** 0.35);
    },
  },

  // ───────────── 20 · «El aserrín atrapa aire, y el aire casi no deja pasar el calor.» · el calor se detiene contra el montón
  {
    plato: 'bodega', de: 'p159', transicion: 'corte', luz: 'noche',
    camara: [
      { pos: [-0.5, 0.7, 3.9], mira: [-0.9, 0.15, 0.3], focal: 40, empuje: 0.05, balanceo: -2 },
      { t: 'p164', pos: [-1.3, 0.7, 3.4], mira: [-0.8, 0.2, 0.3], focal: 40, balanceo: 2.5, mov: 'suave', dur: 2.2, empuje: 0.05 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-0.5, 0.75, 0.75], t: 'p160', dur: 2.2, n: 16, escala: 1.1 },
      { tipo: 'brillos', en: [-0.1, 0.95, 0.55], t: 'p161', dur: 2.0, n: 12 },
      { tipo: 'chispas', en: [-1.0, 0.15, 0.1], t: 'p166', dur: 0.8, n: 8, escala: 0.8 },
      { tipo: 'chispas', en: [-0.9, 0.55, 0.1], t: 'p166+0.1', dur: 0.8, n: 8, escala: 0.8 },
      { tipo: 'chispas', en: [-0.5, 0.95, 0.1], t: 'p166+0.2', dur: 0.8, n: 8, escala: 0.8 },
    ],
    alFotograma(_, { t, piezas }) {
      // el bloque desaparece: ya es el montón (con un bloque asomando)
      piezas.bloque.visible = false;
      piezas.monton.visible = true;
      // y de las ondas: se acercan, frenan en seco contra el aserrín y se apagan (la punta se queda donde chocó)
      const parada = [-1.3, -1.0, -0.55];                // x donde cada onda toca el montón (alturas 0,13 · 0,55 · 0,97)
      const llega = salida(rampa(t, 'p159', 'p165'));
      ondas(piezas, {
        y: 0.55, z: 0.1, ey: 1,
        punta: (i) => lerp(-2.6 + i * 0.1, parada[i], llega),
        esc: (i) => 1 - suave(t, `p161+${i * 0.12}`, 'p169+0.1'),
      });
    },
  },

  // ───────────── 21 · «Es como una cobija: no da calor, solo lo frena, también el que quiere entrar.» · Tudor en la cobija
  {
    plato: 'bodega', de: 'p170', transicion: 'corte', luz: 'noche',
    camara: [
      { pos: [2.3, 0.95, 4.5], mira: [2.25, 0.7, 1.2], focal: 40, empuje: 0.04 },
      { t: 'p175', pos: [2.4, 1.2, 3.8], mira: [2.4, 1.05, 1.1], focal: 40, empuje: 0.05 },
      { t: 'p179', pos: [2.2, 0.95, 4.5], mira: [2.2, 0.7, 1.2], focal: 40, empuje: 0.04 },
    ],
    actores: {
      tudor: { en: [2.45, 0, 1.1], mira: 'izq', pose: 'cruzados', expresion: 'contento',
        acciones: [
          { t: 'p171', tiembla: true, dur: 1.0 },
          { t: 'p174', expresion: 'risa' },
          { t: 'p175', pose: 'abrir', expresion: 'contento' },       // la cobija no calienta: abre los brazos
          { t: 'p178', pose: 'cruzados' },
          { t: 'p183', expresion: 'orgulloso' },
        ] },
    },
    efectos: [
      { tipo: 'corazones', sobre: 'tudor', t: 'p173', dur: 1.4 },
      { tipo: 'brillos', en: [1.9, 0.7, 1.5], t: 'p183', dur: 1.2, n: 10 },
    ],
    alFotograma(_, { t, piezas }) {
      // el bloque, a un lado y detrás, solo como compañía
      piezas.bloque.position.set(1.85, 0, 0.3);
      piezas.cobija.scale.set(1.05, 0.78, 1.05);   // 1,05 m: deja a la vista la cara de Tudor
      // el calor de fuera llega a la cobija (z 1,45, delante de Tudor) y se frena en su costado izquierdo
      const parada = [1.85, 1.88, 2.12];
      const llega = salida(rampa(t, 'p179', 'p182'));
      ondas(piezas, {
        y: 0.8, z: 1.45, ey: 0.5,
        punta: (i) => lerp(0.9 + i * 0.1, parada[i], llega),
        esc: (i) => (t < T('p179') ? 0.0001 : 1 - suave(t, `p178+${i * 0.1}`, 'p185')),
      });
    },
  },
];
