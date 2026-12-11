// plaza_tribunal — fachada del tribunal de Ámsterdam: alas de ladrillo con tejado verdoso, pórtico de cuatro columnas con frontón,
// escalinata ancha, puerta doble y lucernario con linterna. Mira a +Z; origen = centro de la base, el frente de la escalinata en z = +5.
// partes: puerta_izq, puerta_der (rotation.y para abrirlas). Ventanas encendidas (aún de noche dentro).
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';
import { tono, mezclaColor } from '../motor/src/util.js';

const ORO = '#f2c230';
const G = 180 / Math.PI;

registrar('plaza_tribunal', { mundo: 'comun', desc: 'Fachada de tribunal con escalinata, pórtico de columnas, frontón, alas de ladrillo y linterna. 17 m de ancho, ~12 de alto. Puertas en partes.puerta_izq / puerta_der.', op: { ancho: 17, fondo: 6, alto: 8, color: '#eadbbd', ladrillo: '#a8402c', tejado: '#3f9a8c', texto: 'RECHTBANK', escalones: 7 } }, (o) => {
  const p = new Pieza('plaza_tribunal', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, pe = 0.2, ne = o.escalones, yb = ne * pe;
  const piedra = tex.sillares({ color: o.color });
  const yw = 0;
  const zf = D / 2 - 1.4;        // plano de la fachada del cuerpo central
  const Wc = 8.4;                // ancho del cuerpo central
  // escalinata ancha (la más baja, la más ancha y más adelantada)
  for (let i = 0; i < ne; i++) { const k = ne - 1 - i; p.caja({ tam: [Wc + 1.0 + k * 0.9, pe, 6.2 + k * 0.5], en: [0, i * pe, 0.1 + k * 0.25], color: tono(o.color, i % 2 ? 0.95 : 0.85) }); }
  // cuerpo central (piedra) y alas (ladrillo)
  p.caja({ tam: [Wc, H, D - 1.4], en: [0, yb, -0.7], textura: piedra });
  for (const s of [-1, 1]) {
    const wa = (W - Wc) / 2, xa = s * (Wc / 2 + wa / 2);
    p.caja({ tam: [wa, yb + H - 1.6, D - 0.8], en: [xa, yw, -0.4], textura: tex.ladrillo({ color: o.ladrillo }) });
    // cornisa y tejado de ala
    p.caja({ tam: [wa + 0.3, 0.3, D - 0.4], en: [xa, yb + H - 1.6, -0.2], color: o.color });
    p.caja({ tam: [wa + 0.2, 1.2, D - 0.6], en: [xa, yb + H - 1.3, -0.3], gira: 0, textura: tex.tejas({ color: o.tejado }) });
    p.tejado({ tam: [wa + 0.6, 1.6, D - 0.2], en: [xa, yb + H - 0.1, -0.3], gira: [0, 90, 0], textura: tex.tejas({ color: o.tejado }) });
    // ventanas de las alas (dos filas, 2 por ala) con luz dentro
    const zw = (D - 0.8) / 2 - 0.4 + 0.03;
    for (let f = 0; f < 2; f++) for (let k = 0; k < 2; k++) {
      const x = xa + (k - 0.5) * (wa * 0.55), y = 1.2 + f * 3.0;
      p.caja({ tam: [1.2, 2.1, 0.12], en: [x, y, zw], color: '#f7f1e2' });
      p.caja({ tam: [0.95, 1.85, 0.12], en: [x, y + 0.1, zw + 0.03], color: '#ffd98a', emite: '#ffb450', fuerza: 1.4 });
      p.caja({ tam: [0.06, 1.85, 0.06], en: [x, y + 0.1, zw + 0.08], color: '#f7f1e2' });
      p.caja({ tam: [0.95, 0.06, 0.06], en: [x, y + 1.0, zw + 0.08], color: '#f7f1e2' });
      p.caja({ tam: [1.5, 0.14, 0.2], en: [x, y + 2.1, zw + 0.02], color: o.color });
    }
  }
  // pórtico: cuatro columnas, entablamento y frontón
  const zc = D / 2 - 0.5, nc = 4;
  for (let i = 0; i < nc; i++) {
    const x = -(Wc / 2 - 0.9) + (i * (Wc - 1.8)) / (nc - 1);
    p.caja({ tam: [1.0, 0.3, 1.0], en: [x, yb, zc], color: tono(o.color, 0.88) });
    p.cilindro({ radio: 0.4, radio2: 0.33, alto: H - 1.2, lados: 14, en: [x, yb + 0.3, zc], color: mezclaColor(o.color, '#ffffff', 0.3) });
    p.caja({ tam: [1.05, 0.4, 1.05], en: [x, yb + H - 0.9, zc], color: tono(o.color, 0.9) });
  }
  const ye = yb + H - 0.5;
  p.caja({ tam: [Wc + 0.8, 1.0, D - 0.4], en: [0, ye, -0.2], textura: piedra });
  p.cartel({ texto: o.texto, tam: [4.4, 0.7], en: [0, ye + 0.15, D / 2 - 0.2 + 0.03], fondo: '#2b3558', colorTexto: ORO, borde: '#1b2038' });
  p.caja({ tam: [Wc + 1.1, 0.2, D - 0.1], en: [0, ye + 1.0, -0.2], color: tono(o.color, 0.9) });
  const hf = 2.1;
  p.tejado({ tam: [Wc + 1.1, hf, D - 0.1], en: [0, ye + 1.2, -0.2], textura: piedra });
  // medallón dorado en el frontón y balanza (sencilla)
  p.cilindro({ radio: 0.7, alto: 0.08, lados: 24, en: [0, ye + 1.2 + 0.55, D / 2 - 0.2 + 0.0], gira: [90, 0, 0], color: ORO, emite: ORO, fuerza: 0.25 });
  p.caja({ tam: [0.1, 0.9, 0.06], en: [0, ye + 1.2 + 0.2, D / 2 - 0.1], color: '#6b4a10', funde: true, tinta: false });
  p.caja({ tam: [1.2, 0.08, 0.06], en: [0, ye + 1.2 + 1.05, D / 2 - 0.1], color: '#6b4a10', funde: true, tinta: false });
  // puertas: arco oscuro, marco y dos hojas
  const pz = zf + 0.02;
  p.caja({ tam: [3.0, 4.6, 0.2], en: [0, yb, pz], color: tono(o.color, 0.75) });
  p.caja({ tam: [2.6, 4.2, 0.1], en: [0, yb, pz + 0.12], color: '#2a1a24', tinta: false });
  for (const [nom, s] of [['puerta_izq', -1], ['puerta_der', 1]]) {
    const h = p.parte(nom, { en: [s * 1.3, yb, pz + 0.2] });
    h.caja({ tam: [1.3, 4.1, 0.1], en: [-s * 0.65, 0, 0], textura: tex.tablones({ color: '#6a3a22', tablas: 4, metros: 1.3 }) });
    h.caja({ tam: [0.9, 0.16, 0.05], en: [-s * 0.65, 2.0, 0.07], color: '#4a2a18', funde: true });
    h.esfera({ radio: 0.09, en: [-s * 0.15, 2.0, 0.1], lados: 8, color: ORO });
  }
  // luces sobre la puerta (faroles de pórtico, solo emisión)
  for (const s of [-1, 1]) { p.esfera({ radio: 0.22, en: [s * 2.2, yb + 3.4, zc - 0.15], color: '#ffe0a0', emite: '#ffc060', fuerza: 1.8 }); }
  // ventanas pequeñas del cuerpo central (encima del pórtico se ven tras las columnas: dos a cada lado de la puerta)
  for (const s of [-1, 1]) for (const f of [0]) {
    p.caja({ tam: [1.1, 2.4, 0.1], en: [s * 2.9, yb + 1.0, pz + 0.08], color: '#f7f1e2' });
    p.caja({ tam: [0.85, 2.15, 0.1], en: [s * 2.9, yb + 1.1, pz + 0.12], color: '#ffd98a', emite: '#ffb450', fuerza: 1.3 });
    p.caja({ tam: [0.85, 0.06, 0.06], en: [s * 2.9, yb + 2.1, pz + 0.17], color: '#f7f1e2' });
  }
  // linterna sobre el tejado
  const yl = ye + 1.2 + hf * 0.45;
  p.caja({ tam: [2.0, 1.1, 2.0], en: [0, yl, -1.4], textura: piedra });
  p.caja({ tam: [1.5, 0.8, 0.1], en: [0, yl + 0.15, -0.38], color: '#ffd98a', emite: '#ffb450', fuerza: 1.2 });
  p.cilindro({ radio: 1.2, radio2: 0.1, alto: 1.1, lados: 12, en: [0, yl + 1.1, -1.4], color: o.tejado });
  p.cilindro({ radio: 0.04, alto: 0.9, lados: 6, en: [0, yl + 2.2, -1.4], color: ORO });
  // banderas colgantes tricolor a los lados del pórtico
  const tri = texturaPropia('plaza_tribunal:tricolor', null, [128, 192], (c, w, h) => {
    c.fillStyle = '#ae1c28'; c.fillRect(0, 0, w, h / 3); c.fillStyle = '#ffffff'; c.fillRect(0, h / 3, w, h / 3); c.fillStyle = '#21468b'; c.fillRect(0, 2 * h / 3, w, h / 3);
  });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.03, alto: 1.2, lados: 6, en: [s * (Wc / 2 + 1.1), yb + 4.2, zf + 0.3], gira: [0, 0, s * 70], color: '#4a4a60' });
    p.plano({ tam: [0.9, 1.35], en: [s * (Wc / 2 + 1.55), yb + 3.7, zf + 0.3], textura: tri, dobleCara: true, tinta: false, sombra: false });
  }
  return p.fin();
});
