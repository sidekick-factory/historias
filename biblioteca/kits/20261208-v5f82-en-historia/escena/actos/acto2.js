// acto2 · la burla y la maniobra (planos 6–11, p36–p91)
//  6 muralla_mar · los defensores se burlan     7 muralla_mar · el capitán, en primer plano
//  8 campamento (noche) · el sultán guiña       9 colina · los troncos aparecen y se engrasan
// 10 colina · las yuntas jalan la galera       11 colina · los marineros a bordo, remos y vela
import { rampa, suave } from '../ayudas.js';
import { alto as terreno } from '../piezas/colina-loma.js';

const A = 24.4 * Math.PI / 180;   // pendiente de la ladera izquierda
const r2 = (v) => Math.round(v * 100) / 100;

// plano 10: la galera2, su yunta y su cuerda se desplazan juntas por la ladera (cuesta arriba)
const D10 = 1.25;                                              // metros que sube
const sube = (d) => [r2(Math.cos(A) * d), r2(Math.sin(A) * d)];
const tir1 = [-4.9, r2(terreno(-4.9, 1.9)), 1.9], tir2 = [-4.0, r2(terreno(-4.0, 1.2)), 1.2];
const mas = (p, d) => { const x = r2(p[0] + sube(d)[0]); return [x, r2(terreno(x, p[2])), p[2]]; };

// plano 11: la vela de galera1 (el motor no la deja como parte: se busca su malla y se encoge hacia la verga)
function velaDe(g) {
  if (g.userData._vela !== undefined) return g.userData._vela;
  let hallada = null;
  g.traverse((o) => {
    if (hallada || !o.isMesh || !o.geometry) return;
    o.geometry.computeBoundingBox();
    const b = o.geometry.boundingBox;
    const dx = b.max.x - b.min.x, dy = b.max.y - b.min.y;
    if (dy > 3.0 && dy < 3.7 && dx > 2.4 && dx < 3.6 && b.min.y > 2) hallada = o;
  });
  if (hallada) hallada.userData.y0 = [hallada.position.y, hallada.scale.y, hallada.geometry.boundingBox.max.y];
  g.userData._vela = hallada;
  return hallada;
}
function velaK(g, k) {
  const v = velaDe(g);
  if (!v) return;
  const [py, sy, top] = v.userData.y0;
  v.scale.y = sy * k;
  v.position.y = py + top * (1 - k) * sy;      // la verga (arriba) se queda donde está
}

export default [
  // ───────────────────────── 6 · Los defensores se burlan desde la muralla ─────────────────────────
  {
    plato: 'muralla_mar', de: 'p36',
    camara: [
      { a: [0, 1.0, 0.6], alto: 5.7, lado: -15, altura: 8, apunta: 0.5, desplaza: [0, 0.14], focal: 32, empuje: 0.04 },
    ],
    actores: {
      capitan: { en: [0, 0, 1], mira: 'izq', pose: 'jarras', expresion: 'risa',
        acciones: [{ t: 'p38', pose: 'senalar', expresion: 'risa', bote: true }, { t: 'p40', pose: 'jarras', expresion: 'pillo' }] },
      defensor1: { en: [-0.95, 0, 0.5], mira: 'der', pose: 'senalar', expresion: 'risa',
        acciones: [{ t: 'p38', expresion: 'grito', bote: true }, { t: 'p40', expresion: 'risa' }] },
      defensor2: { en: [1.25, 0, 0.6], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p38', agacha: true, expresion: 'risa' }, { t: 'p40', agacha: false, pose: 'encoger' }] },
    },
  },

  // ───────────────────────── 7 · «¿Y ahora qué? ¿Les va a enseñar a caminar?» ─────────────────────────
  {
    plato: 'muralla_mar', de: 'p42',
    camara: [
      { a: 'capitan', alto: 1.8, apunta: 0.8, lado: 15, focal: 50, empuje: 0.05 },
      { t: 'p48', a: 'capitan', alto: 1.45, apunta: 0.82, lado: 13, focal: 55, dur: 0.25, empuje: 0.05 },
    ],
    actores: {
      capitan: { en: [0, 0, 1], mira: 'der', pose: 'encoger', expresion: 'pillo', habla: ['p42', 'p50f'],
        acciones: [
          { t: 'p45', expresion: 'sospecha' },
          { t: 'p48', pose: 'jarras', expresion: 'risa', bote: true },
        ] },
    },
  },

  // ───────────────────────── 8 · Pues sí. En secreto, sus hombres (de noche, junto al brasero) ─────────────────────────
  {
    plato: 'campamento', de: 'p51', luz: 'noche', transicion: 'fundido',
    camara: [
      { a: 'sultan_noche', alto: 2.0, apunta: 0.82, lado: -10, focal: 50, empuje: 0.05 },
      { t: 'p52', a: [-3.9, 1.1, 6.6], alto: 6.2, lado: -12, desplaza: [0, 0.1], focal: 35, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      sultan: { en: 'sultan_noche', mira: 'der', pose: 'cruzados', expresion: 'pillo',
        acciones: [{ t: 'p51', expresion: 'guino', bote: true }, { t: 'p52', expresion: 'pillo' }] },
      obrero1: { en: [-5.2, 0, 5.4], mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'saco',
        acciones: [{ t: 'p51', anda: [0.6, 0, 5.4], dur: 1.75 }] },
      obrero2: { en: [-6.9, 0, 5.3], mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'martillo',
        acciones: [{ t: 'p51', anda: [-1.1, 0, 5.3], dur: 1.75 }] },
    },
    efectos: [{ tipo: 'brillos', junto: 'sultan', t: 'p51', dir: -1 }],
  },

  // ───────────────────────── 9 · cubren la colina de troncos, y los embarran de grasa ─────────────────────────
  {
    plato: 'colina', de: 'p55',
    camara: [
      { pos: [-9.2, 4.6, 8.2], mira: [-9.4, 3.3, 1.8], focal: 27, balanceo: -9, empuje: 0.035 },
    ],
    actores: {
      obrero1: { en: [-10.4, r2(terreno(-10.4, 2.2)), 2.2], mira: 'der', pose: 'empujar', expresion: 'contento',
        acciones: [{ t: 'p58', expresion: 'risa' }] },
      obrero2: { en: [-8.2, r2(terreno(-8.2, 2.2)), 2.2], mira: 'izq', pose: 'sostener', expresion: 'serio', objeto: 'cubo', colorObjeto: '#f2c230',
        acciones: [{ t: 'p62', pose: 'arriba', expresion: 'asco', bote: true }] },
    },
    efectos: [
      { tipo: 'salpicadura', en: [-8.7, 3.4, 1.9], t: 'p62', color: '#f2c230', escala: 1.4 },
      { tipo: 'brillos', en: [-9.8, 3.1, 0.6], t: 'p63', dur: 1.2, escala: 1.5 },
    ],
    alFotograma(_, { t, piezas }) {
      const pista = piezas.pista;
      if (!pista) return;
      const p = pista.userData.partes;
      for (let i = 0; i < 14; i++) {
        const k = rampa(t, 'p55', 'p60+0.1');
        const vis = k * 14 > i + 0.2;                       // de abajo arriba, uno tras otro
        if (p['t' + i]) p['t' + i].visible = vis;
        const kg = rampa(t, 'p62', 'p64');                  // la grasa se extiende después del cubo
        if (p['g' + i]) p['g' + i].visible = vis && kg * 15 > i;
      }
    },
  },

  // ───────────────────────── 10 · Amarran los barcos a yuntas de bueyes, y jalan cuesta arriba ─────────────────────────
  {
    plato: 'colina', de: 'p65',
    camara: [
      { pos: [-5.4, 5.3, 9.6], mira: [-5.4, 4.5, 1.2], focal: 35, empuje: 0.03 },
      { t: 'p72', pos: [-4.8 + sube(D10)[0], 5.5 + sube(D10)[1] * 0.6, 9.6], mira: [-4.8 + sube(D10)[0], 4.6 + sube(D10)[1], 1.2], focal: 32, dur: 2.6, mov: 'suave', empuje: 0.03 },
    ],
    actores: {
      remero1: { en: tir1, mira: 'der', pose: 'empujar', expresion: 'serio',
        acciones: [
          { t: 'p73', expresion: 'dolor' },
          { t: 'p72', anda: mas(tir1, D10), dur: 3 },
        ] },
      obrero1: { en: tir2, mira: 'der', pose: 'empujar', expresion: 'serio',
        acciones: [
          { t: 'p73', expresion: 'dolor' },
          { t: 'p72', anda: mas(tir2, D10), dur: 3 },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'remero1', t: 'p73', hasta: 'p77' },
      { tipo: 'sudor', sobre: 'obrero1', t: 'p73+0.2', hasta: 'p77' },
      { tipo: 'polvo', en: [-5.0, terreno(-5.0) + 0.1, 1.0], t: 'p74', escala: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p72', 'p77+0.1');
      const [dx, dy] = sube(D10 * k);
      for (const id of ['galera2', 'buey2', 'cuerda2']) if (piezas[id]) piezas[id].position.x += dx, piezas[id].position.y += dy;
    },
  },

  // ───────────────────────── 11 · Los marineros van a bordo, remando en el aire, con las velas desplegadas ─────────────────────────
  {
    plato: 'colina', de: 'p77',
    camara: [
      { a: ['remero1', 'remero2'], plano: 'medio', lado: 12, altura: 4, focal: 40, empuje: 0.045 },
      { t: 'p80', pos: [0.5, 5.7, 6.2], mira: [0.3, 6.4, 1.4], focal: 30, dur: 0.35, empuje: 0.035 },
      { t: 'p83', pos: [1.0, 5.0, 8.2], mira: [0.4, 9.1, 0], focal: 30, dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      remero1: { en: 'cubierta1', mira: 'der', pose: 'empujar', expresion: 'contento',
        acciones: [{ t: 'p80', expresion: 'risa' }, { t: 'p85', expresion: 'contento', bote: true }] },
      remero2: { en: 'cubierta2', mira: 'der', pose: 'empujar', expresion: 'risa',
        acciones: [{ t: 'p79', expresion: 'contento' }, { t: 'p83', expresion: 'risa' }] },
    },
    alFotograma(_, { t, piezas }) {
      const g = piezas.galera1;
      if (!g) return;
      g.userData.reposo = (gg) => velaK(gg, 1);        // fuera de este plano, la vela vuelve entera
      velaK(g, 0.1 + 0.9 * suave(t, 'p84+0.1', 'p86+0.1'));
    },
  },
];
