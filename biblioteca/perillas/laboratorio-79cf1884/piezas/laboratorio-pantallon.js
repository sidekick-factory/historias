// Pantalla grande de la sala: cabecera roja «ACCESS DENIED», filas de intentos rechazados y un contador gordo «x450».
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

function texPantallon({ titulo, contador, filas, semilla }) {
  return texturaPropia('lab-pantallon:' + JSON.stringify({ titulo, contador, filas, semilla }), null, [1024, 576], (g, w, h) => {
    const r = azar(semilla);
    g.fillStyle = '#0a1230'; g.fillRect(0, 0, w, h);
    // cabecera
    g.fillStyle = '#d81e2c'; g.fillRect(0, 0, w, 120);
    g.fillStyle = '#ffffff'; g.textBaseline = 'middle'; g.textAlign = 'center';
    let tam = 92; g.font = `900 ${tam}px Nunito, sans-serif`;
    while (g.measureText(titulo).width > w - 60 && tam > 20) { tam -= 4; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.fillText(titulo, w / 2, 64);
    // filas de intentos
    g.textAlign = 'left';
    const n = filas, alto = (h - 150) / n;
    for (let i = 0; i < n; i++) {
      const y = 140 + i * alto + alto / 2;
      g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)'; g.fillRect(16, y - alto / 2 + 3, w * 0.6 - 16, alto - 6);
      g.font = `900 ${Math.floor(alto * 0.55)}px Nunito, sans-serif`;
      g.fillStyle = '#9ecbff'; g.fillText('HOST ' + String(r.entero(100, 999)).padStart(3, '0'), 34, y);
      g.fillStyle = '#ff5d6c'; g.fillText('DENIED', w * 0.6 - 200, y);
    }
    // contador
    g.fillStyle = '#ffd23f'; g.textAlign = 'center';
    tam = 230; g.font = `900 ${tam}px Nunito, sans-serif`;
    while (g.measureText(contador).width > w * 0.38 && tam > 30) { tam -= 6; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.fillText(contador, w * 0.8, 140 + (h - 150) / 2);
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.45, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  }, semilla);
}

registrar('laboratorio_pantallon', {
  mundo: 'actual',
  desc: 'Pantalla grande de pared (2,4 × 1,35 m): cabecera roja con `titulo`, filas de «HOST nnn DENIED» y un `contador` amarillo gordo. Espalda en z = 0, base en y = 0 (súbela con `en`). Emite; `luz` da un charco rojizo.',
  op: { ancho: 2.4, alto: 1.35, titulo: 'ACCESS DENIED', contador: 'x450', filas: 7, color: '#1c1e27', luz: true, colorLuz: '#ff9a9a', fuerza: 1.2, semilla: 4 },
}, (o) => {
  const p = new Pieza('laboratorio_pantallon');
  p.caja({ tam: [o.ancho * 0.3, o.alto * 0.4, 0.05], en: [0, o.alto * 0.3, 0.025], color: '#3a3d4a' });
  p.caja({ tam: [o.ancho, o.alto, 0.06], en: [0, 0, 0.08], color: o.color });
  p.plano({ tam: [o.ancho - 0.08, o.alto - 0.08], en: [0, o.alto / 2, 0.112], textura: texPantallon(o), emite: true, fuerza: 1.45 });
  if (o.luz) p.luz({ en: [0, o.alto / 2, 1.3], color: o.colorLuz, fuerza: o.fuerza, alcance: 5 });
  return p.fin();
});
