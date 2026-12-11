// acto3 — la escalada: banco (10, 11), fachadas al atardecer (12) y la oficina que se oscurece (13). Planos 10 a 13, de p82 a p122.
import { T, rampa, suave, porCamino, lleva } from '../ayudas.js';

// un billete de atrezo que salta de ventanilla en ventanilla (plano 11); se crea una vez y en reposo está oculto
function billeteSalto(plato, piezas) {
  if (!piezas.billete_salto) {
    plato.pon(['billete', { ancho: 0.55, valor: '100', id: 'billete_salto' }]);
    plato.reposo(piezas.billete_salto, { visible: false });
  }
  return piezas.billete_salto;
}

export default [
  // ───────────── 10 · banco · «the money landed in Latvia and Cyprus» ─────────────
  {
    plato: 'banco', de: 'p82',
    camara: [
      { pos: [-3.0, 1.85, 2.3], mira: [-3.5, 1.85, -2.6], focal: 35, empuje: 0.05 },
      { t: 'p87', pos: [0.5, 1.85, 2.3], mira: [0, 1.85, -2.6], focal: 35, dur: 0.45, empuje: 0.05 },
    ],
    actores: {
      schemer: {
        en: 'detras_ventI', mira: 'der', pose: 'frotar', expresion: 'codicia',
        acciones: [
          { t: 'p85', expresion: 'pillo', bote: true },
          { t: 'p87', anda: [0, 0, -3.1], dur: 0.5, pose: 'frotar', expresion: 'codicia' },
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [-3.5, 1.5, -2.2], t: 'p83', n: 8, semilla: 2 },
      { tipo: 'monedas', en: [-3.2, 1.1, -2.1], t: 'p85', n: 14 },
      { tipo: 'billetes', en: [0, 1.5, -2.2], t: 'p87+0.1', n: 8, semilla: 5 },
      { tipo: 'monedas', en: [0.2, 1.1, -2.1], t: 'p88', n: 14, semilla: 3 },
    ],
  },

  // ───────────── 11 · banco · «then hopped on to Hong Kong and beyond. More than a hundred million dollars» ─────────────
  {
    plato: 'banco', de: 'p89',
    camara: [
      { pos: [0.6, 1.85, 2.3], mira: [0.3, 1.85, -2.6], focal: 35, empuje: 0.03 },
      { t: 'p90+0.1', pos: [3.0, 1.85, 2.3], mira: [3.5, 1.85, -2.6], focal: 35, dur: 0.8, mov: 'suave' },
      { t: 'p95', pos: [2.4, 1.6, 0.9], mira: [3.5, 1.6, -3.2], focal: 35, dur: 0.7, mov: 'suave', empuje: 0.02 },
      { t: 'p97+0.1', pos: [4.0, 1.5, 3.9], mira: [5, 2.7, 0.6], focal: 26, dur: 0.8, mov: 'suave' },
      { t: 'p100', pos: [4.6, 1.2, 3.9], mira: [5, 3.2, 0.6], focal: 28, dur: 0.5, empuje: 0.03 },
    ],
    actores: {
      schemer: {
        en: 'cima', mira: 'izq', pose: 'arriba', expresion: 'orgulloso', escala: 1,
        acciones: [{ t: 'p100+0.1', salta: 0.3, dur: 0.5 }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [5, 2.0, 0.6], t: 'p97', dur: 3, n: 8 },
      { tipo: 'billetes', en: [5, 3.6, 0.6], t: 'p100', n: 14, semilla: 7 },
      { tipo: 'monedas', actor: 'schemer', ancla: 'manoDer', t: 'p101', n: 10 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      const b = billeteSalto(plato, piezas);
      const r1 = rampa(t, 'p90', 'p93');      // Cyprus → Hong Kong
      const r2 = rampa(t, 'p95', 'p97');      // dentro de la ventanilla, a las cajas
      const r3 = rampa(t, 'p97+0.1', 'p100'); // sube a la montaña
      let punto, giro;
      if (r1 < 1) {
        const k = r1 * r1 * (3 - 2 * r1);
        punto = [0.3 + 3.2 * k, 1.5 + Math.sin(k * Math.PI) * 1.1, -2.0];
        giro = [0, 0, -k * 360 + 8];
      } else if (r2 < 1) {
        const k = r2;
        punto = [3.5 + 0.2 * k, 1.5 - 0.1 * k, -2.0 - 1.1 * k];
        giro = [0, 0, 0];
      } else {
        const k = r3 * r3 * (3 - 2 * r3);
        punto = porCamino([[3.7, 1.4, -3.1], [4.5, 3.2, -1.0], [5, 3.6, 0.5]], k);
        giro = [0, 0, k * 540];
      }
      lleva(b, punto, { camara, gira: giro, acerca: 0.05 });
      if (t >= T('p100')) b.visible = false;
    },
  },

  // ───────────── 12 · fachadas · «paid to a supplier that wasn't one» ─────────────
  {
    plato: 'fachadas', de: 'p103', luz: 'atardecer',
    camara: [
      { pos: [5.5, 0.5, 0.2], mira: [5, 1.5, -2.2], focal: 32, empuje: 0.03 },
      { t: 'p105', pos: [5.3, 0.7, 0.6], mira: [5, 1.4, -3.0], focal: 30, dur: 0.5 },
    ],
    actores: {
      schemer: {
        en: [5, 0, -2.4], mira: 'der', pose: 'abajo', expresion: 'neutro', visible: false,
        acciones: [
          { t: 'p107', visible: true, bote: true },
          { t: 'p108', pose: 'encoger', expresion: 'neutro' },
        ],
      },
    },
    efectos: [
      { tipo: 'polvo', en: [5, 0.05, -2.0], t: 'p105', n: 7 },
      { tipo: 'interrogacion', sobre: 'schemer', t: 'p108+0.2' },
    ],
    alFotograma(_, { t, piezas }) {
      const a = suave(t, 'p103', 'p105+0.3') * 1.75;
      const pu = piezas.caseta.userData.partes.puerta;
      pu.userData.partes.hoja_izq.rotation.y = -a;
      pu.userData.partes.hoja_der.rotation.y = a;
    },
  },

  // ───────────── 13 · oficina · «Wait, how do two tech giants pay that much to the wrong account?» ─────────────
  {
    plato: 'oficina', de: 'p110', multitudes: [],
    luz: { de: 'interior_calido', a: 'noche', desde: 'p116', hasta: 'p122f' },
    camara: [
      { a: ['accountant', 'clerk'], plano: 'americano', altura: -3, empuje: 0.03 },
      { t: 'p114', a: 'accountant', plano: 'medio', lado: 8, empuje: 0.04 },
      { t: 'p118', a: 'clerk', plano: 'medio', lado: -8, empuje: 0.04 },
      { t: 'p121', a: ['accountant', 'clerk'], plano: 'americano', altura: -3, dur: 0.5, mov: 'suave' },
    ],
    actores: {
      accountant: {
        en: [-0.95, 0, -0.5], mira: 'der', pose: 'pensar', expresion: 'sospecha',
        acciones: [
          { t: 'p110', expresion: 'sorpresa' },
          { t: 'p112', expresion: 'sospecha', mira: 'der' },
          { t: 'p121', expresion: 'sospecha' },
        ],
      },
      clerk: {
        en: [0.95, 0, -0.5], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p114', pose: 'encoger', expresion: 'nervioso' },
          { t: 'p118', pose: 'pensar', expresion: 'pensativo' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'accountant', t: 'p110', escala: 1.2 },
      { tipo: 'interrogacion', sobre: 'clerk', t: 'p112', escala: 1.2 },
      { tipo: 'interrogacion', sobre: 'accountant', t: 'p120' },
    ],
  },
];
