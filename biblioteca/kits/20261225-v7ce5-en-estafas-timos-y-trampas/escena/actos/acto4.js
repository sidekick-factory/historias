// acto4: planos 18-20 — el mecanismo (oficina p151 · departamento p162–p180)
import { T, rampa, suave } from '../ayudas.js';

// La escritura del plató oficina (mismas cuentas que platos/oficina.js): se apoya en el escritorio, inclinada 25°.
const ESC = { x: -0.15, z: -0.62, y: 0.76, ancho: 0.95, inc: 25 };
const H = ESC.ancho * 0.6875, rad = (ESC.inc * Math.PI) / 180;
const centroHoja = [ESC.x, ESC.y + 0.012 + (H / 2) * Math.sin(rad), ESC.z];
// punto sobre la hoja: u a la derecha, v hacia el borde de arriba (en la hoja), n metros por encima de ella
const enHoja = (u, v, n = 0) => [
  centroHoja[0] + u,
  centroHoja[1] + v * Math.sin(rad) + n * Math.cos(rad),
  centroHoja[2] - v * Math.cos(rad) + n * Math.sin(rad),
];

export default [
  // ── 18 · p151 «Lo único falso era el dueño, y eso nadie lo revisaba» ──────────────────────────
  // Detalle del contrato con «G. C. PARKER» a la vista; en p153 («falso») el sello cae sobre las líneas de arriba
  // (no tapa el nombre); la cámara se abre hasta Parker, que se rasca la nuca, nervioso.
  {
    plato: 'oficina', de: 'p159', transicion: 'corte',
    camara: [
      { pos: [-0.12, 1.42, 1.0], mira: [-0.15, 0.9, -0.62], focal: 31, empuje: 0.06, foco: [-0.15, 0.9, -0.62], desenfoque: 10 },
      { t: 'p163', pos: [0.1, 1.45, 2.0], mira: [0.0, 1.15, -1.0], focal: 34, mov: 'suave', dur: 0.9, empuje: 0.04, foco: 'parker', desenfoque: 6 },
    ],
    actores: {
      parker: { en: [0, 0, -1.3], mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [
          { t: 'p163', pose: 'rascar', expresion: 'nervioso', mira: 'izq', bote: true },
          { t: 'p167', expresion: 'miedo', tiembla: true, dur: 0.6 },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: enHoja(0.0, 0.065, 0.03), t: 'p161+0.1', escala: 0.7 },
      { tipo: 'exclamacion', sobre: 'parker', t: 'p165' },
      { tipo: 'sudor', sobre: 'parker', t: 'p166', hasta: 'p169f' },
    ],
    sacudidas: [{ t: 'p161+0.1', fuerza: 1.4 }],
    alFotograma(_, { t, piezas }) {
      const s = piezas.sello_falso;
      if (!s) return;
      // cae en 0,12 s desde 0,45 m sobre el papel; después se queda (un pequeño rebote al estampar)
      const t0 = T('p161') - 0.05;
      const k = rampa(t, t0, t0 + 0.15);
      if (t < t0) { s.visible = false; return; }
      const rebote = Math.max(0, Math.sin(rampa(t, t0 + 0.15, t0 + 0.33) * Math.PI)) * 0.02;
      const n = 0.025 + (1 - k * k) * 0.45 + rebote;
      const p = enHoja(0.0, 0.065, n);
      s.visible = true;
      s.position.set(p[0], p[1], p[2]);
      s.scale.setScalar(0.85 + (1 - k) * 0.35);
    },
  },

  // ── 19 · p162 «Es como rentar un departamento: ves la llave» ──────────────────────────────────
  {
    plato: 'departamento', de: 'p170', transicion: 'corte',
    camara: [
      { pos: [-0.35, 1.3, 4.4], mira: [-0.35, 1.0, 0.5], focal: 30, empuje: 0.05 },
      { t: 'p175', pos: [-0.3, 1.35, 3.7], mira: [-0.45, 1.15, 0.5], focal: 33, mov: 'suave', dur: 0.8, empuje: 0.07 },
    ],
    actores: {
      mateo: { en: [-1.0, 0, 0.5], mira: 'der', pose: 'ofrecer', expresion: 'contento', objeto: 'llave', mano: 'der',
        acciones: [
          { t: 'p173', expresion: 'sorpresa', bote: true },
          { t: 'p175', pose: 'arriba', expresion: 'contento', bote: true },
        ] },
      lucia: { en: [0.3, 0, 0.6], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p174', pose: 'celebrar', expresion: 'risa', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'mateo', ancla: 'manoDer', t: 'p175', hasta: 'p177f', n: 8 },
    ],
  },

  // ── 20 · p170 «la sala y el balcón, pero nunca el papel del dueño» ────────────────────────────
  // Barrido a mano: sala (los dos y el sofá) → balcón con el puente al fondo → el marco vacío de la pared izquierda.
  // Mateo y Lucía están a la izquierda de la sala, fuera del camino de la cámara; Mateo, junto al marco, lo mira.
  {
    plato: 'departamento', de: 'p178', transicion: 'corte',
    camara: [
      { pos: [-1.35, 1.4, 3.9], mira: [-1.35, 0.85, -1.2], focal: 30, empuje: 0.04 },
      { t: 'p181', pos: [0.2, 1.5, -1.2], mira: [4.5, 1.45, -1.6], focal: 28, mov: 'suave', dur: 0.7, empuje: 0.03 },
      { t: 'p183+0.1', pos: [2.0, 1.4, -0.6], mira: [-2.8, 1.0, -0.45], focal: 28, mov: 'rafaga', dur: 0.8, empuje: 0.03 },
    ],
    actores: {
      mateo: { en: [-1.85, 0, 0.25], mira: 'der', pose: 'abajo', expresion: 'contento', objeto: 'llave', mano: 'der',
        acciones: [
          { t: 'p184', pose: 'pensar', expresion: 'pensativo', objeto: null },
          { t: 'p185', expresion: 'sospecha', bote: true },
        ] },
      lucia: { en: [-1.0, 0, 0.9], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p183', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'mateo', t: 'p185' },
    ],
  },
];
