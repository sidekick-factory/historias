// ACTO 2 · P7-P12 (palabras 66-113, 16,9-31,4 s): la escalada. El mar gana, las flechas, el brulote, la tormenta,
// «vuelve a casa» y la calzada que se ensancha. Platós: espigon (atardecer / noche) y costa (atardecer).
import { Pieza } from '../motor/src/motor.js';
import { T, rampa, suave, entre, pulso, porCamino, anclaDe } from '../ayudas.js';

const Y = 0.62;   // corona de la calzada del espigón

// ---- piezas que crea un plano (una vez; el motor las devuelve a su reposo oculto en cada fotograma) ----
function asegura(plato, id, fabrica) {
  if (!plato.piezas[id]) {
    const g = plato.pon([fabrica, { id }]);
    plato.reposo(g, { visible: false });
  }
  return plato.piezas[id];
}
const fabOla = () => {
  const p = new Pieza('ola');
  p.esfera({ radio: 1, achata: 0.7, media: true, color: '#7fd0f5', lados: 14, en: [0, 0, 0] });
  p.esfera({ radio: 0.8, achata: 0.5, media: true, color: '#f2fbff', lados: 12, en: [0.2, 0.55, 0] });
  p.esfera({ radio: 0.45, achata: 0.7, media: true, color: '#ffffff', lados: 10, en: [-0.4, 0.8, 0.2] });
  return p.fin();
};
const fabPiedra = (i) => () => {
  const p = new Pieza('piedra');
  p.esfera({ radio: 0.26, achata: 0.75, color: i % 2 ? '#a8a49a' : '#c7b48f', lados: 7, plana: true, centro: true });
  return p.fin();
};
const fabFlecha = () => {
  const p = new Pieza('flecha');
  p.caja({ tam: [2.0, 0.07, 0.07], centro: true, color: '#6b4a2b', tinta: false });
  p.caja({ tam: [0.3, 0.16, 0.16], centro: true, en: [1.05, 0, 0], color: '#d6dae4', tinta: false });
  p.caja({ tam: [0.4, 0.2, 0.03], centro: true, en: [-0.9, 0, 0], color: '#f6eedb', tinta: false });
  return p.fin();
};
const fabRayo = (semilla) => () => {
  const p = new Pieza('rayo');
  let x = 0, y = 30;
  for (let i = 0; i < 9; i++) {
    const nx = x + Math.sin(semilla * 7 + i * 2.1) * 2.6, ny = y - 3.4;
    const dx = nx - x, dy = ny - y, L = Math.hypot(dx, dy);
    const q = p.parte('seg' + i, { en: [(x + nx) / 2, (y + ny) / 2, 0] });
    q.caja({ tam: [0.28, L + 0.2, 0.28], centro: true, emite: '#eef4ff', fuerza: 3.2, tinta: false, sombra: false, gira: [0, 0, (-Math.atan2(dx, -dy) * 180) / Math.PI] });
    x = nx; y = ny;
  }
  return p.fin();
};

// una flecha en vuelo: de `a` a `b` con arco, entre los instantes `ini` y `fin`; se queda clavada al llegar
function vuelaFlecha(piezas, plato, THREE, t, id, a, b, ini, fin, arco = 1.2) {
  const f = asegura(plato, id, fabFlecha);
  const k = rampa(t, ini, fin);
  if (t < T(ini)) { f.visible = false; return; }
  const p = (kk) => {
    const q = porCamino([a, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + arco, (a[2] + b[2]) / 2], b], kk);
    return q;
  };
  const q0 = p(k), q1 = p(Math.min(1, k + 0.04)), q2 = p(Math.max(0, k - 0.04));
  f.visible = true;
  f.position.set(q0[0], q0[1], q0[2]);
  const d = new THREE.Vector3(q1[0] - q2[0], q1[1] - q2[1], q1[2] - q2[2]).normalize();
  f.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d);
}

export default [
  // ============ P7 · «At first, the sea is winning.» · espigon, atardecer, fundido ============
  {
    plato: 'espigon', de: 'p68', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { pos: [5.4, 2.3, -3.4], mira: [1.0, 1.2, -9.2], focal: 34, empuje: 0.04 },
      { t: 'p71', pos: [4.9, 2.2, -4.0], mira: [1.4, 1.3, -9.2], focal: 34, mov: 'suave', dur: 1.2, empuje: 0.05 },
    ],
    sacudidas: ['p71', { t: 'p72+0.1', fuerza: 1.0 }],
    multitudes: ['obreros'],
    actores: {
      rey: { en: [-0.4, Y, -8.6], mira: 'der', pose: 'abajo', expresion: 'miedo', habla: false,
        acciones: [
          { t: 'p71', pose: 'taparse', expresion: 'miedo', bote: true },
          { t: 'p72', pose: 'abajo', expresion: 'dolor' },
        ] },
    },
    efectos: [
      { tipo: 'salpicadura', en: [3.4, 0.5, -9.0], t: 'p71', escala: 3.2, n: 16, color: '#e8f6ff' },
      { tipo: 'salpicadura', en: [3.0, 0.6, -9.6], t: 'p71+0.15', escala: 2.4, n: 12, color: '#e8f6ff' },
      { tipo: 'exclamacion', sobre: 'rey', t: 'p70' },
      { tipo: 'sudor', sobre: 'rey', t: 'p72', hasta: 'p74' },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      const ola = asegura(plato, 'p7_ola', fabOla);
      const kIn = suave(t, 'p68', 'p71');            // la ola llega
      const kOut = suave(t, 'p71+0.2', 'p73+0.3');    // y se retira
      ola.visible = kOut < 1;
      const x = 12 - 8.0 * kIn + 5 * kOut;
      ola.position.set(x, -0.1 + 0.2 * Math.sin(t * 4), -8.8);
      const alza = 1 + 1.6 * kIn * (1 - kOut);
      ola.scale.set(1.5 * (1 + 0.4 * kIn), 1.4 * alza, 3.2);
      ola.rotation.set(0, 0, -0.35 * kIn);
      // las piedras recién echadas: la ola las arrastra mar adentro
      for (let i = 0; i < 6; i++) {
        const pi = asegura(plato, 'p7_piedra' + i, fabPiedra(i));
        const k = rampa(t, 'p69+' + (0.05 * i), 'p70+' + (0.35 + 0.05 * i));
        const x0 = 1.5 + (i % 3) * 0.5, z0 = -8.0 - Math.floor(i / 3) * 0.9 - (i % 2) * 0.4;
        const xf = 5.2 + i * 0.7, zf = z0 - 1.5 + i * 0.3;
        pi.visible = true;
        const hund = rampa(t, 'p72+0.2', 'p73+0.2');
        pi.position.set(x0 + (xf - x0) * k, Y + 0.26 + 1.6 * Math.sin(k * Math.PI) * (0.6 + 0.1 * i) - 1.1 * hund * (k > 0.9 ? 1 : 0), z0 + (zf - z0) * k);
        pi.rotation.set(k * 6 + i, k * 4, k * 5);
        pi.scale.setScalar(1 + 0.2 * (i % 3));
      }
    },
  },

  // ============ P8 · «Archers in little boats pick off his builders.» · espigon, atardecer, corte ============
  {
    plato: 'espigon', de: 'p74', luz: 'atardecer',
    camara: [
      { a: 'arquero1', plano: 'conjunto', lado: 42, altura: 2, focal: 32, desplaza: [0.12, -0.04], empuje: 0.05 },
      { t: 'p78', pos: [7.2, 1.9, -8.2], mira: [0.7, 1.2, -13.6], focal: 32, mov: 'suave', dur: 0.9, empuje: 0.05 },
      { t: 'p81', pos: [6.8, 1.9, -8.6], mira: [0.5, 1.2, -13.4], focal: 33, mov: 'suave', dur: 0.8, empuje: 0.06 },
    ],
    multitudes: ['obreros'],
    actores: {
      arquero1: { en: 'bote1_cubierta', mira: 'izq', pose: 'senalar', expresion: 'pillo', habla: false,
        acciones: [
          { t: 'p78', bote: true, expresion: 'risa' },
          { t: 'p79+0.3', bote: true },
          { t: 'p80+0.2', bote: true, expresion: 'pillo' },
        ] },
      arquero2: { en: 'bote2_cubierta', mira: 'der', pose: 'senalar', expresion: 'pillo',
        acciones: [{ t: 'p78+0.2', bote: true }, { t: 'p80', bote: true }] },
      capitan: { en: [0.9, Y, -13.2], mira: 'der', pose: 'sostener', expresion: 'serio',
        acciones: [
          { t: 'p79', pose: 'taparse', expresion: 'miedo', agacha: true },
          { t: 'p81', agacha: false, pose: 'encoger', expresion: 'dolor' },
        ] },
      rey: { en: [-1.4, Y, -11.2], mira: 'der', pose: 'jarras', expresion: 'enfado',
        acciones: [{ t: 'p79+0.2', expresion: 'grito', pose: 'senalar' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'capitan', t: 'p79' },
      { tipo: 'enfado', junto: 'rey', t: 'p80', dir: -1 },
      { tipo: 'sudor', sobre: 'capitan', t: 'p80+0.2', hasta: 'p82' },
      { tipo: 'polvo', en: [0.5, Y, -13.6], t: 'p79+0.4', escala: 0.8 },
    ],
    alFotograma(tl, { t, plato, THREE }) {
      // dos volleys: arquero1 (bote1) y arquero2 (bote2) a la gente de la calzada
      const dest = [[0.9, 1.15, -13.4], [-0.6, 1.0, -14.8], [1.2, 0.9, -12.2], [-0.2, 1.1, -15.6], [0.4, 0.95, -11.4], [-1.0, 1.1, -13.0], [1.6, 0.8, -14.6], [0.0, 1.0, -12.4]];
      const orig1 = [5.1, 1.6, -12.1], orig2 = [-5.1, 1.6, -18.1];
      const tiempos = [['p77+0.45', 'p78+0.05'], ['p78+0.1', 'p78+0.6'], ['p79', 'p79+0.5'], ['p79+0.3', 'p79+0.8'], ['p80+0.1', 'p80+0.6'], ['p80+0.5', 'p81'], ['p80+0.7', 'p81+0.2'], ['p81', 'p81+0.5']];
      for (let i = 0; i < 8; i++) {
        const o = i % 2 === 0 ? orig1 : orig2;
        vuelaFlecha(null, plato, THREE, t, 'p8_flecha' + i, o, dest[i], tiempos[i][0], tiempos[i][1], 1.0);
      }
    },
  },

  // ============ P9 · «The city sails a burning ship into his siege towers.» · espigon, atardecer ============
  {
    plato: 'espigon', de: 'p82', luz: 'atardecer',
    camara: [
      { pos: [-11, 3.0, -7], mira: [-17, 1.8, -26], focal: 25, empuje: 0.03 },
      { t: 'p84', pos: [-9, 3.0, -7], mira: [-12, 1.9, -26], focal: 25, mov: 'suave', dur: 1.4, empuje: 0.03 },
      { t: 'p89', pos: [-5, 2.6, -8], mira: [-5, 2.0, -26], focal: 28, mov: 'suave', dur: 1.2, empuje: 0.07 },
      { t: 'p91+0.1', pos: [-4.6, 2.2, -11], mira: [-1.0, 2.4, -24], focal: 27, mov: 'rafaga', dur: 0.4, empuje: 0.07 },
    ],
    sacudidas: [{ t: 'p91+0.1', fuerza: 2.0 }, { t: 'p92+0.2', fuerza: 1.0 }],
    multitudes: ['obreros'],
    actores: {
      rey: { en: [-2.0, Y, -18.0], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p89', expresion: 'miedo', pose: 'senalar' },
          { t: 'p91+0.1', expresion: 'grito', pose: 'arriba', bote: true },
        ] },
      capitan: { en: [0.4, Y, -19.5], mira: 'izq', pose: 'abajo', expresion: 'miedo',
        acciones: [
          { t: 'p90', anda: [0.8, Y, -10], dur: 2.2 },
          { t: 'p91+0.1', expresion: 'grito' },
        ] },
    },
    efectos: [
      { tipo: 'humo', en: [-23, 1.5, -26], t: 'p82+0.3', dur: 2.5, escala: 2.2, n: 6 },
      { tipo: 'humo', en: [-19, 1.5, -26], t: 'p82+0.8', dur: 2.5, escala: 2.2, n: 6 },
      { tipo: 'humo', en: [-15, 1.5, -26], t: 'p84', dur: 2.5, escala: 2.2, n: 6 },
      { tipo: 'humo', en: [-11, 1.5, -26], t: 'p86', dur: 2.5, escala: 2.2, n: 6 },
      { tipo: 'explosion', en: [-3.4, 2.0, -25.2], t: 'p91+0.1', escala: 4.5 },
      { tipo: 'fuego', en: [-6.4, 0.9, -25.4], t: 'p91+0.2', dur: 3, escala: 3 },
      { tipo: 'destello', en: [-3.0, 2.2, -26], t: 'p91+0.1', escala: 3 },
      { tipo: 'fuego', en: [-1.5, 1.2, -25], t: 'p91+0.2', dur: 3, escala: 3.2 },
      { tipo: 'fuego', en: [1.7, 1.2, -27.5], t: 'p92', dur: 3, escala: 2.6 },
      { tipo: 'humo', en: [-1.5, 3.4, -25], t: 'p91+0.3', dur: 2.5, escala: 3, n: 8 },
      { tipo: 'exclamacion', sobre: 'capitan', t: 'p89+0.2' },
    ],
    alFotograma(tl, { t, piezas }) {
      const b = piezas.brulote;
      b.visible = true;
      const k = rampa(t, 'p82', 'p91');
      const e = k * k * (3 - 2 * k) * 0.35 + k * 0.65;
      b.position.set(-30 + 23.8 * e, 0.12 * Math.sin(t * 3.1), -26);
      b.rotation.z = 0.05 * Math.sin(t * 2.3);
      const L = b.userData.partes;
      for (let i = 1; i <= 4; i++) if (L && L['llama' + i]) L['llama' + i].scale.multiplyScalar(1.9);
      // la torre alcanzada se sacude y se inclina
      const kk = rampa(t, 'p91+0.1', 'p92+0.5');
      piezas.torre1.rotation.z = 0.06 * Math.sin(kk * 18) * (1 - kk) * (kk > 0 ? 1 : 0);
      piezas.torre1.rotation.x = -0.05 * kk;
    },
  },

  // ============ P10 · «A storm rips away a huge chunk of the road.» · espigon, noche, destello ============
  {
    plato: 'espigon', de: 'p94', luz: 'noche', transicion: 'destello',
    camara: [
      { pos: [-0.3, 2.9, -5.0], mira: [0, -0.2, -21], focal: 27, balanceo: -8, empuje: 0.02 },
      { t: 'p98', pos: [-0.3, 2.9, -6.4], mira: [0, -0.8, -21], focal: 29, balanceo: 7, mov: 'rafaga', dur: 0.5, empuje: 0.04 },
    ],
    sacudidas: ['p95', { t: 'p98', fuerza: 1.8 }, 'p98', { t: 'p99', fuerza: 1.0 }],
    multitudes: [],
    actores: {
      rey: { en: [-0.9, Y, -10.8], mira: 'der', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p95', expresion: 'miedo', pose: 'taparse', tiembla: true, dur: 0.6 },
          { t: 'p98', expresion: 'sorpresa', pose: 'senalar' },
        ] },
      capitan: { en: [0.5, Y, -13.6], mira: 'izq', pose: 'abajo', expresion: 'miedo',
        acciones: [
          { t: 'p98+0.1', cae: 'atras', expresion: 'grito' },
        ] },
    },
    efectos: [
      { tipo: 'destello', en: [-6, 8, -34], t: 'p94', escala: 6 },
      { tipo: 'destello', en: [5, 8, -32], t: 'p95', escala: 6 },
      { tipo: 'destello', en: [-2, 8, -36], t: 'p98', escala: 6 },
      { tipo: 'exclamacion', sobre: 'rey', t: 'p98' },
      { tipo: 'exclamacion', sobre: 'capitan', t: 'p98+0.2' },
      { tipo: 'salpicadura', en: [3.2, 0.3, -18], t: 'p96', escala: 2.2, n: 12, color: '#cfe7ff' },
      { tipo: 'salpicadura', en: [-3.2, 0.3, -21], t: 'p97', escala: 2.2, n: 12, color: '#cfe7ff' },
      { tipo: 'onda', en: [0, 0.1, -20], t: 'p98', escala: 1.6 },
      { tipo: 'salpicadura', en: [0, 0.5, -20], t: 'p98+0.3', escala: 3.4, n: 18, color: '#dff0ff' },
      { tipo: 'salpicadura', en: [1.8, 0.4, -21.5], t: 'p98', escala: 2.8, n: 14, color: '#dff0ff' },
      { tipo: 'polvo', en: [0, Y, -17.2], t: 'p98', escala: 1.4 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      // el trozo de calzada se parte y se hunde
      const k = suave(t, 'p98', 'p98+0.6');
      const temb = rampa(t, 'p96', 'p98') * (1 - k);
      const tr = piezas.tramo_roto;
      tr.position.y = -2.8 * k + 0.05 * Math.sin(t * 40) * temb;
      tr.rotation.z = 0.45 * k;
      tr.rotation.x = -0.12 * k;
      // rayos
      const rayos = [['p94', 0, -14, -33], ['p95', 3, 2, -28], ['p98', 5, -11, -33]];
      rayos.forEach(([cuando, sem, x, z], i) => {
        const r = asegura(plato, 'p10_rayo' + i, fabRayo(sem + 1));
        const dt = t - T(cuando);
        r.visible = dt >= 0 && dt < 0.3 && !(dt > 0.1 && dt < 0.15);
        r.position.set(x, 0, z);
        r.scale.setScalar(1.3);
      });
    },
  },

  // ============ P11 · «Anyone sane would go home.» · costa, atardecer, corte ============
  {
    plato: 'costa', de: 'p102', luz: 'atardecer',
    camara: [
      { pos: [-2.0, 1.5, 7.8], mira: [-0.2, 0.45, 1.3], focal: 50, empuje: 0.03 },
      { t: 'p107', pos: [-1.4, 1.4, 7.0], mira: [-0.1, 0.45, 1.3], focal: 54, mov: 'suave', dur: 1.0, empuje: 0.04 },
    ],
    multitudes: ['campamento_tropa'],
    actores: {
      capitan: { en: [-0.9, 0, 1.4], mira: 'izq', cara: [-0.6, 0], pose: 'encoger', expresion: 'nervioso', objeto: 'cubo', mano: 'der', colorObjeto: '#8f7a52', habla: false,
        acciones: [
          { t: 'p103', pose: 'senalar', expresion: 'pensativo' },
          { t: 'p107', pose: 'senalar', expresion: 'serio', bote: true },
          { t: 'p109', expresion: 'nervioso' },
        ] },
      rey: { en: [0.6, 0, 1.0], mira: 'izq', pose: 'cruzados', expresion: 'serio',
        acciones: [
          { t: 'p105', expresion: 'enfado' },
          { t: 'p109+0.1', cara: [0.9, 0.1], expresion: 'serio' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'capitan', t: 'p107', hasta: 'p111' },
      { tipo: 'interrogacion', sobre: 'capitan', t: 'p102+0.2' },
      { tipo: 'enfado', junto: 'rey', t: 'p107+0.3', dir: -1 },
    ],
  },

  // ============ P12 · «He makes it wider instead, and builds more towers.» · espigon, atardecer, corte ============
  {
    plato: 'espigon', de: 'p111', luz: 'atardecer',
    camara: [
      { pos: [-2.3, 1.8, 1.7], mira: [1.6, 1.4, -14], focal: 28, empuje: 0.03 },
      { t: 'p117', pos: [-5.5, 2.8, -1], mira: [0, 2.4, -20], focal: 26, mov: 'suave', dur: 1.5, empuje: 0.04 },
      { t: 'p118', pos: [-8.5, 3.4, -3], mira: [0, 3.6, -24], focal: 26, mov: 'rafaga', dur: 0.5, empuje: 0.04 },
    ],
    multitudes: ['obreros'],
    actores: {
      rey: { en: [-0.1, Y, -2.8], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p114', expresion: 'orgulloso', bote: true }, { t: 'p120', pose: 'senalar' }] },
      capitan: { en: [-1.8, Y, -3.9], mira: 'der', pose: 'sostener', objeto: 'martillo', expresion: 'serio',
        acciones: [
          { t: 'p112', bote: true }, { t: 'p113+0.2', bote: true }, { t: 'p114+0.4', bote: true },
          { t: 'p115+0.4', bote: true }, { t: 'p118+0.2', bote: true }, { t: 'p119+0.1', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [4.5, Y, -12], t: 'p114', dur: 1.2, escala: 1.5 },
      { tipo: 'polvo', en: [-4.5, Y, -18], t: 'p115', dur: 1.2, escala: 1.5 },
      { tipo: 'polvo', en: [-4.3, Y, -23], t: 'p118', escala: 2.4 },
      { tipo: 'polvo', en: [4.3, Y, -24.5], t: 'p120', escala: 2.4 },
      { tipo: 'brillos', sobre: 'rey', t: 'p114' },
    ],
    alFotograma(tl, { t, piezas }) {
      const e = piezas.ensanche;
      e.visible = true;
      e.scale.x = 0.5 + 0.5 * suave(t, 'p114', 'p117+0.2');
      const k3 = suave(t, 'p118', 'p118+0.5'), k4 = suave(t, 'p120', 'p120+0.5');
      if (t >= T('p118')) { piezas.torre3.visible = true; piezas.torre3.scale.setScalar(0.2 + 0.8 * k3); piezas.torre3.position.y += 0.2 * (1 - k3); }
      if (t >= T('p120')) { piezas.torre4.visible = true; piezas.torre4.scale.setScalar(0.2 + 0.8 * k4); }
    },
  },
];
