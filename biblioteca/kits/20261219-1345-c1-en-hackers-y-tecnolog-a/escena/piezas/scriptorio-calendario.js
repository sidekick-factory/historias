// Calendario romano de pared: panel de 2,2 x 1,4 m con 12 meses (6 x 2), tres casillas resaltables y nueve hojas colgadas debajo.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const MESES = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const ESTACION = ['#2f6fe0', '#2f6fe0', '#22a84a', '#22a84a', '#22a84a', '#f29a12', '#f29a12', '#f29a12', '#d8452a', '#d8452a', '#d8452a', '#2f6fe0'];
const TEXTO_EST = ['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#3a1a00', '#3a1a00', '#3a1a00', '#ffffff', '#ffffff', '#ffffff', '#ffffff'];

// px por metro del panel (1408 x 896 para 2,2 x 1,4)
const PPM = 640;

function texPanel() {
  return texturaPropia('scriptorio-calendario-panel', null, [1408, 896], (g, w, h) => {
    // pergamino de fondo
    const fondo = g.createLinearGradient(0, 0, w, h);
    fondo.addColorStop(0, '#fbe9b8'); fondo.addColorStop(1, '#f1d28a');
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    // cabecera roja con letras de oro
    const hy = 0.045 * PPM, hh = 0.17 * PPM;
    g.fillStyle = '#b3202c'; g.fillRect(0, hy, w, hh);
    g.fillStyle = '#f6c32c'; g.fillRect(0, hy, w, 5); g.fillRect(0, hy + hh - 5, w, 5);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${Math.round(hh * 0.66)}px Nunito, sans-serif`;
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillText('CALENDAR  A.D. 354', w / 2 + 3, hy + hh / 2 + 4);
    g.fillStyle = '#ffd84a'; g.fillText('CALENDAR  A.D. 354', w / 2, hy + hh / 2 + 1);
    // 12 celdas: 6 columnas x 2 filas
    const mx = 0.035 * PPM, top = hy + hh + 0.035 * PPM, gap = 0.016 * PPM;
    const cw = (w - mx * 2 - gap * 5) / 6, ch = (h - top - 0.04 * PPM - gap) / 2;
    for (let i = 0; i < 12; i++) {
      const c = i % 6, f = Math.floor(i / 6);
      const x = mx + c * (cw + gap), y = top + f * (ch + gap);
      g.fillStyle = '#2a1a2e'; g.fillRect(x - 4, y - 4, cw + 8, ch + 8);
      g.fillStyle = '#fff6dc'; g.fillRect(x, y, cw, ch);
      // pestaña del mes
      const th = ch * 0.23;
      g.fillStyle = ESTACION[i]; g.fillRect(x, y, cw, th);
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x, y, cw, th * 0.4);
      g.fillStyle = TEXTO_EST[i]; g.font = `900 ${Math.round(th * 0.78)}px Nunito, sans-serif`;
      g.fillText(MESES[i], x + cw / 2, y + th * 0.53);
      // rejilla de días (6 x 6)
      const gx = x + cw * 0.1, gy = y + th + ch * 0.07, gw = cw * 0.8, gh = ch * 0.62;
      for (let d = 0; d < 31; d++) {
        const dc = d % 6, dr = Math.floor(d / 6);
        g.fillStyle = (d % 6 === 5) ? '#d8452a' : '#8a7a5c';
        g.globalAlpha = 0.85;
        g.fillRect(gx + dc * (gw / 6) + 3, gy + dr * (gh / 6) + 3, gw / 6 - 6, gh / 6 - 6);
        g.globalAlpha = 1;
      }
      // franja de color al pie
      g.fillStyle = ESTACION[i]; g.fillRect(x, y + ch - ch * 0.06, cw, ch * 0.06);
    }
  });
}

function texHoja(mes, num, ultima) {
  return texturaPropia('scriptorio-hoja:' + mes + num + (ultima ? 'u' : ''), null, [192, 288], (g, w, h) => {
    g.fillStyle = '#2a1a2e'; g.fillRect(0, 0, w, h);
    g.fillStyle = ultima ? '#ff5a1f' : '#fff1c4'; g.fillRect(8, 8, w - 16, h - 16);
    g.fillStyle = ultima ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.45)'; g.fillRect(8, 8, w - 16, (h - 16) * 0.3);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (ultima) {
      g.font = '900 72px Nunito, sans-serif';
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillText('DEC', w / 2 + 3, h * 0.36 + 4);
      g.fillStyle = '#ffffff'; g.fillText('DEC', w / 2, h * 0.36);
      g.font = '900 120px Nunito, sans-serif';
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillText('25', w / 2 + 3, h * 0.68 + 4);
      g.fillStyle = '#ffe14d'; g.fillText('25', w / 2, h * 0.68);
    } else {
      // número de hoja en un círculo
      g.fillStyle = '#b3202c'; g.beginPath(); g.arc(w / 2, h * 0.3, 40, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffffff'; g.font = '900 56px Nunito, sans-serif'; g.fillText('+' + num, w / 2, h * 0.3 + 3);
      g.font = '900 78px Nunito, sans-serif';
      g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillText(mes, w / 2 + 3, h * 0.68 + 4);
      g.fillStyle = '#3a1a2e'; g.fillText(mes, w / 2, h * 0.68);
    }
  });
}

registrar('scriptorio_calendario', {
  mundo: 'antiguo',
  desc: 'Calendario romano de pared (2,2 x 1,4 m; trasera en z=0, origen en el centro del panel): 12 meses en 6 x 2, tres casillas resaltables y nueve hojas colgadas debajo (centros en y = -0,99). partes: casilla_mar25 (MAR 25), casilla_dic25 (DEC 25), casilla_dic21 (DEC 21), hoja1..hoja9 (APR..DEC 25; pivote en su centro), hojas (grupo de las nueve). Las casillas y las hojas se pueden ocultar (visible=false) o agrandar (scale).',
  op: { casillas: true, hojas: true },
}, (o) => {
  const p = new Pieza('scriptorio_calendario');
  const W = 2.2, H = 1.4, F = 0.07;
  // marco de madera oscura y panel
  const madera = tex.madera({ color: '#6b3a1c' });
  p.caja({ tam: [W, F, 0.09], en: [0, H / 2 - F / 2, 0.045], centro: true, textura: madera });
  p.caja({ tam: [W, F, 0.09], en: [0, -H / 2 + F / 2, 0.045], centro: true, textura: madera });
  p.caja({ tam: [F, H - 2 * F, 0.09], en: [-W / 2 + F / 2, 0, 0.045], centro: true, textura: madera });
  p.caja({ tam: [F, H - 2 * F, 0.09], en: [W / 2 - F / 2, 0, 0.045], centro: true, textura: madera });
  p.plano({ tam: [W - 2 * F, H - 2 * F], en: [0, 0, 0.03], textura: texPanel(), letrero: true, sombra: false });
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) p.cilindro({ radio: 0.03, alto: 0.025, en: [sx * (W / 2 - F / 2), sy * (H / 2 - F / 2), 0.09], gira: [90, 0, 0], centro: true, lados: 8, color: '#f6c32c' });
  // cordón de colgar
  p.tubo({ puntos: [[-W / 2 + 0.12, H / 2 - 0.02, 0.05], [0, H / 2 + 0.2, 0.05], [W / 2 - 0.12, H / 2 - 0.02, 0.05]], radio: 0.012, lados: 5, curva: false, color: '#3a1a2e' });
  p.cilindro({ radio: 0.04, alto: 0.05, en: [0, H / 2 + 0.2, 0.04], gira: [90, 0, 0], centro: true, lados: 8, color: '#f6c32c' });

  // casillas resaltables (sobre la rejilla). Centro de cada celda: x = -0,98 + 0,347*(c+0,5)...
  if (o.casillas) {
    const cw = (W - 2 * F - 2 * 0.035 - 5 * 0.016 * 1) / 6;
    const celdaX = (c) => -(W - 2 * F) / 2 + 0.035 + c * (cw + 0.016) + cw / 2;
    const yFila = (f) => { const top = (0.045 + 0.17 + 0.035); const ch = (H - 2 * F - top - 0.04 - 0.016) / 2; return (H - 2 * F) / 2 - top - f * (ch + 0.016) - ch * 0.6; };
    const casilla = (nombre, texto, c, f, dy, fondo, colorTexto, borde) => {
      const parte = p.parte(nombre, { en: [celdaX(c), yFila(f) + dy, 0.06] });
      parte.caja({ tam: [0.34, 0.17, 0.012], centro: true, color: borde, emite: borde, fuerza: 0.8, tinta: false, en: [0, 0, 0] });
      parte.cartel({ tam: [0.31, 0.145], texto, fondo, colorTexto, borde, en: [0, 0, 0.0075] });
    };
    casilla('casilla_mar25', 'MAR 25', 2, 0, -0.02, '#e0145a', '#ffffff', '#fff27a');
    casilla('casilla_dic21', 'DEC 21', 5, 1, 0.09, '#ffd400', '#3a1500', '#ffffff');
    casilla('casilla_dic25', 'DEC 25', 5, 1, -0.09, '#ff5a1f', '#ffffff', '#fff27a');
  }

  // nueve hojas colgadas de un listón bajo el panel
  if (o.hojas) {
    const ry = -H / 2 - 0.1;
    p.caja({ tam: [W - 0.2, 0.04, 0.05], en: [0, ry, 0.03], centro: true, textura: madera });
    const nombres = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const grupo = p.parte('hojas', { en: [0, 0, 0] });
    nombres.forEach((m, i) => {
      const x = -0.92 + i * 0.23, ult = i === 8;
      const hj = grupo.parte('hoja' + (i + 1), { en: [x, ry - 0.19, 0.075], gira: [0, 0, (i % 2 ? -1 : 1) * 2.2] });
      hj.plano({ tam: [0.19, 0.285], en: [0, 0, 0], textura: texHoja(m, i + 1, ult), letrero: true, sombra: false, dobleCara: true });
      hj.cilindro({ radio: 0.016, alto: 0.02, en: [0, 0.14, 0.012], gira: [90, 0, 0], centro: true, lados: 8, color: '#f6c32c', tinta: false });
    });
  }
  return p.fin();
});
