// Acto 1 · P1-P6 (palabras 0-65, 0,0-16,9 s): el gancho (pavimentar el mar), Tiro, el derribo, la burla.
import { suave, rampa, T } from '../ayudas.js';

// Escombros que caen del carro al mar en P4 (piezas creadas una vez, ocultas en reposo; posición = función pura de t)
const ROCAS = [
  { id: 'cae_a', tam: 0.5, color: '#a8a49a', semilla: 11, v: [1.6, 2.2, -0.2], t0: 0.0 },
  { id: 'cae_b', tam: 0.45, color: '#c7b48f', semilla: 12, v: [2.1, 2.6, 0.1], t0: 0.12 },
  { id: 'cae_c', tam: 0.55, color: '#b9b2a2', semilla: 13, v: [1.3, 1.8, 0.0], t0: 0.25 },
  { id: 'cae_d', tam: 0.4, color: '#a8a49a', semilla: 14, v: [2.4, 2.9, -0.3], t0: 0.4 },
  { id: 'cae_e', tam: 0.5, color: '#d0c3a0', semilla: 15, v: [1.8, 2.0, 0.2], t0: 0.55 },
];

export default [
  // P1 · p0-p13 · costa · «He couldn't get his army to an island, so he started paving the sea.»
  {
    plato: 'costa', de: 0, luz: 'dia',
    camara: [
      { pos: [0.4, 2.7, 7.0], mira: [0, -6.5, -30], focal: 30, empuje: 0.03 },
      { t: 'p8', a: 'rey', plano: 'americano', lado: 14, altura: 2, desplaza: [-0.12, 0], focal: 35, dur: 0.5, empuje: 0.05 },
    ],
    actores: {
      rey: { en: [-0.9, 0, 0.9], mira: 'der', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p11', expresion: 'pillo', bote: true }, { t: 'p13', expresion: 'orgulloso' }] },
    },
    multitudes: ['obreros', 'obreros_vuelta'],
    sacudidas: [{ t: 'p11', fuerza: 0.5 }],
    alFotograma(_, { t, piezas, plato }) {
      // gancho: desde el primer fotograma, piedras que vuelan al mar desde el final de la calzada, una tras otra
      for (let i = 0; i < 5; i++) {
        const id = 'gancho_roca' + i;
        let g = piezas[id];
        if (!g) {
          g = plato.pon(['roca', { en: [0, -5, 0], tam: 0.8, color: ['#a8a49a', '#c7b48f', '#b9b2a2'][i % 3], semilla: 60 + i, id }]);
          plato.reposo(g, { visible: false });
        }
        const per = 1.0, tau = ((t + 0.9 - i * 0.2) % per + per) % per;
        const x = (i % 2 ? 1.9 : -1.9) + (i % 2 ? 1 : -1) * 2.2 * tau, y = 1.1 + 2.6 * tau - 5.2 * tau * tau, z = -4.5 - (i % 3) * 1.4;
        if (t > 3.1 || y < -0.3) { g.visible = false; continue; }
        g.visible = true;
        g.position.set(x, y, z);
        g.rotation.set(tau * 5, tau * 3, 0);
      }
    },
    efectos: [
      { tipo: 'salpicadura', en: [3.9, 0.2, -4.5], t: 0.45, escala: 2.4 },
      { tipo: 'salpicadura', en: [-3.9, 0.2, -5.9], t: 0.75, escala: 2.4 },
      { tipo: 'salpicadura', en: [3.9, 0.2, -7.3], t: 1.05, escala: 2.4 },
      { tipo: 'salpicadura', en: 'borde_calzada', t: 0.25, escala: 1.2 },
      { tipo: 'salpicadura', en: 'borde_calzada', t: 'p5', escala: 1.2 },
      { tipo: 'salpicadura', en: 'borde_calzada', t: 'p11', escala: 1.6 },
      { tipo: 'salpicadura', en: 'borde_calzada', t: 'p13', escala: 1.4 },
    ],
  },

  // P2 · p14-p27 · ciudad · «You see, the city he wants sits half a mile offshore, behind giant walls.»
  {
    plato: 'ciudad', de: 'p14', transicion: 'destello',
    camara: [
      { pos: [-4.5, 1.3, 36], mira: [0.5, 3.6, -12], focal: 28, empuje: 0.02 },
      { t: 'p17', pos: [-5, 7, 38], mira: [1, 5.5, -12], focal: 28, mov: 'suave', dur: 2.4, empuje: 0.02 },
      { t: 'p25', a: 'muralla_tiro', alto: 26, apunta: 0.6, lado: -9, altura: 12, focal: 40, dur: 0.35, empuje: 0.05 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-14, 9.8, -8], t: 'p26', dur: 0.9, escala: 2.5 },
    ],
  },

  // P3 · p28-p35 · costa · «So he tears down the old beach town…»
  {
    plato: 'costa', de: 'p28', transicion: 'corte',
    camara: [
      { pos: [-0.6, 1.7, 3.6], mira: [-5.2, 0.9, -1.8], focal: 32, empuje: 0.04 },
      { t: 'p34', pos: [-1.6, 1.6, 2.6], mira: [-5.6, 1.2, -2.2], focal: 34, dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      rey: { en: [-3.2, 0, 1.2], mira: 'izq', pose: 'senalar', expresion: 'serio',
        acciones: [{ t: 'p30', expresion: 'enfado', bote: true }] },
      capitan: { en: [-4.0, 0, -1.5], mira: 'izq', pose: 'sostener', objeto: 'martillo', expresion: 'serio',
        acciones: [{ t: 'p30', pose: 'arriba' }, { t: 'p31', pose: 'sostener' }, { t: 'p33', pose: 'arriba' }, { t: 'p34', pose: 'sostener' }] },
    },
    multitudes: ['obreros', 'obreros_vuelta'],
    alFotograma(_, { t, piezas }) {
      // casa3 (medio derribada): el tejado se hunde cuando dice «tears down»
      const k = suave(t, 'p30', 'p34');
      const c = piezas.casa3;
      if (c && c.userData.partes && c.userData.partes.tejado) {
        const te = c.userData.partes.tejado;
        te.position.y -= 0.6 * k;
        te.rotation.z += 0.45 * k;
      }
    },
    efectos: [
      { tipo: 'polvo', en: [-6.4, 0.6, -2.4], t: 'p30', escala: 1.6 },
      { tipo: 'polvo', en: [-6.4, 0.6, -2.4], t: 'p34', escala: 1.8 },
    ],
  },

  // P4 · p36-p48 · espigón · «…and dumps it into the water. The city folks row out to laugh.»
  {
    plato: 'espigon', de: 'p36', luz: 'dia', transicion: 'barrido',
    camara: [
      { pos: [-1.6, 2.1, -3.2], mira: [3.6, 0.9, -11], focal: 30, empuje: 0.03 },
      { t: 'p42', pos: [6.8, 1.5, -5.6], mira: [6.0, 0.9, -12.3], focal: 38, dur: 0.6, empuje: 0.04 },
    ],
    actores: {
      tirio1: { en: 'bote1_cubierta', mira: 'izq', pose: 'abajo', expresion: 'pillo',
        acciones: [{ t: 'p45', expresion: 'risa', bote: true }] },
    },
    alFotograma(_, { t, piezas, plato }) {
      // el carro vuelca los escombros al mar, hacia +X, y las piedras caen en arco
      const k = suave(t, 'p37', 'p38+0.3');
      if (piezas.carro) piezas.carro.rotation.z = -0.6 * k;
      for (const r of ROCAS) {
        let g = piezas[r.id];
        if (!g) {
          g = plato.pon(['roca', { en: [0, -5, 0], tam: r.tam, color: r.color, semilla: r.semilla, id: r.id }]);
          plato.reposo(g, { visible: false });
        }
        const tau = t - T('p37') - 0.2 - r.t0;
        if (tau < 0) continue;
        const x = 2.9 + r.v[0] * tau, y = 1.45 + r.v[1] * tau - 5.2 * tau * tau, z = -10.2 + r.v[2] * tau;
        if (y < -0.35) continue;
        g.visible = true;
        g.position.set(x, y, z);
        g.rotation.set(tau * 3, tau * 2, 0);
      }
    },
    efectos: [
      { tipo: 'polvo', en: [3.0, 1.0, -10.2], t: 'p37', escala: 1.4 },
      { tipo: 'salpicadura', en: [4.9, 0, -10.4], t: 'p37+0.55', escala: 2.2 },
      { tipo: 'salpicadura', en: [5.5, 0, -10.0], t: 'p38+0.1', escala: 1.8 },
    ],
  },

  // P5 · p49-p57 · espigón · «"Look, the mighty army is hauling rocks like donkeys!"»
  {
    plato: 'espigon', de: 'p49', luz: 'dia', transicion: 'corte',
    camara: [
      { a: 'tirio1', plano: 'primer', lado: 25, focal: 50, empuje: 0.06 },
      { t: 'p54', pos: [-0.9, 1.7, -3.4], mira: [0.2, 0.9, -13], focal: 32, dur: 0.4, empuje: 0.04 },
    ],
    actores: {
      tirio1: { en: 'bote1_cubierta', mira: 'izq', pose: 'senalar', expresion: 'risa', habla: ['p49', 'p57f'],
        acciones: [{ t: 'p54', expresion: 'pillo' }, { t: 'p57', expresion: 'risa', bote: true }] },
      capitan: { en: [-0.5, 0.62, -8.4], mira: 'der', pose: 'sostener', objeto: 'cubo', colorObjeto: '#9a8f7c', agachado: true, expresion: 'dolor' },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'capitan', t: 'p55', hasta: 'p57f' },
    ],
  },

  // P6 · p58-p65 · ciudad · «"You think you're stronger than the sea god?"»
  {
    plato: 'ciudad', de: 'p58', transicion: 'corte',
    camara: [
      { a: 'tirio2', plano: 'americano', lado: 12, altura: -10, apunta: 0.55, focal: 38, empuje: 0.05 },
      { t: 'p64', pos: [2.4, 6.6, -6.4], mira: [-3.0, 0.5, 0.4], focal: 50, mov: 'corte', empuje: 0.03 },
    ],
    actores: {
      tirio2: { en: 'almena', mira: 'der', pose: 'llamar', expresion: 'pillo', habla: ['p58', 'p65f'],
        acciones: [{ t: 'p62', expresion: 'grito' }] },
      rey: { en: [-3.2, 0.55, 0.2], mira: 'der', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p64', expresion: 'enfado', pose: 'cruzados' }] },
    },
    efectos: [
      { tipo: 'enfado', junto: 'rey', t: 'p64', dir: 1, escala: 2.4 },
    ],
  },
];
