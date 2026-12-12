// acto2 — planos 7–11 (palabras 58–99): el retrato de «Pam» que se desvanece, la cadena y el maletín, la burla del general.
import { Pieza, texturaPropia } from '../motor/src/motor.js';
import { T, rampa, suave, entre, esconde, porCamino } from '../ayudas.js';

const lerp = (a, b, k) => a + (b - a) * k;

// ---- piezas que hacen falta y no hay en el plató (se crean la primera vez que un plano las pide) ----
function aseg(plato, id, crea, en = [0, 0, 0]) {
  if (plato.piezas[id]) return plato.piezas[id];
  const g = plato.pon([crea, { en, id }]);
  plato.reposo(g, { visible: false });
  return g;
}

const NLAZ = 20;   // eslabones de la cadena
const cadenaPieza = () => {
  const p = new Pieza('cadena');
  for (let i = 0; i < NLAZ; i++) {
    const e = p.parte('eslabon' + i, { en: [0, 0, 0] });
    e.caja({ tam: [0.072, 0.034, 0.034], centro: true, color: '#c4ccd8', gira: [i % 2 ? 90 : 0, 0, 0] });
  }
  const c = p.parte('esposa', { en: [0, 0, 0] });
  c.cilindro({ radio: 0.06, alto: 0.045, lados: 14, centro: true, gira: [0, 0, 90], color: '#9aa3b2' });
  const k = p.parte('candado', { en: [0, 0, 0] });
  k.caja({ tam: [0.07, 0.08, 0.035], centro: true, color: '#f2c230' });
  k.cilindro({ radio: 0.026, alto: 0.04, lados: 10, centro: true, en: [0, 0.055, 0], gira: [90, 0, 0], color: '#c4ccd8' });
  return p.fin();
};

// cadena tendida de a a b (con una pequeña comba) y visible hasta la fracción k de su longitud
function cadena(plato, a, b, k, { esposa = true, comba = 0.12 } = {}) {
  const g = aseg(plato, 'cadena_fina', cadenaPieza);
  g.visible = true;
  const pt = (u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + comba * Math.sin(u * Math.PI), lerp(a[2], b[2], u)];
  for (let i = 0; i < NLAZ; i++) {
    const e = g.userData.partes['eslabon' + i];
    const u = i / (NLAZ - 1);
    const q = pt(u);
    e.position.set(q[0], q[1], q[2]);
    e.visible = u <= k + 1e-6;
  }
  const w = g.userData.partes.esposa, c = g.userData.partes.candado;
  w.position.set(b[0], b[1] - 0.005, b[2] + 0.005); w.visible = esposa && k > 0.98;
  c.position.set(b[0] - 0.09, b[1] - 0.02, b[2] + 0.07); c.visible = esposa && k > 0.98;
}

const sobrePieza = () => {
  const p = new Pieza('sobre');
  p.plano({ tam: [0.2, 0.13], en: [0, 0.065, 0], color: '#f6f1e2', dobleCara: true });
  p.cilindro({ radio: 0.022, alto: 0.004, lados: 10, en: [0, 0.05, 0.003], gira: [90, 0, 0], color: '#c0392b' });
  p.caja({ tam: [0.1, 0.006, 0.004], en: [-0.03, 0.095, 0.003], color: '#9aa3b2', tinta: false });
  return p.fin();
};
const mapaPieza = () => {
  const p = new Pieza('mapa_carta');
  const tx = texturaPropia('mincemeat-mapa-grecia', null, 512, (g, w, h) => {
    g.fillStyle = '#e9d8a6'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#9ec6dc';   // mar
    g.beginPath(); g.moveTo(0, h * 0.55); g.bezierCurveTo(w * 0.3, h * 0.5, w * 0.5, h * 0.8, w, h * 0.7); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = '#c9b06a';   // tierra: Italia a la izquierda, Grecia a la derecha
    g.beginPath(); g.moveTo(w * 0.05, 0); g.lineTo(w * 0.35, 0); g.lineTo(w * 0.3, h * 0.4); g.lineTo(w * 0.15, h * 0.55); g.lineTo(w * 0.08, h * 0.35); g.fill();
    g.beginPath(); g.moveTo(w * 0.62, 0); g.lineTo(w, 0); g.lineTo(w, h * 0.5); g.lineTo(w * 0.8, h * 0.62); g.lineTo(w * 0.72, h * 0.4); g.lineTo(w * 0.66, h * 0.3); g.fill();
    g.strokeStyle = '#6b5a2a'; g.lineWidth = 6; g.stroke();
    g.strokeStyle = '#d02a22'; g.lineWidth = 22; g.lineCap = 'round';   // la flecha roja hacia Grecia
    g.beginPath(); g.moveTo(w * 0.2, h * 0.7); g.quadraticCurveTo(w * 0.45, h * 0.35, w * 0.74, h * 0.32); g.stroke();
    g.fillStyle = '#d02a22'; g.beginPath(); g.moveTo(w * 0.86, h * 0.3); g.lineTo(w * 0.72, h * 0.18); g.lineTo(w * 0.72, h * 0.46); g.fill();
    g.fillStyle = '#3a2a14'; g.font = '900 56px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('GREECE', w * 0.74, h * 0.92 - 6);
  });
  p.plano({ tam: [0.42, 0.3], en: [0, 0.15, 0], textura: tx, dobleCara: true });
  return p.fin();
};

// ============ PLANO 7 · el retrato de «Pam» se desvanece (morgue) ============
const p7 = {
  plato: 'morgue', de: 'p56', transicion: 'fundido',
  camara: [
    { pos: [-0.45, 1.6, -0.8], mira: [-0.5, 1.5, -3.9], focal: 28, empuje: 0.05 },
  ],
  actores: {
    agente: {
      en: [-0.05, 0, -3.3], mira: 'izq', pose: 'senalar', expresion: 'pensativo',
      acciones: [
        { t: 'p60', expresion: 'sospecha' },
        { t: 'p62', expresion: 'sorpresa', pose: 'taparse' },
      ],
    },
  },
  efectos: [
    { tipo: 'interrogacion', en: [-0.9, 1.75, -3.8], t: 'p62', escala: 1.7, dur: 1.3 },
    { tipo: 'brillos', en: [-0.9, 1.95, -3.8], t: 'p62', escala: 1.2 },
    { tipo: 'exclamacion', sobre: 'agente', t: 'p64' },
  ],
  alFotograma(t_, { t, piezas }) {
    const r = piezas.retrato;
    if (!r) return;
    const k = rampa(t, 'p61', 'p64');
    if (k <= 0) return;
    const paso = Math.floor(k * 9);
    r.visible = k < 0.97 && (k < 0.2 || paso % 2 === 0);   // parpadea a trazos y se va
    r.scale.setScalar(1 - 0.12 * k);
    r.position.y += 0.03 * Math.sin(k * 20);
  },
};

// ============ PLANO 8 · la cadena del maletín a la muñeca ============
const A_ASA = [-1.17, 1.24, -1.9];
const MUNECA = [-0.1, 1.07, -1.75];
const p8 = {
  plato: 'morgue', de: 'p65',
  camara: [
    { pos: [-0.72, 1.85, 0.5], mira: [-0.72, 0.98, -1.9], focal: 34, empuje: 0.05 },
    { t: 'p72', pos: [-0.4, 1.7, 0.0], mira: [-0.25, 1.05, -1.75], focal: 46, dur: 0.25 },
  ],
  actores: {
    martin: { en: 'martin', mira: 'der', expresion: 'dormido', acciones: [{ t: 'p49', cae: true }] },
    ayudante: {
      en: [-0.75, 0, -3.0], mira: 'der', pose: 'sostener', expresion: 'serio',
      acciones: [{ t: 'p69', expresion: 'pensativo' }, { t: 'p72', expresion: 'contento', pose: 'celebrar' }],
    },
  },
  efectos: [
    { tipo: 'chispas', en: [-0.1, 1.12, -1.7], t: 'p72', n: 8, escala: 0.6 },
  ],
  alFotograma(t_, { t, plato }) {
    const k = rampa(t, 'p67', 'p72');
    cadena(plato, A_ASA, MUNECA, k);
  },
};

// ============ PLANO 9 · el maletín se abre: cartas y un mapa hacia Grecia ============
const C = [-1.17, 0.88, -1.85];
const p9 = {
  plato: 'morgue', de: 'p73',
  camara: [
    { pos: [-1.1, 1.5, -0.85], mira: [-1.17, 0.8, -1.85], focal: 35, empuje: 0.05 },
    { t: 'p76', pos: [-1.1, 1.62, -0.45], mira: [-1.17, 0.92, -1.8], focal: 35, dur: 0.6, mov: 'suave', empuje: 0.03 },
  ],
  actores: {},
  efectos: [
    { tipo: 'brillos', en: [-1.17, 1.2, -1.7], t: 'p78', escala: 0.8, dur: 1.2 },
  ],
  alFotograma: null,
};
// el maletín abierto es la pieza del kit con `abierto: true`; se crea aquí la primera vez que hace falta
p9.alFotograma = function (t_, { t, plato, piezas, camara }) {
  esconde(piezas.maletin);
  let ab = plato.piezas.maletin_abierto;
  if (!ab) {
    ab = plato.pon(['maletin', { abierto: true, lleno: false, angulo: 105, color: '#6b3f1d', en: [-1.17, 0.8, -1.85], gira: 12, id: 'maletin_abierto' }]);
    plato.reposo(ab, { visible: false });
  }
  ab.visible = true;
  const tapa = ab.userData.partes.tapa;
  tapa.rotation.x = -1.83 * suave(t, 'p73', 'p74');
  cadena(plato, [-1.0, 0.88, -1.7], [-0.1, 1.07, -1.75], 1, { esposa: true, comba: 0.0 });
  // cartas y mapa salen del maletín
  for (let i = 0; i < 4; i++) {
    const c = aseg(plato, 'sobre' + i, sobrePieza);
    const k = suave(t, T('p76') + i * 0.05, T('p76') + 0.45 + i * 0.05);
    const fin = [C[0] - 0.28 + i * 0.19, C[1] + 0.28 + 0.05 * (i % 2), C[2] + 0.1 + i * 0.01];
    const ini = [C[0] - 0.1 + i * 0.07, C[1] + 0.06, C[2] + 0.02];
    if (t < T('p75')) { c.visible = false; continue; }
    const q = porCamino([ini, [ini[0], C[1] + 0.5, ini[2] + 0.08], fin], k);
    c.visible = true;
    c.position.set(q[0], q[1] - 0.065, q[2]);
    c.rotation.set(0, 0.2 * (i - 1.5) * k, (i - 1.5) * 0.18 * k + 0.4 * (1 - k));
  }
  const mp = aseg(plato, 'mapa_grecia', mapaPieza);
  if (t >= T('p77')) {
    const k = suave(t, 'p77', 'p78');
    const q = porCamino([[C[0], C[1] + 0.05, C[2]], [C[0], C[1] + 0.3, C[2] + 0.08], [C[0] + 0.02, C[1] + 0.44, C[2] + 0.14]], k);
    mp.visible = true;
    mp.position.set(q[0], q[1] - 0.15, q[2]);
    mp.rotation.set(-0.35 * (1 - k) - 0.1, 0.12, 0);
    mp.scale.setScalar(0.5 + 0.55 * k);
  }
};

// ============ PLANO 10 · el general se burla (sala-guerra) ============
const p10 = {
  plato: 'sala-guerra', de: 'p79',
  camara: [
    { a: ['general', 'agente'], alto: 2.8, apunta: 0.6, altura: -7, lado: 6, focal: 35, empuje: 0.04, balanceo: -2 },
    { t: 'p82', a: ['general', 'agente'], alto: 2.5, apunta: 0.62, altura: -9, lado: 10, focal: 35, dur: 0.4, balanceo: 3, empuje: 0.05 },
  ],
  actores: {
    general: {
      en: [-0.5, 0, 0.5], mira: 'der', pose: 'jarras', expresion: 'risa', habla: [['p82', 'p89f']],
      acciones: [
        { t: 'p80', bote: true }, { t: 'p81', bote: 1.3 },
        { t: 'p82', pose: 'senalar', expresion: 'enfado' },
        { t: 'p86', bote: 1.5 }, { t: 'p89', expresion: 'grito' },
      ],
    },
    agente: {
      en: [0.5, 0, 0.5], mira: 'izq', pose: 'abajo', expresion: 'neutro',
      acciones: [{ t: 'p82', expresion: 'nervioso' }, { t: 'p86', tiembla: true, dur: 0.8, pose: 'encoger' }],
    },
  },
  efectos: [
    { tipo: 'enfado', junto: 'general', t: 'p82', dir: 1 },
    { tipo: 'sudor', sobre: 'agente', t: 'p86', hasta: 'p89f' },
  ],
};

// ============ PLANO 11 · «Sir, dead men don't lie» ============
const p11 = {
  plato: 'sala-guerra', de: 'p90',
  camara: [
    { a: 'agente', alto: 1.7, apunta: 0.68, lado: -8, focal: 48, empuje: 0.05 },
    { t: 'p97', a: 'general', alto: 1.7, apunta: 0.68, lado: 8, focal: 50, dur: 0.3 },
  ],
  actores: {
    agente: {
      en: [0.65, 0, 0.5], mira: 'izq', pose: 'abajo', expresion: 'pillo', habla: [['p90', 'p97f']],
      acciones: [{ t: 'p94', pose: 'arriba' }],
    },
    general: {
      en: [-0.65, 0, 0.5], mira: 'der', pose: 'jarras', expresion: 'enfado',
      acciones: [{ t: 'p95', expresion: 'sorpresa', pose: 'abajo' }],
    },
  },
  efectos: [
    { tipo: 'exclamacion', sobre: 'general', t: 'p97' },
    { tipo: 'brillos', junto: 'agente', t: 'p94', dir: -1 },
  ],
};

export default [p7, p8, p9, p10, p11];
