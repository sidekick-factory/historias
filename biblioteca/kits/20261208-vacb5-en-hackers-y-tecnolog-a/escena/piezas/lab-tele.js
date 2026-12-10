// Televisor de pared del laboratorio con pantalla propia legible de cerca.
//   tipo 'uso'   → «USO TOTAL»: gráfica que sube y un contador.
//   tipo 'cobro' → «COBRO»: tabla de cuentas con monedas; una fila con la silueta del intruso y «—».
// Espalda en z = 0 (de pared), base en y = 0 (súbela con `en`), mira a +Z.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const F = 'Nunito';
const redondo = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const moneda = (g, x, y, R) => {
  g.fillStyle = '#b8860b'; g.beginPath(); g.arc(x, y + 2, R, 0, 7); g.fill();
  g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  g.strokeStyle = '#fff2a8'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, R * 0.72, 0, 7); g.stroke();
  g.fillStyle = '#9a6a00'; g.font = `900 ${R * 1.2}px ${F}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('¢', x, y + 2);
};

const uso = () => texturaPropia('lab_tele_uso', null, [640, 400], (g, w, h) => {
  g.fillStyle = '#0a1a3a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#16377a'; g.fillRect(0, 0, w, 92);
  g.fillStyle = '#ffe066'; g.font = `900 66px ${F}, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('USO TOTAL', 28, 50);
  g.fillStyle = '#04122a'; redondo(g, 440, 14, 190, 66, 12); g.fill();
  g.fillStyle = '#5cf2c2'; g.font = `900 52px ${F}, sans-serif`; g.textAlign = 'center'; g.fillText('00:09', 535, 50);
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2;
  for (let i = 0; i < 5; i++) { const y = 120 + i * 56; g.beginPath(); g.moveTo(30, y); g.lineTo(w - 24, y); g.stroke(); }
  const pts = []; for (let i = 0; i < 11; i++) { const t = i / 10; pts.push([40 + t * (w - 80), h - 34 - (Math.pow(t, 1.9) * 0.82 + 0.06 + (i % 2 ? 0.03 : -0.02)) * (h - 150)]); }
  g.fillStyle = 'rgba(92,242,194,0.25)'; g.beginPath(); g.moveTo(pts[0][0], h - 34); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(pts[10][0], h - 34); g.fill();
  g.strokeStyle = '#5cf2c2'; g.lineWidth = 11; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(pts[10][0], pts[10][1], 13, 0, 7); g.fill();
});

const cobro = () => texturaPropia('lab_tele_cobro', null, [640, 400], (g, w, h) => {
  g.fillStyle = '#0a2438'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1b6d6a'; g.fillRect(0, 0, w, 92);
  g.fillStyle = '#ffffff'; g.font = `900 66px ${F}, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('COBRO', 28, 50);
  moneda(g, 560, 46, 34); moneda(g, 500, 46, 26);
  const filas = [['ASTRO', '12,50'], ['ROSA', '8,25'], ['TEO', '31,00'], ['LILA', '4,75'], ['???', '—']];
  filas.forEach(([n, v], i) => {
    const y = 102 + i * 58, vacia = i === 4;
    g.fillStyle = vacia ? '#7a1430' : (i % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.13)'); redondo(g, 14, y, w - 28, 52, 10); g.fill();
    if (vacia) { g.strokeStyle = '#ff5d73'; g.lineWidth = 4; redondo(g, 14, y, w - 28, 52, 10); g.stroke(); }
    if (!vacia) moneda(g, 52, y + 26, 19);
    else { // silueta del intruso encapuchado
      g.fillStyle = '#3b2468'; g.beginPath(); g.arc(52, y + 26, 22, 0, 7); g.fill();
      g.fillStyle = '#12091f'; g.beginPath(); g.arc(54, y + 28, 12, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(49, y + 27, 4, 0, 7); g.arc(60, y + 27, 4, 0, 7); g.fill();
    }
    g.fillStyle = vacia ? '#ffd2da' : '#e6f4ff'; g.font = `900 36px ${F}, sans-serif`; g.textAlign = 'left'; g.fillText(n, 96, y + 28);
    g.textAlign = 'right'; g.font = `900 ${vacia ? 58 : 36}px ${F}, sans-serif`; g.fillStyle = vacia ? '#ffe066' : '#5cf2c2';
    g.fillText(vacia ? v : '$ ' + v, w - 36, y + (vacia ? 30 : 28));
  });
});

registrar('lab_tele', { mundo: 'comun', desc: 'Televisor de pared (espalda en z=0): tipo "uso" («USO TOTAL», gráfica y contador) o "cobro" («COBRO», cuentas con monedas y una fila vacía «—»).', op: { tipo: 'uso', ancho: 1.3, luz: true, fuerza: 1.5, colorLuz: '#9fc6ff', color: '#1c1f2a' } }, (o) => {
  const p = new Pieza('lab_tele');
  const w = o.ancho, h = w * 0.625;
  p.caja({ tam: [w + 0.07, h + 0.07, 0.05], en: [0, 0, 0.025], color: o.color });
  p.plano({ tam: [w, h], en: [0, h / 2 + 0.035, 0.0535], textura: o.tipo === 'cobro' ? cobro() : uso(), emite: true, fuerza: 1.45 });
  p.caja({ tam: [0.05, 0.012, 0.012], en: [w / 2 - 0.05, 0.007, 0.054], emite: '#ff3b30', fuerza: 3, sombra: false });
  if (o.luz) p.luz({ en: [0, h / 2, 0.9], color: o.colorLuz, fuerza: o.fuerza, alcance: 4.5 });
  return p.fin();
});
