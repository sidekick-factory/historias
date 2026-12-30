// Retrato al óleo del «coronel Drake»: uniforme rojo, casco colonial, bigotes ENORMES; marco dorado y placa. Trasera en z=0, origen en el centro del lienzo.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

function lienzo() {
  return texturaPropia('londres-retrato-drake', null, [420, 560], (g, w, h) => {
    const fondo = g.createLinearGradient(0, 0, 0, h); fondo.addColorStop(0, '#2f6b4e'); fondo.addColorStop(1, '#173d33'); g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    // cortina y columna detrás
    g.fillStyle = '#8a1b2e'; g.beginPath(); g.moveTo(0, 0); g.lineTo(120, 0); g.quadraticCurveTo(70, 200, 0, 330); g.fill();
    g.fillStyle = '#e8c15a'; g.fillRect(w - 62, 0, 20, h * 0.5);
    const linea = (c = '#1c1018', a = 8) => { g.strokeStyle = c; g.lineWidth = a; g.lineJoin = 'round'; g.lineCap = 'round'; };
    // casaca roja con hombreras doradas
    g.fillStyle = '#c4202c'; linea(); g.beginPath(); g.moveTo(20, h); g.quadraticCurveTo(40, 350, 150, 322); g.lineTo(270, 322); g.quadraticCurveTo(380, 350, 400, h); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#f1e6c8'; g.beginPath(); g.moveTo(165, 318); g.lineTo(210, 372); g.lineTo(255, 318); g.closePath(); g.fill(); g.stroke();   // pañuelo
    g.fillStyle = '#f2c230';
    for (const [x, y] of [[196, 420], [196, 465], [196, 510]]) { g.beginPath(); g.arc(x + 14, y, 11, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = '#f2c230'; linea('#1c1018', 6);
    g.beginPath(); g.ellipse(90, 360, 52, 22, -0.35, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(330, 360, 52, 22, 0.35, 0, 7); g.fill(); g.stroke();
    // medallas
    for (let i = 0; i < 3; i++) { g.fillStyle = ['#2a57c9', '#f2c230', '#2e9a5a'][i]; g.fillRect(278 + i * 22, 400, 18, 30); g.fillStyle = '#f2c230'; g.beginPath(); g.arc(287 + i * 22, 442, 11, 0, 7); g.fill(); g.stroke(); }
    // cara
    linea(); g.fillStyle = '#f0b48e'; g.beginPath(); g.ellipse(w / 2, 232, 92, 104, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#e29a78'; g.beginPath(); g.ellipse(w / 2, 258, 22, 26, 0, 0, 7); g.fill();   // nariz
    // casco colonial
    g.fillStyle = '#efe4c4'; linea(); g.beginPath(); g.ellipse(w / 2, 150, 150, 36, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(w / 2 - 98, 148); g.quadraticCurveTo(w / 2, 4, w / 2 + 98, 148); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#c4202c'; g.fillRect(w / 2 - 92, 128, 184, 16); g.fillStyle = '#f2c230'; g.beginPath(); g.arc(w / 2, 58, 12, 0, 7); g.fill(); g.stroke();
    // cejas gruesas y ojos
    g.fillStyle = '#d8d8d8'; linea(); g.beginPath(); g.moveTo(w / 2 - 78, 196); g.quadraticCurveTo(w / 2 - 45, 164, w / 2 - 8, 192); g.lineTo(w / 2 - 12, 206); g.quadraticCurveTo(w / 2 - 45, 184, w / 2 - 74, 214); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(w / 2 + 78, 196); g.quadraticCurveTo(w / 2 + 45, 164, w / 2 + 8, 192); g.lineTo(w / 2 + 12, 206); g.quadraticCurveTo(w / 2 + 45, 184, w / 2 + 74, 214); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#fff'; linea('#1c1018', 5); for (const dx of [-42, 42]) { g.beginPath(); g.ellipse(w / 2 + dx, 224, 17, 13, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#1c1018'; g.beginPath(); g.arc(w / 2 + dx + 3, 225, 6, 0, 7); g.fill(); g.fillStyle = '#fff'; }
    // BIGOTES ENORMES (manillar canoso que sale de la cara)
    g.fillStyle = '#e4e4e4'; linea();
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(w / 2, 276);
      g.bezierCurveTo(w / 2 + s * 60, 250, w / 2 + s * 150, 290, w / 2 + s * 188, 262);
      g.bezierCurveTo(w / 2 + s * 214, 230, w / 2 + s * 206, 206, w / 2 + s * 186, 214);
      g.bezierCurveTo(w / 2 + s * 200, 250, w / 2 + s * 140, 322, w / 2 + s * 60, 316);
      g.bezierCurveTo(w / 2 + s * 24, 314, w / 2, 304, w / 2, 292);
      g.closePath(); g.fill(); g.stroke();
    }
    g.strokeStyle = '#9a9a9a'; g.lineWidth = 3; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(w / 2 + s * 20, 288 + i * 5); g.quadraticCurveTo(w / 2 + s * (90 + i * 20), 286 + i * 6, w / 2 + s * (150 + i * 12), 276 + i * 8); g.stroke(); }
    // boca
    linea('#1c1018', 6); g.beginPath(); g.moveTo(w / 2 - 22, 330); g.quadraticCurveTo(w / 2, 340, w / 2 + 22, 330); g.stroke();
    // veladura de óleo
    g.fillStyle = 'rgba(40,20,0,0.10)'; g.fillRect(0, 0, w, h);
  });
}

registrar('londres_retrato', {
  mundo: 'comun',
  desc: 'Retrato del «coronel Drake» (casco colonial, casaca roja, bigotes enormes) en marco dorado ornamentado con placa. Trasera en z=0, origen en el centro del lienzo.',
  op: { ancho: 1.0, alto: 1.33, marco: '#d9a21f', placa: 'CORONEL DRAKE' },
}, (o) => {
  const p = new Pieza('londres_retrato');
  const W = o.ancho, H = o.alto, g = 0.13;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.07], en: [0, 0, 0.035], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 1.1, H + g * 1.1, 0.04], en: [0, 0, 0.085], centro: true, color: '#7a4a12', funde: true });
  p.caja({ tam: [W + 0.04, H + 0.04, 0.03], en: [0, 0, 0.1], centro: true, color: o.marco, funde: true });
  // esquinas y remate del marco
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) p.esfera({ radio: 0.09, en: [sx * (W / 2 + g), sy * (H / 2 + g), 0.09], color: '#f2c94a', lados: 8 });
  p.esfera({ radio: 0.11, en: [0, H / 2 + g + 0.06, 0.08], color: '#f2c94a', lados: 8 });
  p.plano({ tam: [W, H], en: [0, 0, 0.118], textura: lienzo(), funde: true });
  p.caja({ tam: [0.56, 0.12, 0.03], en: [0, -H / 2 - g - 0.1, 0.03], centro: true, color: '#b88a1c' });
  p.cartel({ texto: o.placa, tam: [0.52, 0.09], fondo: '#2a1a14', colorTexto: '#f6d56a', borde: '#2a1a14', en: [0, -H / 2 - g - 0.1, 0.05] });
  return p.fin();
});
