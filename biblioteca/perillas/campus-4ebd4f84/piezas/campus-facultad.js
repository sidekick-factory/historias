// Fachada de una escuela de negocios: ladrillo claro, tres pisos, risalto central con rótulo, pórtico de columnas y escalinata.
// Origen: centro del muro principal, a ras de suelo. La fachada mira a +Z; el muro está en z = 0 (hacia −Z el edificio) y las
// escaleras salen hacia +Z hasta z = 6,2 (el pie de la escalinata).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono, mezclaColor } = util;

registrar('campus_facultad', {
  mundo: 'comun',
  desc: 'Fachada de escuela de negocios (22 m de ancho, 3 pisos, ~12 m): ladrillo claro, rótulo grande, pórtico y escalinata (pie en z = 6,2). Mira a +Z.',
  op: { ancho: 22, color: '#e9a26e', crema: '#fff3da', tejado: '#2f7fb8', texto: 'ESCUELA DE NEGOCIOS', rotulo: '#173f8f', letras: '#ffd23f', puerta: '#1f6a8f' },
}, (o) => {
  const p = new Pieza('campus_facultad', { tinta: 'edificio' });
  const W = o.ancho, H = 11.1, F = 3.4, y0 = 0.9, D = 7;
  const ladrillo = tex.ladrillo({ color: o.color, junta: tono(o.color, 0.62), metros: 1.8 });
  const crema = o.crema;

  // cuerpo y zócalo
  p.caja({ tam: [W, H, D], en: [0, 0, -D / 2], textura: ladrillo });
  p.caja({ tam: [W + 0.3, y0, 0.3], en: [0, 0, 0.1], color: tono(crema, 0.88) });
  // cornisas entre pisos y remate
  for (let i = 1; i <= 2; i++) p.caja({ tam: [W + 0.2, 0.22, 0.28], en: [0, y0 + i * F - 0.11, 0.08], color: crema });
  p.caja({ tam: [W + 0.8, 0.45, 0.9], en: [0, H, -D / 2 + 0.3 + 0.1], color: crema });
  p.caja({ tam: [W + 0.9, 0.5, 0.5], en: [0, H + 0.45, 0.3], color: tono(o.tejado, 1.05) });
  // tejado plano con azotea y chimeneas
  p.caja({ tam: [W + 0.2, 0.3, D], en: [0, H + 0.45, -D / 2], color: tono(o.tejado, 0.9) });

  // ventanas en las alas: tres filas
  const ventana = (x, y, w, h, z0 = 0) => {
    p.caja({ tam: [w + 0.34, h + 0.34, 0.14], en: [x, y - 0.17, z0 + 0.0], color: crema });
    p.caja({ tam: [w, h, 0.1], en: [x, y, z0 + 0.1], color: '#4aa8ee', tinta: false });
    p.caja({ tam: [w * 0.34, h * 0.9, 0.05], en: [x - w * 0.22, y + h * 0.04, z0 + 0.15], color: '#a9e1ff', tinta: false, funde: true });
    p.caja({ tam: [0.07, h, 0.06], en: [x, y, z0 + 0.16], color: crema, funde: true });
    p.caja({ tam: [w, 0.07, 0.06], en: [x, y + h * 0.55, z0 + 0.16], color: crema, funde: true });
    p.caja({ tam: [w + 0.55, 0.14, 0.34], en: [x, y - 0.3, z0 + 0.1], color: tono(crema, 0.9) });
  };
  const xs = [7.0, 9.4];
  for (let f = 0; f < 3; f++) for (const s of [-1, 1]) for (const x of xs) ventana(s * x, y0 + f * F + 0.65, 1.2, 2.0);

  // risalto central (13 m de ancho x 11,1 de alto, 0,9 hacia delante)
  const RW = 11.2, RZ = 0.9;
  p.caja({ tam: [RW, H + 0.1, RZ], en: [0, 0, 0], textura: ladrillo });
  p.caja({ tam: [RW + 0.5, 0.45, RZ + 0.5], en: [0, H, 0.12], color: crema });
  p.caja({ tam: [RW + 0.7, 0.4, RZ + 0.7], en: [0, H + 0.45, 0.12], color: o.tejado });
  // pilastras de esquina del risalto
  for (const s of [-1, 1]) p.caja({ tam: [0.55, H, 0.25], en: [s * (RW / 2 - 0.2), 0, RZ], color: crema });
  // ventanas del piso 3 en el risalto
  for (const x of [-3.9, -1.3, 1.3, 3.9]) ventana(x, y0 + 2 * F + 0.65, 1.3, 2.0, RZ);
  // frontón con reloj
  p.tejado({ tam: [RW + 0.9, 1.9, RZ + 0.8], en: [0, H + 0.85, 0.12], color: crema });
  p.cilindro({ radio: 0.62, alto: 0.12, lados: 22, en: [0, H + 1.05, RZ + 0.55], gira: [90, 0, 0], color: '#fffdf2' });
  p.cilindro({ radio: 0.5, alto: 0.05, lados: 22, en: [0, H + 1.05, RZ + 0.63], gira: [90, 0, 0], color: '#ffffff', funde: true });
  p.caja({ tam: [0.07, 0.38, 0.05], en: [0, H + 1.05, RZ + 0.68], color: '#2a1a2e', funde: true });
  p.caja({ tam: [0.28, 0.07, 0.05], en: [0.1, H + 1.05, RZ + 0.68], color: '#2a1a2e', funde: true });

  // el rótulo grande entre pisos 1 y 2 (encima del pórtico)
  const yr = y0 + F + 1.9;
  p.caja({ tam: [RW - 0.9, 1.9, 0.18], en: [0, yr, RZ + 0.02], color: tono(o.rotulo, 0.7) });
  p.cartel({ texto: o.texto, tam: [RW - 1.2, 1.65], en: [0, yr + 0.95, RZ + 0.2], fondo: o.rotulo, colorTexto: o.letras, borde: tono(crema, 0.95) });
  // faroles del rótulo
  for (const s of [-1, 1]) { p.cilindro({ radio: 0.12, alto: 0.4, lados: 8, en: [s * (RW / 2 - 0.9), yr + 1.95, RZ + 0.25], color: '#2a1a2e' }); }

  // pórtico: plataforma, columnas, techo-balcón
  const nEs = 5, hEs = (y0 + 0.12) / nEs;
  // plataforma del pórtico a y = y0+0.12
  const yp = y0 + 0.12;
  p.caja({ tam: [RW - 1.2, yp, 3.2], en: [0, 0, 1.6 + RZ - 0.4], color: tono(crema, 0.82) });
  // escalones hacia +Z
  for (let i = 0; i < nEs; i++) {
    const alto = yp - i * hEs - hEs;   // los escalones bajan al alejarse
    p.caja({ tam: [RW - 1.2 + i * 0.7 + 0.8, Math.max(alto, 0.05) + hEs, 0.5], en: [0, 0, 3.2 + RZ - 0.4 + 0.25 + i * 0.5], color: tono(crema, i % 2 ? 0.8 : 0.9) });
  }
  // barandillas laterales
  for (const s of [-1, 1]) p.caja({ tam: [0.4, yp + 0.55, 3.6], en: [s * (RW / 2 - 0.45), 0, 1.5 + RZ], color: crema });
  // columnas
  const zc = RZ + 2.3, hc = F + 0.9;
  for (const x of [-3.9, -1.3, 1.3, 3.9]) {
    p.caja({ tam: [0.85, 0.26, 0.85], en: [x, yp, zc], color: tono(crema, 0.85) });
    p.cilindro({ radio: 0.34, radio2: 0.29, alto: hc - 0.55, lados: 14, en: [x, yp + 0.26, zc], color: crema });
    p.caja({ tam: [0.9, 0.3, 0.9], en: [x, yp + hc - 0.3, zc], color: tono(crema, 0.9) });
  }
  // techo del pórtico (a y = yp+hc) con balcón
  p.caja({ tam: [RW - 0.8, 0.45, 3.9], en: [0, yp + hc, 1.4 + RZ - 0.1], color: crema });
  p.caja({ tam: [RW - 0.6, 0.12, 4.0], en: [0, yp + hc + 0.45, 1.4 + RZ - 0.1], color: tono(o.tejado, 0.95) });
  // puerta doble con marco y vidrios
  const yd = yp;
  p.caja({ tam: [3.2, 3.2, 0.2], en: [0, yd, RZ - 0.02], color: tono(crema, 0.8) });
  p.caja({ tam: [2.8, 2.9, 0.2], en: [0, yd, RZ + 0.06], color: o.puerta });
  for (const s of [-1, 1]) {
    p.caja({ tam: [1.2, 2.2, 0.06], en: [s * 0.68, yd + 0.2, RZ + 0.18], color: '#a9e1ff', tinta: false });
    p.caja({ tam: [0.12, 0.12, 0.08], en: [s * 0.2, yd + 1.05, RZ + 0.22], color: '#ffd23f', tinta: false });
  }
  p.caja({ tam: [0.08, 2.9, 0.05], en: [0, yd, RZ + 0.2], color: tono(o.puerta, 0.6), funde: true });
  return p.fin();
});
