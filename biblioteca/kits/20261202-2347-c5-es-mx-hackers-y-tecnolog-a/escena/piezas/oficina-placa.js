// Placa de mesa con el nombre del puesto: cuña de madera con la chapa dorada. Mira a +Z; se pone sobre la mesa.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('oficina_placa', { mundo: 'comun', desc: 'Placa de mesa (0,46 × 0,12 m) con `texto` en chapa dorada inclinada hacia +Z. Sobre la mesa.',
  op: { texto: 'SECRETARIA', ancho: 0.46, color: '#6e4a2c', chapa: '#f2c230', colorTexto: '#2a1a12' } }, (o) => {
  const p = new Pieza('oficina_placa');
  const W = o.ancho;
  p.extrusion({ forma: [[-0.05, 0], [0.05, 0], [0.05, 0.12], [0.01, 0.12]], fondo: W, gira: [0, 90, 0], color: o.color, textura: tex.madera({ color: o.color }) });
  // cara inclinada hacia +Z (pendiente de la cuña)
  const ang = Math.atan2(0.06, 0.12) * 180 / Math.PI;
  p.cartel({ texto: o.texto, tam: [W * 0.94, 0.11], en: [0, 0.062, 0.025], gira: [-ang, 0, 0], fondo: o.chapa, colorTexto: o.colorTexto, borde: '#b8861a' });
  return p.fin();
});
