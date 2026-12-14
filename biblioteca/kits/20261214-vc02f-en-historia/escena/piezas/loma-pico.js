// loma_pico / loma_helada — el pico clavado en la nieve y el suelo helado que no se deja cavar (Dorchester, 1776).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('loma_pico', { mundo: 'comun', desc: 'Pico de zapador clavado en el suelo, inclinado (mango 1,1 m; la cabeza de hierro arriba, de perfil a +Z).', op: { inclina: 14 } }, (o) => {
  const p = new Pieza('loma_pico');
  const m = p.parte('pico', { en: [0, 0, 0], gira: [0, 0, o.inclina] });
  m.cilindro({ radio: 0.035, alto: 1.15, lados: 7, color: '#9a6a3a' });
  m.caja({ tam: [0.95, 0.07, 0.09], centro: true, en: [0, 1.12, 0], color: '#6d7390' });
  for (const s of [-1, 1]) m.cilindro({ radio: 0.06, radio2: 0.012, alto: 0.34, lados: 6, centro: true, en: [s * 0.5, 1.1 - 0.02, 0], gira: [0, 0, -s * 78], color: '#8a90ad', funde: true });
  p.esfera({ radio: 0.28, achata: 0.35, en: [0, 0.03, 0], lados: 9, color: '#f4f7ff', sombra: false, tinta: false });
  return p.fin();
});

registrar('loma_helada', { mundo: 'comun', desc: 'Corro de tierra helada oscura y brillante (radio 1 m) pegado al suelo, donde el pico rebota.', op: { radio: 1, color: '#8590c4' } }, (o) => {
  const p = new Pieza('loma_helada', { tinta: 'suelo' });
  p.cilindro({ radio: o.radio, alto: 0.02, lados: 32, en: [0, 0, 0], escala: [1.25, 1, 0.85], textura: tex.tierra({ color: o.color, metros: 1.6, piedras: 70 }), sombra: false, tinta: false });
  p.cilindro({ radio: o.radio * 0.6, alto: 0.01, lados: 28, en: [0.15, 0.02, 0.05], escala: [1.3, 1, 0.8], textura: tex.agua({ color: '#b4c6f4', metros: 1.2 }), sombra: false, tinta: false });
  return p.fin();
});
