// Pieza «campo-caballete»: caballete de pintor de madera con el retrato al óleo de Francis Drake (gorguera blanca, sombrero de plumas,
// perilla, pendiente de oro y galeón al fondo) en marco dorado. Alto 2,3 m; el lienzo de 1,05 × 1,35 m mira a +Z. Origen: centro de la base.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

function retrato() {
  return texturaPropia('campo:retrato-drake:v2', null, [512, 656], (g, w, h) => {
    // fondo: cortina roja y ventana al mar
    const fondo = g.createLinearGradient(0, 0, 0, h); fondo.addColorStop(0, '#1c5a6e'); fondo.addColorStop(1, '#0f3342');
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8c1d2a'; g.fillRect(0, 0, 120, h); g.fillStyle = '#a82636';
    for (let i = 0; i < 3; i++) g.fillRect(14 + i * 34, 0, 14, h);
    g.fillStyle = '#7fd0f0'; g.fillRect(350, 40, 140, 100);   // ventana
    g.fillStyle = '#2e86c8'; g.fillRect(350, 100, 140, 40);
    g.fillStyle = '#f6efe0'; g.beginPath(); g.moveTo(420, 52); g.lineTo(420, 108); g.lineTo(450, 108); g.closePath(); g.fill();
    g.fillStyle = '#7a4a28'; g.fillRect(398, 108, 54, 10);
    g.strokeStyle = '#3a2416'; g.lineWidth = 6; g.strokeRect(350, 40, 140, 100); g.beginPath(); g.moveTo(420, 40); g.lineTo(420, 140); g.stroke();
    // jubón negro con botones de oro y banda roja
    g.fillStyle = '#24202c'; g.beginPath(); g.moveTo(90, h); g.quadraticCurveTo(110, 420, 256, 410); g.quadraticCurveTo(402, 420, 430, h); g.closePath(); g.fill();
    g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(130, h); g.lineTo(190, 430); g.lineTo(240, 430); g.lineTo(200, h); g.closePath(); g.fill();
    g.fillStyle = '#f2c230'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(300, 480 + i * 42, 8, 0, 7); g.fill(); }
    // gorguera
    g.fillStyle = '#fbf7ee'; g.strokeStyle = '#b8b0a0'; g.lineWidth = 3;
    for (let i = 0; i < 17; i++) { const a = Math.PI * (0.05 + i * 0.055 * 1.0); const x = 256 + Math.cos(a) * 118, y = 392 + Math.sin(a) * 46; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); g.stroke(); }
    g.beginPath(); g.ellipse(256, 380, 104, 34, 0, 0, 7); g.fill();
    // cara
    g.fillStyle = '#f2c79e'; g.strokeStyle = '#7a4a2c'; g.lineWidth = 4;
    g.beginPath(); g.ellipse(256, 290, 92, 106, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#ee9a86'; g.globalAlpha = 0.55; g.beginPath(); g.arc(196, 316, 20, 0, 7); g.arc(316, 316, 20, 0, 7); g.fill(); g.globalAlpha = 1;
    // orejas y pendiente
    g.fillStyle = '#f2c79e'; g.beginPath(); g.ellipse(164, 296, 14, 24, 0, 0, 7); g.ellipse(348, 296, 14, 24, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#f6c32c'; g.beginPath(); g.arc(164, 330, 11, 0, 7); g.fill(); g.strokeStyle = '#b8860b'; g.lineWidth = 3; g.stroke();
    // ojos y cejas
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(220, 270, 17, 12, 0, 0, 7); g.ellipse(292, 270, 17, 12, 0, 0, 7); g.fill();
    g.fillStyle = '#2a1a0e'; g.beginPath(); g.arc(222, 271, 8, 0, 7); g.arc(294, 271, 8, 0, 7); g.fill();
    g.strokeStyle = '#5a2d12'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(198, 246); g.lineTo(240, 250); g.moveTo(314, 246); g.lineTo(272, 250); g.stroke();
    // nariz
    g.strokeStyle = '#a8663c'; g.lineWidth = 5; g.beginPath(); g.moveTo(258, 276); g.quadraticCurveTo(278, 312, 252, 318); g.stroke();
    // bigote y perilla
    g.fillStyle = '#8a4a1c'; g.beginPath(); g.moveTo(256, 326); g.quadraticCurveTo(210, 312, 178, 340); g.quadraticCurveTo(212, 352, 256, 340); g.quadraticCurveTo(300, 352, 334, 340); g.quadraticCurveTo(302, 312, 256, 326); g.fill();
    g.beginPath(); g.moveTo(222, 358); g.quadraticCurveTo(256, 346, 290, 358); g.quadraticCurveTo(284, 410, 256, 424); g.quadraticCurveTo(228, 410, 222, 358); g.fill();
    g.strokeStyle = '#b8643a'; g.lineWidth = 4; g.beginPath(); g.moveTo(238, 346); g.quadraticCurveTo(256, 356, 274, 346); g.stroke();
    // sombrero de ala ancha con plumas
    g.fillStyle = '#5a1620'; g.strokeStyle = '#2a0a10'; g.lineWidth = 4;
    g.beginPath(); g.ellipse(256, 196, 190, 40, -0.05, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(150, 190); g.quadraticCurveTo(160, 70, 256, 66); g.quadraticCurveTo(354, 70, 366, 190); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#f6c32c'; g.fillRect(156, 156, 208, 20);
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(340, 130); g.quadraticCurveTo(470, 40, 480, 170); g.quadraticCurveTo(420, 110, 340, 150); g.fill(); g.strokeStyle = '#b8b0a0'; g.stroke();
    g.fillStyle = '#e8473a'; g.beginPath(); g.moveTo(330, 120); g.quadraticCurveTo(420, 10, 470, 100); g.quadraticCurveTo(410, 70, 340, 140); g.fill();
    // placa
    g.fillStyle = '#d9a52a'; g.fillRect(166, 600, 180, 34); g.strokeStyle = '#6a4a0a'; g.lineWidth = 3; g.strokeRect(166, 600, 180, 34);
    g.fillStyle = '#3a2a0a'; g.font = '800 22px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('F. DRAKE', 256, 618);
  });
}

registrar('campo-caballete', { mundo: 'comun', desc: 'Caballete de pintor con el retrato de Francis Drake (pirata con gorguera y sombrero de plumas) en marco dorado; 2,3 m de alto.', op: { madera: '#8a5a33', marco: '#e0a826' } }, (o) => {
  const p = new Pieza('campo-caballete');
  const cy = 1.4, lw = 1.05, lh = 1.35;
  // patas: dos delanteras abiertas y una trasera
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 0.66, 0, 0.28], [s * 0.4, 2.25, -0.1]], radio: 0.045, lados: 6, curva: false, color: o.madera });
  p.tubo({ puntos: [[0, 0, -0.8], [0, 2.1, -0.15]], radio: 0.04, lados: 6, curva: false, color: tono(o.madera, 0.85) });
  for (const [y, k] of [[0.8, 0.2], [1.9, 0.12]]) p.caja({ tam: [1.1 - k, 0.06, 0.06], en: [0, y, -0.12], color: o.madera });
  p.caja({ tam: [1.25, 0.06, 0.26], en: [0, 0.62, 0.24], color: tono(o.madera, 1.1) });   // bandeja
  // lienzo y marco
  const m = 0.11;
  p.caja({ tam: [lw + m * 2, lh + m * 2, 0.07], en: [0, cy, 0.06], centro: true, color: o.marco });
  p.caja({ tam: [lw + m * 1.2, lh + m * 1.2, 0.08], en: [0, cy, 0.065], centro: true, color: tono(o.marco, 0.72) });
  p.plano({ tam: [lw, lh], en: [0, cy, 0.108], textura: retrato(), letrero: true, sombra: false });
  p.caja({ tam: [lw + m * 2.2, 0.06, 0.1], en: [0, cy + lh / 2 + m, 0.1], centro: true, color: tono(o.marco, 1.12) });
  return p.fin();
});
