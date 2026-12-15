// Puerta de doble hoja de una discoteca (3,5 × 2,7 m). Partes: `hoja_izq` y `hoja_der` con bisagra en el borde exterior.
// Se abre hacia dentro: hoja_izq.rotation.y = +a y hoja_der.rotation.y = −a (radianes, hasta ~1.5); o la opción `abierta` en grados.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { rad } = util;

registrar('discoteca_puerta', { mundo: 'actual', desc: 'Puerta doble de discoteca de 3,5 × 2,7 m, negra con barras doradas y ojos de buey que emiten. partes.hoja_izq / hoja_der (rotation.y: izq +, der −, hacia dentro). `abierta` en grados.',
  op: { ancho: 3.5, alto: 2.7, color: '#16102a', oro: '#dcd8f8', abierta: 0 } }, (o) => {
  const p = new Pieza('discoteca_puerta');
  const w = o.ancho / 2;
  [['hoja_izq', -1], ['hoja_der', 1]].forEach(([n, s]) => {
    const h = p.parte(n, { en: [s * w, 0, 0] });
    const cx = -s * (w / 2);                                   // el centro de la hoja, hacia el eje
    h.caja({ tam: [w - 0.03, o.alto, 0.1], en: [cx, 0, 0], color: o.color });
    h.caja({ tam: [w - 0.3, o.alto - 0.5, 0.04], en: [cx, 0.25, 0.06], color: '#2b1f55', funde: true });                // panel
    h.cilindro({ radio: 0.24, alto: 0.05, lados: 16, en: [cx, 1.65, 0.09], gira: [90, 0, 0], color: '#0c0820', funde: true });
    h.cilindro({ radio: 0.19, alto: 0.05, lados: 16, en: [cx, 1.65, 0.12], gira: [90, 0, 0], emite: s < 0 ? '#33e8ff' : '#ff3fd0', fuerza: 2, sombra: false, funde: true });
    h.cilindro({ radio: 0.03, alto: 1.0, lados: 8, en: [cx - s * (w / 2 - 0.2), 0.9, 0.2], color: '#ffe05a', funde: true });   // barra de empuje
    for (const y of [0.9, 1.9]) h.caja({ tam: [0.05, 0.05, 0.1], en: [cx - s * (w / 2 - 0.2), y - 0.02, 0.14], color: o.oro, funde: true });
    h.caja({ tam: [w - 0.03, 0.06, 0.16], en: [cx, 0.35, 0.02], color: o.oro, funde: true });                       // chapa
    h.caja({ tam: [w - 0.03, 0.04, 0.16], en: [cx, 0.02, 0.02], color: o.oro, funde: true });
  });
  const g = p.fin();
  if (o.abierta) { g.userData.partes.hoja_izq.rotation.y = rad(o.abierta); g.userData.partes.hoja_der.rotation.y = -rad(o.abierta); }
  return g;
});
