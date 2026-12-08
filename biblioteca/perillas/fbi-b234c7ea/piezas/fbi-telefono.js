// Plató fbi: teléfono de mesa antiguo, de disco, rojo. El auricular es una parte suelta (partes.auricular) con su pivote
// en el centro del auricular, sobre la horquilla: para levantarlo, position.y += 0.25 y rotation.z / rotation.x a gusto.
// partes.cuerpo (la base entera) se puede sacudir para el timbre. Mira a +Z (el disco hacia la cámara).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('fbi_telefono', { mundo: 'actual', desc: 'Teléfono de mesa antiguo de disco (0,34 m de ancho), rojo, con auricular en su horquilla (partes.auricular) y cordón rizado. Mira a +Z.',
  op: { ancho: 0.34, color: '#d8232f', disco: '#f4efe2' } }, (o) => {
  const p = new Pieza('fbi_telefono');
  const k = o.ancho / 0.3, W = 0.3 * k, D = 0.26 * k, H = 0.12 * k;
  const c = p.parte('cuerpo', { en: [0, 0, 0] });
  // base: perfil de lado (z, y) extruido a lo ancho (X)
  const perfil = [[D / 2, 0], [D / 2, 0.02 * k], [D / 2 - 0.11 * k, H], [-D / 2 + 0.03 * k, H], [-D / 2, H - 0.03 * k], [-D / 2, 0]];
  c.extrusion({ forma: perfil.map(([z, y]) => [-z, y]), fondo: W, gira: [0, 90, 0], color: o.color, bisel: 0.006 * k });
  c.caja({ tam: [W + 0.01 * k, 0.012 * k, D + 0.01 * k], en: [0, 0, 0], color: '#2a1d22', funde: true });
  // disco en la cara inclinada
  const ang = 42, ca = Math.cos(ang * Math.PI / 180), sa = Math.sin(ang * Math.PI / 180);
  const C = [0, 0.072 * k, D / 2 - 0.055 * k];
  const sobre = (u, v, off) => [u, C[1] + v * sa + off * ca, C[2] - v * ca + off * sa];
  c.cilindro({ radio: 0.07 * k, alto: 0.012 * k, lados: 22, centro: true, en: sobre(0, 0, 0.004 * k), gira: [ang, 0, 0], color: o.disco });
  c.cilindro({ radio: 0.028 * k, alto: 0.006 * k, lados: 16, centro: true, en: sobre(0, 0, 0.012 * k), gira: [ang, 0, 0], color: tono(o.color, 1.05), funde: true });
  for (let i = 0; i < 10; i++) {
    const a = (-60 + i * 27) * Math.PI / 180;
    c.cilindro({ radio: 0.0115 * k, alto: 0.004 * k, lados: 10, centro: true, en: sobre(Math.cos(a) * 0.047 * k, Math.sin(a) * 0.047 * k, 0.0105 * k), gira: [ang, 0, 0], color: '#3a2a30', tinta: false, funde: true });
  }
  // horquilla
  for (const s of [-1, 1]) {
    c.caja({ tam: [0.03 * k, 0.03 * k, 0.05 * k], en: [s * 0.095 * k, H - 0.004 * k, -0.045 * k], color: tono(o.color, 0.85) });
  }
  // cordón rizado: de la base (lado izquierdo) baja a la mesa y sube al auricular
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, x = -W / 2 - 0.02 * k - Math.sin(t * Math.PI) * 0.09 * k, y = 0.05 * k + (H - 0.03 * k) * t * t - Math.sin(t * Math.PI) * 0.04 * k;
    const z = -0.06 * k + Math.sin(t * Math.PI) * 0.05 * k;
    pts.push([x + Math.cos(t * 60) * 0.012 * k, y + Math.sin(t * 60) * 0.012 * k, z]);
  }
  c.tubo({ puntos: pts, radio: 0.005 * k, lados: 5, tramos: 160, color: tono(o.color, 0.8), tinta: false });
  // auricular
  const a = p.parte('auricular', { en: [0, H + 0.035 * k, -0.045 * k] });
  a.tubo({ puntos: [[-0.12 * k, -0.012 * k, 0], [-0.06 * k, 0.012 * k, 0], [0.06 * k, 0.012 * k, 0], [0.12 * k, -0.012 * k, 0]], radio: 0.02 * k, lados: 10, color: o.color });
  for (const s of [-1, 1]) {
    a.cilindro({ radio: 0.036 * k, radio2: 0.026 * k, alto: 0.045 * k, lados: 14, en: [s * 0.125 * k, -0.05 * k, 0], color: o.color });
    a.cilindro({ radio: 0.03 * k, alto: 0.004 * k, lados: 14, en: [s * 0.125 * k, -0.052 * k, 0], color: '#2a1d22', funde: true });
  }
  return p.fin();
});
