import { Pieza, registrar } from '../motor/src/motor.js';

// Detalles del empedrado: charco con reflejo alargado del farol, tapa de alcantarilla y hojas de papel caídas.
registrar('comisaria_charco', {
  mundo: 'comun',
  desc: 'Charco azulado con una franja cálida de reflejo (pegado al suelo).',
  op: { ancho: 2.2, fondo: 1.2, color: '#5560bd', reflejo: '#ffc07a', borde: '#2e3170' },
}, (o) => {
  const p = new Pieza('comisaria_charco', { tinta: 'suelo' });
  p.cilindro({ radio: 0.5, alto: 0.01, lados: 18, en: [0, 0.004, 0], escala: [o.ancho * 1.1, 1, o.fondo * 1.12], color: o.borde, sombra: false });
  p.cilindro({ radio: 0.5, alto: 0.01, lados: 18, en: [0, 0.012, 0], escala: [o.ancho, 1, o.fondo], color: o.color, sombra: false });
  p.cilindro({ radio: 0.5, alto: 0.004, lados: 10, en: [0.05 * o.ancho, 0.024, 0], escala: [o.ancho * 0.16, 1, o.fondo * 0.7], color: o.reflejo, sombra: false, tinta: false });
  p.cilindro({ radio: 0.5, alto: 0.004, lados: 10, en: [-0.22 * o.ancho, 0.025, -0.1 * o.fondo], escala: [o.ancho * 0.22, 1, o.fondo * 0.1], color: '#c9d0ff', sombra: false, tinta: false });
  return p.fin();
});

registrar('comisaria_alcantarilla', {
  mundo: 'comun', desc: 'Tapa de alcantarilla de hierro (0,7 m), pegada al suelo.', op: { radio: 0.36, color: '#2a2d44' },
}, (o) => {
  const p = new Pieza('comisaria_alcantarilla', { tinta: 'suelo' });
  p.cilindro({ radio: o.radio, alto: 0.02, lados: 20, en: [0, 0.005, 0], color: o.color, sombra: false });
  p.cilindro({ radio: o.radio * 0.78, alto: 0.01, lados: 20, en: [0, 0.025, 0], color: '#3c4066', sombra: false, funde: true });
  for (const a of [0, 60, 120]) p.caja({ tam: [o.radio * 1.5, 0.008, 0.04], en: [0, 0.035, 0], gira: [0, a, 0], color: '#1c1e30', sombra: false, funde: true });
  return p.fin();
});

registrar('comisaria_papel', {
  mundo: 'comun', desc: 'Hoja de papel caída en el suelo.', op: { color: '#e8d8a0', ancho: 0.34, largo: 0.26 },
}, (o) => {
  const p = new Pieza('comisaria_papel', { tinta: 'suelo' });
  p.caja({ tam: [o.ancho, 0.008, o.largo], en: [0, 0.012, 0], color: o.color, sombra: false });
  p.caja({ tam: [o.ancho * 0.7, 0.002, 0.012], en: [0, 0.02, -o.largo * 0.2], color: '#4a3a3a', sombra: false, tinta: false });
  p.caja({ tam: [o.ancho * 0.55, 0.002, 0.012], en: [0, 0.02, 0], color: '#4a3a3a', sombra: false, tinta: false });
  return p.fin();
});
