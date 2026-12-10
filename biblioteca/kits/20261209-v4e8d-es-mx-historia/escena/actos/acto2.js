// acto2 · la burla (planos 7-11, p56-p100): el almirante de Washington se ríe, grita «Hawaii, California, Alaska»; el
// criptoanalista sólo tiene tiras de código; y si se equivoca, la flota americana navega al rincón equivocado.
import { T, rampa, suave, lleva, anclaDe, esconde } from '../ayudas.js';

// ---------------------------------------------------------------------------------------------------------------------
// La flota americana (planos 10 y 11): una sola función del tiempo para que el 11 continúe donde acaba el 10.
// Rumbo 0 = proa a +X (hacia la derecha). Entre p93 y p95+0.2 gira (rotation.y 0 → π: la proa se va por el lado del fondo)
// y luego navega a la izquierda, cada vez más rápido.
const SALIDA = { usa1: [-3.4, -13.0], usa2: [0.2, -16.5], usa3: [3.8, -20.0] };   // x, z de cada portaaviones al empezar el plano 10
const V0 = 0.7, V1 = 4.6;                                                          // m/s antes y después del giro

function rumbo(t) { return Math.PI * suave(t, 'p98', 'p100+0.2'); }

function flota(id, t) {
  const t0 = T('p90'), tg = T('p98');
  const [x0, z0] = SALIDA[id];
  let x = x0, z = z0;
  // integra el avance con pasos de 0,05 s: función pura de t
  for (let u = t0; u < t; u += 0.05) {
    const dt = Math.min(0.05, t - u);
    const a = rumbo(u);
    const v = V0 + (V1 - V0) * suave(u, tg, 'p100+0.6');
    x += Math.cos(a) * v * dt;
    z -= Math.sin(a) * v * dt;
  }
  return { x, z, a: rumbo(t) };
}

function mueveFlota(piezas, t, cabeceo = 0) {
  for (const id of ['usa1', 'usa2', 'usa3']) {
    const p = piezas[id];
    if (!p) continue;
    const { x, z, a } = flota(id, t);
    p.position.set(x, Math.sin(t * 1.7 + x0(id)) * 0.04, z);
    p.rotation.y = a;
    p.rotation.z = Math.sin(t * 1.3 + x0(id)) * 0.012 + cabeceo;
  }
}
function x0(id) { return SALIDA[id][0]; }
function sinJaponeses(piezas) {
  for (const id of ['jap1', 'jap2', 'jap3', 'jap4', 'jap1f', 'jap2f', 'jap3f', 'jap4f', 'bote', 'islote']) esconde(piezas[id]);
}

// ---------------------------------------------------------------------------------------------------------------------
export default [
  // 7 · «But an admiral in Washington laughs.»  Medio del almirante a carcajadas; ráfaga al primer plano con «laughs».
  {
    plato: 'washington', de: 'p62', transicion: 'fundido',
    camara: [
      { a: 'almirante', plano: 'medio', lado: -8, altura: 3, empuje: 0.05 },
      { t: 'p66', a: 'almirante', plano: 'primer', lado: -6, apunta: 0.8, empuje: 0.06 },
    ],
    actores: {
      almirante: { en: 'almirante', mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [
          { t: 'p64', expresion: 'risa', bote: true },
          { t: 'p65', pose: 'atras' },
          { t: 'p66', bote: true, tiembla: true, dur: 0.5 },
          { t: 'p67', bote: true },
        ] },
    },
    efectos: [{ tipo: 'notas', sobre: 'almirante', t: 'p66', dur: 0.8, color: '#f2c230' }],
  },

  // 8 · «"It's Hawaii. Or California. Or Alaska. You're guessing from a basement!"»  Tres chinchetas del mapa, una por
  // una (ráfaga de la cámara y un brillo en cada una) y, en «You're», el almirante se inclina a gritar.
  {
    plato: 'washington', de: 'p68',
    camara: [
      { pos: [-0.1, 1.45, 1.0], mira: [0.38, 1.35, -3.1], focal: 50, empuje: 0.03 },
      { t: 'p70', pos: [0.85, 1.65, 1.0], mira: [1.34, 1.57, -3.1], focal: 50, empuje: 0.03 },
      { t: 'p72', pos: [0.7, 2.35, 1.0], mira: [1.2, 2.3, -3.1], focal: 50, empuje: 0.03 },
      { t: 'p74', a: 'almirante', plano: 'medio', lado: 6, apunta: 0.8, empuje: 0.04 },
    ],
    actores: {
      almirante: { en: 'almirante', mira: 'der', pose: 'senalar', expresion: 'risa', habla: ['p68', 'p78f'],
        acciones: [
          { t: 'p71', expresion: 'sospecha' },
          { t: 'p74', pose: 'jarras', expresion: 'enfado', anda: [-0.8, 0, 0.95], dur: 0.5, inclinacion: 12 },
          { t: 'p75', expresion: 'grito', bote: true },
          { t: 'p77', expresion: 'enfado' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.38, 1.35, -3.0], t: 'p69', dur: 0.7, escala: 0.9 },
      { tipo: 'brillos', en: [1.34, 1.57, -3.0], t: 'p71', dur: 0.7, escala: 0.9 },
      { tipo: 'brillos', en: [1.2, 2.3, -3.0], t: 'p73', dur: 0.7, escala: 0.9 },
      { tipo: 'enfado', junto: 'almirante', t: 'p74+0.15', dur: 1.4, dir: 1 },
    ],
    sacudidas: [{ t: 'p75', fuerza: 1.6 }, { t: 'p78', fuerza: 1.2 }],
  },

  // 9 · «He can't prove it. He can only read scraps of their code.»  Cripto, con las tiras de papel llenas de huecos;
  // en «scraps» se le escurren y caen al suelo.
  {
    plato: 'sotano', de: 'p80', transicion: 'corte',
    camara: [
      { a: 'cripto', plano: 'americano', lado: 8, apunta: 0.6, empuje: 0.06 },
      { t: 'p86', a: 'cripto', plano: 'americano', lado: 4, apunta: 0.5, empuje: 0.07, dur: 0.5 },
    ],
    actores: {
      cripto: { en: 'cripto', mira: 'izq', pose: 'encoger', expresion: 'triste',
        acciones: [
          { t: 'p83', expresion: 'nervioso' },
          { t: 'p86', pose: 'abrir' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'cripto', t: 'p84', hasta: 'p87' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const mD = anclaDe('cripto', 'manoDer');
      const mI = anclaDe('cripto', 'manoIzq');
      const suelo = [[0.15, 0.03, 1.3], [1.2, 0.03, 1.1], [0.55, 0.03, 1.6], [-0.4, 0.03, 1.0], [0.9, 0.03, 1.8]];
      const agarre = [
        [mD[0] + 0.03, mD[1] - 0.2, mD[2]], [mD[0] - 0.06, mD[1] - 0.24, mD[2]],
        [mI[0] - 0.03, mI[1] - 0.2, mI[2]], [mI[0] + 0.06, mI[1] - 0.24, mI[2]],
        [mD[0] + 0.12, mD[1] - 0.18, mD[2]],
      ];
      ['tira1', 'tira2', 'tira3', 'tira4', 'tira5'].forEach((id, i) => {
        const p = piezas[id];
        const k = rampa(t, `p81+${i * 0.12}`, `p81+${0.55 + i * 0.12}`);
        const k2 = k * k;
        const a = agarre[i], s = suelo[i];
        const bal = Math.sin(t * 5 + i) * 6 * (1 - k);
        const gira = [-90 * k2, 0, (88 + (i % 2 ? 8 : -8) + bal) * (1 - k) + k * (i * 35 - 70)];
        lleva(p, [a[0] + (s[0] - a[0]) * k, a[1] + (s[1] - a[1]) * k2 + Math.sin(k * Math.PI) * 0.1, a[2] + (s[2] - a[2]) * k],
          { camara: k < 0.98 ? camara : null, acerca: k < 0.98 ? 0.07 : 0, gira, escala: 0.95 });
        if (k >= 0.98) p.rotation.set(-Math.PI / 2, (i * 37) * Math.PI / 180, 0, 'YXZ');
      });
    },
  },

  // 10 · «If he's wrong, America's only three ready carriers»  Tres portaaviones en un mar enorme, de día; cámara baja y cerca, con un cambio de eje.
  {
    plato: 'mar', de: 'p90', luz: 'dia', transicion: 'fundido',
    camara: [
      { a: [-1.6, 1.0, -15.5], alto: 11, lado: -6, altura: 2.2, focal: 35, desplaza: [0, 0.05], empuje: 0.02 },
      { t: 'p94', a: [0.5, 1.2, -16.5], alto: 15, lado: 9, altura: 4.5, focal: 35, desplaza: [0, 0.05], mov: 'corte', empuje: 0.02 },
    ],
    actores: {},
    alFotograma(_, { t, piezas }) {
      sinJaponeses(piezas);
      mueveFlota(piezas, t);
    },
  },

  // 11 · «sail to the wrong corner of the Pacific.»  Giran y navegan a la izquierda, hacia un rincón vacío; un gran «?».
  {
    plato: 'mar', de: 'p98', luz: 'dia',
    camara: [
      { a: [0, 1.0, -16.5], alto: 16, lado: -7, altura: 5, focal: 35, desplaza: [0, 0.05], empuje: 0.01 },
      { t: 'p101', a: [-2.5, 1.0, -16.5], alto: 18, lado: -7, altura: 5, focal: 35, desplaza: [0, 0.05], mov: 'suave', dur: 1.6 },
    ],
    actores: {},
    efectos: [
      { tipo: 'interrogacion', en: [-3.5, 3.9, -17], t: 'p101', dur: 1.9, escala: 10 },
    ],
    alFotograma(_, { t, piezas }) {
      sinJaponeses(piezas);
      mueveFlota(piezas, t);
    },
  },
];
