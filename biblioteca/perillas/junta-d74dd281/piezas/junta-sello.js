// junta_sello: sello de tampón de oficina (1870) sobre su almohadilla de tinta violeta, a tamaño de atrezo (0,34 m de alto).
// partes.cuerpo (el sello): position.y = 0 apoyado en la almohadilla, +0.16 levantado. Para estampar: bajar de 0.16 a 0.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('junta_sello', { mundo: 'comun', desc: 'Sello de tampón sobre almohadilla de tinta violeta (0,34 m). partes.cuerpo.position.y: 0 apoyado, 0.16 levantado.', op: { tinta: '#5b3fc0', mango: '#6b3a1a' } }, (o) => {
  const p = new Pieza('junta_sello');
  const mad = tex.madera({ color: '#4a2c14' });
  p.caja({ tam: [0.36, 0.05, 0.26], en: [0, 0, 0], textura: mad });
  p.caja({ tam: [0.36, 0.012, 0.012], en: [0, 0.05, 0.124], color: '#d9a62e' });
  p.caja({ tam: [0.36, 0.012, 0.012], en: [0, 0.05, -0.124], color: '#d9a62e', funde: true });
  p.plano({ tam: [0.31, 0.21], suelo: true, en: [0, 0.052, 0], color: o.tinta, sombra: false });
  const s = p.parte('cuerpo', { en: [0, 0.055, 0] });
  s.caja({ tam: [0.22, 0.03, 0.14], en: [0, 0, 0], color: '#26262e' });          // goma
  s.caja({ tam: [0.25, 0.03, 0.16], en: [0, 0.03, 0], color: '#a8692e' });       // plancha de madera
  s.cilindro({ radio: 0.034, alto: 0.018, lados: 14, en: [0, 0.06, 0], color: '#d9a62e' });   // anillo de latón
  s.torno({ perfil: [[0.022, 0.078], [0.026, 0.12], [0.022, 0.17], [0.04, 0.2], [0.058, 0.23], [0.06, 0.26], [0.04, 0.29], [0.0001, 0.3]], lados: 16, color: o.mango });
  s.esfera({ radio: 0.012, lados: 8, en: [0, 0.3, 0], color: '#d9a62e' });
  return p.fin();
});
