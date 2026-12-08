// Acto 5 (planos 22–25, p173–p203): la venta al KGB, la carta para la secretaria que no existe y el remate en el FBI.
import { rampa, suave, T, lleva, porCamino } from '../ayudas.js';

// ---------- plano 23: la carta recorre la oficina desde la ranura hasta la mesa ----------
const SLOT = [2.86, 0.32, 0.4];
const CARTA_RUTA = [SLOT, [2.55, 0.05, 0.5], [1.9, 0.05, 0.2], [1.2, 0.05, -0.5], [0.7, 0.06, -1.05], [0.38, 0.95, -1.45], [0.2, 0.82, -1.8]];

// ---------- plano 25: la moneda que cae del techo sobre la mesa del agente ----------
const MONEDA_X = 0.15, MONEDA_Y = 1.36, MONEDA_Z = -2.2, Y0 = 4.9;

export default [
  // ===== 22 · He's been selling stolen data to the KGB. (p173–p180) =====
  {
    plato: 'guarida', de: 'p173', transicion: 'corte',
    camara: [
      { a: ['espia', 'kgb'], plano: 'americano', lado: 14, focal: 40, apunta: 0.55, desplaza: [0, 0.05], empuje: 0.04 },
      { t: 'p176', a: ['espia', 'kgb'], plano: 'medio', lado: 8, focal: 40, apunta: 0.6, desplaza: [0, 0.08], empuje: 0.05 },
    ],
    actores: {
      espia: { en: [0.35, 0, -0.7], mira: 'der', pose: 'ofrecer', objeto: 'maletin', expresion: 'codicia',
        acciones: [{ t: 'p177', objeto: null, pose: 'frotar', expresion: 'contento', bote: true }, { t: 'p178', expresion: 'codicia' }] },
      kgb: { en: [1.5, 0, -0.7], mira: 'izq', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p176', expresion: 'sospecha' }, { t: 'p177', objeto: 'maletin', pose: 'sostener', expresion: 'codicia', bote: true },
          { t: 'p178', pose: 'celebrar', objeto: 'billete', expresion: 'codicia', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'kgb', ancla: 'manoDer', t: 'p176' },
      { tipo: 'billetes', sobre: 'kgb', t: 'p178', n: 12 },
      { tipo: 'monedas', sobre: 'espia', t: 'p179', n: 12 },
    ],
  },

  // ===== 23 · Later, a real letter arrives… (p181–p185) =====
  {
    plato: 'oficina', de: 'p181', transicion: { tipo: 'barrido', sentido: 'der' },
    camara: [
      { pos: [0.9, 0.85, 2.3], mira: [2.8, 0.4, 0.4], focal: 26, empuje: 0.03 },
      { t: 'p181+0.45', pos: [0.3, 1.9, 1.5], mira: [0.3, 0.6, -1.8], focal: 24, mov: 'rafaga', dur: 0.5, empuje: 0.04 },
    ],
    actores: {
      cliff: { en: [2.7, 0, -0.95], mira: 'izq', pose: 'abajo', expresion: 'neutro', visible: false,
        acciones: [{ t: 'p182+0.3', visible: true }, { t: 'p182+0.3', anda: [1.0, 0, -0.95], dur: 0.8 },
          { t: 'p184', pose: 'senalar', expresion: 'sorpresa' }, { t: 'p185', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.2, 0.95, -1.8], t: 'p184', escala: 1.3 },
      { tipo: 'exclamacion', sobre: 'cliff', t: 'p185' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const t0 = T('p181+0.05');
      if (t < t0) return;
      const k = rampa(t, t0, 'p184');
      const tumba = suave(t, 'p181+0.2', 'p181+0.45');                  // cae de la ranura y se tumba en el suelo
      const p = porCamino(CARTA_RUTA, k);
      p[0] += (1 - rampa(t, t0, 'p181+0.3')) * 0.14;                    // asoma por la ranura
      lleva(piezas.carta, p, { camara, gira: [-90 * tumba, 0, 0], escala: 1.5 + 0.4 * suave(t, 'p183', 'p184') });
    },
  },

  // ===== 24 · …asking the fake secretary for more. (p186–p191) =====
  {
    plato: 'oficina', de: 'p186', transicion: 'corte',
    camara: [
      { pos: [0.8, 1.3, 1.6], mira: [0.62, 1.0, -1.5], focal: 30, empuje: 0.05 },
      { t: 'p189', pos: [0.75, 1.3, 1.3], mira: [0.62, 1.0, -1.5], focal: 30, mov: 'suave', dur: 0.8, empuje: 0.06 },
    ],
    actores: {
      cliff: { en: [0.2, 0, -1.0], mira: 'der', pose: 'sostener', objeto: 'pergamino', expresion: 'pensativo',
        acciones: [{ t: 'p188', expresion: 'contento' }, { t: 'p189', pose: 'senalar', expresion: 'risa', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'cliff', t: 'p189' },
    ],
  },

  // ===== 25 · And the FBI? Turns out seventy-five cents was real money after all. (p192–p203) =====
  {
    plato: 'fbi', de: 'p192', transicion: 'destello',
    luz: { base: 'amanecer', sol: { az: 140, el: 11, fuerza: 1.7, color: [1, 0.6, 0.32] } },
    camara: [
      { a: [0.42, 0.6, -2.5], alto: 3.5, lado: 0, focal: 35, apunta: 0.5, empuje: 0.05 },
      { t: 'p198+0.1', pos: [-0.4, 2.4, 2.4], mira: [1.5, 0.8, -1.2], focal: 24, mov: 'rafaga', dur: 0.4, empuje: 0.08 },
      { t: 'p202+0.15', a: 'agente', plano: 'medio', lado: -10, altura: 16, apunta: 0.55, focal: 35, mov: 'rafaga', dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      agente: { en: [1.0, 0, -2.9], mira: 'izq', pose: 'jarras', expresion: 'neutro',
        acciones: [{ t: 'p197', pose: 'encoger', expresion: 'sorpresa' }, { t: 'p198+0.2', expresion: 'dolor' }, { t: 'p200', pose: 'abajo', expresion: 'codicia' }] },
      cliff: { en: [3.3, 0, -0.85], mira: 'izq', pose: 'saludar', expresion: 'guino', visible: false,
        acciones: [{ t: 'p197+0.5', visible: true }, { t: 'p197+0.5', anda: [2.7, 0, -0.85], dur: 0.5 }] },
    },
    sacudidas: [{ t: 'p197', fuerza: 2.2 }, { t: 'p197+0.3', fuerza: 1.0 }],
    efectos: [
      { tipo: 'monedas', sobre: 'agente', t: 'p197', n: 26, semilla: 3, escala: 2.2 },
      { tipo: 'polvo', en: [MONEDA_X, 0.8, -1.8], t: 'p198', n: 8 },
      { tipo: 'estrellas', sobre: 'agente', t: 'p198', dur: 1.4 },
      { tipo: 'monedas', sobre: 'agente', t: 'p199', n: 22, semilla: 7, escala: 2.2 },
      { tipo: 'monedas', sobre: 'agente', t: 'p200', n: 22, semilla: 11, escala: 2.2 },
      { tipo: 'monedas', sobre: 'agente', t: 'p201+0.2', n: 18, semilla: 5, escala: 2.2 },
      { tipo: 'monedas', sobre: 'agente', t: 'p202+0.1', n: 16, semilla: 9, escala: 2.0 },
    ],
    alFotograma(_, { t, piezas, plato }) {
      // el montón de monedas que crece sobre la mesa (se crea la primera vez y vuelve a su reposo oculto)
      let pila = piezas.pila_monedas;
      if (!pila) { pila = plato.pon(['monedas', { id: 'pila_monedas', tipo: 'monton', n: 70, radio: 0.09, en: [0.85, 0.76, -2.0] }]); plato.reposo(pila, { visible: false }); }
      pila.visible = t >= T('p198');
      pila.scale.setScalar(0.4 + 0.9 * suave(t, 'p198', 'p201'));
      const m = piezas.moneda_fbi;
      if (!m) return;
      const caeDesde = T('p195'), choca = T('p197');
      const fall = rampa(t, caeDesde, choca);
      const dt = Math.max(0, t - choca);
      let y = Y0 - (Y0 - MONEDA_Y) * fall * fall;
      let rx = (1 - fall) * Math.PI * 3, rz = -0.1;
      if (t >= choca) {
        y = MONEDA_Y + 0.7 * Math.exp(-3.2 * dt) * Math.abs(Math.sin(dt * 8));
        rx = 0;
        rz = -0.1 + 0.22 * Math.exp(-2.5 * dt) * Math.sin(dt * 16);
      }
      m.visible = true;
      m.position.set(MONEDA_X, y, MONEDA_Z);
      m.rotation.set(rx, 0, rz, 'YXZ');
    },
  },
];
