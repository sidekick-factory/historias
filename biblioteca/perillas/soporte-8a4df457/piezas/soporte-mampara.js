// Mampara de cubículo de oficina de los 90: panel de tela de color con marco de aluminio y remate oscuro.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('soporte_mampara', { mundo: 'actual', desc: 'Mampara de cubículo (2 m de largo a lo largo de X, 1,5 de alto, 6 cm de grueso): tela de color, marco y remate. Gírala 90 para una lateral.', op: { largo: 2, alto: 1.5, color: '#2fc4a0', marco: '#3a4256', notas: false } }, (o) => {
  const p = new Pieza('soporte_mampara');
  const { largo: L, alto: H } = o, g = 0.07;
  p.caja({ tam: [L, H - 0.12, g], en: [0, 0.06, 0], color: o.color });
  p.caja({ tam: [L + 0.04, 0.06, g + 0.03], en: [0, 0, 0], color: o.marco });
  p.caja({ tam: [L + 0.04, 0.09, g + 0.04], en: [0, H - 0.09, 0], color: o.marco });
  for (const s of [-1, 1]) p.caja({ tam: [0.05, H, g + 0.03], en: [s * (L / 2 + 0.005), 0, 0], color: o.marco, funde: true });
  // franja más oscura de la tela a media altura (lo que cuelga de las mamparas)
  p.caja({ tam: [L - 0.1, 0.03, g + 0.01], en: [0, H * 0.58, 0], color: util.tono(o.color, 0.7), funde: true });
  if (o.notas) {
    const cs = ['#ffe45c', '#ff8fb8', '#8fe0ff', '#fff2a0'];
    for (let i = 0; i < 4; i++) p.caja({ tam: [0.1, 0.1, 0.006], en: [-L * 0.3 + i * 0.22 + (i % 2) * 0.03, H * 0.66 + (i % 3) * 0.05, g / 2 + 0.004], gira: [0, 0, (i - 1.5) * 6], color: cs[i], sombra: false });
  }
  return p.fin();
});
