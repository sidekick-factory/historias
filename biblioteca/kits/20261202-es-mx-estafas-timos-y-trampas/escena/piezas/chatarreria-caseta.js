// Caseta de chatarrero: barracón de tablas pintadas con tejado de chapa ondulada oxidada, puerta, ventana, farol junto a
// la puerta, chimenea de estufa y el rótulo «CHATARRA» sobre el alero. La fachada mira a +Z.
//   import '../piezas/chatarreria-caseta.js';   ['chatarreria_caseta', { en: [1, 0, -3], id: 'caseta' }]
// Opciones: ancho, fondo, alto (fachada), color (tablas), puerta (color), texto, luz (farol con luz puntual).
// partes.puerta: la hoja (bisagra a la izquierda; rotation.y negativa la abre hacia fuera).
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono } = util;
const ondulada = (color) => texturaPropia('chatarreria-ondulada-' + color, [0.8, 1.6], 256, (g, w, h, r) => {
  const n = 8, s = w / n;
  for (let i = 0; i < n; i++) {
    const gr = g.createLinearGradient(i * s, 0, (i + 1) * s, 0);
    gr.addColorStop(0, tono(color, 0.7)); gr.addColorStop(0.5, tono(color, 1.18)); gr.addColorStop(1, tono(color, 0.7));
    g.fillStyle = gr; g.fillRect(i * s, 0, s, h);
  }
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,48,20' : '70,40,40'},${0.25 + r() * 0.3})`; g.beginPath(); g.ellipse(r() * w, r() * h, 8 + r() * 26, 5 + r() * 14, r() * 3, 0, 7); g.fill(); }
});

registrar('chatarreria_caseta', {
  mundo: 'comun',
  desc: 'Caseta de chatarrero (4,4 × 3 m; fachada de 2,7 m) de tablas pintadas, tejado de chapa ondulada oxidada, puerta, ventana, farol y rótulo sobre el alero. Mira a +Z. partes.puerta.',
  op: { ancho: 4.4, fondo: 3, alto: 2.7, color: '#3f7fcf', puerta: '#c8362f', texto: 'CHATARRA', luz: true, xPuerta: -1.1, xVentana: 0.9, xRotulo: 0, anchoRotulo: 3.2, rueda: false },
}, (o) => {
  const W = o.ancho, D = o.fondo, Hf = o.alto, zf = D / 2;
  const p = new Pieza('chatarreria_caseta', { tinta: 'edificio' });
  const tablas = tex.tablones({ color: o.color, tablas: 5, vertical: true, metros: 1.2, junta: tono(o.color, 0.45) });
  // cuerpo
  p.caja({ tam: [W, Hf, D], textura: tablas });
  // zócalo de piedras / ladrillo viejo
  p.caja({ tam: [W + 0.06, 0.28, D + 0.06], en: [0, 0, 0], color: '#8a7f86' });
  // tejado de una sola agua que sube hacia el fondo
  const sube = 0.55, vuelo = 0.45, L = Math.hypot(D + vuelo * 2, sube), fi = Math.atan2(sube, D) * 180 / Math.PI;
  p.caja({ tam: [W + 0.5, 0.08, L], centro: true, en: [0, Hf + sube / 2 + 0.06, 0], gira: [fi, 0, 0], textura: ondulada('#b5532e') });
  // los dos piñones (cuñas a los lados)
  for (const sx of [-1, 1]) p.extrusion({ forma: [[-zf, 0], [zf, 0], [zf, sube]], fondo: 0.06, en: [sx * (W / 2 - 0.03), Hf, 0], gira: 90, color: tono(o.color, 0.85), funde: true });
  // canto del alero
  p.caja({ tam: [W + 0.5, 0.12, 0.08], en: [0, Hf - 0.02, zf + vuelo - 0.02], color: '#5b3a29' });
  // puerta con su marco y bisagras
  const xp = o.xPuerta, ap = 1.0, hp = 2.05;
  p.caja({ tam: [ap + 0.2, hp + 0.1, 0.06], en: [xp, 0.0, zf + 0.01], color: '#f0e3c4' });
  const hoja = p.parte('puerta', { en: [xp - ap / 2, 0.02, zf + 0.07] });
  hoja.caja({ tam: [ap, hp - 0.02, 0.06], en: [ap / 2, 0, 0], textura: tex.tablones({ color: o.puerta, tablas: 4, metros: 1, junta: tono(o.puerta, 0.45) }) });
  hoja.caja({ tam: [ap * 0.9, 0.1, 0.03], centro: true, gira: [0, 0, 63], en: [ap / 2, hp / 2, 0.045], color: tono(o.puerta, 0.7), funde: true });
  for (const y of [0.35, hp - 0.4]) hoja.caja({ tam: [ap * 0.95, 0.12, 0.03], en: [ap / 2, y, 0.045], color: tono(o.puerta, 0.7), funde: true });
  hoja.esfera({ radio: 0.05, en: [ap - 0.12, 1.0, 0.09], lados: 8, color: '#f2c230' });
  // ventana con cruz y marco crema; caja de flores (un toque de vida)
  const xv = o.xVentana, av = 0.95, hv = 0.85, yv = 1.15;
  p.caja({ tam: [av + 0.2, hv + 0.2, 0.06], en: [xv, yv - 0.1, zf + 0.01], color: '#f0e3c4' });
  p.caja({ tam: [av, hv, 0.04], en: [xv, yv, zf + 0.04], color: '#25386b' });
  p.caja({ tam: [av, 0.06, 0.04], en: [xv, yv + hv / 2 - 0.03, zf + 0.07], color: '#f0e3c4' });
  p.caja({ tam: [0.06, hv, 0.04], en: [xv, yv, zf + 0.07], color: '#f0e3c4' });
  p.plano({ tam: [av * 0.35, hv * 0.4], en: [xv - av * 0.24, yv + hv * 0.72, zf + 0.065], color: '#7fb6e6', sombra: false, tinta: false });
  p.caja({ tam: [av + 0.3, 0.2, 0.26], en: [xv, yv - 0.32, zf + 0.13], color: '#8a5a34' });
  for (let i = 0; i < 6; i++) p.esfera({ radio: 0.08, en: [xv - av / 2 + 0.05 + i * (av - 0.1) / 5, yv - 0.1, zf + 0.15], lados: 6, color: i % 2 ? '#f2c230' : '#e8455a' });
  // lo colgado en la fachada: una rueda de carro (`rueda: true`), herraduras y una placa esmaltada
  const xw = (-W / 2 + (xv - av / 2)) / 2, Rw = Math.min(0.4, Math.abs(xv - av / 2 + W / 2) / 2 - 0.08);
  if (o.rueda && Rw > 0.2) {
    p.cilindro({ radio: Rw, alto: 0.06, centro: true, gira: [90, 0, 0], en: [xw, 1.55, zf + 0.04], lados: 16, color: '#4c5163' });
    p.cilindro({ radio: Rw * 0.84, alto: 0.07, centro: true, gira: [90, 0, 0], en: [xw, 1.55, zf + 0.05], lados: 16, color: '#7a4a2a' });
    for (let i = 0; i < 4; i++) p.caja({ tam: [Rw * 0.14, Rw * 1.6, 0.04], centro: true, gira: [0, 0, i * 45], en: [xw, 1.55, zf + 0.1], color: '#d9a35a', funde: true });
    p.cilindro({ radio: Rw * 0.2, alto: 0.1, centro: true, gira: [90, 0, 0], en: [xw, 1.55, zf + 0.11], lados: 10, color: '#3b3f4f' });
  }
  const xh = (xv + av / 2 + xp - ap / 2) / 2;
  for (const [dy, c] of [[1.95, '#9aa3b6'], [1.55, '#c9682f']]) {
    const pts = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.15 + 0.7 * 2 * i / 10); pts.push([xh + Math.cos(a + Math.PI / 2) * 0.13, dy + Math.sin(a + Math.PI / 2) * 0.13, zf + 0.06]); }
    p.tubo({ puntos: pts, radio: 0.025, lados: 6, color: c });
  }
  const xpl = (xp + ap / 2 + W / 2) / 2;
  p.caja({ tam: [0.8, 0.5, 0.03], en: [xpl, 1.05, zf + 0.01], color: '#1d2a5a' });
  p.cartel({ texto: 'COMPRO HIERRO', tam: [0.74, 0.44], en: [xpl, 1.3, zf + 0.045], fondo: '#f2c230', colorTexto: '#1d2a5a', borde: '#1d2a5a' });
  // rótulo sobre el alero, con dos escuadras
  const wr = Math.min(W - 0.4, o.anchoRotulo), hr = 0.62, yr = Hf + 0.42, xr = o.xRotulo;
  p.caja({ tam: [wr + 0.14, hr + 0.14, 0.06], en: [xr, yr - hr / 2 - 0.07, zf + vuelo + 0.02], color: '#2a1a2e' });
  p.cartel({ texto: o.texto, tam: [wr, hr], en: [xr, yr, zf + vuelo + 0.055], fondo: '#f6e3b0', colorTexto: '#b3261e', borde: '#2a1a2e' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.06, 0.5, 0.06], en: [xr + sx * wr * 0.38, Hf - 0.3, zf + vuelo + 0.0], color: '#2a1a2e' });
  // farol junto a la puerta
  const xf = xp + ap / 2 + 0.35, yf = 2.15;
  p.caja({ tam: [0.05, 0.05, 0.3], en: [xf, yf + 0.25, zf + 0.15], color: '#2a1a2e' });
  p.caja({ tam: [0.18, 0.26, 0.18], en: [xf, yf - 0.05, zf + 0.3], color: '#2a1a2e' });
  p.caja({ tam: [0.13, 0.2, 0.13], en: [xf, yf - 0.02, zf + 0.3], color: '#ffd27a', emite: '#ffb347', fuerza: 2.2 });
  if (o.luz) p.luz({ en: [xf, yf + 0.1, zf + 0.55], color: '#ffb35c', fuerza: 1.6, alcance: 6 });
  // chimenea de estufa
  p.cilindro({ radio: 0.09, alto: 1.3, en: [W / 2 - 0.7, Hf + sube * 0.75, -zf * 0.5], lados: 8, color: '#4c5163' });
  p.cilindro({ radio: 0.18, radio2: 0.02, alto: 0.18, en: [W / 2 - 0.7, Hf + sube * 0.75 + 1.32, -zf * 0.5], lados: 8, color: '#3b3f4f' });
  return p.fin();
});
