// ACTO 4 · el mecanismo (planos 15-19, p120-p166) · plató mente (noche).
// La balanza (id `balanza`, escala 2,6) y las piezas que crecen (pila de billetes en el plato, billete de −$1, torre) se
// mueven como función pura del tiempo en `alFotograma`; las piezas nuevas se crean la primera vez y quedan ocultas en reposo.
import { T, rampa, suave, limita } from '../ayudas.js';

// ---- ayudas del acto -------------------------------------------------------------------------------------------------
const TH = 0.4;                                   // inclinación de la balanza hacia −$19 (rad; z positivo baja el plato izquierdo)
const BALANZA = [0, 0, -2.4];

/** Crea (una vez) una pieza con id y la deja oculta en reposo; devuelve la pieza. */
function pieza(plato, piezas, id, entrada) {
  if (!piezas[id]) {
    const [nombre, o] = entrada;
    const g = plato.pon([nombre, { ...o, id }]);
    plato.reposo(g, { visible: false });
    g.visible = false;                 // y oculta ya en este fotograma
  }
  return piezas[id];
}

/** Pone el brazo de la balanza en `rz` radianes y deja los platos colgando rectos. Devuelve el sitio de cada plato. */
function inclina(piezas, rz) {
  const b = piezas.balanza;
  const pa = b.userData.partes;
  pa.brazo.rotation.z = rz;
  pa.platoIzq.rotation.z = -rz;
  pa.platoDer.rotation.z = -rz;
  b.updateMatrixWorld(true);
  const sitio = (parte) => {
    const v = new (pa.brazo.position.constructor)();
    parte.getWorldPosition(v);
    return [v.x, v.y - 1.053 + 0.04, v.z];     // la superficie del plato: 0,405 × 2,6 por debajo de su pivote
  };
  return { izq: sitio(pa.platoIzq), der: sitio(pa.platoDer) };
}

// balanza que cae hacia −$19 con rebote (u en segundos desde que se suelta)
const cae = (u) => (u <= 0 ? 0 : TH * (1 - Math.exp(-4.5 * u) * Math.cos(10 * u)));
// vuelve al equilibrio oscilando
const vuelve = (u) => (u <= 0 ? TH : TH * Math.exp(-3.6 * u) * Math.cos(7.5 * u));

const hash = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

const N_TORRE = 12;
const H_TORRE = 0.5 * 0.225 * 2;                  // alto de cada pieza de 8 fajos (2 capas) con tam 0.5

export default [
  // ============ 15 · p120-p128 · «Look at it from second place. Quit at nineteen,» ======================================
  { plato: 'mente', de: 'p127', transicion: 'fundido',
    camara: [
      { pos: [0.7, 1.1, 7.4], mira: [-0.4, 1.1, 0], focal: 30, empuje: 0.05 },
      { t: 'p130', pos: [-0.2, 1.2, 4.7], mira: [-1.0, 1.2, 1], focal: 34, mov: 'suave', dur: 1.8, empuje: 0.05 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'pensar', expresion: 'pensativo', habla: ['p127', 'p131f'],
        acciones: [
          { t: 'p128', expresion: 'sorpresa', bote: true },
          { t: 'p130', expresion: 'pensativo', pose: 'pensar' },
          { t: 'p132', expresion: 'triste', pose: 'abajo', habla: false },
        ] },
    },
    efectos: [{ tipo: 'bombilla', sobre: 'ruben', t: 'p128', dur: 1.2 }],
  },

  // ============ 16 · p129-p135 · «and he loses nineteen bucks for nothing.» =============================================
  { plato: 'mente', de: 'p135',
    camara: [
      { pos: [1.0, 1.3, 4.7], mira: [-0.8, 1.1, -1.0], focal: 30, empuje: 0.05 },
      { t: 'p139', pos: [0.4, 1.3, 3.4], mira: [-1.0, 1.2, 0], focal: 34, mov: 'suave', dur: 1.2, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p137+0.1', fuerza: 1.5 }],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'abajo', expresion: 'triste', habla: ['p135', 'p141f'],
        acciones: [
          { t: 'p137+0.1', expresion: 'llorando', tiembla: true, dur: 0.8 },
        ] },
    },
    efectos: [
      { tipo: 'billetes', en: [-1.1, 0.9, -2.4], t: 'p137+0.1', n: 16 },
      { tipo: 'sudor', sobre: 'ruben', t: 'p139', dur: 1 },
    ],
    alFotograma(_, { t, plato, piezas }) {
      const rz = cae(t - T('p137+0.1'));
      const { izq } = inclina(piezas, rz);
      const pila = pieza(plato, piezas, 'pila_plato', ['fajos', { n: 36, tam: 0.28, semilla: 4 }]);
      const k = rampa(t, 'p135', 'p137+0.1');
      pila.visible = true;
      pila.position.set(izq[0], izq[1] + (1 - k) * (1 - k) * 1.8, izq[2]);
      pila.rotation.y = 0;
    },
  },

  // ============ 17 · p136-p144 · «Bid twenty-one and win, and he only loses one.» ======================================
  { plato: 'mente', de: 'p142',
    camara: [
      { pos: [0.5, 1.3, 5.2], mira: [-0.5, 1.2, -1.0], focal: 27, empuje: 0.05 },
      { t: 'p145', pos: [0.2, 1.3, 4.5], mira: [-1.0, 1.2, 1], focal: 34, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'abajo', expresion: 'llorando', habla: ['p142', 'p149f'],
        acciones: [
          { t: 'p142+0.25', expresion: 'sorpresa', pose: 'senalar', bote: true },
          { t: 'p143', expresion: 'contento', pose: 'arriba' },
          { t: 'p146', expresion: 'contento', pose: 'celebrar', salta: 0.35, dur: 0.5 },
        ] },
    },
    efectos: [
      { tipo: 'billetes', en: [-1.1, 0.8, -2.4], t: 'p142+0.15', n: 14 },
      { tipo: 'brillos', en: [1.1, 1.0, -2.4], t: 'p142+0.4', dur: 0.8 },
      { tipo: 'brillos', sobre: 'ruben', t: 'p147', dur: 1.0 },
    ],
    alFotograma(_, { t, plato, piezas }) {
      const u = t - T('p142+0.15');
      const rz = vuelve(u);
      const { izq, der } = inclina(piezas, rz);
      // la pila de −$19 se va (vuela hacia arriba) justo al empezar
      const pila = pieza(plato, piezas, 'pila_plato', ['fajos', { n: 36, tam: 0.28, semilla: 4 }]);
      if (u < 0) { pila.visible = true; pila.position.set(izq[0], izq[1], izq[2]); }
      // el billete de −$1 cae en el otro plato
      const b = pieza(plato, piezas, 'billete_plato', ['billete', { ancho: 0.75, valor: '1' }]);
      const k = rampa(t, 'p142', 'p142+0.3');
      if (k > 0) {
        b.visible = true;
        b.position.set(der[0], der[1] + (1 - k) * (1 - k) * 1.4, der[2]);
        b.rotation.y = 0.15;
      }
    },
  },

  // ============ 18 · p145-p156 · «So he bids, and the other guy does the exact same math.» ==============================
  { plato: 'mente', de: 'p150',
    camara: [
      { pos: [0, 1.2, 5.9], mira: [0, 1.2, 1], focal: 28, balanceo: -3, empuje: 0.05 },
      { t: 'p153', pos: [-0.6, 1.35, 4.1], mira: [0.9, 1.3, 1], focal: 32, balanceo: 3, empuje: 0.05 },
      { t: 'p155+0.2', pos: [0.6, 1.35, 4.1], mira: [-0.9, 1.3, 1], focal: 32, balanceo: -3, empuje: 0.05 },
      { t: 'p157', pos: [0, 1.2, 5.9], mira: [0, 1.2, 1], focal: 28, balanceo: -3, mov: 'suave', dur: 0.5, empuje: 0.05 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'pensar', expresion: 'pillo', habla: ['p150', 'p152f'],
        acciones: [
          { t: 'p156', expresion: 'pillo', pose: 'senalar' },
        ] },
      tito: { en: 'tito', mira: 'izq', pose: 'pensar', expresion: 'pensativo', visible: false, habla: ['p153', 'p160f'],
        acciones: [
          { t: 'p150', visible: true, bote: true },
          { t: 'p154', expresion: 'pillo', pose: 'senalar' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'tito', t: 'p150', dur: 0.8 },
      { tipo: 'bombilla', sobre: 'tito', t: 'p154', dur: 1.0 },
      { tipo: 'bombilla', sobre: 'ruben', t: 'p156', dur: 1.0 },
    ],
    alFotograma(_, { t, piezas }) {
      inclina(piezas, 0.02 * Math.sin(t * 3));
    },
  },

  // ============ 19 · p157-p166 · «Every bid makes sense. All of them together are insane.» ==============================
  { plato: 'mente', de: 'p161',
    camara: [
      { pos: [0, 1.0, 8.2], mira: [0, 1.25, -0.5], focal: 38, empuje: 0.04 },
      { t: 'p164', pos: [0, 1.1, 7.4], mira: [0, 1.3, -0.5], focal: 38, mov: 'suave', dur: 1.5, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p168', fuerza: 2.0 }],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'senalar', expresion: 'contento', habla: ['p161', 'p163f'],
        acciones: [
          { t: 'p164', expresion: 'sorpresa', pose: 'arriba' },
          { t: 'p168', expresion: 'mareado', pose: 'abajo', tiembla: true, dur: 0.9 },
        ] },
      tito: { en: 'tito', mira: 'izq', pose: 'senalar', expresion: 'contento', habla: ['p164', 'p169f'],
        acciones: [
          { t: 'p164', expresion: 'sorpresa', pose: 'arriba' },
          { t: 'p168', expresion: 'mareado', pose: 'abajo', tiembla: true, dur: 0.9 },
        ] },
    },
    efectos: [
      { tipo: 'billetes', en: [0, 2.6, -1], t: 'p168', n: 22 },
      { tipo: 'polvo', en: [0, 0.1, -1], t: 'p168+0.3', dur: 1 },
      { tipo: 'estrellas', sobre: 'ruben', t: 'p168' },
      { tipo: 'estrellas', sobre: 'tito', t: 'p168' },
    ],
    alFotograma(_, { t, plato, piezas }) {
      piezas.balanza.visible = false;           // la torre ocupa el centro: la balanza ya hizo su papel
      const t0 = T('p161'), t1 = T('p167');
      const base = [0, 0.02, -1];
      const sway = 0.045 * rampa(t, 'p164', 'p168') * Math.sin(16 * (t - T('p164')));
      const u = t - T('p168');
      const fi = u <= 0 ? sway : -Math.min(1.45, 2.2 * (u / 0.42) ** 2 * 0.6 + sway);   // cae hacia la derecha
      for (let k = 0; k < N_TORRE; k++) {
        const g = pieza(plato, piezas, `torre${k}`, ['fajos', { n: 8, tam: 0.5, semilla: 2 + k }]);
        const ta = t0 + (t1 - t0 + 0.2) * Math.pow(k / N_TORRE, 0.85);
        const a = rampa(t, ta, ta + 0.2);
        if (a <= 0) continue;
        const h = k * H_TORRE;
        let x = base[0] - Math.sin(fi) * h, y = base[1] + Math.cos(fi) * h, z = base[2], rz = fi, ry = 0;
        const s = Math.max(0, u - 0.3);
        if (s > 0) {
          x += (hash(k, 1) * 3.2 - 0.3) * s;
          y = Math.max(0.1, y - 4.9 * s * s + (hash(k, 2) * 2.2) * s);
          z += (hash(k, 3) - 0.5) * 1.4 * s;
          rz += (hash(k, 4) - 0.5) * 7 * s;
          ry = (hash(k, 5) - 0.5) * 4 * s;
        }
        g.visible = true;
        g.position.set(x, y + (1 - a) * (1 - a) * 1.2, z);
        g.rotation.set(0, ry, rz);
        g.scale.setScalar(0.6 + 0.4 * a);
      }
    },
  },
];
