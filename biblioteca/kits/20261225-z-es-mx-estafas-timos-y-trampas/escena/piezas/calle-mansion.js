// Fachadas de Nueva York hacia 1900, con el frente en z = 0 (el cuerpo va hacia −Z):
//   tipo 'mansion': palacete de piedra caliza (la mansión de Carnegie): pórtico de dos columnas con balcón, rótulo `nombre`,
//                   escalones bajos (2 cm... 16 cm de altura total), pilares de verja a ±(ancho/2 − 4,2) y pisos con ventanas de arco.
//   tipo 'casa':    casa de piedra rojiza (brownstone) con su escalinata y su puerta lateral.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { azar, tono } = util;
const PIEDRA = '#e2d3b0', HIERRO = '#1b1d28', LATON = '#e8b040', BOMBILLA = '#fff1b8';

registrar('calle_mansion', {
  mundo: 'comun',
  desc: 'Fachada neoyorquina de 1900 (frente en z = 0): palacete de caliza con pórtico y rótulo, o casa de piedra rojiza con escalinata.',
  op: { tipo: 'mansion', ancho: 11, pisos: 3, altoPiso: 3.3, bajo: 3.4, fondo: 6, color: '#d6c7a4', color2: '#b9a77f', ventana: '#2d3f6e', colorLuz: '#ffc35a',
    encendidas: 0.2, nombre: 'CARNEGIE', semilla: 1, puerta: '#4a2a1c', luz: true, fuerza: 1.2 },
}, (o) => {
  const p = new Pieza('calle_mansion', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho, B = o.bajo, P = o.altoPiso, H = B + o.pisos * P, F = o.fondo;
  const mansion = o.tipo === 'mansion';
  const muro = mansion
    ? tex.sillares({ color: o.color, junta: tono(o.color, 0.72), filas: 6, columnas: 3, metros: 1.5, semilla: o.semilla })
    : tex.ladrillo({ color: o.color, junta: tono(o.color, 0.6), metros: 1.4, semilla: o.semilla });
  const sillar = tex.sillares({ color: o.color2, junta: tono(o.color2, 0.62), filas: 3, columnas: 2, metros: 1.4, semilla: o.semilla });
  const clara = mansion ? PIEDRA : tono(o.color2, 1.15);

  // posición de la puerta
  const px = mansion ? 0 : -W / 2 + 1.5;
  const dAn = mansion ? 2.1 : 1.3, dAl = mansion ? 3.0 : 2.5;

  // cuerpo
  p.caja({ tam: [W, H - B, F], en: [0, B, -F / 2], textura: muro });
  p.muro({ tam: [W, B, 0.3], en: [0, 0, 0.15], huecos: [{ x: px, y: 0, ancho: dAn, alto: dAl, arco: mansion }].concat(
    mansion
      ? [-1, 1].flatMap((s) => [{ x: s * 2.7, y: 0.45, ancho: 1.3, alto: 2.4, arco: true }, { x: s * 4.5, y: 0.45, ancho: 0.0001 + 0.9, alto: 2.2, arco: true }]).filter((h) => Math.abs(h.x) < W / 2 - 0.5)
      : [{ x: W / 2 - 2.4, y: 0.7, ancho: 1.5, alto: 1.9 }]), textura: sillar });
  if (mansion) {   // vanos de los ventanales laterales de la planta baja
    for (const s of [-1, 1]) for (const [x, an] of [[2.7, 1.3], [4.5, 0.9]]) if (x < W / 2 - 0.5) {
      p.plano({ tam: [an, 2.3], en: [s * x, 0.45 + 1.15, 0.02], emite: '#ffd7a0', fuerza: 1.0, sombra: false, tinta: false });
      p.caja({ tam: [an + 0.3, 0.12, 0.3], en: [s * x, 0.38, 0.15], color: PIEDRA });
      p.caja({ tam: [0.05, 2.3, 0.04], en: [s * x, 0.45, 0.07], color: '#f3ead7', sombra: false });
    }
  } else {
    p.plano({ tam: [1.5, 1.9], en: [W / 2 - 2.4, 0.7 + 0.95, 0.02], color: o.ventana, sombra: false, tinta: false });
    p.plano({ tam: [1.2, 1.9 * 0.55], en: [W / 2 - 2.4, 0.7 + 0.95 + 0.4, 0.025], emite: '#ffe0a8', fuerza: 0.7, sombra: false, tinta: false });
    p.caja({ tam: [1.8, 0.12, 0.28], en: [W / 2 - 2.4, 0.6, 0.15], color: clara });
  }

  // puerta de dos hojas
  const dx = px;
  p.plano({ tam: [dAn, dAl], en: [dx, dAl / 2, 0.02], color: '#1a1410', sombra: false, tinta: false });
  for (const s of [-1, 1]) {
    const hw = dAn / 2 - 0.04;
    p.caja({ tam: [hw, dAl - (mansion ? 0.5 : 0.1), 0.08], en: [dx + s * (hw / 2 + 0.01), 0, 0.1], color: o.puerta });
    p.caja({ tam: [hw * 0.62, dAl * 0.4, 0.04], en: [dx + s * (hw / 2 + 0.01), 0.3, 0.15], color: tono(o.puerta, 1.3), funde: true });
    p.caja({ tam: [hw * 0.62, dAl * 0.3, 0.04], en: [dx + s * (hw / 2 + 0.01), 0.3 + dAl * 0.45, 0.15], emite: '#ffd890', fuerza: 0.9, sombra: false, funde: true });
    p.esfera({ radio: 0.05, en: [dx + s * 0.18, 1.1, 0.19], color: LATON, sombra: false });
    if (mansion) for (const yy of [0.25 + dAl * 0.45 + 0.3, 0.3 + dAl * 0.45 + dAl * 0.15]) p.caja({ tam: [hw * 0.64, 0.03, 0.03], en: [dx + s * (hw / 2 + 0.01), yy, 0.18], color: o.puerta, sombra: false });
    if (mansion) p.caja({ tam: [0.03, dAl * 0.3, 0.03], en: [dx + s * (hw / 2 + 0.01), 0.3 + dAl * 0.45, 0.18], color: o.puerta, sombra: false });
  }
  if (mansion) p.plano({ tam: [dAn - 0.2, 0.55], en: [dx, dAl - 0.25, 0.14], emite: '#ffcf86', fuerza: 1.1, sombra: false, tinta: false });   // montante iluminado
  // marco de la puerta
  p.caja({ tam: [dAn + 0.5, 0.25, 0.28], en: [dx, dAl + (mansion ? 0.25 : 0.05), 0.15], color: clara });
  for (const s of [-1, 1]) p.caja({ tam: [0.25, dAl, 0.28], en: [dx + s * (dAn / 2 + 0.12), 0, 0.15], color: clara });

  // imposta, cornisa con dentículos, pretil
  p.caja({ tam: [W + 0.3, 0.3, 0.4], en: [0, B - 0.05, 0.05], color: PIEDRA });
  p.caja({ tam: [W + 0.7, 0.5, 0.8], en: [0, H, 0.15], color: tono(PIEDRA, 0.95) });
  for (let i = 0; i < Math.floor(W / 0.35); i++) p.caja({ tam: [0.2, 0.2, 0.2], en: [-W / 2 + 0.25 + i * 0.35, H - 0.2, 0.25], color: PIEDRA, sombra: false });
  if (mansion) {
    p.caja({ tam: [W + 0.4, 0.3, 0.5], en: [0, H + 0.5, -0.1], color: PIEDRA });
    for (let i = 0; i < Math.floor(W / 0.55); i++) p.cilindro({ radio: 0.1, radio2: 0.07, alto: 0.7, lados: 7, en: [-W / 2 + 0.3 + i * 0.55, H + 0.8, 0.0], color: tono(PIEDRA, 1.02), sombra: false });
    p.caja({ tam: [W + 0.4, 0.14, 0.4], en: [0, H + 1.5, -0.05], color: PIEDRA });
    // tejado de pizarra en mansarda, retrasado
    p.caja({ tam: [W - 1.2, 1.4, F - 1.2], en: [0, H + 0.5, -F / 2 - 0.2], color: '#3a4152' });
    for (const x of [-3.2, 0, 3.2]) p.caja({ tam: [0.9, 0.9, 0.9], en: [x, H + 1.5, -F / 2 - 0.1], color: '#4a5266' });
  } else {
    p.caja({ tam: [W + 0.2, 0.5, 0.4], en: [0, H + 0.45, -0.1], color: o.color });
    // ménsulas
    for (let i = 0; i < Math.floor(W / 0.9); i++) p.caja({ tam: [0.22, 0.45, 0.35], en: [-W / 2 + 0.45 + i * 0.9, H - 0.45, 0.3], color: clara, sombra: false });
  }

  // ventanas de los pisos
  const n = Math.max(2, Math.round(W / (mansion ? 2.2 : 2.8))), vano = (W - 1.4) / n, vw = Math.min(1.2, vano * 0.55), vh = P * 0.62;
  for (let f = 0; f < o.pisos; f++) for (let c = 0; c < n; c++) {
    const x = -W / 2 + 0.7 + (c + 0.5) * vano, y = B + f * P + P * 0.18;
    if (mansion && f === 0 && Math.abs(x) < 1.9) continue;   // bajo el balcón/pórtico
    const enc = r() < o.encendidas;
    p.caja({ tam: [vw + 0.5, 0.14, 0.34], en: [x, y - 0.14, 0.08], color: PIEDRA });
    for (const s of [-1, 1]) p.caja({ tam: [0.14, vh + 0.1, 0.12], en: [x + s * (vw / 2 + 0.07), y, 0.05], color: PIEDRA, sombra: false });
    p.caja({ tam: [vw + 0.4, 0.2, 0.2], en: [x, y + vh, 0.05], color: PIEDRA });
    if (mansion && f === 1) p.tejado({ tam: [vw + 0.6, 0.28, 0.3], en: [x, y + vh + 0.2, 0.05], color: PIEDRA });
    if (enc) p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.02], emite: o.colorLuz, fuerza: 1.2 + r() * 0.4, sombra: false, tinta: false });
    else {
      p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.02], color: o.ventana, sombra: false, tinta: false });
      p.plano({ tam: [vw * 0.3, vh * 0.5], en: [x - vw * 0.22, y + vh * 0.62, 0.022], gira: [0, 0, -12], color: tono(o.ventana, 1.8), sombra: false, tinta: false });
    }
    p.caja({ tam: [vw, 0.05, 0.05], en: [x, y + vh / 2 - 0.02, 0.03], color: '#f3ead7', sombra: false });
    p.caja({ tam: [0.05, vh, 0.05], en: [x, y, 0.03], color: '#f3ead7', sombra: false });
    if (mansion || f === 0) p.caja({ tam: [vw + 0.2, 0.08, 0.3], en: [x, y - 0.02, 0.17], color: tono(HIERRO, 1.2), sombra: false });   // jardinera/reja
  }

  if (mansion) {
    // pórtico: dos columnas sobre el rellano, entablamento con el nombre y balcón de hierro encima
    const cz = 0.7, cH = B + 0.55;
    p.caja({ tam: [5.4, 0.16, 1.4], en: [0, 0, 0.7], color: '#a79b83', tinta: false });                                  // rellano (y 0..0,16)
    p.caja({ tam: [4.8, 0.08, 0.5], en: [0, 0, 1.65], color: '#b4a88f' });                                                  // primer escalón
    for (const s of [-1, 1]) {
      p.cilindro({ radio: 0.34, alto: 0.3, lados: 14, en: [s * 1.95, 0.16, cz], color: PIEDRA });
      p.cilindro({ radio: 0.26, alto: cH - 0.6, lados: 14, en: [s * 1.95, 0.46, cz], color: '#efe4cb' });
      p.cilindro({ radio: 0.38, radio2: 0.27, alto: 0.3, lados: 14, en: [s * 1.95, cH - 0.14, cz], color: PIEDRA });
      p.caja({ tam: [0.9, 0.12, 0.9], en: [s * 1.95, cH + 0.16, cz], color: PIEDRA });
      p.caja({ tam: [0.35, cH - 0.2, 0.3], en: [s * 2.55, 0.16, 0.2], color: tono(PIEDRA, 0.96) });                         // pilastras contra el muro
    }
    p.caja({ tam: [6.0, 0.55, 1.5], en: [0, cH + 0.28, 0.8], color: tono(PIEDRA, 1.02) });                                   // entablamento
    p.cartel({ texto: o.nombre, tam: [4.0, 0.42], en: [0, cH + 0.34, 1.56], fondo: '#2a1f18', colorTexto: '#f4c34a', borde: LATON });
    p.caja({ tam: [6.3, 0.12, 1.9], en: [0, cH + 0.83, 0.95], color: PIEDRA });                                              // suelo del balcón
    p.caja({ tam: [6.3, 0.07, 0.07], en: [0, cH + 1.85, 1.85], color: HIERRO });
    for (let i = 0; i <= 20; i++) p.cilindro({ radio: 0.022, alto: 0.95, lados: 5, en: [-3.1 + i * 0.31, cH + 0.9, 1.85], color: HIERRO, sombra: false });
    for (const s of [-1, 1]) {
      p.caja({ tam: [0.07, 0.07, 1.8], en: [s * 3.1, cH + 1.85, 0.95], color: HIERRO });
      for (let i = 0; i <= 5; i++) p.cilindro({ radio: 0.022, alto: 0.95, lados: 5, en: [s * 3.1, cH + 0.9, 0.2 + i * 0.32], color: HIERRO, sombra: false });
    }
    // faroles de bronce a los lados de la puerta
    for (const s of [-1, 1]) {
      p.cilindro({ radio: 0.04, alto: 1.9, lados: 6, en: [s * 1.45, 0.16, 0.45], color: HIERRO });
      p.esfera({ radio: 0.2, achata: 1.3, en: [s * 1.45, 2.25, 0.45], emite: '#ffe3a0', fuerza: 1.9, sombra: false, tinta: false });
      p.caja({ tam: [0.34, 0.06, 0.34], en: [s * 1.45, 2.5, 0.45], color: HIERRO });
    }
    // alfombra roja de la puerta a los escalones
    p.plano({ tam: [1.5, 1.4], suelo: true, en: [0, 0.172, 0.7], color: '#a8202c', sombra: false, tinta: false });
    p.plano({ tam: [1.5, 0.5], suelo: true, en: [0, 0.092, 1.65], color: '#a8202c', sombra: false, tinta: false });
    // pilares de la verja
    for (const s of [-1, 1]) {
      const gx = s * 1.35, gz = 2.35;
      p.caja({ tam: [0.5, 1.5, 0.5], en: [gx, 0, gz], textura: sillar });
      p.caja({ tam: [0.62, 0.14, 0.62], en: [gx, 1.5, gz], color: PIEDRA });
      p.esfera({ radio: 0.2, en: [gx, 1.82, gz], color: '#efe4cb' });
    }
    if (o.luz) p.luz({ en: [0, 2.6, 1.9], color: '#ffcf86', fuerza: o.fuerza, alcance: 7 });
  } else {
    // escalinata de la casa de piedra rojiza
    for (let i = 0; i < 4; i++) p.caja({ tam: [dAn + 0.9, 0.12 * (i + 1), 0.28], en: [dx, 0, 0.3 + (3 - i) * 0.28], color: tono(o.color2, 1.1), tinta: false });
    for (const s of [-1, 1]) p.caja({ tam: [0.14, 0.9, 1.3], en: [dx + s * (dAn / 2 + 0.55), 0, 0.65], color: clara, sombra: false });
  }
  return p.fin();
});
