// Puntero de profesor/estratega: varita de madera con punta de latón y contera roja (1,2 m, tumbada a lo largo de X; la punta a +X).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('despacho_puntero', { mundo: 'comun', desc: 'Puntero largo (1,2 m) tumbado a lo largo de X, punta a +X. Para llevarlo a la mano con alFotograma/lleva.', op: { largo: 1.2, madera: '#3a1b0b' } }, (o) => {
  const p = new Pieza('despacho_puntero');
  const L = o.largo;
  p.cilindro({ radio: 0.014, radio2: 0.01, alto: L, lados: 8, gira: [0, 0, -90], centro: true, en: [0, 0.016, 0], color: o.madera });
  p.cilindro({ radio: 0.01, radio2: 0.002, alto: 0.1, lados: 8, gira: [0, 0, -90], centro: true, en: [L / 2 + 0.05, 0.016, 0], color: '#e3b33d' });
  p.cilindro({ radio: 0.022, alto: 0.12, lados: 8, gira: [0, 0, -90], centro: true, en: [-L / 2 - 0.04, 0.016, 0], color: '#c0392b' });
  return p.fin();
});
