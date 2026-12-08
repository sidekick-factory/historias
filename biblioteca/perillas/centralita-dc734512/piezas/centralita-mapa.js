// Mapa luminoso del mundo con la traza del rastreo (plató centralita).
// Origen = centro del mapa, espalda en z = 0, mira a +Z. 3,6 × 2,3 m de pantalla + marco.
// Animación: grupo.userData.hasta(k, tLocal) con k de 0 a 1 (0 = Berkeley, 1 = casita de Hannover con su pin y su rótulo).
import { Pieza, tex, texturaPropia, registrar, THREE } from '../motor/src/motor.js';

const W = 3.6, H = 2.3;
const LAT0 = -50, LAT1 = 78;
const miller = (lat) => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * (lat * Math.PI / 180)));
const Y0 = miller(LAT1), Y1 = miller(LAT0);
// lon/lat -> metros locales del mapa
const enMapa = (lon, lat) => { const fx = (lon + 180) / 360, fy = (Y0 - miller(lat)) / (Y0 - Y1); return [(fx - 0.5) * W, (0.5 - fy) * H]; };

const CONTINENTES = {
  na: [[-168, 66], [-157, 71], [-141, 70], [-120, 70], [-100, 68], [-88, 68], [-82, 64], [-92, 58], [-82, 53], [-78, 58], [-70, 60], [-62, 57], [-56, 52], [-66, 45], [-70, 42], [-76, 38], [-81, 31], [-80, 25], [-83, 29], [-90, 30], [-97, 27], [-97, 21], [-90, 21], [-87, 21], [-88, 16], [-83, 10], [-79, 8.5], [-86, 11], [-92, 15], [-105, 20], [-109, 25], [-114, 31], [-117, 33], [-121, 35], [-124, 40], [-124, 48], [-130, 55], [-138, 59], [-148, 60], [-158, 57], [-165, 55], [-158, 59], [-162, 63]],
  groenlandia: [[-55, 60], [-45, 60], [-20, 70], [-20, 80], [-45, 83], [-65, 80], [-70, 76], [-58, 70]],
  sa: [[-79, 9], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-35, -5], [-39, -13], [-41, -22], [-48, -26], [-58, -35], [-65, -41], [-68, -50], [-74, -50], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0], [-77, 4]],
  eurasia: [[-9, 37], [-9, 43], [-2, 43.5], [-1, 46], [-4, 48], [2, 51], [8, 54], [8, 57], [11, 59], [5, 59], [5, 62], [14, 68], [25, 71], [35, 69], [45, 68], [60, 69], [70, 73], [80, 73], [100, 77], [115, 74], [130, 72], [145, 72], [160, 70], [170, 69], [180, 66], [180, 64], [165, 60], [156, 52], [155, 59], [142, 59], [135, 54], [140, 48], [132, 43], [127, 40], [129, 35], [126, 35], [125, 39], [121, 39], [122, 32], [120, 27], [110, 21], [107, 17], [109, 12], [105, 9], [100, 13], [100, 7], [104, 1], [98, 8], [98, 16], [92, 22], [87, 21], [80, 15], [78, 8], [73, 16], [72, 21], [67, 25], [57, 25], [56, 27], [50, 30], [48, 29], [51, 25], [56, 24], [58, 20], [52, 16], [43, 13], [35, 28], [34, 31], [36, 36], [27, 37], [26, 40], [23, 40], [22, 37], [19, 41], [13, 45], [18, 40], [16, 38], [12, 42], [8, 44], [3, 43], [-1, 37]],
  africa: [[-17, 21], [-10, 30], [-6, 36], [10, 37], [11, 33], [20, 31], [32, 31], [34, 27], [43, 12], [51, 12], [42, 0], [40, -10], [40, -15], [35, -25], [27, -34], [20, -35], [14, -25], [12, -6], [9, 4], [-8, 4], [-17, 14]],
  australia: [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [130, -32], [115, -34]],
  britania: [[-5, 50], [1, 51], [2, 53], [-3, 56], [-3, 58], [-6, 57], [-5, 54], [-3, 53]],
  irlanda: [[-10, 52], [-6, 52], [-6, 55], [-9, 54.5]],
  islandia: [[-24, 64], [-14, 64], [-14, 66], [-22, 66]],
  japon: [[130, 32], [135, 34], [141, 36], [142, 42], [140, 41], [136, 36]],
  sumatra: [[95, 5], [103, -3], [106, -6], [101, -2]],
  borneo: [[109, 1], [114, 6], [119, 5], [117, -3], [111, -3]],
  madagascar: [[44, -25], [47, -25], [50, -15], [47, -13], [44, -17]],
  nz: [[172, -35], [178, -38], [174, -42], [168, -46], [172, -41]],
  canada: [[-120, 74], [-100, 76], [-85, 74], [-80, 70], [-100, 71], [-115, 72]],
};
const COL = { na: '#35c98a', canada: '#35c98a', groenlandia: '#9be8c0', sa: '#b6e04a', eurasia: '#2fd0a0', africa: '#f0c43c', australia: '#ff9f43' };

// ruta de la traza: Berkeley -> ... -> Hannover
const SALTOS = [[-122.3, 37.9], [-104.9, 39.7], [-87.6, 41.9], [-77, 38.9], [-50, 47], [-25, 54], [-5, 52.5], [9.7, 52.4]];
const HANNOVER = SALTOS[SALTOS.length - 1];
const N = 56;

function rutaMuestreada() {
  const pts = SALTOS.map(([lo, la]) => new THREE.Vector3(...enMapa(lo, la), 0));
  const curva = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const lista = [];
  for (let i = 0; i <= N; i++) lista.push(curva.getPointAt(i / N));
  // k de cada salto (por longitud de arco aproximada sobre la curva)
  const kSalto = [0];
  const total = curva.getLength();
  for (let s = 1; s < pts.length; s++) {
    let mejor = 0, d = 1e9;
    for (let i = 0; i <= 400; i++) { const q = curva.getPointAt(i / 400); const dd = q.distanceTo(pts[s]); if (dd < d) { d = dd; mejor = i / 400; } }
    kSalto.push(mejor);
  }
  kSalto[kSalto.length - 1] = 1;
  return { lista, kSalto, total };
}

function texMapa() {
  return texturaPropia('centralita_mapa_v2', null, [2048, 1310], (g, w, h) => {
    const px = (lon, lat) => [((lon + 180) / 360) * w, ((Y0 - miller(lat)) / (Y0 - Y1)) * h];
    // mar
    const mar = g.createLinearGradient(0, 0, 0, h);
    mar.addColorStop(0, '#0d3a9e'); mar.addColorStop(1, '#0a2470');
    g.fillStyle = mar; g.fillRect(0, 0, w, h);
    // retícula
    g.strokeStyle = 'rgba(120,190,255,0.35)'; g.lineWidth = 2;
    for (let lon = -180; lon <= 180; lon += 30) { const [x] = px(lon, 0); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let lat = -40; lat <= 70; lat += 20) { const [, y] = px(0, lat); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    // tierra
    g.lineJoin = 'round';
    for (const [nombre, poli] of Object.entries(CONTINENTES)) {
      g.beginPath();
      poli.forEach(([lo, la], i) => { const [x, y] = px(lo, la); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
      g.closePath();
      g.fillStyle = COL[nombre] || '#35c98a'; g.fill();
      g.strokeStyle = '#effff6'; g.lineWidth = 6; g.stroke();
    }
    // manchas de sombra para dar relieve de dibujo
    g.fillStyle = 'rgba(8,60,70,0.22)';
    for (const [lo, la, r] of [[-100, 45, 60], [20, 5, 70], [90, 55, 90], [-60, -12, 50], [135, -26, 36]]) { const [x, y] = px(lo, la); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    // blanco de Hannover: diana roja
    const [hx, hy] = px(...HANNOVER);
    g.strokeStyle = '#ff3b4e'; g.lineWidth = 7;
    g.beginPath(); g.arc(hx, hy, 44, 0, 7); g.stroke();
    g.beginPath(); g.arc(hx, hy, 22, 0, 7); g.stroke();
    // origen: Berkeley
    const [bx, by] = px(...SALTOS[0]);
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(bx, by, 16, 0, 7); g.fill();
    g.strokeStyle = '#ff3b4e'; g.lineWidth = 7; g.beginPath(); g.arc(bx, by, 30, 0, 7); g.stroke();
    g.font = '900 46px Nunito, sans-serif'; g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.strokeStyle = '#0a2470'; g.lineWidth = 9; g.strokeText('BERKELEY', bx + 44, by + 34); g.fillText('BERKELEY', bx + 44, by + 34);
    // cabecera de la pantalla
    g.fillStyle = 'rgba(0,10,40,0.55)'; g.fillRect(0, 0, w, 74);
    g.fillStyle = '#7dffb0'; g.font = '900 42px Nunito, sans-serif'; g.textAlign = 'left';
    g.fillText('TRACE  //  LIVE LINE', 34, 38);
    g.fillStyle = '#ff5d6c'; g.beginPath(); g.arc(w - 60, 38, 15, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.moveTo(0, 74); g.lineTo(w * 0.5, 74); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  });
}

registrar('centralita_mapa', {
  mundo: 'actual',
  desc: 'Mapa luminoso del mundo de 3,6 × 2,3 m con la traza del rastreo. userData.hasta(k, tLocal): k 0..1 (0 Berkeley, 1 casita + pin + rótulo HANNOVER).',
  op: { k: 0.3, rotulo: 'HANNOVER' },
}, (o) => {
  const p = new Pieza('centralita_mapa');
  const { lista, kSalto } = rutaMuestreada();
  const ZC = 0.095;

  // marco y trasera
  p.caja({ tam: [W + 0.34, H + 0.34, 0.1], en: [0, 0, 0], centro: true, color: '#1b2a63' });
  p.caja({ tam: [W + 0.1, H + 0.1, 0.04], en: [0, 0, 0.06], centro: true, color: '#ffc531' });
  p.plano({ tam: [W, H], en: [0, 0, 0.085], textura: texMapa(), emite: true, fuerza: 1.15, sombra: false });
  
  // pestañas laterales
  for (const sx of [-1, 1]) p.caja({ tam: [0.1, H + 0.5, 0.06], en: [sx * (W / 2 + 0.22), 0, 0.03], centro: true, color: '#c42a3a' });
  // repisa con rótulo inferior
  p.caja({ tam: [W + 0.4, 0.07, 0.2], en: [0, -H / 2 - 0.2, 0.1], centro: true, color: '#1b2a63' });
  for (let i = 0; i < 7; i++) p.esfera({ radio: 0.025, en: [-1.5 + i * 0.5, -H / 2 - 0.15, 0.2], color: ['#5cf2c2', '#ffd21f', '#ff5d6c'][i % 3], emite: ['#5cf2c2', '#ffd21f', '#ff5d6c'][i % 3], fuerza: 2.2, tinta: false, sombra: false, lados: 8 });

  // la traza, tramo a tramo
  const segs = [];
  for (let i = 0; i < N; i++) {
    const a = lista[i], b = lista[i + 1];
    const dx = b.x - a.x, dy = b.y - a.y, largo = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx) * 180 / Math.PI;
    const s = p.parte('t' + i, { en: [(a.x + b.x) / 2, (a.y + b.y) / 2, ZC], gira: [0, 0, ang] });
    s.caja({ tam: [largo + 0.012, 0.045, 0.03], centro: true, color: '#fff2a0', emite: '#ffd21f', fuerza: 2.0, tinta: false, sombra: false });
    segs.push(s);
  }
  // nodos de la ruta
  SALTOS.forEach(([lo, la], i) => {
    const [x, y] = enMapa(lo, la);
    const n = p.parte('nodo' + i, { en: [x, y, ZC + 0.02] });
    n.esfera({ radio: 0.055, color: '#ff3b6b', emite: '#ff3b6b', fuerza: 1.5, tinta: false, sombra: false, lados: 10 });
  });
  // cabeza luminosa que avanza
  const cab = p.parte('cabeza', { en: [lista[0].x, lista[0].y, ZC + 0.04] });
  cab.esfera({ radio: 0.065, color: '#ffffff', emite: '#fff6c0', fuerza: 2.0, tinta: false, sombra: false, lados: 12 });
  cab.luz({ en: [0, 0, 0.2], color: '#ffe27a', fuerza: 0.9, alcance: 2.6 });

  // casita con pin y rótulo (aparece al llegar)
  const [hx, hy] = enMapa(...HANNOVER);
  const cas = p.parte('casita', { en: [hx, hy, ZC + 0.02] });
  cas.caja({ tam: [0.2, 0.13, 0.1], en: [0, -0.02, 0], color: '#fff3d6' });
  cas.tejado({ tam: [0.28, 0.12, 0.12], en: [0, 0.11, 0], color: '#e0262f' });
  cas.caja({ tam: [0.05, 0.08, 0.02], en: [0, -0.02, 0.055], color: '#7a3b1e' });
  cas.caja({ tam: [0.05, 0.06, 0.05], en: [0.07, 0.17, -0.01], color: '#a22a2a' });
  cas.cilindro({ radio: 0.0, radio2: 0.065, alto: 0.17, lados: 10, en: [0, 0.3, 0.02], color: '#ff2d55', emite: '#ff2d55', fuerza: 1.6 });
  cas.esfera({ radio: 0.085, en: [0, 0.5, 0.02], color: '#ff2d55', emite: '#ff2d55', fuerza: 1.6 });
  cas.esfera({ radio: 0.03, en: [0, 0.52, 0.1], color: '#ffffff', emite: '#ffffff', fuerza: 1.5, tinta: false });
  cas.cartel({ texto: o.rotulo, tam: [1.05, 0.27], en: [0.76, 0.22, 0.04], fondo: '#e0262f', colorTexto: '#fff6dc' });
  cas.caja({ tam: [0.5, 0.03, 0.02], en: [0.28, 0.2, 0.03], centro: true, color: '#ffffff', tinta: false });

  const pon = (k, t = 0) => {
    const P = grupo.userData.partes;
    k = Math.max(0, Math.min(1, k));
    const n = Math.ceil(k * N - 1e-9);
    for (let i = 0; i < N; i++) P['t' + i].visible = i < n;
    SALTOS.forEach((_, i) => { P['nodo' + i].visible = k >= kSalto[i] - 1e-6 && i !== SALTOS.length - 1; });
    const f = k * N, i0 = Math.min(N - 1, Math.floor(f)), r = f - i0;
    const a = lista[i0], b = lista[Math.min(N, i0 + 1)];
    P.cabeza.position.set(a.x + (b.x - a.x) * r, a.y + (b.y - a.y) * r, ZC + 0.04);
    P.cabeza.scale.setScalar(1 + 0.18 * Math.sin(t * 14));
    P.cabeza.visible = k < 0.985;
    const llegada = k >= 0.97;
    P.casita.visible = llegada;
    if (llegada) {
      const q = Math.min(1, (k - 0.97) / 0.03);
      const e = 1 - Math.pow(1 - q, 3);
      P.casita.scale.setScalar(0.5 + 0.5 * e);
      P.casita.position.y = hy + 0.04 * Math.abs(Math.sin(t * 5)) * (k >= 1 ? 1 : 0);
    }
  };
  const grupo = p.fin();
  grupo.userData.hasta = pon;
  grupo.userData.reposo = () => pon(o.k);
  pon(o.k);
  return grupo;
});
