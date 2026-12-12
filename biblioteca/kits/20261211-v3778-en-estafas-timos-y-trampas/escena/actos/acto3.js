// acto3 (la escalada): planos 10-13 (p80-p115). Platós sala (noche) y calle (dia -> atardecer -> noche).
// El plano 12 va partido en dos (12a: día y atardecer; 12b: noche) porque un plano solo admite una transición de luz.
import '../piezas/acto3-taco.js';
import { rampa, T, anclaDe, porCamino, lleva } from '../ayudas.js';

// --- sala: los dos de pie delante de la mesa, apretados para que quepan en vertical; lo de la mesa se recoloca ---
const TEN = [-1.75, 0, 0.45];
const ESP = [-0.6, 0, 0.45];
const ordenaMesa = (piezas, { billetes = true, pilas = [-1.18, -0.55] } = {}) => {
  if (piezas.montana) piezas.montana.visible = false;       // la montaña de oro es del plano 23
  if (piezas.pilas) { piezas.pilas.position.x = pilas[0]; piezas.pilas.position.z = pilas[1]; }
  if (piezas.billetes) { piezas.billetes.position.set(-0.9, 0.78, -0.4); if (!billetes) piezas.billetes.visible = false; }
};
const X_PILAS = -1.18, X_BILL = -0.9;

// --- calle: el coche cruza la carretera; cada cruce es función pura del tiempo (llega a x0 en T0 y sigue a v m/s) ---
const X0 = -14;
const cruce = (T0, x0, v) => (piezas, t) => {
  const x = x0 + v * (t - T0);
  piezas.coche.position.x = x;
  const a = -(x - X0) / 0.55;
  for (const r of ['rueda_di', 'rueda_dd', 'rueda_ti', 'rueda_td']) { const p = piezas.coche.userData.partes[r]; if (p) p.rotation.z = a; }
};

export default [
  // ---------------------------------------------------------------- plano 10 · «Él y su esposa apilaban boletos con ligas.»
  {
    plato: 'sala', de: 'p80', transicion: 'fundido',
    camara: [
      { a: [-1.18, 0.95, 0.45], apunta: 0, alto: 3.9, altura: 4, focal: 35, empuje: 0.05 },
      { t: 'p86', a: [-1.18, 1.0, 0.45], apunta: 0, alto: 3.5, altura: 4, focal: 35, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      tendero: {
        en: TEN, mira: 'der', pose: 'frotar', expresion: 'contento',
        acciones: [
          { t: 'p84', expresion: 'risa', bote: true },
          { t: 'p87', pose: 'sostener', expresion: 'contento', objeto: 'boleto', mano: 'der', bote: true },
        ],
      },
      esposa: {
        en: ESP, mira: 'izq', pose: 'frotar', expresion: 'contento',
        acciones: [
          { t: 'p83', expresion: 'risa' },
          { t: 'p86', bote: true },
          { t: 'p87', pose: 'sostener', expresion: 'contento', objeto: 'boleto', mano: 'izq' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [X_PILAS, 1.35, -0.3], t: 'p82', dur: 1.8, escala: 1.3 },
      { tipo: 'brillos', en: [X_PILAS + 0.3, 1.0, -0.1], t: 'p86', dur: 1.0, n: 4 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      ordenaMesa(piezas, { billetes: false });
      const t0 = T('p80'), t1 = T('p86+0.1');
      const crece = rampa(t, t0, t1);
      // las torres de la mesa crecen mientras las manos les llevan tacos
      piezas.pilas.scale.y = 0.3 + 0.7 * crece;
      const tope = 0.78 + 0.62 * piezas.pilas.scale.y;
      const pieza = (id, op) => {
        let p = plato.piezas[id];
        if (!p) { p = plato.pon(['acto3_taco', { id, ...op }]); plato.reposo(p, { visible: false }); }
        return p;
      };
      // cada mano trae un taco, lo deja en su torre y va por otro (dos viajes cada uno, desfasados)
      const CICLO = (t1 - t0) / 2;
      [['tendero', 'manoDer', 'taco_t', 'amarillo', X_PILAS - 0.25, 0], ['esposa', 'manoIzq', 'taco_e', 'rosa', X_PILAS + 0.25, 0.5]].forEach(([quien, ancla, id, tono, xd, fase]) => {
        const p = pieza(id, { tono });
        const u = (t - t0) / CICLO + fase * 0.0;           // ciclo 0..2
        const k = (u - Math.floor(u) + (quien === 'esposa' ? 0.25 : 0)) % 1;
        if (t < t0 || t > t1 + 0.1 || u >= 2.0) { p.visible = false; return; }
        const mano = anclaDe(quien, ancla);
        const arriba = [(mano[0] + xd) / 2, mano[1] + 0.05, (mano[2] + -0.45) / 2];
        const camino = porCamino([mano, arriba, [xd, tope + 0.05, -0.45]], Math.min(1, k * 1.2));
        lleva(p, camino, { camara, acerca: 0.05, gira: [0, 0, (k < 0.5 ? -12 : 6) * Math.sin(k * 3.14)], escala: k > 0.97 ? 0 : 1.3 });
        const q = Math.min(1, Math.max(0, (k - 0.4) / 0.15));      // la liga se le pone a mitad de viaje, con su bote
        p.userData.partes.liga.scale.setScalar(q <= 0 ? 0.0001 : 1 + 0.9 * (1 - q) * (1 - q));
      });
      // los tacos de delante van recibiendo su liga, uno a uno (p84 «apilaban» ... p87 «ligas»)
      const POS = [[-1.3, 0], [-0.97, 0], [-1.3, 1], [-0.97, 1]], LIGA = ['p84+0.2', 'p85+0.1', 'p86', 'p87'];
      POS.forEach(([x, piso], i) => {
        const p = pieza('taco_' + i, { tono: ['amarillo', 'rosa', 'azul', 'amarillo'][i] });
        const ti = T(LIGA[i]);
        const ap = rampa(t, ti - 0.55, ti - 0.3);
        if (ap <= 0) { p.visible = false; return; }
        p.visible = true;
        p.position.set(x, 0.78 + piso * 0.19 + 0.4 * (1 - ap), -0.2); p.rotation.set(0, (i % 2 ? 6 : -8) * Math.PI / 180, 0);
        p.scale.setScalar(1.2);
        const k = rampa(t, ti, ti + 0.2);
        p.userData.partes.liga.scale.setScalar(k <= 0 ? 0.0001 : 1 + 0.9 * (1 - k) * (1 - k));
      });
    },
  },

  // ---------------------------------------------------------------- plano 11 · «Días después los revisaron...»
  {
    plato: 'sala', de: 'p89',
    camara: [
      { a: [-1.18, 1.0, 0.45], apunta: 0, alto: 4.1, altura: 4, focal: 35, empuje: 0.05 },
      { t: 'p93', a: [-1.0, 1.15, 0.0], apunta: 0, alto: 4.3, altura: 4, focal: 35, dur: 0.3, empuje: 0.05 },
      { t: 'p97', a: 'tendero', alto: 2.6, apunta: 0.6, altura: 2, lado: -8, focal: 40, dur: 0.25, empuje: 0.05 },
    ],
    actores: {
      tendero: {
        en: TEN, mira: 'der', pose: 'sostener', expresion: 'neutro', objeto: 'billete', mano: 'der',
        acciones: [
          { t: 'p91', pose: 'frotar', expresion: 'pensativo' },
          { t: 'p95', expresion: 'sorpresa', bote: true },
          { t: 'p96', pose: 'celebrar' },
          { t: 'p97', expresion: 'risa', objeto: null },
        ],
      },
      esposa: {
        en: ESP, mira: 'izq', pose: 'sostener', expresion: 'pensativo', objeto: 'lupa', mano: 'izq',
        acciones: [
          { t: 'p92', anda: [-0.3, 0, 0.45], dur: 0.4, inclinacion: -4 },
          { t: 'p94', inclinacion: 3 },
          { t: 'p95', expresion: 'sorpresa', inclinacion: 0, bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [X_BILL, 1.7, -0.3], t: 'p95', dur: 2.0 },
      { tipo: 'exclamacion', sobre: 'tendero', t: 'p96', dur: 1.1 },
      { tipo: 'brillos', en: [X_BILL, 1.5, -0.1], t: 'p94', dur: 1.5, n: 4 },
    ],
    alFotograma(_, { t, piezas }) {
      ordenaMesa(piezas, { pilas: [-1.55, -0.75] });
      const k = rampa(t, 'p93', 'p99');
      piezas.billetes.userData.partes.monton.scale.y = 0.05 + 0.95 * (1 - (1 - k) * (1 - k));
    },
  },

  // ---------------------------------------------------------------- plano 12a · «Entonces lo repitieron, una vez,» (día -> atardecer)
  {
    plato: 'calle', de: 'p101', transicion: 'corte',
    luz: { de: 'dia', a: 'atardecer', desde: 'p103', hasta: 'p104' },
    camara: [
      { a: [0, 0.2, 0], apunta: 0, alto: 8.5, altura: 8, focal: 28, empuje: 0.03 },
      { t: 'p104', a: [1.5, 0.4, 0], apunta: 0, alto: 6.5, lado: 38, altura: -2, focal: 28, dur: 0.25, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'velocidad', en: [-1.2, 1.0, 1.8], t: 26.8, dur: 0.8, escala: 1.6 },
      { tipo: 'polvo', en: [-2.5, 0.1, 1.5], t: 26.8, dur: 0.8, escala: 1.5 },
      { tipo: 'polvo', en: [3, 0.1, 1.5], t: 'p104+0.15', dur: 0.8, escala: 1.5 },
    ],
    alFotograma(_, { t, piezas }) {
      // primer cruce lento (de día), el segundo entra con la ráfaga de p103 (atardecer)
      if (t < 27.74) cruce(27.2, 0, 16)(piezas, t);
      else cruce(28.1, 0, 24)(piezas, t);
    },
  },

  // ---------------------------------------------------------------- plano 12b · «y otra, y otra.» (atardecer -> noche)
  {
    plato: 'calle', de: 'p106', transicion: 'corte',
    luz: { de: 'atardecer', a: 'noche', desde: 'p106', hasta: 'p107' },
    camara: [
      { a: [-2.0, 0.4, 0], apunta: 0, alto: 6.5, lado: -35, altura: 3, focal: 28, empuje: 0.04 },
      { t: 'p108', a: [10, 0.3, 0], apunta: 0, alto: 11, lado: 0, altura: 12, focal: 28, dur: 0.25, empuje: 0.02 },
    ],
    actores: {},
    efectos: [
      { tipo: 'velocidad', en: [-1.2, 1.0, 1.8], t: 'p106+0.1', dur: 0.8, escala: 1.6 },
      { tipo: 'polvo', en: [-4, 0.1, 1.5], t: 'p106+0.2', dur: 0.8, escala: 1.5 },
      { tipo: 'polvo', en: [5, 0.1, 1.5], t: 'p109', dur: 0.8, escala: 1.5 },
    ],
    alFotograma(_, { t, piezas }) { cruce(28.62, 0, 18)(piezas, t); },
  },

  // ---------------------------------------------------------------- plano 13 · «Espera, ¿cómo le ganas a la lotería?»
  {
    plato: 'sala', de: 'p110', transicion: 'destello',
    camara: [
      { a: 'tendero', plano: 'primer', lado: 6, altura: 2, focal: 40, apunta: 0.85, empuje: 0.05 },
      { t: 'p111', a: 'tendero', plano: 'primer', lado: -6, altura: 2, focal: 50, apunta: 0.85, dur: 0.28, empuje: 0.06 },
    ],
    actores: {
      tendero: {
        en: TEN, mira: 'der', pose: 'rascar', expresion: 'pensativo', objeto: 'boleto', mano: 'izq', cara: [0.5, 0.3],
        acciones: [
          { t: 'p111', cara: [0.5, -0.1], bote: true },
          { t: 'p114', cara: [0.3, 0.3] },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'tendero', t: 'p111', dur: 1.3 },
      { tipo: 'interrogacion', junto: 'tendero', t: 'p112+0.1', dur: 1.0, dir: 1, escala: 0.8 },
    ],
    alFotograma(_, { piezas }) { ordenaMesa(piezas, { billetes: false }); },
  },
];
