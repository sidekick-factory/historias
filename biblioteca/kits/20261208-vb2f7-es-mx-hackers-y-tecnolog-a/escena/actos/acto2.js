// acto2 · planos 6-10 (palabras 44-90, 12,5-26,2 s): la burla del ingeniero, el silbido, la cabina lejana que suena y el
// cuarto donde se venden las cajas. Ver ../../planos.md.
import { pieza } from '../motor/src/motor.js';
import { T, rampa, suave, pulso, entre, anclaDe, lleva, esconde } from '../ayudas.js';

// teclado de botones (de la cabina) que pulsa el hacker en el plano 8: 4 filas × 3 botones, cada uno con su parte
const teclado = () => pieza('teclado_cabina', (p) => {
  p.caja({ tam: [0.34, 0.46, 0.05], en: [0, 0, 0], centro: true, color: '#2f3340' });
  p.caja({ tam: [0.3, 0.1, 0.02], en: [0, 0.16, 0.03], centro: true, color: '#9fe6ff', emite: '#9fe6ff', fuerza: 0.9, tinta: false });
  for (let i = 0; i < 12; i++) {
    const b = p.parte('b' + i, { en: [((i % 3) - 1) * 0.095, 0.07 - Math.floor(i / 3) * 0.095, 0.03] });
    b.caja({ tam: [0.07, 0.07, 0.035], centro: true, color: i === 10 ? '#ffd23f' : '#f3efe6' });
  }
}, { tinta: 'objeto' });

// silbato y teclado: se crean la primera vez que hacen falta y quedan ocultos en reposo
function asegura(plato, id, entrada) {
  if (!plato.piezas[id]) { const p = plato.pon([entrada[0], { ...entrada[1], id }]); plato.reposo(p, { visible: false }); }
  return plato.piezas[id];
}

export default [
  // ───────── 6 · w44-53 · el ingeniero se parte de risa (oficina, día) ─────────
  {
    plato: 'oficina', de: 'p49',
    camara: [
      { a: ['ingeniero', 'colega'], alto: 3.2, lado: -3, altura: 0, apunta: 0.5, focal: 36, empuje: 0.03 },
      { t: 'p52', a: 'ingeniero', plano: 'medio', lado: -6, altura: 0, apunta: 0.72, focal: 45, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      ingeniero: { en: [-0.35, 0, -0.6], mira: 'izq', pose: 'jarras', expresion: 'risa', habla: ['p52', 'p58f'],
        acciones: [
          { t: 'p49', tiembla: true, dur: 1.2 },
          { t: 'p50', pose: 'encoger', bote: true },
          { t: 'p52', pose: 'senalar' },
          { t: 'p55', bote: true, pose: 'encoger' },
          { t: 'p57', tiembla: true, dur: 1.0, pose: 'arriba' },
        ] },
      colega: { en: 'colega', mira: 'der', pose: 'abajo', expresion: 'dormido',
        acciones: [{ t: 'p55', expresion: 'dormido', bote: true }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'ingeniero', t: 'p49+0.2', hasta: 'p52' },
      { tipo: 'zetas', sobre: 'colega', t: 'p49', hasta: 'p59' },
      { tipo: 'enfado', junto: 'ingeniero', t: 'p54', dir: -1, dur: 0.8 },
      { tipo: 'sudor', sobre: 'ingeniero', t: 'p56', hasta: 'p59' },
    ],
    sacudidas: [{ t: 'p51', fuerza: 0.8 }, { t: 'p55', fuerza: 1.0 }],
    alFotograma(_, { piezas }) { esconde(piezas.peana); },   // el trofeo del final aún no
  },

  // ───────── 7 · w54-62 · «a kazoo can fly a jet!» (primer plano, balanceo) ─────────
  {
    plato: 'oficina', de: 'p59', transicion: 'corte',
    camara: [
      { a: 'ingeniero', plano: 'primer', lado: 8, altura: 0, apunta: 0.86, focal: 55, balanceo: -5, empuje: 0.05 },
      { t: 'p63', a: 'ingeniero', plano: 'primer', lado: -10, altura: 4, apunta: 0.86, focal: 60, balanceo: 6, dur: 0.3, empuje: 0.06 },
      { t: 'p66', a: 'ingeniero', plano: 'detalle', lado: 4, altura: -3, focal: 55, balanceo: -3, dur: 0.25, empuje: 0.08 },
    ],
    actores: {
      ingeniero: { en: 'ingeniero', mira: 'der', pose: 'senalar', expresion: 'risa', habla: ['p59', 'p67f'],
        acciones: [
          { t: 'p61', bote: true, pose: 'arriba' },
          { t: 'p63', expresion: 'pillo', bote: true },
          { t: 'p65', expresion: 'risa', pose: 'encoger', bote: true },
          { t: 'p66', tiembla: true, dur: 0.6, pose: 'celebrar' },
        ] },
    },
    efectos: [
      { tipo: 'notas', sobre: 'ingeniero', t: 'p63', hasta: 'p67f', n: 5, dir: 1 },
      { tipo: 'brillos', junto: 'ingeniero', t: 'p62', dir: -1, dur: 0.8 },
      { tipo: 'destello', junto: 'ingeniero', t: 'p67', dur: 0.4, dir: 1, escala: 0.35 },
    ],
    sacudidas: [{ t: 'p67', fuerza: 1.4 }],
    alFotograma(_, { piezas }) { esconde(piezas.peana); },
  },

  // ───────── 8 · w63-71 · silbido y pitidos en la cabina (calle, noche) ─────────
  {
    plato: 'calle', de: 'p69', transicion: 'corte',
    camara: [
      { a: 'hacker', plano: 'primer', lado: 12, altura: 2, apunta: 0.88, focal: 55, empuje: 0.05 },
      { t: 'p75', pos: [-1.5, 1.08, 2.6], mira: [-1.72, 0.97, 1.2], focal: 45, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      hacker: { en: 'hacker', mira: 'der', pose: 'abajo', expresion: 'serio', habla: false,
        acciones: [
          { t: 'p70', expresion: 'serio', bote: true },
          { t: 'p72', expresion: 'pensativo', tiembla: true, dur: 0.5 },
          { t: 'p75', pose: 'teclear', expresion: 'pensativo' },
          { t: 'p77', expresion: 'pillo' },
        ] },
    },
    efectos: [
      { tipo: 'onda', actor: 'hacker', ancla: 'boca', t: 'p72', dur: 1.4, dir: 1 },
      { tipo: 'notas', actor: 'hacker', ancla: 'boca', t: 'p72', hasta: 'p75', n: 4, dir: 1 },
      { tipo: 'brillos', actor: 'hacker', ancla: 'manoDer', t: 'p76', dur: 1.0 },
    ],
    sacudidas: [{ t: 'p73', fuerza: 0.5 }],
    alFotograma(_, { t, plato, camara, piezas, actores }) {
      const sil = asegura(plato, 'silbatoA2', ['silbato', { largo: 0.28, escala: 1 }]);
      const tec = asegura(plato, 'tecladoA2', [teclado, { en: [0, -5, 0] }]);
      // el silbato en la boca mientras suena (p64-p69); después, colgando del cuello
      if (t < T('p75')) {
        const k = rampa(t, 'p69', 'p70');
        const b = anclaDe('hacker', 'boca');
        lleva(sil, [b[0] + 0.05 - (1 - k) * 0.05, b[1] - 0.04, b[2] + 0.05], { camara, acerca: 0.06, gira: [0, 0, 0], escala: 1.15 });
      } else {
        const p = anclaDe('hacker', 'pecho');
        lleva(sil, [p[0] - 0.12, p[1] + 0.12, p[2]], { camara, acerca: 0.06, gira: [0, 0, -75], escala: 1.0 });
      }
      // el teclado de botones, delante del hacker desde que empieza a pulsar; los botones se hunden de uno en uno
      if (t >= T('p74+0.3')) {
        const m = anclaDe('hacker', 'manoDer');
        lleva(tec, [m[0] + 0.05, m[1] + 0.08, actores.hacker.pos[2] - 0.03], { camara, escala: 0.8 });
        const t0 = T('p75');
        for (let i = 0; i < 12; i++) {
          const parte = tec.userData.partes['b' + i];
          const orden = [0, 4, 8, 2, 5, 9, 1, 6, 10, 3, 7, 11][i];
          const hundido = pulso(t, t0 + orden * 0.085, t0 + orden * 0.085 + 0.14);
          parte.position.z = 0.03 - hundido * 0.025;
        }
      } else esconde(tec);
    },
  },

  // ───────── 9 · w72-79 · la cabina B, lejos, suena (calle, amanecer) ─────────
  {
    plato: 'calle', de: 'p78', transicion: { tipo: 'barrido', sentido: 'izq' },
    luz: { base: 'amanecer', sol: { az: 35, el: 9, color: [1.0, 0.62, 0.38], fuerza: 2.4 }, ambiente: { cielo: [0.95, 0.72, 0.78], suelo: [0.8, 0.55, 0.55] }, niebla: { color: '#f3b48a' } },
    camara: [
      { pos: [14.5, 1.4, 4.5], mira: [9, 1.0, -9], focal: 60, empuje: 0.02 },
      { t: 'p81', pos: [14.5, 1.4, 4.5], mira: [9, 1.15, -9], focal: 95, dur: 0.4, empuje: 0.03 },
      { t: 'p85', pos: [14.5, 1.4, 4.5], mira: [9, 1.2, -9], focal: 130, dur: 0.25, empuje: 0.03 },
    ],
    actores: {},
    efectos: [
      { tipo: 'onda', en: [9, 1.6, -8.4], t: 'p81', dur: 1.2, escala: 0.9 },
      { tipo: 'onda', en: [9, 1.6, -8.4], t: 'p82+0.5', dur: 1.2, escala: 0.9 },
      { tipo: 'notas', en: [9.3, 2.5, -8.4], t: 'p81', hasta: 'p85', n: 5 },
      { tipo: 'brillos', en: [9, 1.6, -8.4], t: 'p83', dur: 1.2, escala: 1.4 },
      { tipo: 'destello', en: [9, 1.3, -8.3], t: 'p85', dur: 0.5, escala: 1.0 },
    ],
    sacudidas: [{ t: 'p85', fuerza: 0.8 }],
    alFotograma(_, { t, piezas }) {
      // la cabina B se agita al sonar (p75-p79) y da un botecito en «Free»
      const k = rampa(t, 'p81', 'p85');
      const cab = piezas.cabinaB;
      if (cab && k > 0 && k < 1) cab.rotation.z = Math.sin((t - T('p81')) * 38) * 0.03 * (1 - 0.3 * k);
      if (cab && t >= T('p85')) cab.position.y = Math.max(0, Math.sin((t - T('p85')) * 14) * 0.1 * Math.max(0, 1 - (t - T('p85')) * 2.5));
    },
  },

  // ───────── 10 · w80-90 · el hacker vende una caja por un fajo (cuarto, atardecer) ─────────
  {
    plato: 'cuarto', de: 'p86', transicion: 'fundido',
    camara: [
      { pos: [0, 1.55, 3.4], mira: [0, 0.95, -0.9], focal: 30, empuje: 0.02 },
      { t: 'p92', pos: [0.05, 1.3, 2.8], mira: [0, 1.1, -0.3], focal: 38, dur: 0.45, empuje: 0.04 },
    ],
    actores: {
      hacker: { en: [-0.55, 0, -0.3], mira: 'der', pose: 'ofrecer', expresion: 'codicia',
        acciones: [
          { t: 'p89', bote: true, expresion: 'pillo' },
          { t: 'p96', expresion: 'codicia', bote: true, pose: 'celebrar' },
        ] },
      estudiante: { en: [0.55, 0, -0.3], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p88', expresion: 'contento', bote: true },
          { t: 'p93', pose: 'ofrecer', objeto: 'billete', expresion: 'contento' },
          { t: 'p96', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: 'cama', t: 'p87', dur: 1.2, escala: 1.6 },
      { tipo: 'brillos', en: 'cajaMano', t: 'p91', dur: 1.0 },
      { tipo: 'billetes', en: 'billetes', t: 'p96', n: 12, dur: 2.0 },
      { tipo: 'monedas', actor: 'hacker', ancla: 'manoDer', t: 'p97', n: 8 },
    ],
    alFotograma(_, { t, piezas }) {
      // la caja pasa de la mano del hacker a la del estudiante entre w85 y w86 y se queda en la del estudiante
      const caja = piezas.cajaMano;
      if (!caja) return;
      const a = anclaDe('hacker', 'manoDer'), b = anclaDe('estudiante', 'manoIzq');
      const k = suave(t, 'p92', 'p93f');
      const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k + Math.sin(k * Math.PI) * 0.12, z = a[2] + (b[2] - a[2]) * k;
      caja.visible = true;
      caja.position.set(x, y + 0.05, z + 0.12);
    },
  },
];
