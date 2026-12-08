// Jeep militar descapotado, verde oliva con la estrella blanca: a lo largo de X, morro hacia +X (de perfil desde +Z).
import { Pieza, registrar, util } from '../motor/src/motor.js';

function estrella(r) { const f = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; f.push([Math.cos(a) * q, Math.sin(a) * q]); } return f; }

registrar('base_jeep', {
  mundo: 'actual',
  desc: 'Jeep militar descapotado de 3,4 × 1,6 m, oliva con estrella blanca; morro a +X. partes.rueda_di/dd/ti/td.',
  op: { color: '#5f6e36', faros: true },
}, (o) => {
  const p = new Pieza('base_jeep');
  const c = o.color, t = util.tono, W = 1.5;
  p.caja({ tam: [3.0, 0.62, W], en: [-0.1, 0.42, 0], color: c });                               // casco
  p.caja({ tam: [1.05, 0.22, W - 0.1], en: [0.85, 1.04, 0], color: c, funde: true });            // capó
  p.caja({ tam: [0.1, 0.5, W - 0.05], en: [1.42, 0.5, 0], color: t(c, 0.7) });                   // rejilla
  for (let k = -3; k <= 3; k++) p.caja({ tam: [0.03, 0.36, 0.06], en: [1.48, 0.56, k * 0.12], color: '#2a2c22', funde: true });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.1, alto: 0.05, lados: 12, centro: true, gira: [0, 0, 90], en: [1.49, 0.86, s * 0.55], ...(o.faros ? { emite: '#fff2c0', fuerza: 2.6 } : { color: '#fff2c0' }), sombra: false });
    // aletas
    p.caja({ tam: [0.95, 0.06, 0.34], en: [1.0, 0.84, s * (W / 2 + 0.06)], color: t(c, 0.85) });
    p.caja({ tam: [0.9, 0.06, 0.34], en: [-1.05, 0.84, s * (W / 2 + 0.06)], color: t(c, 0.85) });
    // marco del parabrisas
    p.caja({ tam: [0.06, 0.62, 0.06], en: [0.3, 1.04, s * (W / 2 - 0.05)], gira: [0, 0, 12], color: t(c, 0.8) });
  }
  p.caja({ tam: [0.06, 0.06, W], en: [0.24, 1.64, 0], color: t(c, 0.8) });
  p.cristal({ tam: [W - 0.1, 0.55], en: [0.27, 1.36, 0], gira: [0, 90, 12], opacidad: 0.25 });
  // asientos y volante
  for (const z of [-0.38, 0.38]) { p.caja({ tam: [0.5, 0.12, 0.5], en: [-0.25, 1.04, z], color: '#3b3a2c' }); p.caja({ tam: [0.1, 0.5, 0.5], en: [-0.5, 1.04, z], color: '#3b3a2c' }); }
  p.cilindro({ radio: 0.17, alto: 0.04, lados: 14, centro: true, gira: [0, 0, 70], en: [0.12, 1.35, 0.38], color: '#22231c' });
  // estrellas blancas
  for (const s of [-1, 1]) p.extrusion({ forma: estrella(0.26), fondo: 0.01, en: [-0.3, 0.73, s * (W / 2 + 0.006)], color: '#f4f1e6', tinta: false });
  p.extrusion({ forma: estrella(0.3), fondo: 0.01, en: [0.85, 1.265, 0], gira: [-90, 0, 0], color: '#f4f1e6', tinta: false });
  // rueda de repuesto atrás
  p.cilindro({ radio: 0.34, alto: 0.2, lados: 16, centro: true, gira: [0, 0, 90], en: [-1.72, 0.85, 0], color: '#23232c' });
  // ruedas
  for (const [n, x, z] of [['rueda_di', 1.05, 1], ['rueda_dd', 1.05, -1], ['rueda_ti', -1.05, 1], ['rueda_td', -1.05, -1]]) {
    const r = p.parte(n, { en: [x, 0.38, z * (W / 2 - 0.02)] });
    r.cilindro({ radio: 0.38, alto: 0.28, lados: 18, centro: true, gira: [90, 0, 0], color: '#23232c' });
    r.cilindro({ radio: 0.2, alto: 0.3, lados: 12, centro: true, gira: [90, 0, 0], color: t(c, 0.9), funde: true });
  }
  return p.fin();
});
