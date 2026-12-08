// acto5 (planos 22-25, p171 → final): el cierre. Los centavos eran la huella de un espía; el FBI queda mal; el astrónomo
// tenía razón; el espía cae por no pagar setenta y cinco centavos (la moneda gigante lo aplasta).
import { rampa, T, lleva, anclaDe } from '../ayudas.js';

// ---- plano 25: la moneda que cae ----
const R_MON = 0.6;                         // radio de la moneda gigante
const CAIDA = { x: 0.2, z: -0.95 };        // cae justo delante del intruso (marca `intruso` [0.2,0,-1.2])
function moneda(plato) {
  if (plato.piezas.moneda_caida) return plato.piezas.moneda_caida;
  const m = plato.pon(['moneda_gigante', { radio: R_MON, simbolo: '¢', id: 'moneda_caida' }]);
  plato.reposo(m, { visible: false });
  return m;
}
// centro de la moneda (cx, cy) y giro rz alrededor de su centro (el origen de la pieza es la base)
function ponMoneda(m, cx, cy, cz, rz) {
  m.visible = true;
  m.rotation.set(0, 0, rz);
  m.position.set(cx + R_MON * Math.sin(rz), cy - R_MON * Math.cos(rz), cz);
}

export default [
  // ---------------- 22 · lab, amanecer: «Esos centavos eran la huella de un espía, no un error de cuentas» ----------------
  { plato: 'lab', de: 'p167', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { pos: [3.0, 1.2, 2.8], mira: [3.2, 1.25, -0.5], focal: 30, empuje: 0.05 },
      { t: 'p172', pos: [3.0, 1.45, 2.4], mira: [3.4, 1.8, -1.5], focal: 30, dur: 0.35, empuje: 0.04 },
      { t: 'p173+0.1', pos: [3.0, 1.2, 2.8], mira: [3.2, 1.25, -0.5], focal: 30, dur: 0.6, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      astronomo: { en: [2.7, 0, -0.3], mira: 'der', pose: 'sostener', expresion: 'orgulloso', objeto: 'lupa', mano: 'der',
        habla: ['p167', 'p176f'],
        acciones: [
          { t: 'p172', expresion: 'sorpresa', pose: 'senalar', salta: 0.15 },
          { t: 'p173', expresion: 'serio', pose: 'sostener' },
          { t: 'p174', expresion: 'sospecha' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'astronomo', t: 'p170', dur: 1.2, desplaza: [-0.35, -0.4, 0] },
      { tipo: 'exclamacion', sobre: 'astronomo', t: 'p172' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      // la moneda de la mesa pasa a la mano izquierda del astrónomo: «los centavos» a la vista
      const m = anclaDe('astronomo', 'manoIzq');
      lleva(piezas.moneda, [m[0] - 0.02, m[1] + 0.25 - 0.15, m[2]], { camara, acerca: 0.1, escala: 0.38 });
    },
  },

  // ---------------- 23 · fbi: «El FBI se burló de ellos, y el astrónomo tenía razón» ----------------
  { plato: 'fbi', de: 'p177', luz: 'interior_calido',
    camara: [
      { a: ['agente', 'astronomo'], alto: 4.4, lado: -8, focal: 35, desplaza: [0, 0.1], empuje: 0.04 },
      { t: 'p178', a: 'agente', plano: 'medio', lado: 4, focal: 38, desplaza: [0, 0.12], dur: 0.35, empuje: 0.05 },
      { t: 'p185', a: 'astronomo', plano: 'medio', lado: -6, focal: 38, desplaza: [0, 0.1], dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      agente: { en: 'agente', mira: 'der', pose: 'jarras', expresion: 'dolor',
        acciones: [
          { t: 'p178', expresion: 'nervioso', pose: 'taparse', tiembla: true, dur: 1.0 },
          { t: 'p180', expresion: 'dolor', bote: true },
        ] },
      astronomo: { en: [1.45, 0, -1.2], mira: 'izq', pose: 'jarras', expresion: 'orgulloso', habla: ['p184', 'p189f'],
        acciones: [
          { t: 'p184', salta: 0.12 },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'agente', t: 'p179', hasta: 'p189' },
      { tipo: 'brillos', sobre: 'astronomo', t: 'p188', dur: 1.2 },
    ],
  },

  // ---------------- 24 · guarida: «El espía que entró en computadoras militares» ----------------
  { plato: 'guarida', de: 'p191', luz: 'interior_frio',
    camara: [
      { a: 'intruso', plano: 'americano', lado: 6, focal: 35, desplaza: [0, 0.08], empuje: 0.05 },
      { t: 'p195', a: 'intruso', alto: 4.2, lado: -4, focal: 30, desplaza: [0.05, 0.1], dur: 0.45, empuje: 0.04 },
    ],
    actores: {
      intruso: { en: 'intruso', mira: 'der', pose: 'cruzados', expresion: 'orgulloso', habla: false },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'intruso', t: 'p192', dur: 1.2 },
    ],
  },

  // ---------------- 25 · guarida: «cayó por no pagar setenta y cinco centavos» ----------------
  { plato: 'guarida', de: 'p197', luz: 'interior_frio',
    camara: [
      { a: [0.75, 1.0, -1.2], alto: 4.8, focal: 35, desplaza: [0, 0.1], empuje: 0.02 },
    ],
    sacudidas: [{ t: 'p201', fuerza: 2.2 }],
    actores: {
      intruso: { en: 'intruso', mira: 'izq', pose: 'abajo', expresion: 'orgulloso',
        acciones: [
          { t: 'p197+0.1', expresion: 'sorpresa', cara: [0, 1] },
          { t: 'p199', expresion: 'miedo', cara: [0, 1] },
          { t: 'p200', expresion: 'grito', pose: 'taparse' },
          { t: 'p201', cae: 'atras', expresion: 'mareado', cara: [0, 0] },
        ] },
    },
    efectos: [
      { tipo: 'estrellas', en: [1.55, 0.5, -0.9], t: 'p201+0.3', dur: 1.6 },
      { tipo: 'polvo', en: [0.2, 0, -0.7], t: 'p201', n: 8 },
      { tipo: 'monedas', en: [1.3, 0.4, -0.6], t: 'p203', n: 8 },
    ],
    alFotograma(_, { t, plato, piezas }) {
      const m = moneda(plato);
      const t0 = T('p205-0.12'), tI = T('p201'), tFin = T('p204f');
      if (t < t0) { m.visible = false; return; }
      if (t < tI) {                                     // cae acelerando desde arriba del cuadro
        const k = rampa(t, t0, tI);
        ponMoneda(m, CAIDA.x, 4.2 - (4.2 - 1.75 - R_MON * 0.0) * k * k, CAIDA.z, -0.12 * (1 - k));
        return;
      }
      // rebota al golpear, baja al suelo, bambolea y rueda hacia la derecha
      const s = t - tI;
      const tBaja = 0.3, tRueda = 0.6;
      if (s < tBaja) {
        const k = s / tBaja;
        const cy = R_MON + (1.75 - R_MON) * (1 - k * k) + 0.25 * Math.sin(k * Math.PI);
        ponMoneda(m, CAIDA.x + 0.05 * k, cy, CAIDA.z, 0.2 * Math.sin(k * 3));
      } else if (s < tRueda) {
        const k = (s - tBaja) / (tRueda - tBaja);
        ponMoneda(m, CAIDA.x + 0.05, R_MON, CAIDA.z, 0.25 * Math.sin(k * 14) * (1 - k));
      } else {
        const q = s - tRueda;
        const d = Math.min(q, 0.9);                      // rueda un poco y se queda de pie junto a él
        const x = CAIDA.x + 0.05 - (0.5 * d * d + d * 0.25);
        ponMoneda(m, x, R_MON, CAIDA.z + 0.1, -(x - CAIDA.x - 0.05) / R_MON + 0.12 * Math.sin(q * 6) * Math.max(0, 1 - q));
      }
    },
  },
];
