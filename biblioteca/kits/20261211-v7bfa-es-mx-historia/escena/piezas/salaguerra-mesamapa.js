// Mesa-mapa de guerra del Mediterráneo (Londres, 1943): caballete de madera con tablero inclinado 14° hacia la cámara,
// mapa pintado (Sicilia en rojo, flecha de desembarco), marco, banderitas y rollos de mapas debajo.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const LON0 = -9, LON1 = 33, LAT0 = 33.5, LAT1 = 46.5;
const POLI = {
  iberia: [[-10, 43.5], [-8, 43.8], [-1.8, 43.4], [3.2, 42.4], [3, 41.8], [0.8, 40.8], [-0.3, 39.4], [0, 38.7], [-0.8, 37.6], [-2.2, 36.7], [-5.4, 36.1], [-6.4, 36.8], [-9, 37.2], [-9.5, 39], [-9, 41]],
  francia: [[-1.8, 43.4], [-1.5, 47], [8, 47], [7.6, 44.2], [6, 43.1], [3.2, 43.2], [3.2, 42.4]],
  italia: [[7.6, 44.2], [9, 44.4], [10.3, 43.7], [11.2, 42.4], [12.4, 41.6], [14, 40.8], [15.3, 40], [15.8, 39.8], [16, 38.9], [15.7, 38], [16.3, 38.4], [17.1, 39], [16.6, 39.7], [17.5, 40.4], [18.5, 40.2], [17.9, 40.7], [16.2, 41.5], [15.9, 41.9], [14.2, 42.2], [13.5, 43.5], [12.4, 44.1], [12.5, 44.9], [13.6, 45.7], [14, 47], [7, 47]],
  balcanes: [[13.6, 47], [13.6, 45.7], [14.5, 45], [16, 43.5], [18.5, 42], [19.4, 41.8], [19.5, 40.4], [20.2, 39.6], [20.7, 38.5], [21.6, 37.5], [21.9, 36.6], [23.2, 36.4], [23.1, 37.4], [24, 38], [23.3, 38.7], [24, 39.2], [23.2, 40.2], [24.5, 40.8], [26.2, 40.8], [26.2, 39.5], [26.9, 38.5], [27.2, 37.2], [28.4, 36.8], [30.5, 36.3], [34, 36.3], [36, 33], [34, 33], [34, 47]],
  africa: [[-10, 36], [-5.6, 35.8], [-2, 35.1], [1, 36.6], [5, 36.8], [9, 37.2], [10.2, 37.2], [11, 36.9], [10.3, 35.5], [10.2, 34.3], [11.5, 33.2], [13, 32.9], [15.2, 32.3], [15.8, 31.9], [18, 30.3], [19.5, 30.5], [20, 32.2], [21, 32.9], [22.5, 32.9], [24, 32.1], [25.1, 31.6], [27, 31.4], [29, 30.9], [31, 31.6], [32.3, 31.2], [34, 31.3], [34, 30], [-10, 30]],
  cerdena: [[8.2, 41], [9.7, 41.2], [9.8, 40], [9.5, 39.1], [8.5, 38.9], [8.4, 40]],
  corcega: [[8.6, 43], [9.5, 43], [9.4, 41.4], [8.7, 41.5]],
  creta: [[23.5, 35.4], [26.3, 35.3], [26, 35], [23.7, 35]],
  baleares: [[2.4, 39.9], [3.4, 39.8], [3.2, 39.3], [2.5, 39.4]],
  sicilia: [[12.4, 38], [13.3, 38.2], [15.6, 38.3], [15.1, 37.3], [15.2, 36.7], [14.4, 36.8], [12.8, 37.5]],
};
const MAR_NEGRO = [[28.2, 41.2], [31, 41.1], [33, 41.8], [34, 42], [34, 46], [30.3, 46.3], [29.5, 45], [28.6, 43.5]];

function pintaMapa(g, w, h) {
  const X = (lon) => ((lon - LON0) / (LON1 - LON0)) * w, Y = (lat) => ((LAT1 - lat) / (LAT1 - LAT0)) * h;
  const trazo = (pts) => { g.beginPath(); pts.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)))); g.closePath(); };
  // mar
  const grad = g.createLinearGradient(0, 0, 0, h); grad.addColorStop(0, '#4f9fd6'); grad.addColorStop(1, '#6bb6e2');
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2;
  for (let lo = -5; lo <= 33; lo += 5) { g.beginPath(); g.moveTo(X(lo), 0); g.lineTo(X(lo), h); g.stroke(); }
  for (let la = 35; la <= 46; la += 5) { g.beginPath(); g.moveTo(0, Y(la)); g.lineTo(w, Y(la)); g.stroke(); }
  // olas
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.lineCap = 'round';
  for (const [lo, la] of [[-6, 38.5], [5, 38.8], [6, 41.5], [17, 35], [19, 37.5], [26, 34.5], [-3, 34.6], [21, 42.8], [10, 35.2], [0, 41.8]]) {
    g.beginPath(); g.moveTo(X(lo), Y(la)); g.quadraticCurveTo(X(lo + 0.4), Y(la) - 12, X(lo + 0.8), Y(la)); g.quadraticCurveTo(X(lo + 1.2), Y(la) + 12, X(lo + 1.6), Y(la)); g.stroke();
  }
  const tierra = { iberia: '#e3c46b', francia: '#c7b0d6', italia: '#86b857', balcanes: '#eeaa5c', africa: '#ecd08f', cerdena: '#86b857', corcega: '#c7b0d6', creta: '#eeaa5c', baleares: '#e3c46b', sicilia: '#e5322b' };
  for (const [k, pts] of Object.entries(POLI)) {
    trazo(pts); g.fillStyle = tierra[k]; g.fill();
    g.lineJoin = 'round'; g.lineWidth = k === 'sicilia' ? 9 : 5; g.strokeStyle = k === 'sicilia' ? '#7a0f12' : '#2b2233'; g.stroke();
  }
  trazo(MAR_NEGRO); g.fillStyle = '#4f9fd6'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#2b2233'; g.stroke();
  // sombreado de tierra: rayitas
  g.strokeStyle = 'rgba(120,80,30,0.22)'; g.lineWidth = 3;
  for (let i = 0; i < 70; i++) { const lo = -9 + (i * 37 % 42), la = 30 + (i * 53 % 17); g.beginPath(); g.moveTo(X(lo), Y(la)); g.lineTo(X(lo + 0.6), Y(la - 0.35)); g.stroke(); }
  // flecha de desembarco: de Túnez a Sicilia
  g.setLineDash([22, 14]); g.lineWidth = 11; g.strokeStyle = '#fffbe8'; g.beginPath(); g.moveTo(X(9.6), Y(35.9)); g.quadraticCurveTo(X(11.2), Y(36.4), X(13.1), Y(36.6)); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#fffbe8'; g.beginPath(); g.moveTo(X(13.6), Y(36.7)); g.lineTo(X(12.6), Y(37.3)); g.lineTo(X(12.5), Y(36.0)); g.closePath(); g.fill();
  // nombres
  g.fillStyle = '#3a2a3e'; g.textAlign = 'center'; g.font = '900 46px Nunito, sans-serif';
  for (const [t, lo, la] of [['SPAIN', -4.2, 40.3], ['FRANCE', 2.3, 45.4], ['ITALY', 10.2, 44.6], ['AFRICA', 5, 32.5], ['GREECE', 21.5, 40.4], ['TURKEY', 30.5, 38.6]]) g.fillText(t, X(lo), Y(la));
  g.font = '900 54px Nunito, sans-serif'; g.lineWidth = 9; g.strokeStyle = '#fffbe8'; g.strokeText('SICILY', X(15.6), Y(35.6)); g.fillStyle = '#b0171d'; g.fillText('SICILY', X(15.6), Y(35.6));
  // rosa de los vientos (arriba izquierda, en el Atlántico/Francia no: abajo derecha en tierra)
  g.save(); g.translate(X(30.5), Y(34.6)); g.fillStyle = '#2b2233';
  for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, -62); g.lineTo(11, -11); g.lineTo(-11, -11); g.closePath(); g.fill(); }
  g.restore();
}

registrar('salaguerra_mesamapa', {
  mundo: 'comun', desc: 'Mesa-mapa del Mediterráneo (3,5 × 1,9 m, tablero inclinado 14° hacia +Z, centro a 0,92 m). Mapa con Sicilia en rojo, flecha de desembarco y banderitas. partes.tapa.',
  op: { ancho: 3.5, fondo: 1.9, inclina: 14, madera: '#5b3420' },
}, (o) => {
  const p = new Pieza('salaguerra_mesamapa');
  const A = o.ancho, F = o.fondo, th = (o.inclina * Math.PI) / 180, Y0 = 0.92, ver = Math.sin(th);
  const madera = o.madera, claro = '#8a5a33';
  // caballete: dos paneles laterales en cuña
  for (const s of [-1, 1]) {
    p.extrusion({ forma: [[-0.85, 0.62], [0.85, 1.04], [0.85, 0], [-0.85, 0]], fondo: 0.12, en: [s * (A / 2 - 0.2), 0, 0], gira: [0, 90, 0], color: madera });
    p.caja({ tam: [0.3, 0.06, 1.7], en: [s * (A / 2 - 0.2), 0, 0], color: '#3b2314' });
  }
  p.caja({ tam: [A - 0.5, 0.9, 0.06], en: [0, 0.1, -0.8], color: tonoCaja(madera, 0.85) });
  p.caja({ tam: [A - 0.5, 0.08, 0.1], en: [0, 0.55, 0.8], color: claro });
  p.caja({ tam: [A - 0.5, 0.06, 1.5], en: [0, 0.26, 0], color: claro });
  // rollos de mapas en la balda
  [['#e8d9a8', -1.0], ['#d9c27a', -0.6], ['#c9e0f0', 0.9]].forEach(([c, x], i) => {
    p.cilindro({ radio: 0.07, alto: 0.7, gira: [0, 0, 90], centro: true, en: [x + 0.3, 0.36, 0.1 + i * 0.12], color: c, lados: 10 });
    p.cilindro({ radio: 0.072, alto: 0.04, gira: [0, 0, 90], centro: true, en: [x + 0.3, 0.36, 0.1 + i * 0.12], color: '#c0392b', lados: 10 });
  });
  // tablero
  const t = p.parte('tapa', { en: [0, Y0, 0], gira: [o.inclina, 0, 0] });
  t.caja({ tam: [A, 0.1, F], en: [0, -0.05, 0], centro: true, color: claro });
  const mapa = texturaPropia('salaguerra:mapa', null, [1344, 432], (g, w, h) => pintaMapa(g, w, h));
  t.plano({ suelo: true, tam: [3.2, 1.6], en: [0, 0.012, 0], textura: mapa, sombra: false, funde: true });
  t.caja({ tam: [A, 0.05, 0.14], en: [0, 0, F / 2 - 0.07 - 0.02], color: madera });
  t.caja({ tam: [A, 0.05, 0.14], en: [0, 0, -F / 2 + 0.07 + 0.02], color: madera });
  for (const s of [-1, 1]) t.caja({ tam: [0.1, 0.05, F - 0.28 + 0.01], en: [s * (A / 2 - 0.05 - 0.15), 0, 0], color: madera });
  // banderitas: [lon, lat, color]
  const X = (lo) => -1.6 + (3.2 * (lo - LON0)) / (LON1 - LON0), Z = (la) => -0.8 + (1.6 * (LAT1 - la)) / (LAT1 - LAT0);
  const AZUL = '#2a62d9', GRIS = '#4d4a42', BLANCO = '#f4efe0', ROJO = '#d83a2e';
  const banderas = [
    [-1.5, 35.6, AZUL], [3, 36.5, AZUL], [8, 36.6, AZUL], [10.2, 34.8, AZUL], [14.4, 35.9, BLANCO], [12.2, 33.2, AZUL], [-6, 35.3, AZUL], [19, 32, AZUL],
    [9, 44.0, GRIS], [12.4, 42.0, GRIS], [13.8, 40.9, GRIS], [16.0, 38.7, GRIS], [11, 43.6, GRIS], [21, 40.2, GRIS], [22.4, 38.3, GRIS], [25, 35.2, GRIS], [9, 40.2, GRIS], [15.8, 40.5, GRIS],
    [13.0, 37.9, GRIS], [15.0, 37.6, GRIS], [-3, 40, ROJO], [2, 44.5, GRIS],
  ];
  banderas.forEach(([lo, la, c], i) => {
    const x = X(lo), z = Z(la), alto = 0.17 + (i % 3) * 0.03, dir = i % 2 ? 1 : -1;
    t.cilindro({ radio: 0.007, alto, lados: 5, en: [x, 0.01, z], color: '#f3efe6', tinta: false });
    t.extrusion({ forma: [[0, 0], [0.11 * dir, 0.035], [0, 0.07]], fondo: 0.006, en: [x, 0.01 + alto - 0.07, z], color: c, tinta: false, sombra: false });
    t.esfera({ radio: 0.012, en: [x, 0.012 + alto, z], lados: 6, color: '#d8961a', tinta: false });
  });
  // barquitos de madera y una regla
  for (const [lo, la, gi] of [[5.5, 37.6, 20], [17.5, 36.2, -35], [10.5, 39.6, 70]]) {
    t.caja({ tam: [0.14, 0.035, 0.05], en: [X(lo), 0.012, Z(la)], gira: [0, gi, 0], color: '#6b4a2c' });
    t.caja({ tam: [0.05, 0.05, 0.03], en: [X(lo), 0.045, Z(la)], gira: [0, gi, 0], color: '#cfd6dd' });
  }
  t.caja({ tam: [0.9, 0.012, 0.05], en: [-0.9, 0.012, 0.58], gira: [0, -8, 0], color: '#e8c872', tinta: false });
  void ver;
  return p.fin();
});

function tonoCaja(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => c(v).toString(16).padStart(2, '0')).join('');
}
