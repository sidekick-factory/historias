// Ordenador de sobremesa con la pantalla ROJA de rescate (calavera + «PAGUE $300»). Misma medida y mismo origen que
// el `ordenador` del kit, para ponerlo exactamente en el mismo sitio (y = tablero de la mesa).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texRescate(texto, semilla) {
  return texturaPropia('oficina-rescate:' + texto + ':' + semilla, null, [512, 320], (g, w, h, r) => {
    g.fillStyle = '#c1121f'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, 0, w, 30);
    for (let i = 0; i < 3; i++) { g.fillStyle = ['#ffd166', '#ffffff', '#ffffff'][i]; g.beginPath(); g.arc(18 + i * 20, 15, 6, 0, 7); g.fill(); }
    // calavera
    const cx = w * 0.5, cy = 112;
    g.fillStyle = '#fff6e8'; g.beginPath(); g.ellipse(cx, cy - 6, 62, 54, 0, 0, 7); g.fill();
    g.fillRect(cx - 36, cy + 30, 72, 34);
    g.fillStyle = '#c1121f';
    g.beginPath(); g.ellipse(cx - 24, cy - 6, 15, 18, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(cx + 24, cy - 6, 15, 18, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(cx, cy + 12); g.lineTo(cx - 8, cy + 30); g.lineTo(cx + 8, cy + 30); g.closePath(); g.fill();
    for (let i = -2; i <= 2; i++) g.fillRect(cx + i * 14 - 2, cy + 40, 4, 24);
    // huesos cruzados
    g.strokeStyle = '#fff6e8'; g.lineWidth = 12; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx - 90, cy + 40); g.lineTo(cx - 50, cy + 62); g.moveTo(cx + 90, cy + 40); g.lineTo(cx + 50, cy + 62); g.stroke();
    // texto
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let tam = 64; g.font = `900 ${tam}px sans-serif`;
    while (g.measureText(texto).width > w - 50 && tam > 16) { tam -= 4; g.font = `900 ${tam}px sans-serif`; }
    g.fillText(texto, cx, 250);
    g.fillStyle = '#ffd166'; g.fillRect(40, 288, w - 80, 8);
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.55, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  }, semilla);
}

registrar('oficina_pcrojo', {
  mundo: 'actual',
  desc: 'Ordenador con pantalla roja de rescate (calavera y «PAGUE $300»); mismo tamaño y origen que `ordenador`, para alternar con él.',
  op: { texto: 'PAGUE $300', ancho: 0.62, color: '#2e3140', torre: true, teclado: true, luz: false, colorLuz: '#ff4a3a', fuerza: 1.5, semilla: 1 },
}, (o) => {
  const p = new Pieza('oficina_pcrojo');
  const w = o.ancho, h = w * 0.6;
  p.cilindro({ radio: 0.11, alto: 0.018, lados: 14, color: o.color });
  p.caja({ tam: [0.05, 0.16, 0.035], en: [0, 0.018, -0.02], color: '#454a5e' });
  p.caja({ tam: [w, h, 0.035], en: [0, 0.14, 0], color: o.color });
  p.plano({ tam: [w - 0.045, h - 0.05], en: [0, 0.14 + h / 2 + 0.004, 0.019], textura: texRescate(o.texto, o.semilla), emite: true, fuerza: 1.9 });
  if (o.teclado) {
    p.caja({ tam: [0.42, 0.022, 0.14], en: [-0.04, 0, 0.26], gira: [4, 0, 0], color: '#d9dce4' });
    for (let f = 0; f < 3; f++) p.caja({ tam: [0.38, 0.008, 0.03], en: [-0.04, 0.024, 0.22 + f * 0.04], gira: [4, 0, 0], color: '#f6f6f8', funde: true });
    p.esfera({ radio: 0.035, achata: 0.55, lados: 10, en: [0.27, 0.014, 0.27], escala: [0.8, 1, 1.3], color: '#f0f0f4' });
  }
  if (o.torre) {
    const x = w / 2 + 0.2;
    p.caja({ tam: [0.19, 0.42, 0.4], en: [x, 0, -0.02], color: o.color });
    p.caja({ tam: [0.15, 0.3, 0.012], en: [x, 0.09, 0.181], color: '#454a5e' });
    p.cilindro({ radio: 0.018, alto: 0.012, centro: true, gira: [90, 0, 0], lados: 10, en: [x + 0.05, 0.36, 0.186], emite: '#ff3b30', fuerza: 2.6, sombra: false });
  }
  if (o.luz) p.luz({ en: [0, 0.4, 0.55], color: o.colorLuz, fuerza: o.fuerza, alcance: 4.5 });
  return p.fin();
});
