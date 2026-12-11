// Sello de goma grande con almohadilla de tinta (compartido por oficina y piso). Mira a +Z; apoyado en y = 0.
// partes.sello sube y baja (position.y 0 → 0.35) para estampar; la cara de goma lleva el texto `texto` en rojo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sello_goma', {
  mundo: 'comun',
  desc: 'Sello de goma de oficina (0,25 m) con mango de madera y almohadilla de tinta; partes.sello sube/baja.',
  op: { texto: 'PAGADO', tinta: '#d62f2f', madera: '#a9703c' },
}, (o) => {
  const p = new Pieza('sello_goma');
  // almohadilla de tinta
  p.caja({ tam: [0.22, 0.03, 0.15], en: [0.2, 0, 0], color: '#3a3d4a' });
  p.caja({ tam: [0.19, 0.01, 0.12], en: [0.2, 0.03, 0], color: o.tinta, funde: true });
  // el sello (se mueve entero)
  const s = p.parte('sello', { en: [-0.05, 0, 0] });
  s.caja({ tam: [0.16, 0.03, 0.1], en: [0, 0, 0], color: '#2b2f3c' });
  s.cilindro({ radio: 0.03, radio2: 0.025, alto: 0.12, en: [0, 0.03, 0], lados: 10, color: o.madera });
  s.esfera({ radio: 0.045, en: [0, 0.17, 0], color: o.madera });
  s.cartel({ texto: o.texto, tam: [0.15, 0.06], en: [0, 0.015, 0.052], fondo: '#fff6dc', colorTexto: o.tinta, borde: '#7a1d1d' });
  return p.fin();
});
