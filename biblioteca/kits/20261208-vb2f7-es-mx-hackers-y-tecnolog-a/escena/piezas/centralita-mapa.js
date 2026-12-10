// Gran mapa luminoso de EE. UU. para la pared de la central (6 × 3,4 m, espalda en z = 0, origen en el centro).
// Las líneas entre ciudades (partes l0..l15) se encienden en cascada de costa este a costa oeste cada 5 s (u = t % 5);
// las ciudades (partes n0..n13) laten. Para mandarlo a mano, desde alFotograma: piezas.mapa.userData.partes.l3.visible = true.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const W = 6, H = 3.4;
const US = [[-124.7, 48.4], [-123.2, 48.3], [-122.8, 49], [-95.2, 49], [-95, 49.4], [-94.6, 48.7], [-89.6, 48], [-88.4, 48.3], [-84.8, 46.9], [-84.5, 46.5], [-83.5, 46], [-82.5, 45.3], [-82.5, 43], [-83.1, 42.1], [-82.5, 41.7], [-79, 42.8], [-79, 43.3], [-76.5, 43.6], [-76.3, 44.2], [-75, 45], [-71.5, 45], [-70.8, 45.4], [-70, 46.7], [-69.2, 47.4], [-68, 47.3], [-67.8, 45.7], [-67, 44.8], [-68.8, 44.3], [-70.2, 43.6], [-70.7, 42.9], [-70.6, 42.3], [-70, 41.8], [-71.5, 41.3], [-73.7, 40.9], [-74, 40.5], [-74, 39.5], [-75.1, 38.5], [-75.9, 37.2], [-75.7, 35.6], [-76.5, 34.7], [-78, 33.9], [-79.2, 33.1], [-80.9, 32], [-81.4, 30.7], [-80.5, 28.5], [-80.1, 26.8], [-80.4, 25.2], [-81.2, 25.2], [-82.1, 26.6], [-82.7, 28], [-82.9, 29.1], [-84, 30], [-85.3, 29.7], [-86.5, 30.4], [-88, 30.3], [-89.2, 30.2], [-89.4, 29], [-91, 29.2], [-92, 29.5], [-93.8, 29.7], [-94.8, 29.2], [-96.6, 28.3], [-97.4, 27], [-97.2, 25.9], [-99.1, 26.4], [-100.3, 28.3], [-101.4, 29.7], [-102.4, 29.8], [-103, 29], [-104.5, 29.7], [-105.8, 31.2], [-106.5, 31.8], [-108.2, 31.8], [-108.2, 31.3], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.5], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.5], [-124.4, 40.4], [-124.1, 43], [-124.1, 46.2], [-124.7, 48.4]];
const mx = (lon) => -2.7 + (lon + 125) * 0.0915;
const my = (lat) => 1.35 - (50 - lat) * 0.102;
const CIU = { seattle: [-122.3, 47.6], sf: [-122.4, 37.8], la: [-118.2, 34], phoenix: [-112, 33.4], denver: [-105, 39.7], dallas: [-96.8, 32.8], houston: [-95.4, 29.8], chicago: [-87.6, 41.9], atlanta: [-84.4, 33.7], miami: [-80.2, 25.8], nyc: [-74, 40.7], boston: [-71.1, 42.4], minneapolis: [-93.3, 45] };
const ENLACES = [['nyc', 'boston'], ['nyc', 'chicago'], ['nyc', 'atlanta'], ['chicago', 'minneapolis'], ['chicago', 'denver'], ['atlanta', 'dallas'], ['atlanta', 'miami'], ['minneapolis', 'seattle'], ['denver', 'sf'], ['dallas', 'houston'], ['dallas', 'phoenix'], ['denver', 'dallas'], ['phoenix', 'la'], ['la', 'sf'], ['sf', 'seattle'], ['chicago', 'dallas']];

function textura() {
  return texturaPropia('centralita-mapa-v1', null, [1200, 680], (g, w, h, r) => {
    const px = (lon) => (mx(lon) + W / 2) * 200, py = (lat) => (H / 2 - my(lat)) * 200;
    const fo = g.createLinearGradient(0, 0, 0, h); fo.addColorStop(0, '#0d2a78'); fo.addColorStop(1, '#071650');
    g.fillStyle = fo; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(90,200,255,0.16)'; g.lineWidth = 2;
    for (let x = 0; x <= w; x += 50) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += 50) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    // círculos de radar
    g.strokeStyle = 'rgba(90,200,255,0.18)'; g.lineWidth = 3;
    for (const rr of [140, 240, 340]) { g.beginPath(); g.arc(w * 0.5, h * 0.55, rr, 0, 7); g.stroke(); }
    const trazo = () => { g.beginPath(); US.forEach(([lo, la], i) => (i ? g.lineTo(px(lo), py(la)) : g.moveTo(px(lo), py(la)))); g.closePath(); };
    g.save(); g.shadowColor = '#37f2c2'; g.shadowBlur = 22; trazo(); g.fillStyle = '#2fd9c4'; g.fill(); g.restore();
    const ti = g.createLinearGradient(0, 0, w, 0); ti.addColorStop(0, '#2fd9c4'); ti.addColorStop(0.5, '#4fe39a'); ti.addColorStop(1, '#3fc8f0');
    trazo(); g.fillStyle = ti; g.fill();
    g.save(); trazo(); g.clip();
    // fronteras de estados (cuerdas al azar)
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 2.5;
    for (let i = 0; i < 16; i++) { g.beginPath(); const x0 = r.entre(120, 1100), y0 = r.entre(60, 560); g.moveTo(x0, y0); g.lineTo(x0 + r.entre(-160, 160), y0 + r.entre(-120, 120)); g.lineTo(x0 + r.entre(-260, 260), y0 + r.entre(-200, 200)); g.stroke(); }
    // manchas de color: zonas horarias
    for (const [lo, c] of [[-120, 'rgba(255,200,60,0.12)'], [-104, 'rgba(255,120,80,0.10)'], [-90, 'rgba(60,140,255,0.12)'], [-76, 'rgba(255,255,255,0.08)']]) { g.fillStyle = c; g.fillRect(px(lo), 0, 150, h); }
    g.restore();
    trazo(); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke();
    // rotulos
    g.fillStyle = '#7ff0ff'; g.font = '900 30px Nunito, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('LONG DISTANCE  ·  TRUNK LINES', 30, 34);
    g.fillStyle = '#ffd23f'; g.textAlign = 'right'; g.fillText('1969', w - 30, 34);
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.font = '800 22px Nunito, sans-serif'; g.textAlign = 'left';
    g.fillText('NEW YORK', px(-74) - 30, py(40.7) - 60); g.fillText('LOS ANGELES', px(-118.2) - 20, py(34) + 52);
    g.strokeStyle = '#ffc531'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  });
}

registrar('centralita_mapa', { mundo: 'comun', desc: 'Gran mapa luminoso de EE. UU. de 6 × 3,4 m con líneas entre ciudades que se encienden en cascada (partes l0..l15) y ciudades que laten (n0..n12). Espalda en z = 0.', op: { luz: true, fuerza: 1.5 } }, (o) => {
  const p = new Pieza('centralita_mapa');
  p.caja({ tam: [W + 0.34, H + 0.34, 0.1], en: [0, 0, 0.05], centro: true, color: '#d6283a' });
  p.caja({ tam: [W + 0.1, H + 0.1, 0.03], en: [0, 0, 0.1], centro: true, color: '#ffc531', funde: true });
  p.plano({ en: [0, 0, 0.12], tam: [W, H], textura: textura(), emite: true, fuerza: 1.0 });
  ENLACES.forEach(([a, b], i) => {
    const A = CIU[a], B = CIU[b];
    const x0 = mx(A[0]), y0 = my(A[1]), x1 = mx(B[0]), y1 = my(B[1]);
    const L = Math.hypot(x1 - x0, y1 - y0), ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    const l = p.parte('l' + i, { en: [(x0 + x1) / 2, (y0 + y1) / 2, 0.14], gira: [0, 0, ang] });
    l.caja({ tam: [L, 0.075, 0.03], centro: true, emite: i % 2 ? '#ffe45e' : '#ff4d2e', fuerza: 2.6, tinta: false, sombra: false });
  });
  Object.values(CIU).forEach(([lo, la], j) => {
    const n = p.parte('n' + j, { en: [mx(lo), my(la), 0.17] });
    n.esfera({ radio: 0.085, emite: '#fff3a0', fuerza: 3, tinta: false, sombra: false });
  });
  if (o.luz) p.luz({ en: [0, -0.4, 2.6], color: '#6fd8ff', fuerza: o.fuerza, alcance: 9 });
  p.anima((t, g) => {
    const u = ((t % 5) + 5) % 5, pt = g.userData.partes;
    for (let i = 0; i < ENLACES.length; i++) { const l = pt['l' + i]; if (l) l.visible = u > 0.3 + 0.24 * i; }
    for (let j = 0; j < 13; j++) { const n = pt['n' + j]; if (n) n.scale.setScalar(1 + 0.3 * Math.sin(t * 6 + j * 1.7)); }
  });
  return p.fin();
});
