// acto2 · la burla y la espera · licorería de Sunderland (Massachusetts) · planos 5-9 (p37 → p79)
import { rampa, suave, pulso, T } from '../ayudas.js';
import { lleva, porCamino } from '../ayudas.js';

const MOSTRADOR = [-0.9, 0, 0.6];

// los diez boletos: salen uno a uno, un pulso cada uno (de p62 a p70f)
const T0_TIRA = 'p62+0.1';
const PASO_TIRA = 0.2;

export default [
  // ---------------------------------------------------------------- 5 · entra el Tendero (p37 → p48)
  {
    plato: 'licoreria', de: 'p36', transicion: 'barrido',
    camara: [
      { pos: [1.2, 1.2, 3.9], mira: [-2.9, 1.2, 1.2], focal: 28, empuje: 0.03 },
      { t: 'p39', pos: [-0.3, 1.2, 5.0], mira: [-0.45, 0.95, 0], focal: 35, mov: 'suave', dur: 1.3, empuje: 0.05 },
    ],
    actores: {
      tendero: { en: 'puerta', mira: 'der', pose: 'abajo', expresion: 'serio', objeto: 'maletin', mano: 'der', habla: ['p42', 'p46f'],
        acciones: [
          { t: 'p36', anda: MOSTRADOR, dur: 1.75 },
          { t: 'p42', pose: 'ofrecer', mira: 'der' },
          { t: 'p45', expresion: 'codicia' },
        ] },
      dueno: { en: 'dueno', mira: 'izq', pose: 'cruzados', expresion: 'neutro',
        acciones: [
          { t: 'p39', miraA: 'tendero' },
          { t: 'p42', expresion: 'sospecha' },
          { t: 'p45', expresion: 'sorpresa', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [-3.2, 0, 1.8], t: 'p36+0.2', escala: 0.7 },
      { tipo: 'exclamacion', sobre: 'dueno', t: 'p45' },
    ],
    alFotograma(tl, { t, piezas }) {
      const hoja = piezas.puerta && piezas.puerta.userData.partes.hoja;
      if (hoja) hoja.rotation.y = -1.25 * (1 - suave(t, 'p37', 'p39'));
      const campana = piezas.campanilla && piezas.campanilla.userData.partes.campana;
      if (campana) campana.rotation.z = Math.sin((t - T('p36')) * 22) * 0.45 * Math.exp(-(t - T('p36')) * 2.2);
    },
  },

  // ---------------------------------------------------------------- 6 · el Dueño se ríe (p48 → p55)
  {
    plato: 'licoreria', de: 'p48',
    camara: [
      { a: 'dueno', plano: 'medio', apunta: 0.8, lado: 0, focal: 40, empuje: 0.05 },
      { t: 'p51', a: 'dueno', alto: 1.7, apunta: 0.86, lado: 8, focal: 45, desplaza: [0, 0.12], mov: 'rafaga', dur: 0.35, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p51', fuerza: 1.8 }, { t: 'p52', fuerza: 1.0 }, { t: 'p54', fuerza: 0.8 }],
    actores: {
      dueno: { en: 'dueno', mira: 'izq', pose: 'cruzados', expresion: 'sorpresa', habla: ['p52', 'p54f'],
        acciones: [
          { t: 'p50', expresion: 'sospecha' },
          { t: 'p51', expresion: 'risa', pose: 'jarras', inclinacion: -10, bote: true },
          { t: 'p52', inclinacion: 8 },
          { t: 'p54', inclinacion: -6, bote: true },
        ] },
    },
    efectos: [
      { tipo: 'estrellas', junto: 'dueno', t: 'p51', dur: 1.2, escala: 0.6, dir: -1 },
    ],
  },

  // ---------------------------------------------------------------- 7 · «regalarle el dinero al gobierno» (p55 → p62)
  {
    plato: 'licoreria', de: 'p55',
    camara: [
      { pos: [0.5, 1.5, 3.3], mira: [-0.3, 1.5, -0.7], focal: 38, empuje: 0.03 },
      { t: 'p59', pos: [0.4, 1.4, 3.15], mira: [-0.3, 1.8, -0.9], focal: 36, mov: 'suave', dur: 1.0, empuje: 0.03 },
    ],
    sacudidas: [{ t: 'p57', fuerza: 0.8 }],
    actores: {
      dueno: { en: 'dueno', mira: 'der', pose: 'cruzados', expresion: 'risa', habla: ['p55', 'p61f'],
        acciones: [
          { t: 'p56', pose: 'senalar', cara: [0.5, 0.6], bote: true },
          { t: 'p59', inclinacion: -8, bote: true },
        ] },
      tendero: { en: [-0.55, 0, 1.0], mira: 'der', pose: 'abajo', expresion: 'serio', escala: 0.8, cara: [0.4, 0],
        acciones: [
          { t: 'p58', pose: 'encoger', expresion: 'nervioso' },
          { t: 'p60', inclinacion: 6, expresion: 'pillo' },
        ] },
    },
    efectos: [
      { tipo: 'billetes', en: 'caja', t: 'p57', dur: 1.6, n: 6, escala: 0.7, desplaza: [0, 0.3, 0.1] },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      // billetes que vuelan de la caja registradora al cartel «LOTERÍA ESTATAL»
      const N = 7;
      for (let i = 0; i < N; i++) {
        const id = 'vuelo_billete' + i;
        let b = plato.piezas[id];
        if (!b) { b = plato.pon(['billete', { ancho: 0.34, color: i % 2 ? '#7ccf7a' : '#9bdc8e', valor: '100', id }]); plato.reposo(b, { visible: false }); }
        const ini = T('p56+0.2') + i * 0.16, k = (t - ini) / 0.75;
        if (k < 0 || k > 1) { b.visible = false; continue; }
        const p = porCamino([[0.9, 1.25, -0.1], [0.75 - i * 0.07, 1.9 + (i % 3) * 0.15, -0.9], [0.15 - i * 0.1, 2.5, -2.7]], k);
        lleva(b, p, { camara, acerca: 0.04, gira: [0, 0, Math.sin(k * 9 + i) * 40], escala: 1 - 0.5 * k });
      }
      // el cartel se ilumina a la vez que lo nombran
      const c = piezas.cartel_loteria;
      if (c) c.scale.setScalar(1 + 0.05 * pulso(t, 'p60', 'p62'));
    },
  },

  // ---------------------------------------------------------------- 8 · la máquina imprime diez hojas (p62 → p71)
  {
    plato: 'licoreria', de: 'p62',
    camara: [
      { pos: [1.1, 0.7, 2.8], mira: [1.9, 0.65, -0.1], focal: 40, empuje: 0.04 },
      { t: 'p66', pos: [1.4, 0.7, 2.4], mira: [1.9, 0.65, -0.1], focal: 40, mov: 'rafaga', dur: 0.3, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p66', fuerza: 0.9 }],
    actores: {},
    efectos: [
      { tipo: 'boletos', en: [1.9, 0.8, 0.1], t: 'p66', n: 6, escala: 0.6 },
    ],
    alFotograma(tl, { t, piezas }) {
      const tira = piezas.tira && piezas.tira.userData.partes;
      const term = piezas.terminal;
      if (!tira) return;
      const t0 = T(T0_TIRA);
      let sacude = 0;
      for (let i = 1; i <= 10; i++) {
        const b = tira['b' + i];
        const ti = t0 + (i - 1) * PASO_TIRA, s = (t - ti) / 0.16;
        if (!b) continue;
        if (s < 0) { b.visible = false; continue; }
        b.visible = true;
        // sale doblado desde la boca y se estira con un pequeño rebote
        const k = Math.min(1, s);
        b.scale.y = k < 1 ? k * 1.12 : 1 + 0.12 * Math.max(0, 1 - (s - 1) * 4);
        if (s < 1.4) sacude = 1 - s / 1.4;
      }
      if (tira.rizo) tira.rizo.visible = t >= t0 + 9 * PASO_TIRA;
      if (term) term.position.x += Math.sin(t * 90) * 0.006 * sacude;
    },
  },

  // ---------------------------------------------------------------- 9 · el Tendero espera de pie (p71 → p80)
  {
    plato: 'licoreria', de: 'p71', transicion: { tipo: 'barrido', sentido: 'izq' },
    luz: { de: 'interior_calido', a: { base: 'noche',
      sol: { az: 20, el: 55, color: [0.25, 0.3, 0.8], fuerza: 0.25 },
      ambiente: { cielo: [0.05, 0.06, 0.2], suelo: [0.04, 0.04, 0.12] },
      tarjeta: { dir: 0.35, amb: 1.0 }, puntuales: 3,
      niebla: { color: '#050a2a' },
      grado: { exposicion: 0.8, saturacion: 1.3, contraste: 1.2, vineta: 0.5, resplandor: 1.2 } },
      desde: 'p72', hasta: 'p75f' },
    camara: [
      { pos: [2.2, 1.45, 3.2], mira: [2.35, 1.45, 0.1], focal: 30, empuje: 0.04 },
      { t: 'p77', a: 'tendero', alto: 2.3, apunta: 0.68, lado: -8, focal: 40, mov: 'rafaga', dur: 0.4, empuje: 0.06 },
    ],
    actores: {
      tendero: { en: 'tendero_terminal', mira: 'izq', pose: 'cruzados', expresion: 'aburrido',
        acciones: [
          { t: 'p73', expresion: 'nervioso' },
          { t: 'p75', expresion: 'aburrido', inclinacion: 3 },
          { t: 'p77', expresion: 'dormido', inclinacion: 7, bote: true },
          { t: 'p79', inclinacion: 11 },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'tendero', t: 'p73', hasta: 'p75' },
      { tipo: 'zetas', sobre: 'tendero', t: 'p78', hasta: 'p80' },
    ],
    alFotograma(tl, { t, piezas }) {
      // la tira se amontona en el suelo con las horas
      const tira = piezas.tira && piezas.tira.userData.partes;
      if (tira && tira.rizo) {
        const k = rampa(t, 'p71', 'p79');
        tira.rizo.scale.set(1 + 0.6 * k, 1 + 8 * k, 1 + 1.2 * k);
      }
    },
  },
];
