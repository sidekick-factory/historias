// Pieza «campo-cofre»: el cofre del tesoro de Drake, grande (1,7 × 1,05 m), de madera con flejes de hierro, tapa abombada abierta
// y forro rojo. Por dentro es hueco. partes: tapa (gira en X), oro (montón de monedas, joyas, collar y reguero delante, con su luz;
// `partes.oro.visible = false` lo deja VACÍO), telarana (oculta por defecto: `visible = true` en el plano del cofre vacío).
// Mira a +Z; el origen es el centro de la base.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;
const ORO = '#f6c32c', ORO2 = '#d8961a';

function forro() {
  return texturaPropia('campo:forro-rojo:v1', null, 256, (g, w, h) => {
    g.fillStyle = '#a8202e'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#6e1220'; g.lineWidth = 4;
    for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 256, 256); g.stroke(); g.beginPath(); g.moveTo(i * 32, 256); g.lineTo(i * 32 + 256, 0); g.stroke(); }
    g.fillStyle = '#f6c32c';
    for (let x = 0; x <= 256; x += 64) for (let y = 0; y <= 256; y += 64) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  });
}

function telaraña() {
  return texturaPropia('campo:telarana:v1', null, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = 'rgba(245,245,255,0.95)'; g.lineWidth = 2.2; g.lineCap = 'round';
    const cx = 6, cy = 6, n = 7;
    for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 250, cy + Math.sin(a) * 250); g.stroke(); }
    for (let r = 30; r < 250; r += 30) { g.beginPath(); for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2), rr = r * (1 - 0.1 * ((i % 2) ? 1 : 0)); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
  });
}

registrar('campo-cofre', { mundo: 'comun', desc: 'Cofre del tesoro grande de madera con flejes y forro rojo; partes.tapa, partes.oro (apagable: queda hueco), partes.telarana (oculta).', op: { ancho: 1.7, color: '#9a5a2c', angulo: 108, oro: true } }, (o) => {
  const p = new Pieza('campo-cofre');
  const W = o.ancho, D = W * 0.62, H = W * 0.44, t = 0.07;
  const madera = tex.tablones({ color: o.color, tablas: 6, metros: 1.1, vertical: false });
  const HIERRO = '#4a4658';
  // caja hueca: fondo, cuatro paredes y suelo interior oscuro
  p.caja({ tam: [W, 0.06, D], en: [0, 0, 0], textura: madera });
  p.caja({ tam: [W, H, t], en: [0, 0, D / 2 - t / 2], textura: madera });
  p.caja({ tam: [W, H, t], en: [0, 0, -D / 2 + t / 2], textura: madera });
  p.caja({ tam: [t, H, D], en: [-W / 2 + t / 2, 0, 0], textura: madera });
  p.caja({ tam: [t, H, D], en: [W / 2 - t / 2, 0, 0], textura: madera });
  p.caja({ tam: [W - 2 * t, 0.02, D - 2 * t], en: [0, H * 0.55, 0], color: '#5a3318', tinta: false });
  p.caja({ tam: [W - 2 * t, H * 0.5, 0.02], en: [0, H * 0.55, D / 2 - t - 0.01], color: '#4a2812', tinta: false });
  // flejes y remaches
  for (const sx of [-1, 1]) p.caja({ tam: [0.12, H + 0.02, D + 0.04], en: [sx * (W / 2 - 0.14), 0, 0], color: HIERRO });
  p.caja({ tam: [W + 0.03, 0.1, D + 0.04], en: [0, H - 0.1, 0], color: HIERRO, tinta: false });
  p.caja({ tam: [W + 0.03, 0.1, D + 0.04], en: [0, 0.04, 0], color: HIERRO, tinta: false });
  for (const sx of [-1, 1]) for (const y of [0.12, H * 0.5, H - 0.1]) p.esfera({ radio: 0.026, en: [sx * (W / 2 - 0.14), y, D / 2 + 0.03], lados: 6, color: ORO });
  // cerradura de oro en el frente
  p.caja({ tam: [0.24, 0.3, 0.04], en: [0, H - 0.4, D / 2 + 0.03], color: ORO, emite: ORO, fuerza: 0.3 });
  p.cilindro({ radio: 0.04, alto: 0.05, lados: 8, en: [0, H - 0.3, D / 2 + 0.06], gira: [90, 0, 0], centro: true, color: '#3a2a10' });
  // tapa
  const tapa = p.parte('tapa', { en: [0, H, -D / 2], gira: [-o.angulo, 0, 0] });
  tapa.cilindro({ radio: D / 2, alto: W, lados: 16, arco: 180, en: [W / 2, 0, D / 2], gira: [0, 0, 90], textura: madera });
  tapa.caja({ tam: [W, 0.03, D], en: [0, 0, D / 2], textura: forro(), tinta: false });
  for (const sx of [-1, 1]) tapa.cilindro({ radio: D / 2 + 0.014, alto: 0.12, lados: 16, arco: 180, en: [sx * (W / 2 - 0.14) + 0.06, 0, D / 2], gira: [0, 0, 90], color: HIERRO, tinta: false });
  tapa.cilindro({ radio: D / 2 + 0.01, alto: 0.1, lados: 16, arco: 180, en: [0.05, 0, D / 2], gira: [0, 0, 90], color: HIERRO, tinta: false });
  // forro de la tapa: marco dorado, remaches y un medallón
  for (const sx of [-1, 1]) tapa.caja({ tam: [0.07, 0.02, D - 0.14], en: [sx * (W / 2 - 0.1), -0.005, D / 2], color: ORO, emite: ORO, fuerza: 0.3, tinta: false });
  for (const sz of [0.07, D - 0.07]) tapa.caja({ tam: [W - 0.2, 0.02, 0.07], en: [0, -0.005, sz], color: ORO, emite: ORO, fuerza: 0.3, tinta: false });
  // oro
  const oro = p.parte('oro');
  const r = azar(11);
  const ALTO = W * 0.5 * 0.8, ZE = D / W * 0.95;
  oro.esfera({ radio: W * 0.5, en: [0, H * 0.5, 0], escala: [1, 0.8, ZE], media: true, lados: 14, color: '#b9780f', emite: '#d8961a', fuerza: 0.25 });
  for (let i = 0; i < 110; i++) {
    const a = r() * Math.PI * 2, u = Math.sqrt(r()) * 0.93;
    const x = Math.cos(a) * u * W * 0.5, z = Math.sin(a) * u * W * 0.5 * ZE, y = H * 0.5 + ALTO * Math.sqrt(1 - u * u);
    oro.cilindro({ radio: r.entre(0.055, 0.085), alto: 0.022, lados: 10, en: [x, y + 0.005, z], gira: [r.entre(-60, 60), r() * 360, r.entre(-60, 60)], color: i % 3 ? ORO : '#ffd95a', emite: ORO, fuerza: 0.6, tinta: i % 3 === 0 });
  }
  // joyas y collar de perlas
  const gemas = [['#e8284a', -0.36, 0.1], ['#2fd08a', 0.28, 0.14], ['#3d8bff', -0.05, -0.12], ['#b06cff', 0.45, -0.06]];
  for (const [c, x, z] of gemas) oro.esfera({ radio: 0.06, en: [x * W, H * 0.5 + ALTO * Math.sqrt(Math.max(0.05, 1 - Math.pow(x / 0.5, 2) - Math.pow(z * D / (W * 0.5 * ZE), 2))) + 0.05, z * D], lados: 5, plana: true, color: c, emite: c, fuerza: 0.9 });
  oro.tubo({ puntos: [[-0.55, H * 0.5 + 0.12, D / 2 - 0.1], [-0.5, H * 0.5 + 0.0, D / 2 + 0.14], [-0.3, H * 0.5 - 0.15, D / 2 + 0.18], [-0.1, H * 0.5 - 0.05, D / 2 + 0.1]], radio: 0.022, lados: 6, color: '#fff2e0', emite: '#fff2e0', fuerza: 0.3 });
  // reguero de monedas delante del cofre
  for (let i = 0; i < 20; i++) {
    const x = r.entre(-W * 0.62, W * 0.62), z = D / 2 + r.entre(0.15, 0.75);
    oro.cilindro({ radio: r.entre(0.06, 0.08), alto: 0.02, lados: 10, en: [x, 0.012, z], gira: [r.entre(-12, 12), r() * 360, 0], color: i % 3 ? ORO : ORO2, emite: ORO, fuerza: 0.5 });
  }
  oro.esfera({ radio: 0.34, en: [W * 0.4, 0.0, D / 2 + 0.35], media: true, escala: [1, 0.5, 0.8], lados: 10, color: ORO, emite: ORO, fuerza: 0.5 });
  oro.luz({ en: [0, H + 0.8, 0.7], color: '#ffd76a', fuerza: 1.6, alcance: 5 });
  // telaraña (oculta)
  const tela = p.parte('telarana', { en: [-W / 2 + t + 0.02, H + 0.0, D / 2 - 0.02] });
  tela.plano({ tam: [0.75, 0.75], en: [0.375, 0.375 - 0.0, 0], textura: telaraña(), alfa: 0.5, letrero: true, sombra: false, tinta: false });
  const g = p.fin();
  g.userData.partes.telarana.visible = false;
  return g;
});
