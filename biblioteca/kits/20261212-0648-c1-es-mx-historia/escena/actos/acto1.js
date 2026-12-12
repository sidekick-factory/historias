// acto1 · planos 1-6 (p0-p60): el gancho (marcos de heno en la loma helada) y la situación (Boston, Washington, Knox, el cerro).
import { T, rampa, lleva, anclaDe, limita } from '../ayudas.js';

// Ángulo (grados, en el plano de la pantalla) del pico de soldado1 a lo largo del tiempo, con golpes en los instantes `gs`.
// -20 = cabeza arriba y algo atrás; -180 = cabeza abajo, contra el suelo.
function anguloPico(t, gs, final = 135) {
  const kf = [[-1, 30]];
  gs.forEach((g, i) => {
    const G = T(g);
    kf.push([G - 0.62, 30], [G - 0.16, 14], [G, 180], [G + 0.16, 122]);
    const sig = gs[i + 1] !== undefined ? T(gs[i + 1]) : null;
    if (sig === null) kf.push([G + 0.5, final]);
  });
  for (let i = 0; i < kf.length - 1; i++) {
    const [a, A] = kf[i], [b, B] = kf[i + 1];
    if (t >= a && t < b) {
      let k = (t - a) / (b - a);
      if (B === 180) k = k * k;            // la caída acelera
      else if (A === 180) k = 1 - (1 - k) * (1 - k);   // el rebote sale disparado
      return A + (B - A) * k;
    }
  }
  return kf[kf.length - 1][1];
}
// vibración tras cada golpe
const vibra = (t, gs) => {
  let v = 0;
  for (const g of gs) { const s = t - T(g); if (s > 0 && s < 0.6) v += 7 * Math.sin(s * 55) * Math.exp(-s * 7); }
  return v;
};
const ponPico = (piezas, camara, actor, t, gs, final, extra = [0, 0]) => {
  const m = anclaDe(actor, 'manoDer');
  const pico = piezas.pico;
  lleva(pico, [m[0] + extra[0], m[1], m[2] + extra[1]], { camara, acerca: 0.3, gira: [0, 0, anguloPico(t, gs, final) + vibra(t, gs) - 14], escala: 1.15 });
  pico.traverse((o) => { if (o.isMesh && o.parent && o.parent.name !== 'pico') o.visible = false; });   // el montón de nieve de la base no va en la mano
};

export default [
  // ───────────────────────── 1 · LOMA · noche · el gancho ─────────────────────────
  {
    plato: 'loma', de: 0, luz: 'noche',
    camara: [
      { pos: [0.5, 1.0, 5.4], mira: [0.5, 1.6, 0], focal: 20, empuje: 0.04 },
      { t: 'p9', a: 'soldado1', plano: 'americano', alto: 3.6, apunta: 0.45, lado: 6, desplaza: [0.1, 0], focal: 35, mov: 'rafaga', dur: 0.55, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p11', fuerza: 1.5 }],
    actores: {
      putnam: { en: [0.45, 0, 2.6], mira: 'izq', pose: 'senalar', expresion: 'serio', objeto: 'martillo',
        acciones: [{ t: 'p5', pose: 'jarras' }, { t: 'p11', expresion: 'sorpresa' }, { t: 'p13', expresion: 'enfado' }] },
      soldado1: { en: [-1.0, 0, 1.7], mira: 'der', pose: 'sostener', expresion: 'enfado',
        acciones: [{ t: 'p11', expresion: 'dolor', tiembla: true, dur: 0.5 }, { t: 'p13', expresion: 'mareado' }] },
      soldado2: { en: [1.5, 0, 1.0], mira: 'der', pose: 'sostener', expresion: 'serio',
        acciones: [{ t: 0, anda: [1.8, 0, 1.0], dur: 3.5 }, { t: 'p11', expresion: 'sorpresa' }] },
      soldado3: { en: [3.0, 0, 0.9], mira: 'izq', pose: 'sostener', expresion: 'serio',
        acciones: [{ t: 0, anda: [3.3, 0, 0.9], dur: 3.5 }, { t: 'p11', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'chispas', actor: 'soldado1', ancla: 'manoDer', desplaza: [0, -1.1, 0.3], t: 'p11', escala: 2 },
      { tipo: 'estrellas', sobre: 'soldado1', t: 'p12', dur: 1.1 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      if (piezas.m6) piezas.m6.visible = false;
      // m5 vuelve a su sitio solo; aquí lo llevan soldado2 y soldado3 (por delante, levantado)
      const a = anclaDe('soldado2', 'pecho'), b = anclaDe('soldado3', 'pecho');
      lleva(piezas.m5, [(a[0] + b[0]) / 2, 0.35, 1.45], { camara, escala: 0.5 });
      ponPico(piezas, camara, 'soldado1', t, [0.9, 1.8, 'p11'], 135);
    },
  },

  // ───────────────────────── 2 · PUERTO · día · Boston ─────────────────────────
  {
    plato: 'puerto', de: 'p15', luz: 'dia', transicion: 'destello',
    alFotograma(_, { piezas }) { for (const k of ['fuerte_lejano', 'fuerte_lejano2', 'fuerte_lejano3']) if (piezas[k]) piezas[k].visible = false; },
    camara: [
      { a: [0.5, 1.5, -6], alto: 17, apunta: 0.4, altura: 4, focal: 32, empuje: 0.03 },
      { t: 'p17', a: 'howe', alto: 2.7, apunta: 0.5, lado: -12, focal: 40, empuje: 0.05 },
    ],
    actores: {
      howe: { en: 'howe', mira: 'izq', pose: 'sostener', expresion: 'orgulloso', objeto: 'lupa',
        acciones: [{ t: 'p22', pose: 'senalar' }, { t: 'p25', pose: 'jarras', expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'howe', ancla: 'manoDer', t: 'p22', dur: 0.9, escala: 0.8 },
    ],
  },

  // ───────────────────────── 3 · CAMPAMENTO · día · las piezas de Washington ─────────────────────────
  {
    plato: 'campamento', de: 'p26', luz: 'dia',
    camara: [
      { a: 'washington', plano: 'medio', altura: -8, lado: -10, focal: 35, empuje: 0.05 },
      { t: 'p30', a: 'fila', alto: 6.5, apunta: 0.35, lado: -22, altura: -4, focal: 30, mov: 'suave', dur: 1.2, empuje: 0.04 },
    ],
    actores: {
      washington: { en: 'washington', mira: 'der', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p29', expresion: 'orgulloso' }, { t: 'p30', pose: 'senalar', expresion: 'orgulloso', mira: 'der' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.5, 1.0, -2.0], t: 'p30', dur: 0.8, escala: 1.1 },
    ],
  },

  // ───────────────────────── 4 · CAMPAMENTO · día · Knox y su cañón ─────────────────────────
  {
    plato: 'campamento', de: 'p36', luz: 'dia',
    camara: [
      { pos: [0.9, 1.0, 4.8], mira: [0.9, 0.9, 0], focal: 30 },
      { t: 'p36', pos: [3.3, 1.0, 4.8], mira: [3.3, 0.9, 0], focal: 30, mov: 'lineal', dur: 1.7 },
    ],
    actores: {
      knox: { en: [1.1, 0, 0.35], mira: 'der', pose: 'empujar', expresion: 'dolor', objeto: 'libro',
        acciones: [{ t: 'p36', anda: [3.5, 0, 0.35], dur: 1.75 }, { t: 'p40', expresion: 'llorando' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'knox', t: 'p38', hasta: 'p42' },
      { tipo: 'polvo', en: [2.2, 0.05, 0.9], t: 'p39', escala: 0.8 },
      { tipo: 'polvo', en: [3.4, 0.05, 0.9], t: 'p41', escala: 0.8 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = Math.max(0, t - T('p36'));
      const d = k * 1.2;
      const c = piezas.carro1;
      if (!c) return;
      c.position.x += d;
      const p = c.userData.partes || {};
      if (p.rueda_izq) p.rueda_izq.rotation.z = -d / 0.55;
      if (p.rueda_der) p.rueda_der.rotation.z = -d / 0.55;
    },
  },

  // ───────────────────────── 5 · CAMPAMENTO · día · el cerro de enfrente ─────────────────────────
  {
    plato: 'campamento', de: 'p43', luz: 'dia', transicion: 'barrido',
    camara: [
      { a: 'washington', alto: 3.3, apunta: 0.5, lado: -25, focal: 40, empuje: 0.05 },
      { t: 'p49', pos: [-3.5, 1.6, 2.0], mira: [30, 6, -60], focal: 30, empuje: 0.02 },
    ],
    actores: {
      washington: { en: 'washington', mira: 'der', pose: 'senalar', expresion: 'pensativo',
        acciones: [{ t: 'p49', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'washington', t: 'p45', dur: 1.4 },
    ],
  },

  // ───────────────────────── 6 · LOMA · día · tierra dura como cemento ─────────────────────────
  {
    plato: 'loma', de: 'p54', luz: 'dia',
    camara: [
      { a: [-0.2, 0.55, 1.8], alto: 3.4, lado: 20, altura: 3, apunta: 0.5, focal: 38, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p57', fuerza: 1.6 }],
    actores: {
      soldado1: { en: [-0.9, 0, 1.9], mira: 'der', pose: 'sostener', expresion: 'enfado',
        acciones: [{ t: 'p57', expresion: 'dolor', cae: true, tiembla: true, dur: 0.4 }, { t: 'p58+0.3', expresion: 'mareado' }] },
      soldado2: { en: [0.0, 0, 1.2], mira: 'izq', pose: 'cruzados', expresion: 'aburrido' },
    },
    efectos: [
      { tipo: 'chispas', actor: 'soldado1', ancla: 'manoDer', desplaza: [0, -1.1, 0.3], t: 'p57', escala: 1.2 },
      { tipo: 'estrellas', sobre: 'soldado1', t: 'p57+0.15', dur: 1.5 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      ponPico(piezas, camara, 'soldado1', t, ['p57'], 135);
    },
  },
];
