// Acto 4 — la pregunta y el mecanismo (planos 14-18): oficina de noche (pizarra, lupa, nadie comprueba) y cocina (la tarjeta).
import '../piezas/oficina-factura.js';
import { Pieza } from '../motor/src/motor.js';
import { rampa, suave, pulso, lleva, esconde, anclaDe, porCamino } from '../ayudas.js';

// La lupa del accountant (atrezo suelto: aro, cristal y mango), de 0,3 m de aro; mira a +Z.
const hazLupa = () => {
  const p = new Pieza('lupa_a4');
  const R = 0.09, pts = [];
  for (let i = 0; i < 20; i++) pts.push([Math.cos((i / 20) * 6.2832) * R, Math.sin((i / 20) * 6.2832) * R, 0]);
  p.tubo({ puntos: pts, radio: 0.011, cerrado: true, lados: 8, color: '#2a2a3a' });
  p.cilindro({ radio: R - 0.012, alto: 0.004, lados: 24, gira: [90, 0, 0], centro: true, en: [0, 0, 0], color: '#dff2ff', cristal: 0.28 });
  p.tubo({ puntos: [[-R * 0.72, -R * 0.72, 0], [-R * 1.95, -R * 1.95, 0]], radio: 0.016, curva: false, lados: 8, color: '#8a5a33' });
  return p.fin();
};

// Pieza que crea el plano la primera vez que hace falta y que en reposo queda oculta (no se cuela en otros planos del plató).
const crea = (plato, piezas, id, entrada) => {
  if (piezas[id]) return piezas[id];
  const p = plato.pon([entrada[0], { ...entrada[1], id }]);
  plato.reposo(p, { visible: false });
  return p;
};

export default [
  // 14 · OFICINA DE NOCHE · «nobody checked whose account the money went to» · la tachadura de ACCOUNT sobre la pizarra
  {
    plato: 'oficina', de: 'p114', luz: 'noche', multitudes: [],
    camara: [
      { pos: [-0.8, 1.2, 0.3], mira: [-0.8, 1.05, -3.9], focal: 28, empuje: 0.05 },
      { t: 'p117', pos: [-0.35, 1.2, -0.3], mira: [-0.35, 1.1, -3.9], focal: 28, empuje: 0.05, dur: 0.35 },
      { t: 'p120', pos: [-0.1, 1.2, -0.4], mira: [-0.1, 1.2, -3.9], focal: 30, empuje: 0.04, dur: 0.3 },
    ],
    actores: {
      accountant: {
        en: [-1.3, 0, -1.9], mira: 'der', pose: 'senalar', expresion: 'serio',
        acciones: [
          { t: 'p115', expresion: 'sospecha' },
          { t: 'p118', expresion: 'enfado', bote: true },
          { t: 'p121', expresion: 'serio' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-0.55, 1.95, -3.9], t: 'p114+0.3', escala: 0.6 },
      { tipo: 'brillos', en: [-0.55, 1.62, -3.9], t: 'p115', escala: 0.6 },
      { tipo: 'brillos', en: [-0.55, 1.3, -3.9], t: 'p116', escala: 0.6 },
      { tipo: 'exclamacion', en: [0.9, 1.6, -3.8], t: 'p119+0.1', escala: 1.0 },
    ],
    sacudidas: [{ t: 'p119', fuerza: 0.8 }],
    alFotograma(tl, { t, plato, piezas }) {
      const tacha = crea(plato, piezas, 'a4_tacha', ['cartel', { tipo: 'pared', en: [0, 1.0, -3.935], texto: '', ancho: 1.7, altoCartel: 0.025, fondo: '#e0262c', dosCaras: false }]);
      const k = suave(t, 'p118', 'p119+0.1');
      tacha.visible = k > 0.001;
      tacha.position.set(-0.85 + (1.7 * k) / 2, 1.12, -3.935);
      tacha.scale.set(Math.max(k, 0.001), 1, 1);
      tacha.rotation.z = 0.04;
    },
  },

  // 15 · OFICINA DE NOCHE · «They checked whether the bill looked right» · la lupa sobre el sello y el ✓ verde
  {
    plato: 'oficina', de: 'p122', luz: 'noche', multitudes: [],
    camara: [
      { pos: [-1.8, 1.5, -0.1], mira: [-2.2, 0.8, -1.15], focal: 35, empuje: 0.05 },
      { t: 'p126', pos: [-1.95, 1.4, -0.2], mira: [-2.2, 0.82, -1.15], focal: 40, dur: 0.3, empuje: 0.05 },
      { t: 'p127+0.1', a: 'accountant', plano: 'primer', lado: 6, desplaza: [0, 0.04], dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      accountant: {
        en: [-3.3, 0, -0.75], mira: 'der', pose: 'sostener', expresion: 'neutro',
        acciones: [
          { t: 'p124', expresion: 'sospecha' },
          { t: 'p126', expresion: 'contento', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-2.18, 0.85, -1.12], t: 'p126', dur: 1.2, escala: 0.9 },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      // la lupa: planea sobre el sello y, en p138, sube a su ojo
      const lupa = crea(plato, piezas, 'a4_lupa', [hazLupa, {}]);
      const ojo = anclaDe('accountant', 'ojos');
      const sobreSello = [-2.2 + 0.03 * Math.sin(t * 5), 0.98 + 0.02 * Math.cos(t * 4), -1.05];
      const alOjo = [ojo[0] + 0.16, ojo[1] - 0.02, ojo[2] + 0.2];
      const q = suave(t, 'p127', 'p127+0.3');
      lleva(lupa, porCamino([sobreSello, [(sobreSello[0] + alOjo[0]) / 2, 1.1, -0.5], alOjo], q), { camara, gira: [-25, 0, 0], escala: 1 + q * 1.0 });
      // el ✓ verde sobre el sello
      const ok = crea(plato, piezas, 'a4_ok', ['cartel', { tipo: 'pared', texto: '✓', ancho: 0.1, altoCartel: 0.1, fondo: '#3bea72', colorTexto: '#ffffff', dosCaras: false }]);
      const k = rampa(t, 'p126', 'p126+0.18');
      const pop = 1 + 0.35 * pulso(t, 'p126', 'p126+0.35');
      lleva(ok, [-2.18, 0.86 + 0.02 * Math.sin(t * 6), -1.1], { camara, acerca: 0.1, escala: Math.max(k, 0.001) * pop * (1 - q) });
      ok.visible = k > 0.001 && q < 0.5;
    },
  },

  // 16 · OFICINA DE NOCHE · «everybody assumed somebody else had already checked» · todos señalan a otro y se encogen
  {
    plato: 'oficina', de: 'p129', luz: 'noche', multitudes: ['equipo'],
    camara: [
      { pos: [0.1, 1.35, 2.9], mira: [0, 1.15, -0.9], focal: 28, empuje: 0.05 },
      { t: 'p133', pos: [-0.1, 1.4, 2.5], mira: [0.1, 1.2, -0.9], focal: 27, dur: 0.35, empuje: 0.05 },
      { t: 'p137', pos: [0.1, 1.4, 2.4], mira: [-0.1, 1.2, -0.9], focal: 27, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      accountant: {
        en: [-0.7, 0, -0.8], mira: 'der', pose: 'senalar', expresion: 'nervioso',
        acciones: [
          { t: 'p130', pose: 'senalar', bote: true },
          { t: 'p135', pose: 'encoger', expresion: 'nervioso', bote: true },
        ],
      },
      clerk: {
        en: [0.7, 0, -0.8], mira: 'izq', pose: 'abajo', expresion: 'nervioso',
        acciones: [
          { t: 'p133', pose: 'senalar', bote: true },
          { t: 'p137', pose: 'encoger', expresion: 'nervioso', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'accountant', t: 'p133' },
      { tipo: 'interrogacion', sobre: 'clerk', t: 'p135', desplaza: [-0.3, 0, 0] },
    ],
  },

  // 17 · COCINA · «Like a weird charge on the family credit card» · el extracto y la tarjeta sobre la mesa
  {
    plato: 'cocina', de: 'p140', transicion: 'fundido',
    camara: [
      { pos: [0.25, 1.45, 1.9], mira: [0.2, 0.8, 0.0], focal: 28, empuje: 0.05 },
      { t: 'p145', a: ['accountant', 'clerk'], plano: 'americano', altura: -2, dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      accountant: {
        en: [-0.78, 0, 0.45], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p142', expresion: 'sorpresa', bote: true }],
      },
      clerk: {
        en: [0.78, 0, 0.45], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p143', expresion: 'sorpresa', bote: true }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', en: [-0.2, 1.15, 0.1], t: 'p142', escala: 0.8 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      esconde(piezas.miel); esconde(piezas.hormigas);
      ponMesa(plato, piezas);
    },
  },

  // 18 · COCINA · «you assume your spouse approved it, and your spouse assumes you did» · se señalan y se encogen
  {
    plato: 'cocina', de: 'p149',
    camara: [
      { a: 'accountant', plano: 'medio', lado: 12, altura: -2, empuje: 0.05 },
      { t: 'p155', a: 'clerk', plano: 'medio', lado: -12, altura: -2, dur: 0.4, empuje: 0.05 },
      { t: 'p159', a: ['accountant', 'clerk'], plano: 'americano', altura: -2, dur: 0.4, empuje: 0.04 },
    ],
    actores: {
      accountant: {
        en: [-0.78, 0, 0.45], mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p150', pose: 'senalar', expresion: 'sospecha', bote: true },
          { t: 'p159', pose: 'encoger', expresion: 'nervioso', bote: true },
        ],
      },
      clerk: {
        en: [0.78, 0, 0.45], mira: 'izq', pose: 'pensar', expresion: 'neutro',
        acciones: [
          { t: 'p156', pose: 'senalar', expresion: 'sospecha', bote: true },
          { t: 'p159', pose: 'encoger', expresion: 'nervioso', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'accountant', t: 'p151' },
      { tipo: 'interrogacion', sobre: 'clerk', t: 'p157' },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      esconde(piezas.miel); esconde(piezas.hormigas);
      ponMesa(plato, piezas);
    },
  },
];

// El extracto de la tarjeta (con su renglón rojo) y la tarjeta gigante, sobre la mesa de la cocina (planos 17 y 18).
function ponMesa(plato, piezas) {
  const M = 0.75;
  const ext = crea(plato, piezas, 'extracto', ['oficina_factura', { en: [-0.12, M + 0.012, 0.0], ancho: 0.72, titulo: 'ESTADO DE CUENTA', gira: 6 }]);
  ext.visible = true;
  const ren = crea(plato, piezas, 'a4_renglon', ['cartel', { tipo: 'pared', texto: '$99.99 ?', ancho: 0.5, altoCartel: 0.14, fondo: '#fff0f0', colorTexto: '#d8262c', dosCaras: false }]);
  ren.position.set(-0.17, M + 0.035, 0.2); ren.rotation.set(-Math.PI / 2, 0.14, 0, 'YXZ'); ren.visible = true;
  const tar = crea(plato, piezas, 'a4_tarjeta', ['tarjeta', { en: [0.36, M + 0.01, -0.22], escala: 0.62, gira: -14 }]);
  tar.visible = true;
}
