import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

// Retrato oficial del káiser: casco con pincho, bigote en puntas hacia arriba, uniforme azul con medallas y banda.
function lienzo() {
  return texturaPropia('despacho-kaiser', null, [384, 512], (g, w, h) => {
    const fondo = g.createLinearGradient(0, 0, 0, h); fondo.addColorStop(0, '#5a3a2a'); fondo.addColorStop(1, '#2b1a14');
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,214,140,0.18)'; g.beginPath(); g.ellipse(w / 2, h * 0.38, 150, 190, 0, 0, 7); g.fill();
    // hombros y uniforme
    g.fillStyle = '#26407e'; g.beginPath(); g.moveTo(10, h); g.quadraticCurveTo(30, h * 0.66, w / 2 - 70, h * 0.6); g.lineTo(w / 2 + 70, h * 0.6); g.quadraticCurveTo(w - 30, h * 0.66, w - 10, h); g.fill();
    g.fillStyle = '#c9ccd6'; g.fillRect(w / 2 - 6, h * 0.62, 12, h); // botonadura
    g.fillStyle = '#d4a017'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(w / 2 - 22, h * 0.7 + i * 34, 5, 0, 7); g.arc(w / 2 + 22, h * 0.7 + i * 34, 5, 0, 7); g.fill(); }
    // banda negra y blanca
    g.strokeStyle = '#f2f2f2'; g.lineWidth = 16; g.beginPath(); g.moveTo(40, h * 0.74); g.lineTo(w - 70, h * 0.98); g.stroke();
    g.strokeStyle = '#151515'; g.lineWidth = 6; g.beginPath(); g.moveTo(40, h * 0.74); g.lineTo(w - 70, h * 0.98); g.stroke();
    // medallas
    for (const [x, y, c] of [[70, h * 0.74, '#e6b422'], [100, h * 0.78, '#d9d9e0'], [w - 90, h * 0.76, '#e6b422']]) {
      g.fillStyle = c; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); g.strokeStyle = '#7a5a10'; g.lineWidth = 3; g.stroke();
    }
    // charreteras doradas
    g.fillStyle = '#e6b422'; g.fillRect(w / 2 - 150, h * 0.64, 70, 14); g.fillRect(w / 2 + 80, h * 0.64, 70, 14);
    // cuello rojo
    g.fillStyle = '#b3202a'; g.fillRect(w / 2 - 50, h * 0.55, 100, 36);
    // cara
    g.fillStyle = '#f3c9a4'; g.strokeStyle = '#2a1a14'; g.lineWidth = 6; g.beginPath(); g.ellipse(w / 2, h * 0.4, 70, 86, 0, 0, 7); g.fill(); g.stroke();
    // casco: calota plateada con pincho dorado y cinta
    g.fillStyle = '#d7dbe6'; g.beginPath(); g.moveTo(w / 2 - 80, h * 0.32); g.quadraticCurveTo(w / 2, h * 0.04, w / 2 + 80, h * 0.32); g.lineTo(w / 2 + 72, h * 0.3); g.quadraticCurveTo(w / 2, h * 0.19, w / 2 - 72, h * 0.3); g.fill(); g.stroke();
    g.fillStyle = '#d7dbe6'; g.beginPath(); g.moveTo(w / 2 - 84, h * 0.33); g.quadraticCurveTo(w / 2, h * 0.02, w / 2 + 84, h * 0.33); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#e6b422'; g.fillRect(w / 2 - 6, h * 0.04, 12, 36); g.beginPath(); g.moveTo(w / 2, h * 0.0); g.lineTo(w / 2 - 8, h * 0.04); g.lineTo(w / 2 + 8, h * 0.04); g.fill();
    g.fillStyle = '#e6b422'; g.beginPath(); g.ellipse(w / 2, h * 0.17, 17, 20, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#151515'; g.fillRect(w / 2 - 82, h * 0.305, 164, 14);
    // ojos, cejas
    g.fillStyle = '#1c1420'; g.beginPath(); g.ellipse(w / 2 - 28, h * 0.385, 7, 9, 0, 0, 7); g.ellipse(w / 2 + 28, h * 0.385, 7, 9, 0, 0, 7); g.fill();
    g.strokeStyle = '#5a4630'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2 - 44, h * 0.36); g.lineTo(w / 2 - 14, h * 0.355); g.moveTo(w / 2 + 14, h * 0.355); g.lineTo(w / 2 + 44, h * 0.36); g.stroke();
    // bigote del káiser, con las puntas hacia arriba
    g.fillStyle = '#5a4630'; g.strokeStyle = '#2a1a14'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(w / 2, h * 0.445); g.quadraticCurveTo(w / 2 - 40, h * 0.455, w / 2 - 62, h * 0.405); g.quadraticCurveTo(w / 2 - 30, h * 0.48, w / 2, h * 0.47); g.quadraticCurveTo(w / 2 + 30, h * 0.48, w / 2 + 62, h * 0.405); g.quadraticCurveTo(w / 2 + 40, h * 0.455, w / 2, h * 0.445); g.fill(); g.stroke();
    g.strokeStyle = '#7a3a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(w / 2 - 14, h * 0.495); g.quadraticCurveTo(w / 2, h * 0.505, w / 2 + 14, h * 0.495); g.stroke();
  }, 1);
}

registrar('despacho_kaiser', { mundo: 'comun', desc: 'Retrato oficial del káiser Guillermo II (casco con pincho, bigote en puntas, medallas) en marco dorado ancho: trasera en z=0, origen en su centro.', op: { ancho: 0.95, alto: 1.25, marco: '#d9a21f' } }, (o) => {
  const p = new Pieza('despacho_kaiser');
  const W = o.ancho, H = o.alto, g = 0.1;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.06], en: [0, 0, 0.03], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 0.8, H + g * 0.8, 0.03], en: [0, 0, 0.07], centro: true, color: '#8a5a12', funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.088], textura: lienzo(), funde: true });
  p.caja({ tam: [0.5, 0.1, 0.07], en: [0, H / 2 + g + 0.04, 0.04], centro: true, color: o.marco });
  p.esfera({ radio: 0.07, en: [0, H / 2 + g + 0.12, 0.05], lados: 8, color: '#f2c230', funde: true });
  return p.fin();
});
