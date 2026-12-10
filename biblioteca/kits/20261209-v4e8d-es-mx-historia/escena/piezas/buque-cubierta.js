// Cubierta exterior del buque insignia alrededor de la sala de radio: plancha de acero, costados con barandillas, torreta
// de ametralladoras, ventiladores, norayes y salvavidas. Plancha 20 × 20 m centrada en x = 0, z de -14 a +6; el casco baja 5 m.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('buque_cubierta', { mundo: 'comun', desc: 'Cubierta de buque de guerra de noche: plancha de acero, costados, barandillas, torreta antiaérea, ventiladores, norayes, salvavidas. Su casco baja 5 m (el mar a y=-5).', op: { ancho: 20, z0: -14, z1: 6 } }, (o) => {
  const p = new Pieza('buque_cubierta', { tinta: 'edificio' });
  const W = o.ancho, z0 = o.z0, z1 = o.z1, Lz = z1 - z0, zc = (z0 + z1) / 2;
  const acero = '#5d6a84', oscuro = '#2f3a52';
  p.caja({ tam: [W, 0.5, Lz], en: [0, -0.52, zc], textura: tex.chapa({ color: '#56637e', metros: 2.5, paneles: 2 }) });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.4, 5, Lz], en: [s * (W / 2 - 0.2), -5.4, zc], color: '#47536c' });
    for (let k = 0; k < 9; k++) p.cilindro({ radio: 0.14, alto: 0.05, en: [s * (W / 2 - 0.4), -2.0 + (k % 3) * 0.5, z0 + 1.5 + k * 2], gira: [0, 0, 90], lados: 8, color: '#2a3248' });
    // barandilla
    for (let k = 0; k <= 14; k++) p.cilindro({ radio: 0.025, alto: 1.05, en: [s * (W / 2 - 0.25), 0, z0 + 0.4 + k * ((Lz - 0.8) / 14)], lados: 6, color: '#cfd6e6' });
    for (const y of [0.55, 1.05]) p.tubo({ puntos: [[s * (W / 2 - 0.25), y, z0 + 0.4], [s * (W / 2 - 0.25), y, z1 - 0.4]], radio: 0.02, color: '#cfd6e6', curva: false });
  }
  p.caja({ tam: [W, 0.35, 0.4], en: [0, -5.4, z0 + 0.2], color: '#47536c' });
  for (let k = 0; k <= 12; k++) p.cilindro({ radio: 0.025, alto: 1.05, en: [-W / 2 + 0.25 + k * ((W - 0.5) / 12), 0, z0 + 0.4], lados: 6, color: '#cfd6e6' });
  for (const y of [0.55, 1.05]) p.tubo({ puntos: [[-W / 2 + 0.25, y, z0 + 0.4], [W / 2 - 0.25, y, z0 + 0.4]], radio: 0.02, color: '#cfd6e6', curva: false });
  // torreta antiaérea de tres cañones a babor de la antena
  const tx = 6.2, tz = -8.2;
  p.cilindro({ radio: 1.15, alto: 0.7, en: [tx, 0, tz], lados: 16, color: '#6f7d99' });
  p.cilindro({ radio: 0.95, alto: 0.25, en: [tx, 0.7, tz], lados: 16, color: '#3c4760' });
  p.caja({ tam: [0.9, 0.6, 1.2], en: [tx, 0.95, tz - 0.15], color: '#7a8aa6' });
  for (const dx of [-0.28, 0, 0.28]) p.cilindro({ radio: 0.07, alto: 2.3, en: [tx + dx, 1.35, tz - 1.0], gira: [-82, 0, 0], centro: true, lados: 8, color: '#252b3c' });
  p.cilindro({ radio: 0.24, alto: 0.1, en: [tx, 1.55, tz], lados: 10, color: '#252b3c' });
  // otra torreta pequeña a estribor
  p.cilindro({ radio: 0.8, alto: 0.5, en: [-6.4, 0, -6.4], lados: 14, color: '#6f7d99' });
  p.caja({ tam: [0.7, 0.4, 0.8], en: [-6.4, 0.5, -6.5], color: '#7a8aa6' });
  for (const dx of [-0.16, 0.16]) p.cilindro({ radio: 0.05, alto: 1.6, en: [-6.4 + dx, 0.85, -7.3], gira: [-80, 0, 0], centro: true, lados: 8, color: '#252b3c' });
  // ventiladores de seta y norayes
  for (const [x, z] of [[-3.8, -6.0], [3.4, -5.4], [-7.5, -2.0], [7.6, -1.0]]) {
    p.cilindro({ radio: 0.2, alto: 0.7, en: [x, 0, z], lados: 10, color: '#c2442f' });
    p.torno({ perfil: [[0.2, 0.7], [0.42, 0.95], [0.44, 1.1], [0.1, 1.15]], en: [x, 0, z], lados: 12, color: '#d9553c' });
  }
  for (const [x, z] of [[-8.6, -3], [8.6, -3], [-8.6, 3], [8.6, 3]]) { p.cilindro({ radio: 0.12, alto: 0.4, en: [x, 0, z], lados: 8, color: '#262c3e' }); p.cilindro({ radio: 0.2, alto: 0.08, en: [x, 0.4, z], lados: 8, color: '#262c3e' }); }
  // cajas de munición y cabrestante a proa
  p.caja({ tam: [0.9, 0.5, 0.6], en: [1.6, 0, -10.4], color: '#6b7a58' });
  p.caja({ tam: [0.9, 0.5, 0.6], en: [2.7, 0, -10.2], gira: 12, color: '#6b7a58' });
  p.cilindro({ radio: 0.5, alto: 0.7, en: [-2.2, 0, -10.6], lados: 14, color: '#4a566f' });
  p.cilindro({ radio: 0.28, alto: 0.3, en: [-2.2, 0.7, -10.6], lados: 10, color: '#262c3e' });
  // salvavidas en el costado de la caseta (pared exterior del fondo, z = -3.02) y escalera de gato
  const aro = (x, y, z) => { p.tubo({ puntos: Array.from({ length: 16 }, (_, i) => [x + Math.cos((i / 16) * 6.283) * 0.27, y + Math.sin((i / 16) * 6.283) * 0.27, z]), radio: 0.07, cerrado: true, color: '#f3efe6' }); for (let q = 0; q < 4; q++) { const a = (q / 4) * 6.283 + 0.4; p.caja({ tam: [0.12, 0.12, 0.08], centro: true, en: [x + Math.cos(a) * 0.27, y + Math.sin(a) * 0.27, z + 0.01], gira: [0, 0, (a * 180) / Math.PI], color: '#e5232f', funde: true }); } };
  aro(-2.5, 1.6, -3.1);
  aro(2.6, 1.7, -3.1);
  // techo de la caseta de radio (7 × 5,5 m + muros de 0,25): losa, brocal, tragaluz, ventilador y proyector
  p.caja({ tam: [7.5, 0.14, 6.0], en: [0, 2.82, -0.1], textura: tex.chapa({ color: '#5a6788', metros: 2 }) });
  for (const [tam, en] of [[[7.5, 0.1, 0.08], [0, 2.96, -3.06]], [[7.5, 0.1, 0.08], [0, 2.96, 2.86]], [[0.08, 0.1, 6.0], [-3.71, 2.96, -0.1]], [[0.08, 0.1, 6.0], [3.71, 2.96, -0.1]]]) p.caja({ tam, en, color: '#3a4766' });
  p.caja({ tam: [1.1, 0.12, 0.8], en: [-1.6, 2.96, 0.2], color: '#3a4766' });
  p.cilindro({ radio: 0.3, alto: 0.3, en: [1.9, 2.96, 0.8], lados: 12, color: '#c2442f' });
  p.torno({ perfil: [[0.3, 0.3], [0.5, 0.52], [0.52, 0.62], [0.1, 0.66]], en: [1.9, 2.96, 0.8], lados: 12, color: '#d9553c' });
  p.cilindro({ radio: 0.2, alto: 0.45, en: [-2.7, 2.96, -1.6], lados: 10, color: '#3a4766' });
  p.cilindro({ radio: 0.3, radio2: 0.22, alto: 0.4, en: [-2.7, 3.41, -1.6], gira: [-30, 0, 0], lados: 12, color: '#8795b5' });
  p.cilindro({ radio: 0.25, alto: 0.02, en: [-2.7, 3.55, -1.35], gira: [60, 0, 0], centro: true, lados: 12, color: '#fff2c4', emite: '#fff2c4', fuerza: 1.5 });
  return p.fin();
});
