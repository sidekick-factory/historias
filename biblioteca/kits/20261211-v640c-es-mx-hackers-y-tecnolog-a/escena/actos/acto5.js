// Acto 5 (planos 21–24, p189–p224): el cambio, la disculpa y el remate.
// 21 redacción (BREAKING) · 22 Apple de noche (palanca, UNAVAILABLE) · 23 cocina al amanecer (la disculpa) · 24 la valla.
import { Pieza } from '../motor/src/motor.js';
import '../piezas/valla-oreja.js';
import { T, rampa, pulso, anclaDe, lleva } from '../ayudas.js';

// ── plano 22: la palanca, el panel y la baliza ─────────────────────────────────────────────────
function apple22(ctx) {
  const { t, piezas } = ctx;
  const pal = piezas.palanca.userData.partes;
  pal.palanca.rotation.z = -3 * rampa(t, 'p188', 'p188+0.35');
  const e = piezas.estado.userData.partes;
  if (t >= T('p188+0.1')) { e.ok.visible = false; e.alarma.visible = true; }
  // baliza roja parpadeando desde que se tira de la palanca
  pal.baliza.visible = t >= T('p187f') && Math.floor(t * 5) % 2 === 0;
}

// ── plano 23: la cocina trae miel y hormigas de otra historia, y cosas de otros planos ───────────
let _sobre = null;
function sobreCarta() {
  return (o) => {
    const p = new Pieza('sobre');
    p.caja({ tam: [0.36, 0.24, 0.025], centro: true, en: [0, 0, 0], color: '#fffdf6' });
    p.caja({ tam: [0.36, 0.02, 0.03], centro: true, en: [0, 0.06, 0.004], gira: [0, 0, 0], color: '#e9e2cf' });
    p.caja({ tam: [0.07, 0.07, 0.03], centro: true, en: [0, 0.0, 0.012], color: '#d9262c' });
    return p.fin();
  };
}
function cocina23(ctx) {
  const { t, plato, piezas, camara } = ctx;
  for (const id of ['miel', 'hormigas', 'portatil', 'movil_mom', 'papeles_mesa', 'dia0', 'dia1', 'dia2', 'dia3', 'dia4', 'dia5', 'dia6', 'carta0', 'carta1', 'carta2', 'carta3']) {
    if (piezas[id]) piezas[id].visible = false;
  }
  if (!piezas.sobre_carta) {
    const s = plato.pon([sobreCarta(), { en: [0, 0, 0], id: 'sobre_carta' }]);
    plato.reposo(s, { visible: false });
  }
  if (!piezas.ramo) {
    const r = plato.pon(['jarron', { alto: 0.34, color: '#e2434b', franja: '#ffffff', flores: true, id: 'ramo' }]);
    plato.reposo(r, { visible: false });
  }
  // el sobre en la mano derecha del Clerk y el ramo en la izquierda (siguen su inclinación)
  const mD = anclaDe('clerk', 'manoDer'), mI = anclaDe('clerk', 'manoIzq');
  lleva(piezas.sobre_carta, [mD[0] - 0.01, mD[1] + 0.05, mD[2]], { camara, acerca: 0.1, gira: [0, 0, -12], escala: 0.75 });
  lleva(piezas.ramo, [mI[0] - 0.13, mI[1] - 0.02, mI[2]], { camara, acerca: 0.1, escala: 0.85 });
}

// ── plano 24: la valla se bambolea sobre su azotea (pivota en el pie) y queda ladeada ──────────
const PIVOTE = [0, 5.4, -14], ORIGEN = [0, 9, -14];
function valla24(ctx) {
  const { t, piezas } = ctx;
  const v = piezas.valla;
  const k = rampa(t, 'p210', 'p215');                         // el temblor crece
  const g = rampa(t, 'p217', 'p217+0.5');                     // el golpe final: se escora
  const tiembla = Math.sin(t * 38) * 0.012 * k * (1 - g) + Math.sin(t * 17) * 0.02 * k * (1 - g);
  const rebote = Math.sin(rampa(t, 'p217', 'p218+0.6') * Math.PI * 5) * 0.035 * (1 - rampa(t, 'p217', 'p218+0.6'));
  const ang = tiembla + g * 0.13 + rebote;                    // + = hacia la izquierda de la pantalla (rotación z)
  const dx = ORIGEN[0] - PIVOTE[0], dy = ORIGEN[1] - PIVOTE[1];
  v.rotation.z += ang;
  v.position.x = PIVOTE[0] + dx * Math.cos(ang) - dy * Math.sin(ang);
  v.position.y = PIVOTE[1] + dx * Math.sin(ang) + dy * Math.cos(ang);
  v.position.z = ORIGEN[2];
  // la oreja gigante sale sobre el iPhone del cartel en «staying» y queda hasta el final
  if (!piezas.oreja) {
    const e = ctx.plato.pon(['valla_oreja', { id: 'oreja' }]);
    ctx.plato.reposo(e, { visible: false });
  }
  const o = piezas.oreja;
  const kk = rampa(t, 'p217', 'p217+0.3');
  const pop = kk <= 0 ? 0 : 1 + 0.35 * Math.sin(Math.min(1, kk) * Math.PI) * (1 - kk * 0.5);
  o.visible = kk > 0;
  o.scale.setScalar(Math.max(0.001, pop * (0.35 + 0.65 * kk) * 1.0));
  const off = [0, 1.5];
  o.position.set(v.position.x + off[0] * Math.cos(ang) - off[1] * Math.sin(ang), v.position.y + off[0] * Math.sin(ang) + off[1] * Math.cos(ang), -13.1);
  o.rotation.set(0, 0, ang);
}

export default [
  // ── 21 · p189–p195 · «Then a tech site published the story,» ─────────────────────────────────
  {
    plato: 'redaccion', de: 'p178', luz: 'interior_frio', transicion: 'barrido',
    camara: [
      { pos: [0.3, 2.55, 3.0], mira: [0.2, 1.45, -0.5], focal: 28, empuje: 0.035 },
      { t: 'p182', pos: [0.2, 2.2, 2.3], mira: [0.15, 1.5, -0.4], focal: 30, mov: 'rafaga', dur: 0.35, empuje: 0.03 },
    ],
    actores: {
      writer: { en: 'writer', mira: 'der', pose: 'teclear', expresion: 'grito', habla: false,
        acciones: [{ t: 'p182', bote: true }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'writer', t: 'p182' },
    ],
    sacudidas: [{ t: 'p182', fuerza: 1.0 }],
  },

  // ── 22 · p196–p203 · «and Apple shut down group calls that night.» ───────────────────────────
  {
    plato: 'apple', de: 'p185', luz: 'noche',
    camara: [
      { pos: [1.2, 1.7, 3.9], mira: [0.8, 1.2, -0.8], focal: 28, empuje: 0.03 },
      { t: 'p187', pos: [2.1, 1.8, 4.7], mira: [2.2, 1.6, -1.2], focal: 28, mov: 'suave', dur: 0.7, empuje: 0.02 },
      { t: 'p189+0.2', pos: [1.7, 2.0, 3.4], mira: [1.5, 2.0, -2.0], focal: 28, mov: 'rafaga', dur: 0.4, empuje: 0.03 },
    ],
    actores: {
      clerk: { en: [-0.5, 0, 0.9], mira: 'der', pose: 'arriba', expresion: 'miedo',
        acciones: [
          { t: 'p185', anda: [2.0, 0, -0.85], dur: 1.55 },
          { t: 'p187f', pose: 'empujar', mira: 'der' },
          { t: 'p188', bote: true, expresion: 'grito' },
          { t: 'p189+0.2', expresion: 'miedo', tiembla: true, dur: 1.0 },
        ] },
    },
    efectos: [
      { tipo: 'velocidad', junto: 'clerk', t: 'p185', hasta: 'p187f', dir: 1 },
      { tipo: 'sudor', sobre: 'clerk', t: 'p187', hasta: 'p189' },
      { tipo: 'chispas', en: [1.1, 2.7, -3.8], t: 'p190', n: 14, escala: 1.5 },
      { tipo: 'chispas', en: [0.2, 2.5, -3.8], t: 'p190+0.15', n: 10, escala: 1.2 },
    ],
    sacudidas: ['p188', { t: 'p190', fuerza: 0.8 }],
    alFotograma(_, ctx) { apple22(ctx); },
  },

  // ── 23 · p204–p212 · «Apple apologized, and thanked the family it hadn't answered.» ──────────
  {
    plato: 'cocina', de: 'p194', luz: 'amanecer',
    camara: [
      { pos: [0.5, 1.1, 3.95], mira: [0.5, 0.8, 0.8], focal: 28, empuje: 0.02 },
      { t: 'p198', pos: [0.5, 1.2, 3.5], mira: [0.5, 1.1, 0.8], focal: 28, empuje: 0.05, mov: 'suave', dur: 0.8 },
    ],
    actores: {
      grant: { en: [-0.35, 0, 0.9], mira: 'der', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p196', expresion: 'contento' }] },
      mom: { en: [0.45, 0, 0.6], mira: 'der', pose: 'cruzados', expresion: 'sospecha' },
      clerk: { en: [1.2, 0, 1.3], mira: 'izq', pose: 'ofrecer', expresion: 'nervioso', inclinacion: 6,
        acciones: [
          { t: 'p195', inclinacion: 20, bote: true },
          { t: 'p201', inclinacion: 8 },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'clerk', t: 'p195', hasta: 'p199' },
    ],
    alFotograma(_, ctx) { cocina23(ctx); },
  },

  // ── 24 · p213–p224 · «So much for what happens on your iPhone, staying on your iPhone.» ──────
  {
    plato: 'valla', de: 'p207', luz: 'noche',
    camara: [
      { pos: [1.2, 7.4, -0.5], mira: [0, 9.6, -14], focal: 30, empuje: 0.015 },
      { t: 'p208', pos: [0, 4.2, 4.5], mira: [0, 7.4, -14], focal: 28, mov: 'suave', dur: 5.2, empuje: 0.012 },
    ],
    actores: {},
    efectos: [
      { tipo: 'onda', en: [0, 10.3, -13.0], t: 'p217+0.2', dur: 0.8, escala: 1.6 },
      { tipo: 'estrellas', en: [0, 12.4, -13.5], t: 'p217', dur: 1.6, escala: 3 },
      { tipo: 'brillos', en: [0, 9, -13.5], t: 'p210', dur: 2.0, escala: 3 },
    ],
    sacudidas: [{ t: 'p217', fuerza: 1.6 }],
    alFotograma(_, ctx) { valla24(ctx); },
  },
];
