// Tarjeta de pruebas doblada en tienda de campaña, con su rótulo (se lee de frente).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fbi_etiqueta', {
  mundo: 'actual',
  desc: 'Tarjeta doblada de mesa (0,3 × 0,13 m) con `texto` en la cara de +Z (cara que no recibe luz).',
  op: { texto: 'EVIDENCE\n$0.75', ancho: 0.3, alto: 0.14, fondo: '#f6f3ea', colorTexto: '#c0233a' },
}, (o) => {
  const p = new Pieza('fbi_etiqueta');
  const a = 22, rad = a * Math.PI / 180, h = o.alto;
  for (const s of [1, -1]) p.caja({ tam: [o.ancho, h, 0.004], en: [0, 0, s * Math.sin(rad) * h / 2], gira: [-s * a, 0, 0], color: o.fondo });
  p.cartel({ texto: o.texto, tam: [o.ancho - 0.02, h - 0.02], en: [0, h * Math.cos(rad) / 2, Math.sin(rad) * h / 2 + 0.004], gira: [-a, 0, 0], fondo: o.fondo, colorTexto: o.colorTexto, borde: '#2a1a2e', funde: true });
  return p.fin();
});
