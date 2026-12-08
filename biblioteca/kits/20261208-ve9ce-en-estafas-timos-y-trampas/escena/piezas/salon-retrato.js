// Retrato del «millonario americano» (salón de Ella): señor gordo con sombrero vaquero y bigote, marco dorado.
// Para colgar: trasera en z = 0, origen en su centro. 1,3 × 1,6 m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salon-retrato', {
  mundo: 'comun',
  desc: 'Retrato al óleo de un millonario gordo con sombrero vaquero y bigote, con marco dorado (1,3 × 1,6 m). Trasera en z = 0, origen en el centro.',
  op: { ancho: 1.3, alto: 1.6, marco: '#f2c230', fondo: '#3f6b46' },
}, (o) => {
  const p = new Pieza('salon-retrato');
  const W = o.ancho, H = o.alto, m = 0.13;
  // lienzo
  p.caja({ tam: [W - m, H - m, 0.03], en: [0, 0, 0.015], centro: true, color: o.fondo });
  // marco dorado con filo interior
  p.caja({ tam: [W, m, 0.09], en: [0, H / 2 - m / 2, 0.045], centro: true, color: o.marco });
  p.caja({ tam: [W, m, 0.09], en: [0, -H / 2 + m / 2, 0.045], centro: true, color: o.marco });
  p.caja({ tam: [m, H, 0.09], en: [-W / 2 + m / 2, 0, 0.045], centro: true, color: o.marco });
  p.caja({ tam: [m, H, 0.09], en: [W / 2 - m / 2, 0, 0.045], centro: true, color: o.marco });
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.esfera({ radio: 0.09, en: [sx * (W / 2 - m / 2), sy * (H / 2 - m / 2), 0.09], escala: [1, 1, 0.6], color: '#ffd95a' });
  p.esfera({ radio: 0.11, en: [0, H / 2 - m / 2 + 0.02, 0.1], escala: [1.6, 0.9, 0.5], color: '#ffd95a' });
  // cuerpo: traje marrón, barriga, camisa y corbatín
  const z = 0.05;
  p.caja({ tam: [W - m - 0.04, 0.42, 0.02], en: [0, -H / 2 + m / 2 + 0.21, z], centro: true, color: '#8a4b2a' });
  for (const sx of [-1, 1]) p.esfera({ radio: 0.2, en: [sx * 0.3, -0.32, z], escala: [1.2, 0.9, 0.12], color: '#8a4b2a' });
  p.esfera({ radio: 0.36, en: [0, -0.5, z + 0.02], escala: [1.05, 0.85, 0.12], color: '#9c5631' });
  p.caja({ tam: [0.18, 0.36, 0.02], en: [0, -0.33, z + 0.05], centro: true, gira: [0, 0, 0], color: '#f5efe0' });
  p.esfera({ radio: 0.06, en: [-0.05, -0.2, z + 0.07], escala: [1, 0.7, 0.3], color: '#d42a2a' });
  p.esfera({ radio: 0.06, en: [0.05, -0.2, z + 0.07], escala: [1, 0.7, 0.3], color: '#d42a2a' });
  p.caja({ tam: [0.022, 0.12, 0.01], en: [0, -0.3, z + 0.075], centro: true, color: '#f6c32c', tinta: false });
  p.esfera({ radio: 0.025, en: [0, -0.42, z + 0.07], color: '#f6c32c', tinta: false });
  // cabeza: papada, cara, nariz, mejillas, ojos y bigote de manubrio
  p.esfera({ radio: 0.2, en: [0, -0.08, z + 0.06], escala: [1.15, 0.55, 0.12], color: '#e9a67f' });
  p.esfera({ radio: 0.23, en: [0, 0.1, z + 0.08], escala: [1, 1.05, 0.12], color: '#f2b98f' });
  for (const sx of [-1, 1]) p.esfera({ radio: 0.055, en: [sx * 0.12, 0.05, z + 0.11], escala: [1, 0.8, 0.3], color: '#ee8a7a', tinta: false });
  for (const sx of [-1, 1]) p.esfera({ radio: 0.025, en: [sx * 0.075, 0.15, z + 0.115], escala: [1, 1, 0.3], color: '#2a1a2e', tinta: false });
  for (const sx of [-1, 1]) p.caja({ tam: [0.08, 0.018, 0.01], en: [sx * 0.08, 0.2, z + 0.115], centro: true, gira: [0, 0, sx * -10], color: '#5a3a24', tinta: false });
  p.esfera({ radio: 0.045, en: [0, 0.09, z + 0.12], escala: [1, 1, 0.5], color: '#e48f74' });
  for (const sx of [-1, 1]) {
    p.esfera({ radio: 0.1, en: [sx * 0.085, 0.03, z + 0.125], escala: [1.25, 0.42, 0.25], color: '#4a2c1a' });
    p.esfera({ radio: 0.04, en: [sx * 0.2, 0.06, z + 0.125], escala: [1, 0.8, 0.3], color: '#4a2c1a' });
  }
  // sombrero vaquero: copa con hendidura, cinta y ala curvada hacia arriba
  p.esfera({ radio: 0.42, en: [0, 0.3, z + 0.13], escala: [1, 0.1, 0.12], color: '#d8a565' });
  for (const sx of [-1, 1]) p.esfera({ radio: 0.09, en: [sx * 0.39, 0.35, z + 0.13], escala: [0.9, 0.6, 0.25], gira: [0, 0, sx * 30], color: '#d8a565' });
  p.caja({ tam: [0.36, 0.27, 0.02], en: [0, 0.31, z + 0.14], color: '#d8a565' });
  p.esfera({ radio: 0.18, en: [0, 0.57, z + 0.14], escala: [1, 0.35, 0.1], color: '#c48f52' });
  p.caja({ tam: [0.37, 0.06, 0.02], en: [0, 0.33, z + 0.16], color: '#7a3a22' });
  // cartela
  p.caja({ tam: [0.36, 0.07, 0.02], en: [0, -H / 2 + m / 2, 0.1], centro: true, color: '#fff1b0' });
  return p.fin();
});
