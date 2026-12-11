// Prolonga el cuarto hacia la cámara (+Z) para que los planos abiertos no se salgan de la sala: suelo, paredes laterales,
// techo, zócalo y tiras de LED, con los mismos colores que `sala`. Empieza en z = 0 de la pieza y avanza hacia +Z `largo` m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('habitacion_ampliacion', { mundo: 'comun', desc: 'Prolongación del cuarto hacia +Z (suelo, paredes, techo, zócalo y LED).',
  op: { ancho: 6.4, alto: 2.7, largo: 4.4, suelo: '#4b3a9a', izq: '#7a35c4', der: '#2b52d6', techo: '#4a2fb0', zocalo: '#18d0e0' } }, (o) => {
  const p = new Pieza('habitacion_ampliacion', { tinta: 'suelo' });
  const L = o.largo, zc = L / 2, hx = o.ancho / 2;
  p.plano({ tam: [o.ancho, L], suelo: true, en: [0, 0, zc], color: o.suelo });
  p.plano({ tam: [o.ancho, L], suelo: true, dobleCara: true, en: [0, o.alto, zc], color: o.techo });
  p.plano({ tam: [L, o.alto], gira: [0, 90, 0], dobleCara: true, en: [-hx, o.alto / 2, zc], color: o.izq });
  p.plano({ tam: [L, o.alto], gira: [0, -90, 0], dobleCara: true, en: [hx, o.alto / 2, zc], color: o.der });
  p.caja({ tam: [0.02, 0.1, L], en: [-hx + 0.01, 0, zc], centro: false, color: o.zocalo, tinta: false });
  p.caja({ tam: [0.02, 0.1, L], en: [hx - 0.01, 0, zc], color: o.zocalo, tinta: false });
  p.caja({ tam: [0.03, 0.03, L], en: [-hx + 0.02, o.alto - 0.08, zc], centro: true, color: '#ff3dd0', emite: '#ff3dd0', fuerza: 2.2, tinta: false, sombra: false });
  p.caja({ tam: [0.03, 0.03, L], en: [hx - 0.02, o.alto - 0.08, zc], centro: true, color: '#3de0ff', emite: '#3de0ff', fuerza: 2.2, tinta: false, sombra: false });
  return p.fin();
});
