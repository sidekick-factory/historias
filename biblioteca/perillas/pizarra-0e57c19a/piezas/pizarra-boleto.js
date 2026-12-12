// Boleto de lotería grande, de papel con imanes, para colgar de la pizarra: cabecera roja «LOTERÍA» y SEIS casillas numeradas
// (3 × 2). Origen: centro del boleto, trasera en z = 0 (pégalo 1,5 cm por delante de la pizarra); mira a +Z.
// partes: casilla0..casilla5 (disco blanco con su número; pivote en su centro: sirve para hacerlo «botar» con escala),
//         halo0..halo5 (la casilla ENCENDIDA: disco amarillo que emite, con rayos; oculto de entrada; `visible = true` la enciende).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';
import { F } from './pizarra-tiza.js';

const NUMS = [7, 12, 19, 25, 33, 41];
const CASILLAS = [[-0.46, 0.17], [0, 0.17], [0.46, 0.17], [-0.46, -0.27], [0, -0.27], [0.46, -0.27]];

function texNum(n, tinta) {
  return texturaPropia(`pz-num:${n}:${tinta}`, null, [128, 128], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = tinta; g.font = `900 ${n > 9 ? 78 : 92}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), w / 2, h / 2 + 5);
  });
}
function texRayos() {
  return texturaPropia('pz-rayos', null, [256, 256], (g, w, h) => {
    g.clearRect(0, 0, w, h); g.translate(w / 2, h / 2);
    for (let i = 0; i < 12; i++) {
      g.save(); g.rotate((i / 12) * Math.PI * 2); g.fillStyle = '#fff2a0';
      g.beginPath(); g.moveTo(0, 0); g.lineTo(-9, -110); g.lineTo(0, -126); g.lineTo(9, -110); g.closePath(); g.fill(); g.restore();
    }
    g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill();
  });
}
function texBoleto(W, H, titulo, pie) {
  const pw = Math.round(W * 400), ph = Math.round(H * 400);
  return texturaPropia(`pz-boleto:${titulo}:${pie}:${pw}`, null, [pw, ph], (g, w, h, r) => {
    g.fillStyle = '#fff3c6'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(150,110,40,${r.entre(0.02, 0.06)})`; g.fillRect(r() * w, r() * h, r.entre(2, 6), r.entre(1, 3)); }
    // cabecera
    g.fillStyle = '#d92b3a'; g.fillRect(0, 0, w, h * 0.27);
    g.fillStyle = '#ffd23f'; g.fillRect(0, h * 0.27, w, 8);
    g.fillStyle = '#ffffff'; g.font = `900 ${Math.round(h * 0.15)}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(titulo, w / 2, h * 0.14);
    for (const x of [0.1, 0.9]) { g.fillStyle = '#ffd23f'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 13 : 30; g.lineTo(w * x + Math.cos(a) * rr, h * 0.14 + Math.sin(a) * rr); } g.closePath(); g.fill(); }
    // pie
    g.fillStyle = '#2a2a55'; g.font = `900 ${Math.round(h * 0.062)}px ${F}`; g.textAlign = 'left'; g.fillText(pie, w * 0.07, h * 0.9);
    g.fillStyle = '#2a2a55'; for (let i = 0; i < 26; i++) g.fillRect(w * 0.62 + i * 8.2, h * 0.84, i % 3 ? 3 : 6, h * 0.12);
    // línea de puntos
    g.strokeStyle = '#b8892e'; g.lineWidth = 4; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(w * 0.05, h * 0.795); g.lineTo(w * 0.95, h * 0.795); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#8a5a33'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  });
}

registrar('pizarra_boleto', {
  mundo: 'dinero',
  desc: 'Boleto de lotería grande (1,55 × 1,5 m) con seis casillas numeradas encendibles. Origen en su centro, trasera en z = 0. partes.casilla0..5, partes.halo0..5 (ocultos: visible = true los enciende).',
  op: { ancho: 1.55, alto: 1.5, titulo: 'LOTERÍA', pie: 'ELIGE 6', encendidas: [] },
}, (o) => {
  const p = new Pieza('pizarra_boleto');
  const W = o.ancho, H = o.alto, T = 0.04;
  p.caja({ tam: [W, H, T], en: [0, 0, T / 2], centro: true, color: '#e9c97a' });
  p.plano({ tam: [W - 0.02, H - 0.02], en: [0, 0, T + 0.003], textura: texBoleto(W, H, o.titulo, o.pie), emite: true, fuerza: 0.95, tinta: false, sombra: false });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.065, alto: 0.035, lados: 12, en: [s * (W / 2 - 0.12), H / 2 - 0.1, T], gira: [90, 0, 0], color: '#e23b3b' });
    p.cilindro({ radio: 0.03, alto: 0.012, lados: 10, en: [s * (W / 2 - 0.12), H / 2 - 0.1, T + 0.035], gira: [90, 0, 0], color: '#ffd9d0', tinta: false });
  }
  CASILLAS.forEach(([x, y], i) => {
    const c = p.parte('casilla' + i, { en: [x, y, T + 0.02] });
    c.cilindro({ radio: 0.17, alto: 0.03, lados: 24, centro: true, gira: [90, 0, 0], color: '#ffffff' });
    c.plano({ tam: [0.3, 0.3], en: [0, 0, 0.018], textura: texNum(NUMS[i], '#26264f'), emite: true, fuerza: 0.9, tinta: false, alfa: 0.3, sombra: false });
    const h = p.parte('halo' + i, { en: [x, y, T + 0.045] });
    h.plano({ tam: [0.62, 0.62], en: [0, 0, 0.002], textura: texRayos(), emite: true, fuerza: 1.5, alfa: 0.3, tinta: false, sombra: false });
    h.cilindro({ radio: 0.2, alto: 0.03, lados: 24, centro: true, gira: [90, 0, 0], emite: '#ffc21a', fuerza: 1.3, color: '#ffc21a', tinta: false });
    h.plano({ tam: [0.3, 0.3], en: [0, 0, 0.02], textura: texNum(NUMS[i], '#3d1700'), emite: true, fuerza: 1.0, tinta: false, alfa: 0.3, sombra: false });
  });
  const g = p.fin();
  for (let i = 0; i < 6; i++) g.userData.partes['halo' + i].visible = o.encendidas.includes(i);   // en reposo: apagadas
  return g;
});
