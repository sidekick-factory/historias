// Pieza «campo-silo»: silo de granja de hormigón con aros de hierro, escalerilla y cúpula (radio 1,5 · alto 9 m). Origen: centro de la base.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campo-silo', { mundo: 'comun', desc: 'Silo de granja de hormigón con aros, escalerilla y cúpula (radio 1,5 · alto 9 m).', op: { radio: 1.5, alto: 9, color: '#c9c2b0', cupula: '#a8352b' } }, (o) => {
  const p = new Pieza('campo-silo', { tinta: 'edificio' });
  const R = o.radio, H = o.alto;
  p.cilindro({ radio: R + 0.12, alto: 0.4, lados: 20, color: '#8d8a84' });
  p.cilindro({ radio: R, alto: H, lados: 20, textura: tex.hormigon({ color: o.color }) });
  for (let y = 0.9; y < H; y += 1.15) p.cilindro({ radio: R + 0.035, alto: 0.07, lados: 20, en: [0, y, 0], color: '#5a5666' });
  p.esfera({ radio: R + 0.08, en: [0, H, 0], media: true, achata: 0.62, lados: 20, color: o.cupula });
  p.cilindro({ radio: 0.18, alto: 0.35, lados: 10, en: [0, H + R * 0.62 - 0.05, 0], color: tono(o.cupula, 0.8) });
  // escalerilla vertical con aro de seguridad
  p.caja({ tam: [0.05, H - 0.4, 0.05], en: [-0.22, 0.4, R + 0.12], color: '#2f2f3a' });
  p.caja({ tam: [0.05, H - 0.4, 0.05], en: [0.22, 0.4, R + 0.12], color: '#2f2f3a' });
  for (let y = 0.7; y < H - 0.3; y += 0.42) p.caja({ tam: [0.44, 0.035, 0.035], en: [0, y, R + 0.12], color: '#2f2f3a', tinta: false });
  // puerta de carga
  p.caja({ tam: [0.7, 1.2, 0.05], en: [0, 1.2, R + 0.01], color: '#7a3a2a' });
  return p.fin();
});
