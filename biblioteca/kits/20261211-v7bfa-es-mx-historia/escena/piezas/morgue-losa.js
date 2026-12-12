// Pieza de plató «morgue»: losa de acero inoxidable de autopsia (superficie a 0,8 m, 2,8 × 0,85 m, a lo largo de X).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('morgue_losa', { mundo: 'comun', desc: 'Losa de autopsia de acero (2,8×0,85 m, superficie a 0,8 m, a lo largo de X) con pedestales, bandeja, desagüe y etiqueta.', op: { largo: 2.8, color: '#cfd9e2' } }, (o) => {
  const p = new Pieza('morgue_losa');
  const L = o.largo, W = 0.85;
  const acero = tex.chapa({ color: o.color, junta: '#9aa7b3', paneles: 1, metros: 3 });
  const oscuro = '#6f7c8a';
  // pedestales con pie ancho
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.55, 0.08, 0.7], en: [s * (L / 2 - 0.55), 0, 0], color: oscuro });
    p.caja({ tam: [0.34, 0.6, 0.5], en: [s * (L / 2 - 0.55), 0.08, 0], color: '#b4c0cc' });
  }
  p.caja({ tam: [L - 1.1, 0.07, 0.12], en: [0, 0.3, 0], color: '#b4c0cc' });
  // bandeja y tablero
  p.caja({ tam: [L, 0.1, W], en: [0, 0.68, 0], textura: acero });
  p.caja({ tam: [L - 0.1, 0.03, 0.04], en: [0, 0.8, W / 2 - 0.03], color: '#e6eef5' });
  p.caja({ tam: [L - 0.1, 0.03, 0.04], en: [0, 0.8, -W / 2 + 0.03], color: '#e6eef5' });
  p.caja({ tam: [0.04, 0.03, W - 0.1], en: [-L / 2 + 0.04, 0.8, 0], color: '#e6eef5' });
  p.caja({ tam: [0.04, 0.03, W - 0.1], en: [L / 2 - 0.04, 0.8, 0], color: '#e6eef5' });
  // cuñas a lo largo del tablero (canal de desagüe) y desagüe al pie
  p.caja({ tam: [L - 0.3, 0.006, 0.05], en: [0, 0.8, 0], color: '#8d9aa8', sombra: false });
  p.cilindro({ radio: 0.07, alto: 0.02, lados: 12, en: [-L / 2 + 0.2, 0.8, 0], color: '#3d4652', sombra: false });
  p.cilindro({ radio: 0.035, alto: 0.4, lados: 8, en: [-L / 2 + 0.2, 0.3, 0.0], color: '#3d4652' });
  // etiqueta de pie en el frente
  p.caja({ tam: [0.32, 0.12, 0.012], en: [L / 2 - 0.55, 0.69, W / 2 + 0.008], color: '#fff6dc' });
  p.cartel({ texto: 'No.7', tam: [0.3, 0.1], en: [L / 2 - 0.55, 0.75, W / 2 + 0.02], fondo: '#fff6dc', colorTexto: '#b02020' });
  return p.fin();
});
