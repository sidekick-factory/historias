// acto1 (planos 1–6, p0–p51): el banco falso, el millonario que entrega el maletín, el banco que se mudó,
// el edificio viejo alquilado y los costales rotulados y llenos de rondanas.
import { rampa, T, anclaDe, lleva } from '../ayudas.js';

// ---- la furgoneta de mudanza arranca hacia la derecha al final del plano 3 y sale de cuadro en el 4 ----
const furgoneta = (_, { t, piezas }) => {
  const f = piezas.furgoneta;
  if (!f) return;
  const dt = Math.max(0, t - T('p26+0.1'));
  const A = 12, V = 20, tc = V / A;                       // acelera 1,6 s y sigue a 16 m/s
  const d = dt < tc ? 0.5 * A * dt * dt : 0.5 * A * tc * tc + V * (dt - tc);
  f.position.x = -8.5 + d;
  const giro = -d / 0.36;                                  // radio de rueda ≈ 0,36 m
  for (const r of ['rueda_di', 'rueda_dd', 'rueda_ti', 'rueda_td']) {
    const p = f.userData.partes?.[r];
    if (p) p.rotation.z = giro;
  }
  // un balanceo al arrancar
  f.rotation.z = Math.sin(Math.min(dt, 1.2) * 5) * 0.012 * (dt > 0 ? 1 : 0);
};

export default [
  // ============ PLANO 1 · p0–p8 · «Alquiló un banco vacío, lo llenó de clientes falsos» ============
  {
    plato: 'banco', de: 0,
    camara: [{ pos: [-0.5, 1.45, 7.6], mira: [0.5, 1.5, 1.2], focal: 30, empuje: 0.05 }],
    actores: {
      estafador: { en: [1.0, 0, 3.7], mira: 'izq', pose: 'senalar', expresion: 'pillo', objeto: 'llave', mano: 'der',
        acciones: [
          { t: 'p4', expresion: 'contento', bote: true },
          { t: 'p7', expresion: 'risa', mira: 'der' },
        ] },
      cajero1: { en: 'cajero1', mira: 'der', expresion: 'contento', visible: false, acciones: [{ t: 'p4', visible: true, bote: true }] },
      cajero2: { en: 'cajero2', mira: 'der', expresion: 'pillo', visible: false, acciones: [{ t: 'p5', visible: true, bote: true }] },
      apostador1: { en: [-1.0, 0, 3.0], mira: 'der', expresion: 'sospecha', visible: false, acciones: [{ t: 'p6', visible: true, bote: true }] },
      apostador2: { en: [2.4, 0, 3.0], mira: 'izq', expresion: 'enfado', visible: false, acciones: [{ t: 'p7', visible: true, bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'cajero1', t: 'p4' },
      { tipo: 'brillos', sobre: 'cajero2', t: 'p5' },
      { tipo: 'brillos', sobre: 'apostador1', t: 'p6' },
      { tipo: 'brillos', sobre: 'apostador2', t: 'p7' },
    ],
  },

  // ============ PLANO 2 · p9–p16 · «y un millonario le entregó cincuenta mil dólares» ============
  {
    plato: 'banco', de: 'p9', transicion: 'destello',
    camara: [
      { a: ['estafador', 'millonario'], plano: 'medio', lado: -8, altura: 2, focal: 40, empuje: 0.04 },
      { t: 'p13', a: ['estafador', 'millonario'], alto: 2.5, apunta: 0.7, lado: -8, altura: 4, focal: 45, dur: 0.25, empuje: 0.05 },
    ],
    actores: {
      millonario: { en: [0.55, 0, 1.5], mira: 'izq', pose: 'ofrecer', expresion: 'orgulloso', objeto: 'maletin', mano: 'izq',
        acciones: [
          { t: 'p13', objeto: null, pose: 'jarras', bote: true },
          { t: 'p15', expresion: 'contento' },
        ] },
      estafador: { en: [-0.6, 0, 1.5], mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [
          { t: 'p12', pose: 'ofrecer' },
          { t: 'p13', objeto: 'maletin', mano: 'der', expresion: 'codicia', pose: 'sostener', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'billetes', actor: 'estafador', ancla: 'pecho', t: 'p13', n: 14 },
      { tipo: 'brillos', sobre: 'estafador', t: 'p14' },
      { tipo: 'monedas', actor: 'estafador', ancla: 'manoDer', t: 'p15', n: 8 },
    ],
    alFotograma(_, { piezas }) {
      // el maletín abierto del mostrador sobra: lo lleva el millonario en la mano
      if (piezas.maletin) piezas.maletin.visible = false;
    },
  },

  // ============ PLANO 3 · p17–p27 · «Según contó él mismo, supo que un banco de Muncie, Indiana, se había mudado» ============
  {
    plato: 'calle', de: 'p17', transicion: 'fundido',
    camara: [
      { a: 'estafador', plano: 'entero', apunta: 0.5, lado: 48, focal: 28, empuje: 0.04 },
      { t: 'p26', pos: [3.0, 2.4, 15], mira: [-6.0, 3.0, 0.5], focal: 26, dur: 0.35, empuje: 0.02 },
    ],
    actores: {
      estafador: { en: 'estafador', mira: 'izq', pose: 'sostener', expresion: 'sospecha', objeto: 'libro', mano: 'der',
        acciones: [
          { t: 'p21', expresion: 'pillo', bote: true },
          { t: 'p26', pose: 'senalar', expresion: 'pillo', objeto: null, bote: true },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'estafador', t: 'p21' },
      { tipo: 'brillos', en: [-8.5, 3.2, 4.5], t: 'p26' },
      { tipo: 'polvo', en: [-11, 0, 4.5], t: 'p26+0.15', n: 8 },
      { tipo: 'polvo', en: [-9, 0, 4.6], t: 'p27', n: 8 },
    ],
    alFotograma: furgoneta,
  },

  // ============ PLANO 4 · p28–p35 · «y alquiló el edificio viejo» ============
  {
    plato: 'calle', de: 'p28', transicion: { tipo: 'barrido', sentido: 'der' },
    camara: [
      { pos: [-0.5, 1.7, 11], mira: [3.5, 1.9, -0.7], focal: 24, empuje: 0.02 },
      { t: 'p31', a: ['estafador', 'casero'], plano: 'americano', lado: -8, focal: 36, dur: 0.5, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      estafador: { en: 'banco_viejo', mira: 'der', pose: 'ofrecer', expresion: 'contento', objeto: 'moneda', mano: 'der',
        acciones: [
          { t: 'p32', objeto: null, bote: true },
          { t: 'p34', objeto: 'llave', pose: 'sostener', expresion: 'risa', bote: true },
        ] },
      casero: { en: 'casero', mira: 'izq', pose: 'abajo', expresion: 'neutro', objeto: 'llave', mano: 'izq',
        acciones: [
          { t: 'p32', expresion: 'codicia', objeto: null, pose: 'frotar', bote: true },
          { t: 'p34', expresion: 'contento', pose: 'jarras' },
        ] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'casero', ancla: 'manoDer', t: 'p32', n: 10 },
      { tipo: 'brillos', actor: 'estafador', ancla: 'manoDer', t: 'p34' },
    ],
    alFotograma: furgoneta,
  },

  // ============ PLANO 5 · p36–p44 · «Mandó pintar el nombre del banco en cincuenta costales» ============
  {
    plato: 'trastienda', de: 'p36', transicion: 'fundido',
    camara: [{ a: ['pintor', 'estafador'], plano: 'americano', apunta: 0.5, lado: -8, altura: 4, focal: 35, empuje: 0.05 }],
    actores: {
      pintor: { en: [-0.6, 0, -0.35], mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'cubo', mano: 'der',
        acciones: [
          { t: 'p37', bote: true }, { t: 'p39', bote: true }, { t: 'p41', bote: true },
          { t: 'p43', expresion: 'contento', bote: true },
        ] },
      estafador: { en: [1.25, 0, -0.25], mira: 'izq', pose: 'cruzados', expresion: 'pillo',
        acciones: [
          { t: 'p41', expresion: 'guino' },
          { t: 'p43', expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'estafador', t: 'p41' },
    ],
  },

  // ============ PLANO 6 · p45–p51 · «y los llenó de rondanas de acero» ============
  {
    plato: 'trastienda', de: 'p45',
    camara: [{ pos: [0.5, 1.9, 1.9], mira: [2.0, 1.05, -1.6], focal: 36, empuje: 0.04 }],
    actores: {
      estafador: { en: [2.2, 0, -1.2], mira: 'izq', pose: 'sostener', expresion: 'pillo', objeto: 'cubo', mano: 'izq',
        acciones: [
          { t: 'p49', expresion: 'risa', bote: true, inclinacion: 12 },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [1.75, 1.35, -2.0], t: 'p49' },
      { tipo: 'chispas', en: [1.75, 1.3, -2.0], t: 'p49+0.2' },
    ],
    alFotograma(_, { t, plato, camara }) {
      // la cascada: un chorro de rondanas (montoncitos) que cae del cubo a la boca del costal desde p49 hasta el final de p51
      if (!plato.__chorro) {
        plato.__chorro = [];
        for (let i = 0; i < 14; i++) {
          const g = plato.pon(['trastienda_rondanas', { barril: false, n: 3, ancho: 0.12, alto: 0.05, semilla: i + 1 }]);
          plato.reposo(g, { visible: false });
          plato.__chorro.push(g);
        }
      }
      const t0 = T('p49'), t1 = T('p51f');
      const [ox, oy, oz] = anclaDe('estafador', 'manoIzq');
      const fin = [1.75, 1.38, -2.0];
      plato.__chorro.forEach((g, i) => {
        const ciclo = 0.55, s = (t - t0 - i * (ciclo / 14));
        if (s < 0 || t > t1) { g.visible = false; return; }
        const k = (s % ciclo) / (ciclo * 0.85);
        if (k > 1) { g.visible = false; return; }
        const x = ox - 0.05 + (fin[0] - ox) * k, z = oz + (fin[2] - oz) * k - 0.1;
        const y = oy + 0.05 + (fin[1] - oy - 0.05) * k * k - 0.15 * k * (1 - k);
        lleva(g, [x, y, z], { camara, gira: [0, 0, 20 * i + 300 * k] });
      });
    },
  },
];
