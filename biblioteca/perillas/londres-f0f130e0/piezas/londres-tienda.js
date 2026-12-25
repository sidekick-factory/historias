// Pieza «londres_tienda»: fachada de la joyería (Londres, 1871): escaparate verde con rótulo dorado, toldo, puerta, piso
// de arriba con ventanas encendidas, diamante colgante como muestra y chimeneas. Fachada en z = 0; cuerpo hacia -Z.
// Origen: centro del frente, en el suelo. partes: ninguna (el escaparate es fijo).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;
const GEMAS = ['#e23b5a', '#2f7bff', '#32d27a', '#f2f6ff', '#ffb02e', '#b05cff', '#2ad0e8'];

function gema(p, x, y, z, s, color) {
  p.cilindro({ radio: s, radio2: s * 0.55, alto: s * 0.35, lados: 6, en: [x, y + s * 0.7, z], color, plana: true, emite: color, fuerza: 0.5 });
  p.cilindro({ radio: 0.001, radio2: s, alto: s * 0.7, lados: 6, en: [x, y, z], color: tono(color, 0.85), plana: true, emite: color, fuerza: 0.25 });
}

registrar('londres_tienda', { mundo: 'comun', desc: 'Fachada de joyería londinense (7,2 m; 2 pisos) con rótulo, escaparate de gemas, toldo a rayas y puerta; frente en z=0.', op: { ancho: 7.2, fondo: 6, texto: 'GEMS · LEEDS KELLER', ladrillo: '#c4452c', verde: '#17624a', oro: '#f2c230', toldo: '#7b3fa0', toldo2: '#fff0cf', semilla: 3 } }, (o) => {
  const p = new Pieza('londres_tienda', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, h0 = 3.5, h1 = 3.0, H = h0 + h1;
  const lad = tex.ladrillo({ color: o.ladrillo, metros: 1.4, semilla: o.semilla });
  const piedra = '#efe0bd';
  const prof = 1.05;   // fondo de la tienda (el interior que se ve por el escaparate)
  p.caja({ tam: [W, H - h0, D], en: [0, h0, -D / 2], textura: lad });
  p.caja({ tam: [W, h0, D - prof], en: [0, 0, -prof - (D - prof) / 2], textura: lad });
  for (const sx of [-1, 1]) p.caja({ tam: [0.12, h0, prof], en: [sx * (W / 2 - 0.06), 0, -prof / 2], textura: lad });
  p.caja({ tam: [W - 0.2, 0.12, prof], en: [0, 2.8, -prof / 2], color: '#2b1a33' });                 // techo del interior
  p.caja({ tam: [W - 0.2, 0.05, prof], en: [0, 0, -prof / 2], color: '#5a2d3a' });                    // suelo del interior
  p.caja({ tam: [W - 0.2, 2.8, 0.05], en: [0, 0, -prof + 0.03], color: '#5a2470' });                  // trasera iluminada
  p.caja({ tam: [W - 0.4, 2.7, 0.03], en: [0, 0.05, -prof + 0.06], color: '#ff9a3c', emite: '#ff9a3c', fuerza: 0.45, tinta: false });
  p.luz({ en: [-1.2, 2.4, -0.4], color: '#ffb868', fuerza: 1.4, alcance: 5 });
  // ---- frente de la tienda (pintado de verde) ----
  const V = o.verde, Vd = tono(V, 0.7);
  const xL = -W / 2, xR = W / 2;
  for (const x of [xL + 0.28, xR - 0.28]) {                                                          // pilastras
    p.caja({ tam: [0.56, h0 - 0.5, 0.26], en: [x, 0, 0.1], color: V });
    p.caja({ tam: [0.7, 0.3, 0.34], en: [x, 0, 0.12], color: tono(V, 0.85) });
    p.caja({ tam: [0.7, 0.24, 0.34], en: [x, h0 - 0.74, 0.12], color: o.oro });
  }
  p.caja({ tam: [0.2, h0 - 0.8, 0.2], en: [0.98, 0, 0.1], color: V });                                  // montante entre escaparate y puerta
  p.caja({ tam: [0.16, h0 - 0.8, 0.2], en: [2.5, 0, 0.1], color: V });
  // zócalo de paneles bajo los vidrios
  for (const [a, b] of [[xL + 0.56, 0.98], [2.5, xR - 0.56]]) {
    p.caja({ tam: [b - a, 0.85, 0.22], en: [(a + b) / 2, 0, 0.1], color: V });
    p.caja({ tam: [b - a - 0.3, 0.55, 0.05], en: [(a + b) / 2, 0.15, 0.22], color: Vd });
  }
  // vitrina: interior oscuro con grada de terciopelo y gemas
  const vx0 = xL + 0.56, vx1 = 0.98, vc = (vx0 + vx1) / 2, vw = vx1 - vx0;
  p.caja({ tam: [vw, 1.95, 0.05], en: [vc, 0.85, -0.9], color: '#4a1f55' });
  p.caja({ tam: [vw - 0.1, 0.8, 0.6], en: [vc, 0.85, -0.4], color: '#6d2a8a' });
  p.caja({ tam: [vw - 0.3, 0.45, 0.45], en: [vc, 1.65, -0.45], color: '#8a3aa8' });
  p.caja({ tam: [vw - 0.8, 0.3, 0.35], en: [vc, 2.1, -0.5], color: '#a64bc6' });
  for (let i = 0; i < 18; i++) {
    const fila = i % 3, x = vx0 + 0.3 + ((i * 0.43) % (vw - 0.6)), y = [1.65, 2.1, 2.4][fila] + 0.0, z = [-0.18, -0.35, -0.5][fila] + 0.1 * Math.sin(i);
    gema(p, x, y, z, 0.1 + 0.03 * (i % 3), GEMAS[i % GEMAS.length]);
  }
  for (let i = 0; i < 7; i++) gema(p, vx0 + 0.35 + i * (vw - 0.7) / 6, 1.32, -0.05 + 0.04 * (i % 2), 0.075, GEMAS[(i * 3) % GEMAS.length]);
  p.cristal({ tam: [vw, 1.95], en: [vc, 1.83, 0.14], opacidad: 0.06, color: '#ffe6c8' });
  // segundo ventanuco
  const wx0 = 2.58, wx1 = xR - 0.56, wc = (wx0 + wx1) / 2;
  p.caja({ tam: [wx1 - wx0, 1.95, 0.05], en: [wc, 0.85, -0.9], color: '#4a1f55' });
  gema(p, wc, 1.6, -0.2, 0.15, '#2f7bff'); gema(p, wc, 2.1, -0.3, 0.12, '#e23b5a');
  p.cristal({ tam: [wx1 - wx0, 1.95], en: [wc, 1.83, 0.14], opacidad: 0.06, color: '#ffe6c8' });
  // puerta
  const dx0 = 1.08, dx1 = 2.42, dc = (dx0 + dx1) / 2;
  p.caja({ tam: [dx1 - dx0, 2.55, 0.1], en: [dc, 0, 0.06], color: tono(V, 1.2) });
  p.caja({ tam: [dx1 - dx0 - 0.3, 1.0, 0.04], en: [dc, 0.2, 0.13], color: Vd });
  p.caja({ tam: [dx1 - dx0 - 0.3, 1.25, 0.04], en: [dc, 1.35, 0.12], color: '#ffd98a', emite: '#ffb347', fuerza: 1.0 });
  p.caja({ tam: [0.04, 1.25, 0.05], en: [dc, 1.35, 0.15], color: o.oro });
  p.esfera({ radio: 0.055, en: [dx1 - 0.16, 1.15, 0.17], lados: 8, color: o.oro });
  p.caja({ tam: [dx1 - dx0 + 0.5, 0.16, 0.7], en: [dc, 0, 0.35], color: '#e6d6b0' });
  // rótulo (friso) y cornisa del frente
  p.caja({ tam: [W - 0.2, 0.85, 0.2], en: [0, h0 - 0.8, 0.12], color: Vd });
  p.cartel({ texto: o.texto, tam: [W - 1.1, 0.68], en: [0, h0 - 0.45, 0.23], fondo: V, colorTexto: o.oro, borde: o.oro });
  p.caja({ tam: [W + 0.1, 0.16, 0.5], en: [0, h0 - 0.02, 0.18], color: o.oro });
  // toldo de rayas sobre el escaparate grande (por debajo del rótulo, que queda a la vista)
  const tx0 = vx0 - 0.05, tx1 = vx1 + 0.05, n = 9, tw = (tx1 - tx0) / n, len = 0.85, ang = 20, sa = Math.sin(ang * Math.PI / 180), ca = Math.cos(ang * Math.PI / 180);
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? o.toldo2 : o.toldo, x = tx0 + tw * (i + 0.5);
    p.caja({ tam: [tw + 0.005, 0.04, len], en: [x, 2.72 - sa * len / 2, 0.2 + ca * len / 2], gira: [ang, 0, 0], color: c, tinta: false });
    p.caja({ tam: [tw + 0.005, 0.22, 0.04], en: [x, 2.72 - sa * len - 0.2, 0.2 + ca * len], color: c, tinta: false });
  }
  // ---- piso de arriba ----
  p.caja({ tam: [W + 0.1, 0.16, 0.12], en: [0, h0 + 0.05, 0.06], color: piedra });
  const nv = 3, av = (W - 0.8) / nv;
  for (let i = 0; i < nv; i++) {
    const cx = -W / 2 + 0.4 + av * (i + 0.5), y0 = h0 + 0.7, w = 1.0, h = 1.75;
    p.caja({ tam: [w + 0.5, 0.18, 0.22], en: [cx, y0 + h, 0.05], color: piedra });
    p.caja({ tam: [w + 0.4, 0.1, 0.32], en: [cx, y0 - 0.1, 0.1], color: piedra });
    p.caja({ tam: [w + 0.16, h + 0.08, 0.1], en: [cx, y0 - 0.02, 0.02], color: '#fff4dc' });
    p.caja({ tam: [w, h, 0.05], en: [cx, y0, 0.08], color: '#ffd98a', emite: '#ffb347', fuerza: 1.5 });
    p.caja({ tam: [0.055, h, 0.05], en: [cx, y0, 0.12], color: '#fff4dc' });
    for (const k of [0.5, 1.0]) p.caja({ tam: [w, 0.05, 0.05], en: [cx, y0 + h * k - 0.03, 0.12], color: '#fff4dc' });
  }
  // cornisa, tejado y chimeneas
  p.caja({ tam: [W + 0.4, 0.3, 0.6], en: [0, H - 0.12, 0.14], color: piedra });
  p.caja({ tam: [W + 0.5, 0.1, 0.7], en: [0, H + 0.16, 0.16], color: tono(piedra, 0.8) });
  const top = H + 0.26, hr = 1.3;
  p.extrusion({ forma: [[-D / 2, 0], [D / 2, 0], [0, hr]], fondo: W + 0.3, en: [0, top, -D / 2 - 0.05], gira: 90, color: '#5b4aa0' });
  for (const cx of [-2.3, 0.2, 2.6]) {
    p.caja({ tam: [0.8, 1.5, 0.7], en: [cx, top - 0.2, -1.8], textura: lad });
    p.caja({ tam: [0.96, 0.14, 0.86], en: [cx, top + 1.3, -1.8], color: piedra });
    for (const dx of [-0.2, 0.2]) p.cilindro({ radio: 0.12, radio2: 0.09, alto: 0.55, lados: 8, en: [cx + dx, top + 1.44, -1.8], color: '#e0793c' });
  }
  return p.fin();
});

// Diamante colgante de muestra (rótulo de joyero) con su soporte: se pone aparte en el plató.
registrar('londres_muestra', { mundo: 'comun', desc: 'Rótulo de joyero: brazo de hierro en la pared (z=0) del que cuelga un diamante enorme con un banderín; el brazo sale a +Z.', op: { brazo: 1.0, color: '#7fe3ff' } }, (o) => {
  const p = new Pieza('londres_muestra');
  p.caja({ tam: [0.1, 0.5, 0.1], en: [0, -0.1, 0.02], color: '#1b1d2e' });
  p.tubo({ puntos: [[0, 0.3, 0.05], [0, 0.3, o.brazo * 0.5], [0, 0.3, o.brazo]], radio: 0.03, lados: 6, color: '#1b1d2e', curva: false });
  p.tubo({ puntos: [[0, 0.05, 0.05], [0, 0.3, o.brazo * 0.5]], radio: 0.02, lados: 6, color: '#1b1d2e', curva: false });
  p.cilindro({ radio: 0.012, alto: 0.3, lados: 4, en: [0, -0.06, o.brazo - 0.05], color: '#1b1d2e' });
  p.cilindro({ radio: 0.34, radio2: 0.18, alto: 0.2, lados: 8, en: [0, -0.42, o.brazo - 0.05], color: o.color, plana: true, emite: o.color, fuerza: 0.9 });
  p.cilindro({ radio: 0.001, radio2: 0.34, alto: 0.42, lados: 8, en: [0, -0.84, o.brazo - 0.05], color: tono(o.color, 0.8), plana: true, emite: o.color, fuerza: 0.4 });
  return p.fin();
});
