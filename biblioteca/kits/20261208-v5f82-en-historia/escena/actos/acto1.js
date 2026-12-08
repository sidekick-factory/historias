// acto1 · gancho y situación · planos 1–5 · p0–p35 (0,00–10,60 s)
//   1 colina/noche: la galera en la cresta contra la luna · 2 gran general de la colina · 3 campamento/día: el sitio y el
//   cañón · 4 cadena/día: la cadena de hierro · 5 cadena/día: la galera ataca y rebota.
import { T, rampa, limita } from '../ayudas.js';

// La multitud `ejercito` del campamento es `quieto` en el plató; el plano 3 la hace «vitorear» (saltar) desde p16 cambiando
// el modo del shader. Para que no se quede así en otros planos del campamento, el motor ve un `actualizar` que la devuelve
// a `quieto` en cada fotograma (se instala una sola vez) y este plano la sube de nuevo después, ya con el fotograma pintándose.
function vitorea(on) {
  const m = window.__corto && window.__corto.multitudes && window.__corto.multitudes['campamento/ejercito'];
  if (!m) return;
  if (!m._parcheVitorea) {
    const orig = m.actualizar.bind(m);
    m.actualizar = (...a) => { m.mat.uniforms.uModo.value = 0; return orig(...a); };
    m._parcheVitorea = true;
  }
  m.mat.uniforms.uModo.value = on ? 2 : 0;
}

// Plano 5: la galera por fuera de la cadena (reposo: centro z = 7, proa en z ≈ 3,5). Avanza a velocidad constante, choca,
// se queda clavada y rebota. `Z_*` son desplazamientos en z sobre el reposo; el remero se mueve igual con `anda`.
const ATAQUE = { sale: 1.6, choque: -5.1, rebote: -1.6 };

export default [
  // ─── 1 · p0–p8 · «Él hizo cruzar setenta barcos de guerra sobre una» ───────────────────────────────────────────
  {
    plato: 'colina', de: 0,
    camara: [
      { pos: [2.2, 5.0, 8.2], mira: [1.2, 6.5, 0], focal: 20, empuje: 0.08 },
      { t: 'p2', pos: [2.2, 5.0, 7.6], mira: [0.6, 6.6, 0], focal: 26, dur: 0.35, empuje: 0.08 },
    ],
    actores: {
      sultan: { en: [2.9, 4.86, 3.9], mira: 'izq', pose: 'senalar', expresion: 'pillo', habla: ['p0', 'p6f'],
        acciones: [{ t: 'p2', expresion: 'orgulloso' }, { t: 'p5', expresion: 'pillo', bote: true }] },
      remero1: { en: 'cubierta1', mira: 'der', pose: 'empujar', expresion: 'contento',
        acciones: [{ t: 'p3', expresion: 'risa' }] },
      remero2: { en: 'cubierta2', mira: 'der', pose: 'empujar', expresion: 'contento',
        acciones: [{ t: 'p5', expresion: 'risa', bote: true }] },
    },
  },

  // ─── 2 · p9–p13 · «colina, en una sola noche.» ─────────────────────────────────────────────────────────────────
  {
    plato: 'colina', de: 'p7', transicion: 'corte',
    camara: [
      { pos: [2.2, 5.0, 7.6], mira: [0.6, 6.6, 0], focal: 26 },
      { t: '+0.02', pos: [-3, 6, 32], mira: [-3, 4, 0], focal: 22, dur: 0.55, mov: 'rafaga', empuje: 0.02 },
    ],
    actores: {
      sultan: { en: [2.9, 4.86, 3.9], mira: 'izq', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p10', pose: 'jarras', expresion: 'pillo', bote: true }] },
    },
  },

  // ─── 3 · p14–p19 · «Verás, su ejército tiene sitiada Constantinopla,» ──────────────────────────────────────────
  {
    plato: 'campamento', de: 'p12', transicion: 'destello',
    camara: [
      { pos: [-2.0, 1.0, 8.0], mira: [1, 3.2, -12], focal: 24, empuje: 0.03 },
      { t: 'p14', a: 'sultan', plano: 'americano', lado: 10, altura: 4, focal: 40, dur: 0.3, empuje: 0.05 },
      { t: 'p18-0.1', pos: [-3, 1.4, 10], mira: [5.5, 2.6, -6], focal: 22, dur: 0.35, empuje: 0.02 },
    ],
    actores: {
      sultan: { en: [-0.3, 0, 4.2], mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p14', expresion: 'contento', bote: true }, { t: 'p16', pose: 'senalar', expresion: 'codicia', mira: 'der' }] },
    },
    sacudidas: [{ t: 'p16', fuerza: 1.4 }, { t: 'p17', fuerza: 0.9 }],
    efectos: [
      { tipo: 'humo', en: 'boca_canon', t: 'p16', dur: 1.2 },
      { tipo: 'explosion', en: 'boca_canon', t: 'p16', escala: 0.9 },
      { tipo: 'polvo', en: 'impacto', t: 'p17', escala: 1.4 },
    ],
    alFotograma(_, { t }) { vitorea(t >= T('p14')); },
  },

  // ─── 4 · p20–p29 · «pero el puerto está cerrado con una cadena de hierro.» ─────────────────────────────────────
  {
    plato: 'cadena', de: 'p18', transicion: 'barrido',
    camara: [
      { pos: [-9.8, 1.5, 4.4], mira: [-13.4, 1.7, -0.8], focal: 30, empuje: 0.02 },
      { t: 'p20', pos: [-3, 1.1, 5.2], mira: [4, 1, -2], focal: 28, mov: 'suave', dur: 2.0 },
    ],
    actores: {
      guardia: { en: 'guardia', mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p23', pose: 'senalar', expresion: 'serio' }] },
    },
    efectos: [{ tipo: 'brillos', en: [3, 0.9, -2], t: 'p25', dur: 1.2, escala: 3 }],
    alFotograma(_, { piezas }) { if (piezas.galera_ataque) piezas.galera_ataque.visible = false; },
  },

  // ─── 5 · p30–p35 · «Sus barcos la atacan, y rebotan.» ──────────────────────────────────────────────────────────
  {
    plato: 'cadena', de: 'p29', transicion: 'corte',
    camara: [{ pos: [3, 2.2, -4.5], mira: [0, 1.2, 0.5], focal: 26, empuje: 0.02 }],
    actores: {
      remero1: { en: [0, 1.02, 4.7 + ATAQUE.sale], mira: 'izq', pose: 'empujar', expresion: 'enfado',
        acciones: [
          { t: 'p29', anda: [0, 1.02, 4.7 + ATAQUE.choque], dur: 0.77 },
          { t: 'p34', expresion: 'mareado', pose: 'abajo', anda: [0, 1.02, 4.7 + ATAQUE.rebote], dur: 0.6 },
        ] },
    },
    sacudidas: [{ t: 'p32+0.1', fuerza: 1.8 }, { t: 'p34', fuerza: 1.4 }],
    efectos: [
      { tipo: 'salpicadura', en: [0, 0.3, -1.7], t: 'p32+0.1', escala: 1.8 },
      { tipo: 'estrellas', sobre: 'remero1', t: 'p34', dur: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      const g = piezas.galera_ataque; if (!g) return;
      const t0 = T('p29'), t1 = T('p32+0.1'), t2 = T('p34'), t3 = t2 + 0.6;
      let dz;
      if (t < t1) dz = ATAQUE.sale + (ATAQUE.choque - ATAQUE.sale) * limita((t - t0) / (t1 - t0));
      else if (t < t2) dz = ATAQUE.choque + 0.04 * Math.sin((t - t1) * 38);     // clavada, temblando
      else dz = ATAQUE.choque + (ATAQUE.rebote - ATAQUE.choque) * limita((t - t2) / (t3 - t2));
      g.position.z += dz;
    },
  },
];
