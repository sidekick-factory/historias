// Recibo de impresora de papel continuo: sale por la bandeja, cruza la mesa y cuelga hasta el suelo.
// Origen = el centro de la impresora a la altura de la mesa (y = tablero de la mesa); cuelga por delante de la mesa (z +0.43).
// Una columna de cifras y una línea roja «–0,75».
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const papel = (clave, rojo) => texturaPropia(clave, null, [384, 832], (g, w, h, r) => {
  g.fillStyle = '#fbfbf2'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 104) { g.fillStyle = '#d4efcf'; g.fillRect(0, y, w, 52); }
  g.fillStyle = '#c9cdbf'; g.fillRect(0, 0, 30, h); g.fillRect(w - 30, 0, 30, h);
  g.fillStyle = '#eceee4'; for (let y = 24; y < h; y += 52) { g.beginPath(); g.arc(15, y, 7, 0, 7); g.arc(w - 15, y, 7, 0, 7); g.fill(); }
  g.fillStyle = '#25303a'; g.font = `900 30px "Courier New", monospace`; g.textBaseline = 'middle'; g.textAlign = 'left';
  const filas = 14;
  for (let i = 0; i < filas; i++) {
    const y = 34 + i * 54;
    if (rojo && i === 6) continue;
    const a = String(10 + Math.floor(r() * 80)), b = (Math.floor(r() * 900) + 100) + ',' + String(Math.floor(r() * 90) + 10);
    g.fillText(a + ':' + String(10 + Math.floor(r() * 49)), 44, y); g.textAlign = 'right'; g.fillText(b, w - 44, y); g.textAlign = 'left';
  }
  if (rojo) {
    g.fillStyle = 'rgba(255,45,70,0.22)'; g.fillRect(30, 6 * 54 - 8, w - 60, 100);
    g.strokeStyle = '#e0122e'; g.lineWidth = 6; g.strokeRect(36, 6 * 54 - 2, w - 72, 88);
    g.fillStyle = '#d3122a'; g.textAlign = 'center'; g.font = `900 78px Nunito, sans-serif`; g.fillText('–0,75', w / 2, 6 * 54 + 42);
  }
});

registrar('lab_recibo', { mundo: 'comun', desc: 'Hoja larga de impresora con cifras y una línea roja «–0,75», colgando del borde de la mesa de la impresora (origen en el tablero, centro de la impresora).', op: { ancho: 0.36, largo: 0.78 } }, (o) => {
  const p = new Pieza('lab_recibo');
  const W = o.ancho, H = o.largo;
  p.plano({ tam: [W, 0.24], en: [0, 0.012, 0.31], gira: [-90, 0, 0], textura: papel('lab_recibo_plano', false), dobleCara: true, sombra: false });
  p.plano({ tam: [W, H], en: [0, -H / 2 + 0.02, 0.43], textura: papel('lab_recibo_cuelga', true), dobleCara: true });
  p.plano({ tam: [W, 0.26], en: [0.02, -0.738, 0.57], gira: [-90, 0, 4], textura: papel('lab_recibo_plano', false), dobleCara: true, sombra: false });
  return p.fin();
});
