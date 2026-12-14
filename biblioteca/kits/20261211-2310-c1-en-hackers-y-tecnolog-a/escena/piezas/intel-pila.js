// intel_pila: pila de cajas de cartón con el cartel «FREE REPLACEMENT» en el frente (1,6 m de ancho, 1,3 de alto). Mira a +Z.
// Los chips los pone el plató encima y delante con la pieza compartida `chip`.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { tono, mezclaColor } = util;

registrar('intel_pila', { mundo: 'actual', desc: 'Pila de cajas de cartón con cartel de oferta (1,6 × 1,3 m).', op: { texto: 'FREE REPLACEMENT', color: '#c99a58', fondo: '#d62f2f' } }, (o) => {
  const p = new Pieza('intel_pila');
  const cinta = mezclaColor(o.color, '#fff0c8', 0.6);
  const caja = (x, y, z, w, h, d, gira, c) => {
    p.caja({ tam: [w, h, d], en: [x, y, z], gira, color: c || o.color });
    p.caja({ tam: [w * 0.16, 0.012, d + 0.012], en: [x, y + h, z], gira, color: cinta, tinta: false });
    p.caja({ tam: [w * 0.16, h * 0.9, 0.008], en: [x, y + 0.02, z + d / 2 + 0.002], gira, color: cinta, tinta: false, funde: true });
  };
  caja(-0.42, 0, 0, 0.78, 0.56, 0.62, 2, o.color);
  caja(0.42, 0, 0.02, 0.8, 0.56, 0.6, -2, tono(o.color, 0.92));
  caja(-0.36, 0.56, 0, 0.78, 0.46, 0.58, -2, tono(o.color, 1.05));
  caja(0.4, 0.56, 0.01, 0.74, 0.46, 0.56, 3, o.color);
  caja(0.0, 1.02, 0, 0.62, 0.3, 0.46, -4, tono(o.color, 0.96));
  // cartel pegado en la fila de en medio (a la vista aunque haya una mesa delante)
  p.cartel({ texto: o.texto, tam: [1.3, 0.34], en: [0, 0.8, 0.3], fondo: o.fondo, colorTexto: '#fff6a8', borde: '#7a1414' });
  return p.fin();
});
