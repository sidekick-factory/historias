// Rincón del café: aparador de madera con una cafetera de latón enorme, tazas y una bandeja (1,5 × 0,6 m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('despacho_cafetera', { mundo: 'comun', desc: 'Aparador (1,5 m, alto 0,9) con cafetera de latón (alto total 1,55 m), tazas y bandeja. Mira a +Z.', op: { madera: '#6b3418', latón: '#e3b33d', tazas: '#fffaf0' } }, (o) => {
  const p = new Pieza('despacho_cafetera');
  p.caja({ tam: [1.5, 0.08, 0.6], en: [0, 0.82, 0], color: '#4a2410' });
  p.caja({ tam: [1.4, 0.8, 0.52], en: [0, 0.02, 0], color: o.madera });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.66, 0.66, 0.02], en: [s * 0.35, 0.1, 0.27], color: '#8a4a26' });
    p.caja({ tam: [0.05, 0.12, 0.04], en: [s * 0.08, 0.38, 0.29], color: o.latón });
  }
  const y = 0.9;
  // cafetera: cuerpo de latón, tapa, pitorro, grifo y asa
  p.cilindro({ radio: 0.16, radio2: 0.2, alto: 0.12, lados: 14, en: [-0.35, y, -0.04], color: o.latón });
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.46, lados: 14, en: [-0.35, y + 0.12, -0.04], color: o.latón });
  p.cilindro({ radio: 0.12, radio2: 0.02, alto: 0.2, lados: 12, en: [-0.35, y + 0.58, -0.04], color: '#b8861f' });
  p.esfera({ radio: 0.035, en: [-0.35, y + 0.8, -0.04], color: '#8a1f2c', lados: 8 });
  p.cilindro({ radio: 0.03, alto: 0.12, lados: 8, gira: [90, 0, 0], centro: true, en: [-0.35, y + 0.3, 0.2], color: '#4a2b17' });
  p.tubo({ puntos: [[-0.17, y + 0.5, -0.04], [-0.05, y + 0.46, -0.04], [-0.05, y + 0.18, -0.04], [-0.18, y + 0.12, -0.04]], radio: 0.022, color: '#4a2b17' });
  // bandeja con tazas
  p.cilindro({ radio: 0.3, alto: 0.02, lados: 18, en: [0.35, y, 0], color: '#b9b9c8' });
  for (const [x, z] of [[0.22, 0.05], [0.4, 0.12], [0.47, -0.08], [0.3, -0.12]]) {
    p.cilindro({ radio: 0.06, radio2: 0.045, alto: 0.07, lados: 10, en: [x, y + 0.02, z], color: o.tazas });
    p.cilindro({ radio: 0.052, alto: 0.01, lados: 10, en: [x, y + 0.085, z], color: '#5a3416', sombra: false, tinta: false });
  }
  p.caja({ tam: [0.22, 0.02, 0.22], en: [0.35, y + 0.02, 0.0], color: '#d9524a', sombra: false });
  return p.fin();
});
