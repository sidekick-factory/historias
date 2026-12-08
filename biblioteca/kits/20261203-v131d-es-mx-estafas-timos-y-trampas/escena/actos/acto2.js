// acto2 · planos 7–11 (p51–p96): el sheriff paga con el dinero de los impuestos, vela la caja toda la noche con la
// escopeta, la caja escupe dos billetes y luego papel en blanco al amanecer, el Conde se va en tren y el sheriff lo
// persigue hasta Chicago. Ver ../../planos.md.
import { Pieza } from '../motor/src/motor.js';
import { T, rampa, suave, anclaDe, lleva } from '../ayudas.js';

const RAD = Math.PI / 180;
const R = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

// ---- plano 9: lo que sale de la caja (billetes y hojas en blanco), piezas creadas la primera vez y ocultas en reposo ----
const RANURA = [0.25, 0.92, -0.43];
const N_HOJAS = 14;
function hoja(color, centro) {
  return () => {
    const p = new Pieza('acto2-hoja');
    p.caja({ tam: [0.3, 0.008, 0.21], centro: true, color });
    if (centro) p.caja({ tam: [0.11, 0.01, 0.08], centro: true, color: centro, funde: true });
    return p.fin();
  };
}
function papeles(plato) {
  const ids = ['acto2_bill0', 'acto2_bill1', ...Array.from({ length: N_HOJAS }, (_, i) => 'acto2_hoja' + i)];
  for (const id of ids) {
    if (plato.piezas[id]) continue;
    const g = plato.pon([id.startsWith('acto2_bill') ? hoja('#7ccf7a', '#3f8f45') : hoja('#fbf9f1'), { id }]);
    plato.reposo(plato.piezas[id] || g, { visible: false });
  }
  return ids.map((id) => plato.piezas[id]);
}
// Sale por la ranura (0,12 s), vuela en arco dando una vuelta y cae plana en el montón del suelo, delante de la mesa.
function vuela(p, t, t0, i, { arco = 0.35, vuelo = 0.5, alto = 0 } = {}) {
  const s = t - t0;
  if (!p || s < 0) return;
  p.visible = true;
  const sale = 0.12;
  const destino = [0.45 + (R(i, 1) - 0.5) * 0.3, 0.03 + alto, 0.06 + (R(i, 2) - 0.5) * 0.2];
  const giroFinal = (R(i, 3) - 0.5) * 1.6;
  if (s < sale) {
    const k = s / sale;
    p.position.set(RANURA[0], RANURA[1], RANURA[2] - 0.12 + 0.2 * k);
    p.rotation.set(0, 0, 0);
    return;
  }
  const k = Math.min(1, (s - sale) / vuelo);
  const de = [RANURA[0], RANURA[1], RANURA[2] + 0.08];
  p.position.set(
    de[0] + (destino[0] - de[0]) * k,
    de[1] + (destino[1] - de[1]) * k + arco * 4 * k * (1 - k),
    de[2] + (destino[2] - de[2]) * k,
  );
  p.rotation.set(-k * Math.PI * 2, giroFinal * k, Math.sin(k * Math.PI) * 0.5 * (R(i, 4) - 0.5));
}

export default [
  // ---- 7 · «The sheriff pays for it with the county's tax money.» — saca los sacos de la caja fuerte y se los da ----
  {
    plato: 'oficina', de: 'p52', transicion: 'destello',
    camara: [
      { pos: [-1.72, 1.45, 2.3], mira: [-1.75, 1.1, -1.9], focal: 35, empuje: 0.04 },
      { t: 'p59', pos: [-1.95, 1.45, 0.75], mira: [-2.15, 1.55, -2.3], focal: 32, dur: 0.3, empuje: 0.07 },
    ],
    actores: {
      sheriff: {
        en: 'fuerte', mira: 'izq', agachado: true, pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p54', agacha: false, objeto: 'saco', pose: 'ofrecer', mira: 'der', expresion: 'contento', bote: true },
          { t: 'p57', objeto: null, pose: 'abajo' },
          { t: 'p58', agacha: true, mira: 'izq' },
          { t: 'p60', agacha: false, objeto: 'saco', pose: 'arriba', mira: 'der', expresion: 'orgulloso', bote: true },
        ],
      },
      conde: {
        en: [-1.05, 0, -1.45], mira: 'izq', pose: 'frotar', expresion: 'codicia',
        acciones: [
          { t: 'p57', objeto: 'saco', pose: 'sostener', expresion: 'pillo', bote: true },
          { t: 'p60', expresion: 'codicia' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.75, 0.9, -1.7], t: 'p54', dur: 1.2, escala: 0.7 },
      { tipo: 'monedas', actor: 'sheriff', ancla: 'manoDer', t: 'p60+0.1', n: 12 },
    ],
    alFotograma(_, { t, piezas }) {
      // la caja fuerte acaba de abrirse: la puerta termina de girar hasta los 105° de su reposo
      const puerta = piezas.fuerte && piezas.fuerte.userData.partes && piezas.fuerte.userData.partes.puerta;
      if (puerta) puerta.rotation.y = -(35 + 70 * suave(t, 'p52', 'p54f')) * RAD;
    },
  },

  // ---- 8 · «He guards it all night with a shotgun.» — de noche, agachado junto a la caja, escopeta en brazos ----
  {
    plato: 'oficina', de: 'p63', transicion: 'fundido', luz: 'noche',
    camara: [
      { pos: [0.5, 0.75, 1.7], mira: [0.95, 1.0, -0.9], focal: 32, empuje: 0.05 },
      { t: 'p70', pos: [0.62, 0.78, 1.2], mira: [1.0, 1.02, -0.9], focal: 32, dur: 0.25, empuje: 0.08 },
    ],
    actores: {
      sheriff: {
        en: 'silla', mira: 'der', agachado: true, pose: 'sostener', expresion: 'nervioso', cara: [0.3, 0],
        acciones: [
          { t: 'p65', cara: [-0.7, 0.1] },
          { t: 'p67', cara: [0.7, -0.1], tiembla: true, dur: 0.4 },
          { t: 'p68', expresion: 'miedo' },
          { t: 'p70', expresion: 'serio', cara: [0.5, 0], bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'sheriff', t: 'p68', dur: 1.2 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      lleva(piezas.escopeta, anclaDe('sheriff', 'manoDer'), { camara, acerca: 0.06, gira: [0, 0, 22 + 14 * suave(t, 'p70', 'p70+0.2')] });
      // la noche pasa volando: el reloj de la pared gira deprisa
      const r = piezas.reloj && piezas.reloj.userData.partes;
      if (r) { const h = (t - T('p63')) * 3.2; r.minutero.rotation.z = -h * Math.PI * 2; r.horaria.rotation.z = -1.6 - (h / 12) * Math.PI * 2; }
    },
  },

  // ---- 9 · «A couple more bills come out, then... blank paper. Forever.» — dos billetes y luego papel en blanco ----
  {
    plato: 'oficina', de: 'p71', transicion: 'corte',
    luz: { de: 'noche', a: 'amanecer', desde: 'p78', hasta: 'p81f' },
    camara: [
      { pos: [0.55, 1.5, 2.9], mira: [0.88, 0.98, -0.8], focal: 32, empuje: 0.04 },
      { t: 'p79', pos: [0.36, 1.3, 2.15], mira: [0.76, 0.92, -0.7], focal: 32, empuje: 0.06 },
    ],
    actores: {
      sheriff: {
        en: 'silla', mira: 'izq', agachado: true, pose: 'sostener', expresion: 'sospecha',
        acciones: [
          { t: 'p73', agacha: false, expresion: 'sorpresa' },
          { t: 'p74', pose: 'celebrar', expresion: 'risa', bote: true },
          { t: 'p79', pose: 'abrir', expresion: 'sorpresa', bote: true },
          { t: 'p81', pose: 'abajo', expresion: 'triste' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: RANURA, t: 'p74', dur: 1.0, escala: 0.6 },
      { tipo: 'exclamacion', sobre: 'sheriff', t: 'p79', dur: 0.8 },
      { tipo: 'sudor', sobre: 'sheriff', t: 'p81', dur: 1.0 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      // la escopeta, en la mano hasta que se levanta (p71); luego apoyada en la silla, lejos de su cara
      if (t < T('p73')) lleva(piezas.escopeta, anclaDe('sheriff', 'manoDer'), { camara, acerca: 0.06, gira: [0, 180, 22] });
      else lleva(piezas.escopeta, [1.95, 0.02, -1.15], { gira: [0, 0, 78] });
      const p = papeles(plato);
      // los dos billetes: vuelan alto y caen en el montón
      vuela(p[0], t, T('p74'), 0, { arco: 0.75, vuelo: 0.7, alto: 0 });
      vuela(p[1], t, T('p74') + 0.16, 1, { arco: 0.6, vuelo: 0.65, alto: 0.012 });
      // las hojas en blanco: una tras otra, cada vez más deprisa, y se amontonan
      for (let i = 0; i < N_HOJAS; i++) {
        const t0 = T('p79') + 0.09 * i - 0.002 * i * i;
        vuela(p[2 + i], t, t0, i + 7, { arco: 0.3 + R(i, 5) * 0.2, vuelo: 0.42, alto: 0.024 + i * 0.016 });
      }
    },
  },

  // ---- 10 · «By then, the Count is on a train.» — el tren sale; el Conde saluda desde la ventanilla ----
  {
    plato: 'pueblo', de: 'p83', transicion: 'barrido', luz: 'atardecer', multitudes: [],
    camara: [
      { a: 'conde', alto: 9, apunta: 0.5, lado: -52, altura: 7, focal: 26, desplaza: [-0.16, -0.06], sigue: true, empuje: 0.02 },
    ],
    actores: {
      conde: {
        en: [-5.35, 1.45, -3.95], mira: 'izq', pose: 'saludar', expresion: 'risa', objeto: 'saco', mano: 'izq',
        acciones: [
          // va con el tren: la misma velocidad que el tren (el tren lee la x del Conde en alFotograma)
          { t: 'p83', anda: [2.6, 1.45, -3.95], vel: 2.4, mira: 'izq' },
          { t: 'p86', expresion: 'pillo', bote: true },
          { t: 'p90', expresion: 'risa', bote: true },
        ],
      },
    },
    efectos: [0, 1, 2, 3, 4].map((k) => ({ tipo: 'humo', en: [7.35 + 2.4 * 0.35 * k, 4.35, -5], t: `p79+${(0.35 * k).toFixed(2)}`, dur: 1.6, escala: 1.6, n: 6 })),
    alFotograma(_, { piezas, actores }) {
      const tren = piezas.tren;
      if (!tren || !actores.conde) return;
      const avance = actores.conde.pos[0] - -5.35;
      tren.position.x += avance;
      const radios = tren.userData.radios || [];
      radios.forEach((r, i) => { const rueda = tren.userData.partes['rueda' + i]; if (rueda) rueda.rotation.z = -avance / r; });
    },
  },

  // ---- 11 · «Furious, the sheriff tracks him all the way to Chicago.» — entra corriendo en la calle de Chicago ----
  {
    plato: 'chicago', de: 'p92', transicion: 'fundido',
    camara: [
      { pos: [2.4, 1.7, 6.2], mira: [-3.2, 2.2, -0.8], focal: 24, empuje: 0.03 },
      { t: 'p95', a: ['sheriff', 'conde'], plano: 'conjunto', lado: 12, altura: 4, focal: 30, sigue: true, empuje: 0.04 },
    ],
    actores: {
      sheriff: {
        en: [-7.6, 0, -0.2], mira: 'der', pose: 'senalar', expresion: 'enfado',
        acciones: [
          { t: 'p92', anda: 'sheriff', vel: 3.1 },
          { t: 'p98+0.25', pose: 'jarras', bote: true },
        ],
      },
      conde: {
        en: 'conde', mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [
          { t: 'p94', expresion: 'pillo' },
          { t: 'p98', mira: 'izq', pose: 'abajo', expresion: 'sorpresa', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'enfado', junto: 'sheriff', t: 'p92', dir: 1, dur: 1.4 },
      { tipo: 'humo', sobre: 'sheriff', t: 'p92', hasta: 'p99', n: 6, escala: 0.8 },
      { tipo: 'velocidad', actor: 'sheriff', ancla: 'pecho', t: 'p92', dur: 2.2, dir: 1 },
      { tipo: 'notas', junto: 'conde', t: 'p92', hasta: 'p98', dir: 1 },
      { tipo: 'exclamacion', sobre: 'conde', t: 'p98', dur: 0.8 },
      { tipo: 'polvo', en: [-1.1, 0, -0.3], t: 'p98+0.25' },
    ],
  },
];
