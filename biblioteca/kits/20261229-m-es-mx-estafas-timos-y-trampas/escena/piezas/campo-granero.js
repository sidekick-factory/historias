// Pieza «campo-granero»: granero rojo de tejado holandés (gambrel) con portón de aspa blanca, portillo del henil,
// viga con polea, cupulín con veleta y cimiento de piedra. ~10 × 7 m, cumbrera a 7,7 m. La fachada mira a +Z; el origen es el centro.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

/** Losa de tejado entre dos puntos del perfil (x, y); `lado` +1 derecha, −1 izquierda. */
function losa(p, A, B, lado, { grosor = 0.2, largo, color, textura, extra = 0.3 }) {
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const nx = lado > 0 ? dy / L : -dy / L, ny = lado > 0 ? -dx / L : dx / L;
  const cx = (A[0] + B[0]) / 2 + nx * grosor / 2, cy = (A[1] + B[1]) / 2 + ny * grosor / 2;
  p.caja({ tam: [L + extra, grosor, largo], en: [cx, cy, 0], gira: [0, 0, ang], centro: true, color, textura });
}

registrar('campo-granero', { mundo: 'comun', desc: 'Granero rojo de tejado holandés con portón de aspa, henil, viga con polea y cupulín (10×7 m, 7,7 m de alto). Fachada a +Z.', op: { ancho: 10, fondo: 7, color: '#c9382c', trim: '#f7f1e2', tejado: '#6c5f6e' } }, (o) => {
  const p = new Pieza('campo-granero', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, E = 3.6, M = 5.9, R = 7.5, Wk = W * 0.33;
  const tablas = tex.tablones({ color: o.color, junta: tono(o.color, 0.62), tablas: 6, metros: 1.8, vertical: true });
  const forma = [[-W / 2, 0], [W / 2, 0], [W / 2, E], [Wk, M], [0, R], [-Wk, M], [-W / 2, E]];
  // cimiento de piedra
  p.caja({ tam: [W + 0.2, 0.35, D + 0.2], en: [0, 0, 0], textura: tex.sillares({ color: '#a9a49a', filas: 2, columnas: 3, metros: 1.4 }) });
  p.extrusion({ forma: forma.map(([x, y]) => [x, y + 0.3]), fondo: D, textura: tablas });
  // tejado
  const roca = tex.tejas({ color: o.tejado });
  const pts = forma.slice(2, 5);
  losa(p, pts[0], pts[1], 1, { largo: D + 0.9, color: o.tejado, textura: roca });
  losa(p, pts[1], pts[2], 1, { largo: D + 0.9, color: o.tejado, textura: roca });
  losa(p, [-pts[0][0], pts[0][1]], [-pts[1][0], pts[1][1]], -1, { largo: D + 0.9, color: o.tejado, textura: roca });
  losa(p, [-pts[1][0], pts[1][1]], [-pts[2][0], pts[2][1]], -1, { largo: D + 0.9, color: o.tejado, textura: roca });
  const z = D / 2 + 0.03;
  // marcos blancos del contorno de la fachada
  for (let i = 0; i < forma.length; i++) {
    const A = forma[i], B = forma[(i + 1) % forma.length];
    if (i === 0) continue; // base
    const dx = B[0] - A[0], dy = B[1] - A[1];
    p.caja({ tam: [Math.hypot(dx, dy) + 0.1, 0.16, 0.06], en: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 0.3, z], gira: [0, 0, (Math.atan2(dy, dx) * 180) / Math.PI], centro: true, color: o.trim, tinta: false });
  }
  // portón corredero con aspas
  const hy = 0.35, PH = 3.2, PW = 1.7;
  p.caja({ tam: [PW * 2 + 0.3, PH + 0.2, 0.05], en: [0, hy, z - 0.02], color: o.trim, tinta: false });
  for (const s of [-1, 1]) {
    p.caja({ tam: [PW - 0.05, PH, 0.07], en: [s * PW / 2, hy + 0.1, z], color: tono(o.color, 0.8), textura: tex.tablones({ color: tono(o.color, 0.82), junta: tono(o.color, 0.5), tablas: 3, metros: 1.2, vertical: true }) });
    p.caja({ tam: [PW - 0.05, 0.12, 0.05], en: [s * PW / 2, hy + 0.1, z + 0.05], color: o.trim, tinta: false });
    p.caja({ tam: [PW - 0.05, 0.12, 0.05], en: [s * PW / 2, hy + 0.1 + PH - 0.12, z + 0.05], color: o.trim, tinta: false });
    p.caja({ tam: [0.12, PH, 0.05], en: [s * PW / 2 - s * (PW / 2 - 0.08), hy + 0.1, z + 0.05], color: o.trim, tinta: false });
    p.caja({ tam: [0.12, PH, 0.05], en: [s * PW / 2 + s * (PW / 2 - 0.1), hy + 0.1, z + 0.05], color: o.trim, tinta: false });
    for (const a of [1, -1]) p.caja({ tam: [Math.hypot(PW, PH) - 0.2, 0.13, 0.05], en: [s * PW / 2, hy + 0.1 + PH / 2, z + 0.06], gira: [0, 0, a * (Math.atan2(PH, PW) * 180) / Math.PI], centro: true, color: o.trim, tinta: false });
  }
  p.caja({ tam: [PW * 2 + 1.6, 0.14, 0.12], en: [0, hy + PH + 0.3, z + 0.08], color: '#3a3440' });   // carril
  // portillo del henil con aspa
  const hx = 0, hyy = 4.6, hw = 1.4, hh = 1.3;
  p.caja({ tam: [hw + 0.24, hh + 0.24, 0.05], en: [hx, hyy - 0.12, z - 0.01], color: o.trim, tinta: false });
  p.caja({ tam: [hw, hh, 0.07], en: [hx, hyy, z], color: tono(o.color, 0.78) });
  for (const a of [1, -1]) p.caja({ tam: [Math.hypot(hw, hh), 0.1, 0.05], en: [hx, hyy + hh / 2, z + 0.06], gira: [0, 0, a * (Math.atan2(hh, hw) * 180) / Math.PI], centro: true, color: o.trim, tinta: false });
  p.caja({ tam: [0.14, 0.9, 0.12], en: [0, hyy + hh + 0.15, z + 0.04], color: o.trim, tinta: false });
  // viga con polea y gancho
  p.caja({ tam: [0.16, 0.16, 1.5], en: [0, 6.55, D / 2 - 0.1], color: '#4a3326' });
  p.cilindro({ radio: 0.13, alto: 0.05, lados: 12, en: [0, 6.62, D / 2 + 1.2], gira: [0, 0, 90], centro: true, color: '#2f2f3a' });
  p.tubo({ puntos: [[0, 6.52, D / 2 + 1.2], [0, 5.5, D / 2 + 1.22], [0, 5.2, D / 2 + 1.22]], radio: 0.012, lados: 4, curva: false, color: '#d8c79a', tinta: false });
  p.cilindro({ radio: 0.06, alto: 0.08, lados: 8, en: [0, 5.1, D / 2 + 1.22], color: '#2f2f3a' });
  // ventanitas laterales de la fachada
  for (const sx of [3.6]) {
    p.caja({ tam: [1.0, 1.0, 0.05], en: [sx, 1.7, z], color: o.trim, tinta: false });
    p.caja({ tam: [0.76, 0.76, 0.06], en: [sx, 1.82, z + 0.02], color: '#2b3f68' });
    p.caja({ tam: [0.05, 0.76, 0.07], en: [sx, 1.82, z + 0.03], color: o.trim, tinta: false });
    p.caja({ tam: [0.76, 0.05, 0.07], en: [sx, 2.18, z + 0.03], color: o.trim, tinta: false });
  }
  // cupulín con veleta en la cumbrera
  p.caja({ tam: [1.4, 0.8, 1.2], en: [0, R - 0.05, 0], color: o.color });
  p.caja({ tam: [0.5, 0.5, 0.08], en: [0, R + 0.08, 0.62], color: o.trim, tinta: false });
  p.cilindro({ radio: 1.15, radio2: 0.04, alto: 0.9, lados: 4, en: [0, R + 0.75, 0], gira: [0, 45, 0], color: o.tejado });
  p.cilindro({ radio: 0.025, alto: 0.9, lados: 6, en: [0, R + 1.6, 0], color: '#2f2f3a' });
  p.caja({ tam: [0.04, 0.3, 0.5], en: [0, R + 2.05, 0], centro: true, color: '#2f2f3a' });
  return p.fin();
});
