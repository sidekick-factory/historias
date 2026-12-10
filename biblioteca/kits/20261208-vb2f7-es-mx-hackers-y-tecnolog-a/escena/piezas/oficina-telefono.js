// Teléfono de sobremesa de dial rotatorio (años 60), 0,22 × 0,19 m. El dial y el auricular miran a +Z (el auricular a lo largo de X).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_telefono', { mundo: 'comun', desc: 'Teléfono de dial rotatorio de los años 60 para una mesa; el auricular está en su horquilla.',
  op: { color: '#1c1e27', dial: '#f2ead3', escala: 1 } }, (o) => {
  const p = new Pieza('oficina_telefono');
  const s = o.escala;
  p.caja({ tam: [0.23 * s, 0.05 * s, 0.2 * s], en: [0, 0, 0], color: o.color });                        // zócalo
  p.caja({ tam: [0.19 * s, 0.05 * s, 0.15 * s], en: [0, 0.05 * s, -0.01 * s], color: o.color });          // cuerpo
  p.caja({ tam: [0.19 * s, 0.03 * s, 0.05 * s], en: [0, 0.04 * s, 0.075 * s], gira: [-30, 0, 0], color: o.color }); // rampa del dial
  p.cilindro({ radio: 0.045 * s, alto: 0.008 * s, lados: 18, gira: [60, 0, 0], en: [0, 0.075 * s, 0.085 * s], centro: true, color: o.dial });
  p.cilindro({ radio: 0.016 * s, alto: 0.012 * s, lados: 12, gira: [60, 0, 0], en: [0, 0.075 * s, 0.087 * s], centro: true, color: '#1c1e27', funde: true });
  // el auricular, sobre las dos horquillas
  p.caja({ tam: [0.2 * s, 0.028 * s, 0.035 * s], en: [0, 0.112 * s, -0.01 * s], color: o.color });
  p.cilindro({ radio: 0.032 * s, alto: 0.04 * s, lados: 12, en: [-0.095 * s, 0.092 * s, -0.01 * s], color: o.color });
  p.cilindro({ radio: 0.032 * s, alto: 0.04 * s, lados: 12, en: [0.095 * s, 0.092 * s, -0.01 * s], color: o.color });
  return p.fin();
});
