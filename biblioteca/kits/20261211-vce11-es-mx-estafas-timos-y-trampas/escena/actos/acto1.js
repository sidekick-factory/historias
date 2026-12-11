// acto1 — planos 1 a 5: el gancho y la situación (campus, oficina, fachadas, piso, piso).
// p0–p44. Acaba donde empieza el plano 6 (p45), que monta el acto 2.
import { Pieza } from '../motor/src/motor.js';
import { T, rampa, suave, lleva, porCamino } from '../ayudas.js';

// «p5» + 0.3 → 'p5+0.3'
const mas = (p, d) => (d === 0 ? p : `${p}${d > 0 ? '+' : '-'}${Math.abs(d)}`);

// Una pieza hecha por el plano (marca de sello, firma). Se crea la primera vez que hace falta y queda oculta en reposo.
function asegura(plato, piezas, id, crea, op = {}) {
  if (!piezas[id]) { plato.pon([crea, { id, ...op }]); plato.reposo(piezas[id], { visible: false }); }
  return piezas[id];
}
// Marca de sello de goma: un rótulo plano con borde y texto del mismo color (se tumba sobre el papel con `lleva`).
const marcaSello = (o) => {
  const p = new Pieza('marca_sello');
  p.cartel({ texto: o.texto, tam: [o.ancho, o.ancho * 0.4], en: [0, 0, 0], fondo: '#fff3ee', colorTexto: o.color, borde: o.color });
  return p.fin();
};
// Firma a mano: cinco trazos de un garabato (partes g0..g4) y un lápiz (parte pluma), dibujados en el plano XY local.
const GARABATO = [[-0.13, -0.01], [-0.1, 0.07], [-0.07, -0.03], [-0.04, 0.08], [-0.01, -0.04], [0.02, 0.06], [0.05, -0.02], [0.08, 0.05], [0.11, 0.0], [0.15, 0.03]];
const firma = () => {
  const p = new Pieza('firma');
  for (let i = 0; i < 5; i++) {
    const g = p.parte('g' + i);
    g.tubo({ puntos: GARABATO.slice(i * 2, i * 2 + 3).map(([x, y]) => [x, y, 0.004]), radio: 0.0045, lados: 5, color: '#1b3f9a', tapas: true });
  }
  const pl = p.parte('pluma');
  pl.cilindro({ radio: 0.011, alto: 0.2, en: [0, 0, 0], gira: [58, 0, 28], lados: 6, color: '#f2c230' });
  pl.cilindro({ radio: 0.011, radio2: 0.001, alto: 0.03, en: [0, 0, 0], gira: [58, 0, 28], lados: 6, color: '#3a3d4a' });
  return p.fin();
};
const puntoGarabato = (k) => {
  const f = Math.min(0.9999, Math.max(0, k)) * (GARABATO.length - 1), i = Math.floor(f), r = f - i;
  const a = GARABATO[i], b = GARABATO[i + 1];
  return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r];
};

// ---- plano 1: las ocho facturas voladoras (id f1..f8) ----
const PUERTA_IZQ = [-3.7, 1.7, -3.7], PUERTA_DER = [3.7, 1.6, -3.7];
const VUELOS = [
  { id: 'f1', de: mas('p0', -0.6), dur: 1.3, lado: 'izq' },
  { id: 'f2', de: mas('p0', -0.8), dur: 2.1, lado: 'der' },
  { id: 'f7', de: mas('p1', 0), dur: 1.2, lado: 'izq' },
  { id: 'f3', de: mas('p4', -0.05), dur: 0.9, lado: 'izq' },
  { id: 'f4', de: mas('p4', 0.15), dur: 1.5, lado: 'der' },
  { id: 'f5', de: mas('p5', -0.07), dur: 0.8, lado: 'izq' },
  { id: 'f6', de: mas('p5', 0.1), dur: 1.4, lado: 'der' },
  { id: 'f8', de: mas('p6', 0.2), dur: 1.4, lado: 'der' },
];
// el tiempo de llegada de cada factura = su salida + su duración: se escribe como palabra + desfase
const SALIDAS = { f1: ['p0', 0.7], f2: ['p0', 1.3], f7: ['p1', 1.2], f3: ['p4', 0.85], f4: ['p4', 1.65], f5: ['p5', 0.73], f6: ['p5', 1.5], f8: ['p6', 1.6] };
const efectosLlegada = VUELOS.map((v) => ({
  tipo: 'brillos', en: v.lado === 'izq' ? PUERTA_IZQ : PUERTA_DER, t: mas(SALIDAS[v.id][0], SALIDAS[v.id][1]), dur: 0.8, n: 6, escala: 3.2,
}));
// bote del que recoge, en cada llegada
const botes = (lado) => VUELOS.filter((v) => v.lado === lado).map((v) => ({ t: mas(SALIDAS[v.id][0], SALIDAS[v.id][1]), bote: true }));

const plano1 = {
  plato: 'campus', de: 0,
  camara: [
    { a: 'accountant', alto: 6.4, lado: 12, altura: -4, apunta: 0.85, empuje: 0.03 },
    { t: 'p3+0.2', a: 'clerk', alto: 6.4, lado: -12, altura: -4, apunta: 0.85, dur: 0.35, empuje: 0.03 },
    { t: 'p5', a: [-3.8, 0.5, -3.8], alto: 5.4, lado: 8, altura: -3, empuje: 0.05 },
    { t: 'p9', a: [3.8, 0.5, -3.8], alto: 5.4, lado: -8, altura: -3, empuje: 0.05 },
  ],
  actores: {
    accountant: {
      en: [-3.7, 0, -3.8], mira: 'der', pose: 'arriba', expresion: 'sorpresa', cara: [0.35, 0.9],
      acciones: [{ t: 'p4', expresion: 'contento' }, ...botes('izq')],
    },
    clerk: {
      en: [3.7, 0, -3.8], mira: 'izq', pose: 'ofrecer', expresion: 'contento', cara: [0.4, 0.8],
      acciones: [{ t: 'p5', pose: 'arriba' }, ...botes('der')],
    },
  },
  efectos: efectosLlegada,
  alFotograma(_, { t, piezas, camara }) {
    if (piezas.factura_gigante) piezas.factura_gigante.visible = false;
    for (const v of VUELOS) {
      const k = (t - T(v.de)) / v.dur;
      const f = piezas[v.id];
      if (!f || k <= 0 || k >= 1) continue;     // fuera de su vuelo se queda oculta
      const fin = v.lado === 'izq' ? PUERTA_IZQ : PUERTA_DER;
      const i = +v.id.slice(1);
      const ini = [(v.lado === 'izq' ? -3.0 : 3.0) - (i % 3) * 0.3, 0.6 + (i % 4) * 0.4, 4.5 - (i % 3) * 0.4];
      const cam = v.lado === 'izq' ? [-3.9 - (i % 2) * 0.6, 3.6 + (i % 3) * 0.5, 1.0] : [3.9 + (i % 2) * 0.6, 3.8 + (i % 3) * 0.5, 1.0];
      const p = porCamino([ini, cam, fin], k);
      const tam = (6.0 - 2.5 * suave(t, 'p5', 'p5+0.4')) * (1 - 0.45 * Math.max(0, (k - 0.8) / 0.2));
      lleva(f, p, { camara, escala: tam, gira: [0, 0, Math.sin(k * 9 + i) * 14] });
    }
  },
};

// ---- plano 2: el sello PAID y los billetes ----
const FACT_X = -1.9, SELLO_X = FACT_X + 0.05, SELLO_Z = -1.3;
const plano2 = {
  plato: 'oficina', de: 'p12', transicion: 'destello', multitudes: [],
  camara: [
    { pos: [-1.95, 1.85, 0.6], mira: [-1.85, 0.8, -1.3], focal: 35, empuje: 0.05 },
    { t: 'p14', pos: [-2.4, 1.7, 1.7], mira: [-1.55, 0.95, -1.2], focal: 32, empuje: 0.04 },
    { t: 'p16', pos: [0.5, 1.4, 5.0], mira: [0.5, 1.0, -1], focal: 24, mov: 'suave', dur: 0.8, empuje: 0.03 },
  ],
  actores: {
    accountant: {
      en: [-1.2, 0, -0.95], mira: 'izq', pose: 'sostener', expresion: 'serio',
      acciones: [{ t: 'p14', expresion: 'contento', pose: 'celebrar', bote: true }, { t: 'p16', mira: 'der' }],
    },
    clerk: {
      en: [2.2, 0, -0.55], mira: 'izq', pose: 'abajo', expresion: 'contento',
      acciones: [{ t: 'p14', expresion: 'risa', bote: true }],
    },
  },
  efectos: [
    { tipo: 'billetes', en: [FACT_X + 0.1, 0.45, -1.2], t: 'p14', n: 14, escala: 2.2, dur: 2.2 },
    { tipo: 'brillos', en: [FACT_X, 0.95, -1.3], t: 'p13+0.03', n: 5, escala: 1.2, dur: 0.6 },
  ],
  alFotograma(_, { t, plato, piezas, camara }) {
    if (piezas.contrato_lupa) piezas.contrato_lupa.position.x = FACT_X;
    const s = piezas.sello;
    if (s) {
      s.position.x = SELLO_X; s.position.z = SELLO_Z;
      s.userData.partes.sello.position.y = 0.35 * (1 - suave(t, 'p12-0.1', 'p13+0.03')) + 0.35 * suave(t, 'p13+0.3', 'p14');
    }
    const m = asegura(plato, piezas, 'marca_paid', marcaSello, { texto: 'PAGADO', ancho: 0.3, color: '#d62f2f' });
    if (t >= T('p13+0.03')) lleva(m, [FACT_X - 0.03, 0.79, SELLO_Z - 0.02], { gira: [-90, 0, 8] });
  },
};

// ---- plano 3: la fábrica y la caseta, con el mismo cartel ----
const plano3 = {
  plato: 'fachadas', de: 'p21',
  camara: [
    { pos: [-3.0, 3.6, 11], mira: [-3.2, 6.4, -3], focal: 24, empuje: 0.03 },
    { t: 'p23', pos: [3.9, 1.9, 3.0], mira: [4.15, 1.6, -2.6], focal: 30, mov: 'suave', dur: 0.75, empuje: 0.04 },
    { t: 'p27', pos: [0.8, 2.6, 10], mira: [0.8, 3.7, -3], focal: 20, empuje: 0.03 },
  ],
  actores: {
    schemer: {
      en: [3.7, 0, -1.2], mira: 'der', pose: 'sostener', objeto: 'martillo', expresion: 'pillo',
      acciones: [{ t: 'p24', pose: 'arriba' }, { t: 'p26', pose: 'sostener', bote: true }, { t: 'p28', expresion: 'guino' }],
    },
  },
  efectos: [
    { tipo: 'brillos', en: [5.0, 2.15, -2.3], t: 'p26', n: 6, escala: 1.6, dur: 1.2 },
    { tipo: 'polvo', en: [4.4, 2.2, -2.3], t: 'p26', escala: 0.7 },
  ],
  alFotograma(_, { t, piezas }) {
    // antes del martillazo el cartel cuelga torcido y se mece; al clavarse queda recto, con un temblor que se apaga
    const c = piezas.caseta && piezas.caseta.userData.partes.cartel;
    if (c && t >= T('p26')) { const d = t - T('p26'); c.rotation.z = Math.sin(d * 34) * 0.07 * Math.exp(-d * 7); }
  },
};

// ---- plano 4: el piso de noche, falsificando ----
const plano4 = {
  plato: 'piso', de: 'p30',
  camara: [
    { pos: [1.6, 1.3, 2.2], mira: [-1.0, 1.05, -1.9], focal: 35, empuje: 0.05 },
    { t: 'p34', pos: [0.5, 1.4, 0.9], mira: [-1.3, 1.0, -1.5], focal: 35, empuje: 0.06 },
  ],
  actores: {
    schemer: {
      en: [-0.65, 0, -1.2], mira: 'izq', pose: 'teclear', expresion: 'pillo',
      acciones: [{ t: 'p31', pose: 'senalar', bote: true }, { t: 'p34', pose: 'teclear' }],
    },
  },
  efectos: [{ tipo: 'bombilla', sobre: 'schemer', t: 'p31' }],
  alFotograma(_, { t, piezas }) {
    // los sellos de goma estampan solos al ritmo de «forged the paperwork» y la torre de facturas crece
    const ritmo = (i) => Math.max(0, Math.sin((t - T('p31')) * 11 + i * 2.1)) * rampa(t, 'p31', 'p31+0.2') * (1 - rampa(t, 'p35', 'p35+0.2'));
    for (const [i, id] of ['sello1', 'sello2', 'sello3'].entries()) {
      const s = piezas[id];
      if (s) s.userData.partes.sello.position.y = 0.3 * ritmo(i);
    }
    const pm = piezas.pila_mesa;
    if (pm) pm.scale.y = 1 + 2.4 * suave(t, 'p33', 'p35f');
  },
};

// ---- plano 5: la firma y el sello de «all stamped and official» ----
const CONTRATO = [-1.85, 0.756, -2.55];
const plano5 = {
  plato: 'piso', de: 'p36',
  camara: [
    { a: 'contrato_mesa', plano: 'detalle', lado: 12, altura: 42, empuje: 0.05 },
    { t: 'p40', pos: [0.7, 1.5, 0.4], mira: [-0.45, 1.5, -1.9], focal: 40, empuje: 0.05 },
  ],
  actores: {
    schemer: {
      en: [-0.45, 0, -1.9], mira: 'izq', pose: 'senalar', expresion: 'pillo',
      acciones: [{ t: 'p39', bote: true, expresion: 'orgulloso' }, { t: 'p40', expresion: 'pillo' }],
    },
  },
  efectos: [
    { tipo: 'chispas', en: [CONTRATO[0] + 0.05, 0.85, CONTRATO[2] + 0.05], t: 'p39', n: 10, escala: 0.8 },
    { tipo: 'brillos', sobre: 'schemer', t: 'p41', n: 5, escala: 1.0, dur: 1.0 },
  ],
  alFotograma(_, { t, plato, piezas }) {
    // la firma se dibuja con un lápiz entre «executive» y «signatures»
    const f = asegura(plato, piezas, 'firma_ctr', firma, { escala: 1 });
    const k = rampa(t, 'p37', 'p38');
    const pf = [CONTRATO[0] - 0.02, CONTRATO[1] + 0.022, CONTRATO[2] + 0.19];
    f.visible = true; f.position.set(...pf); f.rotation.set(-Math.PI / 2, 0, 0, 'YXZ');
    const partes = f.userData.partes;
    for (let i = 0; i < 5; i++) partes['g' + i].visible = k > i / 5;
    const [px, py] = puntoGarabato(k);
    partes.pluma.visible = k > 0 && k < 1.0001 && t < T('p38+0.35');
    partes.pluma.position.set(px, py, 0.004);
    // el sello (sello1) baja sobre el contrato en «stamped»
    const s = piezas.sello1;
    if (s) {
      s.position.set(CONTRATO[0] + 0.02, 0.75, CONTRATO[2] - 0.02);
      s.userData.partes.sello.position.y = 0.4 * (1 - suave(t, 'p38+0.1', 'p39')) + 0.4 * suave(t, 'p39+0.15', 'p40');
    }
    const m = asegura(plato, piezas, 'marca_ok', marcaSello, { texto: 'APROBADO', ancho: 0.26, color: '#2a57c9' });
    if (t >= T('p39')) lleva(m, [CONTRATO[0] + 0.04, CONTRATO[1] + 0.03, CONTRATO[2] + 0.02], { gira: [-90, 0, -8] });
  },
};

export default [plano1, plano2, plano3, plano4, plano5];
