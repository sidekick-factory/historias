// acto1 — planos 1–6 (0,0–16,1 s): gancho y situación (morgue + sala-guerra)
import { rampa, suave, pulso, lleva } from '../ayudas.js';

// pieza puesta desde un plano: se crea una vez, oculta en reposo, y el plano la saca
const mk = (plato, id, ent) => {
  let p = plato.piezas[id];
  if (!p) { p = plato.pon([ent[0], { ...ent[1], id }]); plato.reposo(p, { visible: false }); }
  return p;
};
const MARTIN = (extra = {}) => ({ en: 'martin', mira: 'der', expresion: 'dormido', ...extra, acciones: [{ t: '-0.8', cae: true }, ...(extra.acciones || [])] });

export default [
  // ---------------------------------------------------------------- 1 · «He had a fiancée, a bank overdraft, and theater tickets»
  {
    plato: 'morgue', de: 0, luz: 'interior_frio',
    camara: [
      { pos: [0.1, 2.0, 1.9], mira: [0.1, 0.9, -1.8], focal: 30, empuje: 0.03 },
      { t: 'p2', pos: [0.3, 1.8, 1.5], mira: [0.35, 0.85, -1.7], focal: 42, mov: 'suave', dur: 1.0, empuje: 0.02 },
      { t: 'p4', pos: [0.8, 1.5, 1.2], mira: [0.7, 0.65, -1.5], focal: 55, dur: 0.35, empuje: 0.03 },
      { t: 'p5', apunta: 0, a: [0.3, 0.95, -2], alto: 3.4, lado: 18, altura: 10, focal: 35, dur: 0.45, empuje: 0.04 },
    ],
    actores: { martin: MARTIN() },
    efectos: [
      { tipo: 'corazones', sobre: 'martin', t: 'p2', hasta: 'p3' },
      { tipo: 'brillos', en: [0.7, 0.95, -1.4], t: 'p4', dur: 0.8 },
      { tipo: 'boletos', en: [-0.12, 1.15, -1.5], t: 'p5', dur: 1.2 },
    ],
    alFotograma(_, { t, plato, piezas }) {
      const foto = mk(plato, 'a1_foto', ['cuadro', { tipo: 'retrato', ancho: 0.3, alto: 0.24, marco: '#c9962f', semilla: 4 }]);
      foto.visible = true; foto.position.set(0.18, 1.0 + 0.02 * pulso(t, 'p1', 'p2'), -1.5); foto.rotation.x = -0.25;
      const ent = mk(plato, 'a1_entradas', ['cartel', { tipo: 'pared', texto: 'BOLETOS', ancho: 0.34, altoCartel: 0.15, fondo: '#d9302a', colorTexto: '#fff6dc' }]);
      ent.visible = true; ent.position.set(-0.12, 1.0 + 0.04 * Math.sin(t * 9) * rampa(t, 'p5', 'p6'), -1.5); ent.rotation.z = 0.15 + 0.1 * Math.sin(t * 7) * rampa(t, 'p5', 'p6');
      const c = piezas.carta;
      if (c) { c.position.set(0.7, 0.81, -1.4); c.scale.setScalar(0.7); c.rotation.y = 0.3 * 0 - 0.2; }
    },
  },
  // ---------------------------------------------------------------- 2 · «He was also dead. You see,»
  {
    plato: 'morgue', de: 'p7', luz: 'interior_frio',
    camara: [
      { pos: [0.7, 1.7, 1.0], mira: [0.8, 1.2, -1.85], focal: 38, empuje: 0.03 },
      { t: 'p9', pos: [0.4, 1.45, 0.1], mira: [0.4, 1.2, -1.85], focal: 58, dur: 0.25, empuje: 0.04 },
    ],
    actores: {
      martin: MARTIN(),
      ayudante: { en: [1.35, 0, -1.5], mira: 'izq', pose: 'sostener', expresion: 'pensativo', acciones: [{ t: 'p8', pose: 'senalar' }, { t: 'p9', expresion: 'asco', pose: 'abajo', tiembla: true, dur: 0.4 }] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'martin', t: 'p9' },
      { tipo: 'sudor', sobre: 'ayudante', t: 'p9', hasta: 'p13' },
    ],
    alFotograma(_, { t, piezas }) {
      const s = piezas.sabana && piezas.sabana.userData.partes.tela;
      if (s) s.scale.x = 1 + 0.4 * suave(t, 'p7', 'p9');
    },
  },
  // ---------------------------------------------------------------- 3 · «nineteen forty-three, and everyone knows the Allies will hit Sicily»
  {
    plato: 'sala-guerra', de: 'p13', luz: 'interior_calido', transicion: 'barrido',
    camara: [
      { pos: [0.1, 1.5, 4.0], mira: [0, 1.15, -0.5], focal: 30, empuje: 0.03 },
      { t: 'p19', pos: [0.3, 2.2, 2.4], mira: [0.15, 0.9, -1.3], focal: 36, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      general: { en: [-0.95, 0, 0.2], mira: 'der', pose: 'jarras', expresion: 'orgulloso', acciones: [{ t: 'p18', pose: 'senalar' }, { t: 'p21', expresion: 'orgulloso', bote: true }] },
      agente: { en: [1.0, 0, 0.3], mira: 'izq', expresion: 'neutro', pose: 'abajo', acciones: [{ t: 'p20', expresion: 'neutro', bote: true }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'general', t: 'p21' }],
    alFotograma(_, { t, piezas }) {
      const b = piezas.sicilia && piezas.sicilia.userData.partes.bandera;
      if (b) b.rotation.z = 0.15 * Math.sin(t * 8) * rampa(t, 'p21', 'p22f');
    },
  },
  // ---------------------------------------------------------------- 4 · «You can't hide an invasion, so spies give Hitler a better story»
  {
    plato: 'sala-guerra', de: 'p24', luz: 'interior_calido',
    camara: [
      { pos: [1.5, 1.8, 3.3], mira: [0.6, 1.0, -0.7], focal: 30, empuje: 0.04 },
      { t: 'p34', pos: [-0.6, 2.0, 2.2], mira: [-1.5, 2.3, -3.5], focal: 45, mov: 'corte', empuje: 0.05 },
    ],
    actores: {
      agente: { en: [1.1, 0, 0.3], mira: 'izq', pose: 'senalar', expresion: 'pillo', acciones: [{ t: 'p29', pose: 'pensar' }, { t: 'p31', pose: 'arriba', expresion: 'pillo' }] },
      general: { en: [-0.6, 0, 0.9], mira: 'der', pose: 'cruzados', expresion: 'sospecha' },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'agente', t: 'p31' },
      { tipo: 'brillos', sobre: 'agente', t: 'p31', dur: 1.0 },
      { tipo: 'brillos', en: [-1.5, 2.4, -3.3], t: 'p35', dur: 1.2 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const s = piezas.sombrero;
      if (s) {
        const k = rampa(t, 'p26', 'p29');
        lleva(s, [0.152 + 0.6 * (1 - k), 0.9 + 0.8 * (1 - k), -1.2 + 0.9 * (1 - k)], { gira: [14, 0, 0], escala: 1.3 });
        if (k < 0.01) s.visible = false;
      }
    },
  },
  // ---------------------------------------------------------------- 5 · «They take a dead homeless man and name him Major Martin»
  {
    plato: 'morgue', de: 'p39', luz: 'interior_frio',
    camara: [
      { apunta: 0, a: [0.1, 1.0, -1.6], alto: 3.3, lado: -6, altura: 8, focal: 35, empuje: 0.04 },
      { t: 'p45', apunta: 0, a: [0.1, 1.0, -1.6], alto: 3.3, lado: 10, altura: 8, focal: 35, dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      martin: MARTIN(),
      ayudante: { en: [-0.55, 0, -2.7], mira: 'der', pose: 'sostener', expresion: 'serio', acciones: [{ t: 'p40', pose: 'ofrecer' }, { t: 'p45', pose: 'sostener' }] },
      ayudante2: { en: [0.85, 0, -2.7], mira: 'izq', pose: 'sostener', expresion: 'serio', acciones: [{ t: 'p40', pose: 'ofrecer' }, { t: 'p45', pose: 'sostener' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [0.2, 0.9, -1.5], t: 'p40' },
      { tipo: 'brillos', en: [0.1, 1.3, -1.3], t: 'p47', dur: 0.9 },
    ],
    alFotograma(_, { t, plato }) {
      const c = mk(plato, 'a1_major', ['cartel', { tipo: 'pared', texto: 'MAYOR MARTIN', ancho: 0.95, altoCartel: 0.26, fondo: '#f2c230', colorTexto: '#1b1b2a' }]);
      const k = rampa(t, 'p44', 'p47+0.15');
      const kk = k * k;
      lleva(c, [0.1, 2.5 - 1.1 * kk, -1.3], { gira: [0, 0, 6 * (1 - k)] });
      if (k <= 0) c.visible = false;
    },
  },
  // ---------------------------------------------------------------- 6 · «His pockets get love letters, a ring receipt, and…»
  {
    plato: 'morgue', de: 'p49', luz: 'interior_frio',
    camara: [
      { pos: [-0.1, 1.8, 0.4], mira: [0.1, 1.15, -1.75], focal: 75, empuje: 0.05 },
    ],
    actores: {
      martin: MARTIN(),
      ayudante: { en: [0.55, 0, -2.75], mira: 'izq', pose: 'ofrecer', expresion: 'serio', acciones: [{ t: 'p51', pose: 'sostener' }, { t: 'p53', pose: 'ofrecer' }, { t: 'p55', pose: 'sostener', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'corazones', en: [0.1, 1.4, -1.6], t: 'p51', dur: 1.0 },
      { tipo: 'brillos', en: [0.1, 1.3, -1.5], t: 'p54', dur: 0.9 },
    ],
    alFotograma(_, { t, plato }) {
      const items = [
        ['a1_sobre', 'p50', 'p51+0.3', ['billete', { ancho: 0.16, color: '#ff9db8', valor: '♥' }]],
        ['a1_sobre2', 'p52', 'p53+0.3', ['billete', { ancho: 0.16, color: '#ffc2d2', valor: '♥' }]],
        ['a1_anillo', 'p54', 'p55', ['diamante', { tam: 0.1, cojin: false }]],
      ];
      items.forEach(([id, a, b, ent], i) => {
        const p = mk(plato, id, ent);
        const k = rampa(t, a, b);
        if (k <= 0) { p.visible = false; return; }
        const x = -0.05 + 0.12 * i;
        lleva(p, [x, 1.1 + 0.3 * (1 - k), -1.5 + 0.1 * (1 - k)], { gira: [0, 0, -12 + 12 * i] });
      });
    },
  },
];
