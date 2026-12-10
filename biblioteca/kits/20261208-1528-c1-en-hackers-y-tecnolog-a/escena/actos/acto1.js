// acto1 · planos 1–5 (palabras 0–43, 0–12,5 s): gancho del silbato, la compañía y los ingenieros dormidos, llega el hacker.
import { Pieza } from '../motor/src/motor.js';
import '../piezas/cereal.js';
import { rampa, entre, T, lleva, anclaDe, esconde } from '../ayudas.js';

// ---- el letrero «FREE» de la cabina A (apagado y encendido; los crea el plano 1 la primera vez) ----
const letrero = (on) => () => {
  const p = new Pieza('free_' + (on ? 'on' : 'off'));
  p.caja({ tam: [0.96, 0.46, 0.07], centro: true, color: on ? '#0e8a3c' : '#2a2d3e', emite: on ? '#37ff7a' : undefined, fuerza: on ? 2.4 : 0 });
  p.cartel({ texto: 'FREE', tam: [0.86, 0.36], en: [0, 0, 0.045], fondo: on ? '#22e870' : '#3a3f56', colorTexto: on ? '#ffffff' : '#6c7090', borde: on ? '#0b5c28' : '#1e2030' });
  if (on) p.luz({ en: [0, 0, 0.7], color: '#7dffa8', fuerza: 2.2, alcance: 6 });
  return p.fin();
};
const FREE = [-1.35, 2.2, 0.55];     // junto a la cabina A, a la derecha del hacker
const asegura = (plato, id, que) => {
  if (plato.piezas[id]) return plato.piezas[id];
  const g = plato.pon([que, { en: FREE, id }]);
  plato.reposo(g, { visible: false });
  return g;
};
// silbato del hacker (un solo grupo para los planos 1 y 5)
const silbato = (plato) => {
  if (plato.piezas.silbato_a1) return plato.piezas.silbato_a1;
  const g = plato.pon(['silbato', { en: [0, -5, 0], id: 'silbato_a1' }]);
  plato.reposo(g, { visible: false });
  return g;
};

export default [
  // ───────────── 1 · He blew a cereal-box whistle into a phone, and got free long-distance calls ─────────────
  {
    plato: 'calle', de: 0,
    camara: [
      { a: 'hacker', alto: 2.5, lado: 6, altura: 2, focal: 40, desplaza: [-0.07, -0.02], empuje: 0.07 },
      { t: 'p8', a: 'hacker', plano: 'americano', lado: -8, altura: 3, focal: 35, desplaza: [-0.12, -0.04], dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      hacker: {
        en: 'hacker', mira: 'der', pose: 'llamar', expresion: 'contento',
        habla: false,
        acciones: [
          { t: 'p4', bote: true },
          { t: 'p8', expresion: 'guino', bote: true },
          { t: 'p10', expresion: 'contento', salta: 0.12, dur: 0.3 },
        ],
      },
    },
    efectos: [
      { tipo: 'notas', actor: 'hacker', ancla: 'boca', t: 0, dur: 2.4, n: 5, dir: 1 },
      { tipo: 'onda', actor: 'hacker', ancla: 'boca', t: 'p4', dur: 0.8, color: '#ffe45e', escala: 0.3 },
      { tipo: 'brillos', en: [-2.4, 1.3, -0.15], t: 'p8', dur: 1.6, n: 8 },
      { tipo: 'brillos', en: FREE, t: 'p10', dur: 1.4, n: 8 },
      { tipo: 'onda', en: [-2.4, 1.2, 0.1], t: 'p10', dur: 0.9, color: '#7dffa8', escala: 0.9 },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      const s = silbato(plato);
      const SC = 1.5;
      lleva(s, anclaDe('hacker', 'boca'), { camara, acerca: 0.08, gira: [0, 0, -8], escala: SC });
      s.position.x += 0.45 * 0.28 * SC; s.position.y -= 0.29 * 0.28 * SC + 0.02;
      if (!plato.piezas.cereal_a1) { const c = plato.pon(['cereal-caja', { en: [0, -5, 0], id: 'cereal_a1' }]); plato.reposo(c, { visible: false }); }
      lleva(plato.piezas.cereal_a1, anclaDe('hacker', 'manoIzq'), { camara, acerca: 0.1, gira: [0, 0, 10], escala: 1.6 });
      plato.piezas.cereal_a1.position.y += 0.1;
      const off = asegura(plato, 'free_off', letrero(false));
      const on = asegura(plato, 'free_on', letrero(true));
      const k = rampa(t, 'p8', 'p10');
      const parp = k > 0 && k < 1 && Math.sin(k * 40) > 0;
      const prendido = t >= T('p10') || parp;
      off.visible = !prendido; on.visible = prendido;
      for (const g of [off, on]) { g.position.set(...FREE); g.rotation.y = Math.atan2(camara.position.x - FREE[0], camara.position.z - FREE[2]); }
    },
  },

  // ───────────── 2 · You see, in nineteen sixty-nine ─────────────
  {
    plato: 'centralita', de: 'p13', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [-4.4, 3.6, 5.2], mira: [-5.0, 3.3, -6], focal: 28, empuje: 0 },
      { t: 'p13', pos: [2.4, 3.6, 5.2], mira: [2.0, 2.4, -6], focal: 28, dur: 1.7, mov: 'lineal' },
    ],
    actores: {
      colega: {
        en: [2.9, 0, -4.7], mira: 'izq', pose: 'abajo', expresion: 'aburrido',
        acciones: [{ t: 'p13', anda: [1.7, 0, -4.7], dur: 1.5 }, { t: 'p16', expresion: 'sorpresa', bote: true }],
      },
    },
    efectos: [{ tipo: 'brillos', en: [-5.3, 4.4, -5.9], t: 'p16', dur: 1.2, n: 6 }],
    alFotograma(tl, { t, piezas }) {
      // el mapa todavía apagado: sus líneas se encienden en el plano siguiente
      const pt = piezas.mapa.userData.partes;
      for (let i = 0; i < 16; i++) if (pt['l' + i]) pt['l' + i].visible = false;
      esconde(piezas.cable); esconde(piezas.cartel2600); esconde(piezas.cablesDos);   // el cable y el «2600» son la revelación del plano 14-15
    },
  },

  // ───────────── 3 · one company runs nearly every long-distance call in America ─────────────
  {
    plato: 'centralita', de: 'p18',
    camara: [
      { pos: [-0.9, 3.4, 3.2], mira: [-0.9, 2.4, -6], focal: 40, empuje: 0 },
      { t: 'p18', pos: [0.9, 3.4, 3.2], mira: [0.9, 2.4, -6], focal: 40, dur: 5.2, mov: 'suave', empuje: 0 },
      { t: 'p24', pos: [-3.0, 2.3, -1.6], mira: [-4.6, 1.5, -5.65], focal: 35, dur: 0.3, empuje: 0.03 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-1.2, 2.6, -5.8], t: 'p20', dur: 1.2, n: 8 },
      { tipo: 'brillos', en: [1.6, 2.2, -5.8], t: 'p22', dur: 1.2, n: 8 },
      { tipo: 'brillos', en: [-3.55 - 1.3, 1.9, -5.2], t: 'p24', dur: 1.3, n: 8 },
    ],
    alFotograma(tl, { t, piezas }) {
      // las líneas se encienden de una en una a lo largo de la frase
      const pt = piezas.mapa.userData.partes;
      esconde(piezas.cable); esconde(piezas.cartel2600); esconde(piezas.cablesDos);
      const k = rampa(t, 'p18', 'p26') * 16.5;
      for (let i = 0; i < 16; i++) if (pt['l' + i]) pt['l' + i].visible = k > i + 0.2;
    },
  },

  // ───────────── 4 · Its engineers sleep like babies ─────────────
  {
    plato: 'oficina', de: 'p27', transicion: 'corte',
    camara: [
      { a: 'ingeniero', plano: 'medio', lado: 12, altura: -4, focal: 35, empuje: 0.07 },
      { t: 'p30', a: 'colega', plano: 'medio', lado: -12, altura: -4, focal: 35, mov: 'corte', empuje: 0.07 },
    ],
    actores: {
      ingeniero: {
        en: [0.5, 0, -0.95], mira: 'izq', pose: 'cruzados', expresion: 'dormido', agachado: true, inclinacion: 8,
        acciones: [{ t: 'p29', bote: true }, { t: 'p31', inclinacion: -6 }],
      },
      colega: {
        en: [-1.75, 0, -1.55], mira: 'der', pose: 'abajo', expresion: 'dormido', objeto: 'telefono', mano: 'izq', agachado: true, inclinacion: -6,
        acciones: [{ t: 'p30', inclinacion: 6, bote: true }],
      },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'ingeniero', t: 'p27', dur: 2.4, dir: -1 },
      { tipo: 'zetas', sobre: 'colega', t: 'p28', dur: 2.4, dir: 1 },
    ],
  },

  // ───────────── 5 · Then a hacker walks into a phone booth with a plastic whistle ─────────────
  {
    plato: 'calle', de: 'p32', transicion: 'corte',
    camara: [
      { pos: [-3.3, 1.5, 6.4], mira: [-3.3, 1.0, 1.2], focal: 32, empuje: 0.02 },
    ],
    actores: {
      hacker: {
        en: [-4.5, 0, 2.7], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p32', anda: [-2.2, 0, 1.2], dur: 2.4 },
          { t: 'p40', expresion: 'pillo', bote: true },
        ],
      },
    },
    efectos: [{ tipo: 'brillos', actor: 'hacker', ancla: 'pecho', t: 'p42', dur: 1.2, n: 6 }],
    alFotograma(tl, { t, plato, camara }) {
      const s = silbato(plato);
      lleva(s, anclaDe('hacker', 'pecho'), { camara, acerca: 0.1, gira: [0, 0, -12], escala: 1.4 });
      s.position.y -= 0.05;
    },
  },
];
