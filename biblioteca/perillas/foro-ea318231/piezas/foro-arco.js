// Arco de triunfo romano de tres vanos (tipo Séptimo Severo) con ático, inscripción y cuadriga dorada. Fachada a +Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('foro_arco', {
  mundo: 'antiguo', desc: 'Arco de triunfo romano de tres vanos (15 × 12 m) con ático «SPQR» y cuadriga dorada. Mira a +Z.',
  op: { color: '#efe2c4', oro: '#f4bd2a', texto: 'S P Q R', tinte: '#b9553a' },
}, (o) => {
  const p = new Pieza('foro_arco', { tinta: 'edificio' });
  const c = o.color, W = 15, H = 8.6, G = 2.2;
  const marmol = tex.marmol({ color: c, veta: '#c9a77a', metros: 3 });
  // zócalo y cuerpo con tres vanos
  p.caja({ tam: [W + 1.2, 0.5, G + 0.8], textura: marmol });
  p.muro({ tam: [W, H, G], en: [0, 0.5, 0], textura: marmol, huecos: [
    { x: 0, y: 0, ancho: 4.6, alto: 6.4, arco: true }, { x: -5.2, y: 0, ancho: 2.2, alto: 4.2, arco: true }, { x: 5.2, y: 0, ancho: 2.2, alto: 4.2, arco: true }] });
  // interior oscuro de los vanos (para que se lea el hueco)
  p.caja({ tam: [4.6, 6.4, 0.1], en: [0, 0.5, -G / 2 + 0.3], color: '#3b2a4a', tinta: false });
  // columnas adosadas sobre pedestales
  for (const x of [-7.3, -2.9, 2.9, 7.3]) {
    p.caja({ tam: [1.1, 1.0, 1.1], en: [x, 0.5, G / 2 + 0.3], color: tono(c, 0.9) });
    p.cilindro({ radio: 0.42, radio2: 0.37, alto: 5.2, en: [x, 1.5, G / 2 + 0.3], lados: 14, color: c });
    p.caja({ tam: [1.0, 0.35, 1.0], en: [x, 6.7, G / 2 + 0.3], color: tono(c, 0.95) });
  }
  // entablamento y ático
  p.caja({ tam: [W + 1.0, 0.7, G + 0.9], en: [0, 0.5 + H, 0], color: tono(c, 0.93) });
  p.caja({ tam: [W - 0.6, 2.4, G + 0.2], en: [0, 0.5 + H + 0.7, 0], textura: marmol });
  p.cartel({ tam: [8.4, 1.1], texto: o.texto, fondo: '#2a2250', colorTexto: o.oro, en: [0, 0.5 + H + 1.9, G / 2 + 0.13] });
  p.caja({ tam: [W + 0.4, 0.45, G + 0.5], en: [0, 0.5 + H + 3.1, 0], color: tono(c, 0.9) });
  // franjas de color en los frisos (que no sea todo blanco)
  p.caja({ tam: [W - 0.2, 0.5, 0.08], en: [0, 0.5 + H + 0.1, G / 2 + 0.47], color: o.tinte });
  // cuadriga dorada: carro y cuatro caballos al frente
  const y0 = 0.5 + H + 3.55, d = 0.25;
  p.caja({ tam: [1.9, 0.9, 1.3], en: [0, y0 + 0.35, 0], color: o.oro });
  p.caja({ tam: [1.9, 0.5, 0.2], en: [0, y0 + 1.1, 0.6], color: tono(o.oro, 0.9) });
  p.cilindro({ radio: 0.28, radio2: 0.24, alto: 1.1, en: [0, y0 + 1.25, 0], lados: 8, color: o.oro });
  p.esfera({ radio: 0.28, en: [0, y0 + 2.5, 0], color: o.oro, lados: 10 });
  for (let i = 0; i < 4; i++) {
    const x = -1.65 + i * 1.1;
    p.caja({ tam: [0.75, 0.8, 1.9], en: [x, y0 + 0.2, 1.7], color: o.oro });
    p.caja({ tam: [0.4, 0.4, 0.9], en: [x, y0 + 0.9, 2.5], gira: [-30, 0, 0], color: o.oro });
    p.caja({ tam: [0.28, 0.28, 0.4], en: [x, y0 + 1.15, 2.9], color: tono(o.oro, 0.9) });
    for (const s of [-0.2, 0.2]) p.caja({ tam: [0.14, 0.9, 0.14], en: [x + s, y0 - 0.7, 1.25], color: tono(o.oro, 0.85) });
    for (const s of [-0.2, 0.2]) p.caja({ tam: [0.14, 0.9, 0.14], en: [x + s, y0 - 0.7, 2.25], color: tono(o.oro, 0.85) });
  }
  return p.fin();
});
