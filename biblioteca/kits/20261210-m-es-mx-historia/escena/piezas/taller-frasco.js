// taller_frasco — frasco de vidrio con resina sintética (roja-naranja) y etiqueta «RESINA». 0,36 m de alto, base en y = 0.
// partes.tapon (corcho): se levanta con position.y. La etiqueta mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('taller_frasco', { mundo: 'comun', desc: 'Frasco de resina (0,36 m) con etiqueta; partes.tapon.', op: { texto: 'RESINA', resina: '#e4572e', vidrio: '#bfeee6' } }, (o) => {
  const p = new Pieza('taller_frasco');
  p.cilindro({ radio: 0.115, alto: 0.26, color: o.vidrio, cristal: 0.35, lados: 16 });
  p.cilindro({ radio: 0.1, alto: 0.2, en: [0, 0.015, 0], color: o.resina, emite: o.resina, fuerza: 0.55, lados: 16, funde: false });
  p.cilindro({ radio: 0.115, radio2: 0.05, alto: 0.07, en: [0, 0.26, 0], color: o.vidrio, cristal: 0.35, lados: 16 });
  p.cilindro({ radio: 0.052, alto: 0.05, en: [0, 0.33, 0], color: o.vidrio, cristal: 0.35, lados: 12 });
  p.cartel({ texto: o.texto, tam: [0.17, 0.11], fondo: '#f4efe0', colorTexto: '#2a1a2e', borde: '#2a1a2e', en: [0, 0.12, 0.118] });
  const t = p.parte('tapon', { en: [0, 0.37, 0] });
  t.cilindro({ radio: 0.048, radio2: 0.04, alto: 0.07, en: [0, -0.04, 0], color: '#c9a063', lados: 10 });
  return p.fin();
});
