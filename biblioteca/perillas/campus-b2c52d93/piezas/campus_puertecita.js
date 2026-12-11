// Puertecita lateral sin cerrojo (1 m de ancho, 2,05 de alto) para la pared de la torre. Espalda en z = 0, mira a +Z.
// partes.hoja gira en Y (bisagra a la izquierda; negativo = se abre hacia +Z). `abierta` en grados (entornada de serie).
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campus_puertecita', {
  mundo: 'comun',
  desc: 'Puertecita de servicio de 1 m, entornada y sin cerrojo, con rótulo «SUPPLIERS» y piloto verde. partes.hoja.',
  op: { color: '#ffd23f', marco: '#2a3350', abierta: 52, texto: 'PROVEEDORES' },
}, (o) => {
  const p = new Pieza('campus_puertecita', { tinta: 'edificio' });
  const W = 1.0, H = 2.05;
  // escalón y marco
  p.caja({ tam: [W + 0.5, 0.1, 0.55], en: [0, 0, 0.1], color: '#c9c4d6' });
  p.caja({ tam: [W + 0.3, H + 0.2, 0.12], en: [0, 0.1, 0.0], color: o.marco });
  // hueco oscuro del interior
  p.caja({ tam: [W, H, 0.04], en: [0, 0.1, 0.1], color: '#141a2c', tinta: false });
  // una luz tenue del pasillo (se ve por la rendija)
  p.caja({ tam: [0.5, 1.6, 0.02], en: [0.12, 0.3, 0.13], color: '#ffe9a8', emite: '#ffe9a8', fuerza: 0.9, tinta: false, sombra: false });
  // la hoja, con la bisagra a la izquierda
  const h = p.parte('hoja', { en: [-W / 2, 0.1, 0.14], gira: [0, -o.abierta, 0] });
  h.caja({ tam: [W - 0.02, H - 0.02, 0.07], en: [(W - 0.02) / 2, 0, 0], color: o.color });
  h.caja({ tam: [W - 0.28, H - 0.5, 0.02], en: [(W - 0.02) / 2, 0.25, 0.05], color: tono(o.color, 0.88), funde: true });
  // picaporte sin cerradura (solo una manija)
  h.cilindro({ radio: 0.03, alto: 0.1, lados: 8, en: [W - 0.14, 1.0, 0.07], gira: [90, 0, 0], color: '#6b7184' });
  h.caja({ tam: [0.14, 0.035, 0.035], en: [W - 0.2, 0.985, 0.13], color: '#6b7184', funde: true });
  // rótulo y piloto
  p.cartel({ texto: o.texto, tam: [1.25, 0.3], en: [0, H + 0.38, 0.09], fondo: '#1c2540', colorTexto: '#ffd23f', borde: '#1c2540' });
  p.esfera({ radio: 0.05, lados: 8, en: [W / 2 + 0.28, H - 0.1, 0.1], emite: '#45ff8a', fuerza: 3, sombra: false });
  return p.fin();
});
