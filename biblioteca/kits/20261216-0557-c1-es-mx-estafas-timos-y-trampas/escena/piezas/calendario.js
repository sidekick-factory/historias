// Pieza compartida: calendario de pared (hoja de calendario gigante). Trasera en z = 0, `en` = centro de la BASE.
// Opciones: ancho 1.6, alto 2.0, mes 'DICIEMBRE', dia 25 (se rodea en rojo; null = sin círculo), titulo (texto bajo el mes, p. ej. 'AÑO ?'),
//           interrogaciones (true: todos los demás días salen con «?»), hojas (n hojas sueltas delante, partes hoja0..hojaN-1; hoja0 es la de DELANTE y lleva el 1, se arranca primero; pivote arriba: rotation.x de 0 a -3 la levanta y la pasa por encima), color (cabecera).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const pagina = (o) => texturaPropia('calendario:' + JSON.stringify(o), null, [512, 640], (g, w, h) => {
  g.fillStyle = '#2a1a2e'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff8e6'; g.fillRect(10, 10, w - 20, h - 20);
  g.fillStyle = o.color; g.fillRect(10, 10, w - 20, 130);
  g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(10, 10, w - 20, 55);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  let tam = 78; g.font = `900 ${tam}px Nunito, sans-serif`;
  while (g.measureText(o.mes).width > w - 70 && tam > 20) { tam -= 4; g.font = `900 ${tam}px Nunito, sans-serif`; }
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillText(o.mes, w / 2 + 3, 78); g.fillStyle = '#fff8e6'; g.fillText(o.mes, w / 2, 75);
  if (o.titulo) { g.font = '900 70px Nunito, sans-serif'; g.fillStyle = '#2a1a2e'; g.fillText(o.titulo, w / 2, 215); }
  // rejilla de días (5 filas de 7)
  const x0 = 40, y0 = o.titulo ? 270 : 190, dx = (w - 80) / 7, dy = (h - y0 - 40) / 5;
  for (let n = 1; n <= 31; n++) {
    const c = (n - 1) % 7, f = Math.floor((n - 1) / 7), x = x0 + dx * (c + 0.5), y = y0 + dy * (f + 0.5);
    if (n === o.dia) {
      g.strokeStyle = '#e02424'; g.lineWidth = 12; g.beginPath(); g.ellipse(x, y, dx * 0.62, dy * 0.58, -0.15, 0, 7); g.stroke();
      g.fillStyle = '#e02424'; g.font = '900 62px Nunito, sans-serif'; g.fillText(String(n), x, y + 3); continue;
    }
    g.fillStyle = '#4a3a52'; g.font = '900 44px Nunito, sans-serif';
    g.fillText(o.interrogaciones ? '?' : String(n), x, y + 2);
  }
});

const hoja = (n, color) => texturaPropia('calendario-hoja:' + n + color, null, [512, 640], (g, w, h) => {
  g.fillStyle = '#2a1a2e'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff8e6'; g.fillRect(10, 10, w - 20, h - 20);
  g.fillStyle = color; g.fillRect(10, 10, w - 20, 120);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 340px Nunito, sans-serif'; g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillText(String(n), w / 2 + 6, h * 0.6 + 8);
  g.fillStyle = '#e02424'; g.fillText(String(n), w / 2, h * 0.6);
});

registrar('calendario', { mundo: 'comun', desc: 'Calendario de pared gigante: hoja del mes con el día rodeado; hojas sueltas numeradas opcionales. Trasera en z = 0.',
  op: { ancho: 1.6, alto: 2.0, mes: 'DICIEMBRE', dia: 25, titulo: '', interrogaciones: false, hojas: 0, color: '#d62f2f' } }, (o) => {
  const p = new Pieza('calendario');
  const w = o.ancho, h = o.alto;
  p.caja({ tam: [w + 0.1, h + 0.1, 0.06], en: [0, 0, 0.03 - 0.06], color: '#6e4a2c' });
  p.plano({ tam: [w, h], en: [0, h / 2, 0.035], textura: pagina({ mes: o.mes, dia: o.dia, titulo: o.titulo, interrogaciones: o.interrogaciones, color: o.color }), sombra: false, funde: true });
  for (let i = 0; i < o.hojas; i++) {
    const hj = p.parte('hoja' + i, { en: [0, h, 0.045 + (o.hojas - 1 - i) * 0.012] });
    hj.plano({ tam: [w, h], en: [0, -h / 2, 0], textura: hoja(i + 1, o.color), sombra: false, funde: true, dobleCara: true });
  }
  return p.fin();
});
