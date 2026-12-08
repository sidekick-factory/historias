// Carrete de cuerda (≈0,34 m de diámetro, de atrezo grande), eje en Z (se ve la cuerda arrollada de frente). Origen = centro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_carrete', { mundo: 'comun', desc: 'Carrete de cuerda de cometa de 0,34 m, mira a +Z; origen en el centro.', op: { color: '#c8791f', cuerda: '#fff3cf' } }, (o) => {
  const p = new Pieza('cometa_carrete');
  const eje = [90, 0, 0];
  p.cilindro({ radio: 0.15, alto: 0.1, lados: 14, gira: eje, centro: true, en: [0, 0, 0], color: o.cuerda });
  for (const z of [-0.075, 0.075]) p.cilindro({ radio: 0.17, alto: 0.025, lados: 14, gira: eje, centro: true, en: [0, 0, z], color: o.color });
  p.cilindro({ radio: 0.04, alto: 0.2, lados: 8, gira: eje, centro: true, en: [0, 0, 0], color: '#6e4a2c' });
  p.cilindro({ radio: 0.025, alto: 0.12, lados: 6, gira: [0, 0, 0], en: [0.1, 0.05, 0.1], color: '#6e4a2c' });
  return p.fin();
});
