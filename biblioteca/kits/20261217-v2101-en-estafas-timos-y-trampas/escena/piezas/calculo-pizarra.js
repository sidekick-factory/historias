// Pieza del plató «calculo»: pizarra de pared llena de cuentas a tiza (trasera en z = 0, `en` = centro de la BASE).
import { Pieza, registrar, texturaPropia, tex } from '../motor/src/motor.js';

const tablero = (ancho, alto, semilla) => texturaPropia(`calculo-pizarra:${ancho}:${alto}:${semilla}`, null, [1792, 1056], (g, w, h, r) => {
  const gr = g.createLinearGradient(0, 0, w, h);
  gr.addColorStop(0, '#1d4a45'); gr.addColorStop(0.5, '#23564f'); gr.addColorStop(1, '#173f44');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  // borrones de tiza vieja
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(210,235,225,${r.entre(0.03, 0.07)})`; g.beginPath(); g.ellipse(r.entre(0, w), r.entre(0, h), r.entre(60, 220), r.entre(20, 60), r.entre(-0.4, 0.4), 0, 7); g.fill(); }
  const tizas = ['#f6f2e4', '#ffe066', '#ffa8bd', '#9fe6ff', '#f6f2e4', '#f6f2e4'];
  g.textBaseline = 'middle'; g.textAlign = 'left';
  const trazo = (c, grosor = 5) => { g.strokeStyle = c; g.lineWidth = grosor; g.lineCap = 'round'; g.lineJoin = 'round'; g.fillStyle = c; };
  const ops = ['+', '×', '−', '+', '×'];
  // ecuaciones sueltas en filas (dejamos el cuarto de arriba más aireado: ahí va la cinta del tiempo)
  const filas = 7;
  for (let f = 0; f < filas; f++) {
    let x = r.entre(30, 120);
    const y = 90 + f * ((h - 150) / (filas - 1));
    while (x < w - 380) {
      const a = r.entero(2, 33), b = r.entero(2, 12), op = r.elige(ops);
      const res = op === '+' ? a + b : op === '×' ? a * b : a - b;
      const txt = `${a} ${op} ${b} = ${res}`;
      const tam = r.entre(54, 92);
      g.font = `900 ${tam}px Nunito, sans-serif`;
      const col = r.elige(tizas); trazo(col);
      g.save(); g.translate(x, y + r.entre(-14, 14)); g.rotate(r.entre(-0.07, 0.07)); g.fillText(txt, 0, 0);
      if (r.entre(0, 1) < 0.28) { g.beginPath(); g.moveTo(0, tam * 0.55); g.bezierCurveTo(tam * 2, tam * 0.7, tam * 4, tam * 0.45, g.measureText(txt).width, tam * 0.6); g.stroke(); }
      g.restore();
      x += g.measureText(txt).width + r.entre(50, 130);
    }
  }
  // números grandes con círculo, flechas y una rejilla de calendario dibujada
  const grande = (txt, x, y, tam, col, circulo) => {
    g.font = `900 ${tam}px Nunito, sans-serif`; g.textAlign = 'center'; trazo(col, 8); g.fillText(txt, x, y);
    if (circulo) { g.beginPath(); g.ellipse(x, y, tam * 0.78, tam * 0.62, -0.12, 0, 7); g.stroke(); }
    g.textAlign = 'left';
  };
  grande('9', w * 0.77, h * 0.62, 250, '#ffe066', true);
  grande('25', w * 0.17, h * 0.82, 170, '#ffa8bd', true);
  grande('× 9', w * 0.5, h * 0.88, 130, '#9fe6ff', false);
  grande('?', w * 0.9, h * 0.2, 170, '#ffa8bd', false);
  grande('12', w * 0.62, h * 0.4, 120, '#f6f2e4', true);
  // flechas curvas
  const flecha = (x0, y0, x1, y1, cx, cy, col) => {
    trazo(col, 7); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
    const a = Math.atan2(y1 - cy, x1 - cx); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 34 * Math.cos(a - 0.5), y1 - 34 * Math.sin(a - 0.5)); g.moveTo(x1, y1); g.lineTo(x1 - 34 * Math.cos(a + 0.5), y1 - 34 * Math.sin(a + 0.5)); g.stroke();
  };
  flecha(w * 0.28, h * 0.5, w * 0.46, h * 0.62, w * 0.36, h * 0.44, '#ffe066');
  flecha(w * 0.68, h * 0.78, w * 0.8, h * 0.7, w * 0.76, h * 0.86, '#9fe6ff');
  flecha(w * 0.1, h * 0.36, w * 0.2, h * 0.58, w * 0.04, h * 0.5, '#ffa8bd');
  // rejilla de calendario pequeña
  trazo('#f6f2e4', 4);
  const gx = w * 0.30, gy = h * 0.56;
  for (let i = 0; i <= 7; i++) { g.beginPath(); g.moveTo(gx + i * 36, gy); g.lineTo(gx + i * 36, gy + 5 * 36); g.stroke(); }
  for (let j = 0; j <= 5; j++) { g.beginPath(); g.moveTo(gx, gy + j * 36); g.lineTo(gx + 7 * 36, gy + j * 36); g.stroke(); }
  trazo('#ff7a8c', 6); g.beginPath(); g.ellipse(gx + 3.5 * 36, gy + 3.5 * 36, 26, 20, 0, 0, 7); g.stroke();
  // sumas en columna con raya
  g.font = '900 64px Nunito, sans-serif'; trazo('#f6f2e4');
  ['  3', '  9', '+ 12', '——', ' 24'].forEach((t, i) => g.fillText(t, w * 0.84, h * 0.34 + i * 66));
  // marco de la tiza al borde
  g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
});

registrar('calculo_pizarra', { mundo: 'comun', desc: 'Pizarra de tiza de pared (trasera en z = 0, base en y = 0) llena de cuentas, flechas y números rodeados; con repisa y tizas.',
  op: { ancho: 3.9, alto: 2.3, semilla: 1, marco: '#8a5428' } }, (o) => {
  const p = new Pieza('calculo_pizarra');
  const w = o.ancho, h = o.alto, mad = tex.madera({ color: o.marco });
  p.caja({ tam: [w + 0.22, h + 0.22, 0.09], en: [0, -0.11, 0.045], textura: mad });
  p.plano({ tam: [w, h], en: [0, h / 2, 0.093], textura: tablero(w, h, o.semilla), sombra: false, funde: true });
  // marco de relieve (cuatro listones)
  p.caja({ tam: [w + 0.22, 0.11, 0.15], en: [0, h, 0.075], textura: mad });
  p.caja({ tam: [w + 0.22, 0.11, 0.15], en: [0, -0.11, 0.075], textura: mad });
  p.caja({ tam: [0.11, h + 0.22, 0.15], en: [-w / 2 - 0.055, -0.11, 0.075], textura: mad });
  p.caja({ tam: [0.11, h + 0.22, 0.15], en: [w / 2 + 0.055, -0.11, 0.075], textura: mad });
  // repisa con tizas y borrador
  p.caja({ tam: [w * 0.92, 0.04, 0.22], en: [0, -0.15, 0.11], textura: mad });
  const col = ['#f6f2e4', '#ffe066', '#ffa8bd', '#9fe6ff'];
  col.forEach((c, i) => p.cilindro({ radio: 0.012, alto: 0.09, gira: [0, 0, 90], centro: true, en: [-w * 0.3 + i * 0.12, -0.115, 0.14 + (i % 2) * 0.04], color: c, lados: 8 }));
  p.caja({ tam: [0.2, 0.06, 0.08], en: [w * 0.3, -0.11, 0.12], color: '#cf3f45' });
  p.caja({ tam: [0.2, 0.025, 0.08], en: [w * 0.3, -0.05, 0.12], color: '#3b3a45' });
  return p.fin();
});
