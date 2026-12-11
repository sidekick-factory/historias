// acto3 — planos 13-18 (27,70-41,28 s): la celda y el mecanismo de la falsificación.
// Comisaría (planos 13-15, interior_frio) y taller de noche (16-18).
import { lleva, esconde, rampa, suave, pulso, anclaDe } from '../ayudas.js';

export default [
  // ───────── 13 · p100 «Como nadie le cree, propone pintar otro Vermeer falso» ─────────
  {
    plato: 'comisaria', de: 'p100', transicion: 'corte',
    camara: [
      { a: [-0.2, 1.3, -1.7], alto: 4.8, lado: 12, altura: 2, apunta: 0, focal: 36, empuje: 0.05 },
      { t: 'p105', a: [-1.4, 1.3, -1.5], alto: 4.4, lado: 8, altura: 2, apunta: 0, focal: 36, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      pintor: { en: [0.2, 0, -1.3], mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p103', expresion: 'sospecha', mira: 'izq' },
          { t: 'p104', pose: 'ofrecer', expresion: 'pillo', mira: 'der', bote: true },
          { t: 'p107', pose: 'senalar' },
        ] },
      policia1: { en: [-0.95, 0, -1.2], mira: 'der', pose: 'cruzados', expresion: 'serio',
        acciones: [{ t: 'p104', expresion: 'sospecha' }, { t: 'p106', expresion: 'sorpresa' }] },
      policia2: { en: [-2.0, 0, -1.0], mira: 'der', pose: 'cruzados', expresion: 'sospecha',
        acciones: [{ t: 'p107', expresion: 'pensativo', pose: 'pensar' }] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'pintor', t: 'p104' },
      { tipo: 'interrogacion', sobre: 'policia1', t: 'p105+0.2' },
    ],
  },

  // ───────── 14 · p109 «en su celda, vigilado por testigos» ─────────
  {
    plato: 'comisaria', de: 'p109', transicion: 'barrido',
    camara: [
      { pos: [1.95, 1.4, 4.4], mira: [2.0, 1.1, -0.5], focal: 28, empuje: 0.04 },
    ],
    actores: {
      pintor: { en: [2.95, 0, -1.2], mira: 'izq', pose: 'sostener', expresion: 'contento',
        acciones: [{ t: 'p112', pose: 'arriba' }, { t: 'p113', pose: 'sostener' }] },
      guardia: { en: [1.35, 0, 0.7], mira: 'der', pose: 'cruzados', expresion: 'serio',
        acciones: [{ t: 'p112', expresion: 'sospecha' }] },
      reportero: { en: [0.55, 0, 1.0], mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'sospecha',
        acciones: [{ t: 'p112', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [
      { tipo: 'destello', junto: 'reportero', t: 'p113', dur: 0.3, dir: 1 },
    ],
    alFotograma(_, { piezas }) { if (piezas.barrotes) piezas.barrotes.visible = false; },
  },

  // ───────── 15 · p115 «Espera, ¿cómo hace que un cuadro nuevo parezca de siglos?» ─────────
  {
    plato: 'comisaria', de: 'p115', transicion: 'corte',
    camara: [
      { a: [3.8, 1.35, -2.95], alto: 2.8, lado: -22, altura: 2, apunta: 0, focal: 40, empuje: 0.05 },
      { t: 'p122', a: ['guardia', 'reportero'], alto: 2.9, lado: 12, altura: 1, focal: 40, empuje: 0.05, dur: 0.3 },
    ],
    actores: {
      pintor: { en: [4.8, 0, -3.4], mira: 'izq', pose: 'sostener', expresion: 'contento' },
      guardia: { en: [0.8, 0, -1.0], mira: 'der', pose: 'cruzados', expresion: 'serio',
        acciones: [{ t: 'p116', pose: 'pensar', expresion: 'pensativo' }] },
      reportero: { en: [-0.25, 0, -0.55], mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'sospecha',
        acciones: [{ t: 'p121', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [
      { tipo: 'interrogacion', en: [3.55, 1.85, -2.6], t: 'p115', dur: 1.5, escala: 1.3 },
      { tipo: 'interrogacion', sobre: 'guardia', t: 'p123' },
    ],
  },

  // ───────── 16 · p125 «Usaba lienzos viejos y pintura con resina sintética» ─────────
  {
    plato: 'taller', de: 'p125', luz: 'noche', transicion: 'fundido',
    camara: [
      { a: [-1.0, 1.0, -5.6], alto: 4.2, lado: 12, altura: 2, apunta: 0.4, focal: 35, empuje: 0.05 },
      { t: 'p129', pos: [2.0, 1.75, -0.5], mira: [3.4, 1.1, -2.9], focal: 36, mov: 'corte', empuje: 0.05 },
    ],
    actores: {
      pintor: { en: [-0.4, 0, -4.7], mira: 'izq', pose: 'senalar', expresion: 'pillo',
        acciones: [
          { t: 'p129', en: [3.95, 0, -3.3], mira: 'izq', pose: 'sostener', expresion: 'pillo' },
          { t: 'p131', expresion: 'contento' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [3.55, 1.3, -2.6], t: 'p131', dur: 1.2, escala: 0.6 },
      { tipo: 'salpicadura', en: [3.55, 1.25, -2.6], t: 'p131+0.1', escala: 0.5 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      // el frasco pasa a la mano del pintor, se inclina sobre el cubo y vuelve a la mesa
      const coge = suave(t, 'p129+0.1', 'p129+0.5');
      const verter = suave(t, 'p130+0.2', 'p131');
      const deja = suave(t, 'p132+0.2', 'p132f+0.3');
      if (!piezas.frasco || coge <= 0 || deja >= 1) return;
      const mano = anclaDe('pintor', 'manoDer');
      const sobreCubo = [3.5, 1.3, -2.6];
      const alto = [mano[0] + (sobreCubo[0] - mano[0]) * verter, mano[1] + (sobreCubo[1] - mano[1]) * verter, mano[2] + (sobreCubo[2] - mano[2]) * verter];
      const k = coge * (1 - deja);
      const reposo = [3.25, 0.95, -2.4];
      lleva(piezas.frasco, [reposo[0] + (alto[0] - reposo[0]) * k, reposo[1] + (alto[1] - reposo[1]) * k, reposo[2] + (alto[2] - reposo[2]) * k], { gira: [0, 0, verter * 100 * k] });
    },
  },

  // ───────── 17 · p133 «Luego horneaba el cuadro a cien grados» ─────────
  {
    plato: 'taller', de: 'p133', luz: 'noche', transicion: 'corte',
    camara: [
      { pos: [0.3, 2.3, -1.2], mira: [2.4, 0.9, -4.3], focal: 32, empuje: 0.05 },
    ],
    actores: {
      pintor: { en: [1.5, 0, -3.5], mira: 'der', pose: 'empujar', expresion: 'serio',
        acciones: [{ t: 'p137', expresion: 'contento' }, { t: 'p139', expresion: 'nervioso' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [2.6, 0.8, -4.0], t: 'p137', dur: 1.2, escala: 0.8 },
      { tipo: 'humo', en: [2.6, 1.6, -4.4], t: 'p138', dur: 1.2 },
      { tipo: 'sudor', sobre: 'pintor', t: 'p139' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      // el pintor lleva el cuadro hasta la boca del horno y cierra la puerta de un portazo
      const entra = suave(t, 'p134+0.1', 'p136+0.2');
      const p = piezas.cuadro_grietas;
      if (p) {
        const mano = anclaDe('pintor', 'manoDer');
        const boca = [2.6, 0.78, -4.0];
        const e = [mano[0] + (boca[0] - mano[0]) * entra, mano[1] + 0.1 + (boca[1] - mano[1] - 0.1) * entra, mano[2] + (boca[2] - mano[2]) * entra];
        lleva(p, e, { camara, gira: [0, 0, 0], escala: 0.9 - 0.2 * entra });
        if (rampa(t, 'p136+0.2', 'p136+0.3') >= 1) esconde(p);
      }
      const cierra = suave(t, 'p136+0.3', 'p137+0.1');
      const pu = piezas.horno && piezas.horno.userData.partes.puerta;
      if (pu) pu.rotation.set(0, 1.75 * (1 - cierra), 0);   // set entero: el reposo a 100° deja el Euler en x=z=pi
    },
  },

  // ───────── 18 · p140 «como pan, y lo enrollaba para agrietarlo» ─────────
  {
    plato: 'taller', de: 'p140', luz: 'noche', transicion: 'corte',
    camara: [
      { pos: [1.5, 1.55, -0.4], mira: [2.2, 1.15, -3.0], focal: 34, empuje: 0.04 },
      { t: 'p144', pos: [1.7, 1.45, -0.8], mira: [2.4, 1.1, -2.9], focal: 38, empuje: 0.04, dur: 0.3 },
    ],
    actores: {
      pintor: { en: [1.75, 0, -3.5], mira: 'der', pose: 'frotar', expresion: 'contento',
        acciones: [{ t: 'p144', expresion: 'risa', pose: 'empujar' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [2.8, 1.0, -2.4], t: 'p145', escala: 0.6 },
      { tipo: 'brillos', en: [2.3, 1.05, -2.6], t: 'p141', dur: 0.8, escala: 0.5 },
    ],
    alFotograma(_, { t, piezas }) {
      const r = piezas.rodillo;
      if (r) {
        const k = rampa(t, 'p144', 'p146f');
        const v = Math.sin(k * Math.PI * 3);
        r.position.set(2.8 + 0.1 * v, 0.95 + 0.03 * Math.sin(k * Math.PI), -2.35 - 0.4 * k * (0.6 + 0.4 * Math.abs(v)));
      }
    },
  },
];
