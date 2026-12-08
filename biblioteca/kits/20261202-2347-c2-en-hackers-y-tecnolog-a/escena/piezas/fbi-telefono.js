// Teléfono de mesa de los 80: base de teclas, auricular encima y cable rizado.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('fbi_telefono', {
  mundo: 'actual',
  desc: 'Teléfono de mesa de los 80 (0,26 × 0,22 m, 0,16 de alto) con teclado y auricular. Mira a +Z. partes.auricular (para descolgarlo).',
  op: { color: '#efe2c2', teclas: '#f8f4ea' },
}, (o) => {
  const p = new Pieza('fbi_telefono');
  const c = o.color;
  // cuña: plana atrás (y 0.11) y en pendiente hacia delante (y 0.05 en z = 0.11)
  p.extrusion({ forma: [[-0.11, 0], [0.11, 0], [0.11, 0.04], [-0.02, 0.1], [-0.11, 0.1]], fondo: 0.26, bisel: 0.008, en: [0, 0.01, 0], gira: [0, -90, 0], color: c });
  const ang = Math.atan2(0.06, 0.13) * 180 / Math.PI;
  const yEn = (z) => 0.118 - ((z + 0.02) / 0.13) * 0.06;
  p.caja({ tam: [0.13, 0.008, 0.1], en: [0, yEn(0.05) - 0.004, 0.05], gira: [ang, 0, 0], color: tono(c, 0.8) });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const z = 0.014 + j * 0.024;
    p.caja({ tam: [0.028, 0.01, 0.016], en: [(i - 1) * 0.036, yEn(z), z], gira: [ang, 0, 0], color: i === 2 && j === 3 ? '#d0283a' : o.teclas, funde: true });
  }
  for (const s of [-1, 1]) p.caja({ tam: [0.04, 0.025, 0.05], en: [s * 0.095, 0.115, -0.06], color: tono(c, 0.9) });
  const a = p.parte('auricular', { en: [0, 0.16, -0.06] });
  a.caja({ tam: [0.16, 0.028, 0.045], en: [0, 0, 0], centro: true, color: c });
  for (const s of [-1, 1]) a.cilindro({ radio: 0.03, alto: 0.035, en: [s * 0.1, -0.012, 0], centro: true, lados: 12, color: tono(c, 0.95) });
  const pts = []; for (let i = 0; i <= 36; i++) { const k = i / 36, t = k * 26; pts.push([-0.14 - Math.sin(k * 3.1) * 0.1 + Math.cos(t) * 0.012, 0.02 + Math.sin(t) * 0.012 + Math.sin(k * 3.1) * 0.02, -0.06 + k * 0.12]); }
  p.tubo({ puntos: pts, radio: 0.005, lados: 6, color: tono(c, 0.8) });
  return p.fin();
});
