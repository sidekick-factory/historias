// bodega-mastil: el palo mayor atravesando la bodega, con abrazaderas de hierro y cabillas con sogas.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('bodega-mastil', { mundo: 'comun', desc: 'Palo mayor de bodega (cilindro grueso de madera con aros de hierro y pinzote de cabillas), de `alto` m.', op: { alto: 3.5, radio: 0.3, color: '#8a5530' } }, (o) => {
  const p = new Pieza('bodega-mastil');
  p.caja({ tam: [1.1, 0.35, 1.1], en: [0, 0, 0], textura: tex.madera({ color: '#5c3520', semilla: 5 }) });
  p.cilindro({ radio: o.radio, alto: o.alto, lados: 14, en: [0, 0.35, 0], textura: tex.madera({ color: o.color, semilla: 7 }) });
  for (const y of [0.8, 1.9, o.alto - 0.35]) p.cilindro({ radio: o.radio + 0.04, alto: 0.14, lados: 14, en: [0, y, 0], color: '#2b2f45' });
  // cabillas (clavijas) y soga recogida
  for (let k = 0; k < 4; k++) {
    const a = k * 1.5708 + 0.5;
    p.cilindro({ radio: 0.035, alto: 0.3, lados: 6, en: [Math.sin(a) * (o.radio + 0.1), 1.3, Math.cos(a) * (o.radio + 0.1)], gira: [Math.cos(a) * 80, 0, -Math.sin(a) * 80], color: '#d9a35a' });
  }
  for (let k = 0; k < 3; k++) p.cilindro({ radio: o.radio + 0.1 + k * 0.01, alto: 0.07, lados: 14, en: [0, 1.0 + k * 0.07, 0], color: '#d8b36a' });
  return p.fin();
});
