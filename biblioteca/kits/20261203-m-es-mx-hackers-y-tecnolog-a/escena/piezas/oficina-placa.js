// Placa de mesa «SECRETARY»: base de madera y letrero dorado inclinado, de 0,34 m (frente a +Z). Apoyada en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_placa', { mundo: 'actual', desc: 'Placa de mesa SECRETARY dorada de 0,34 m.', op: { texto: 'SECRETARY' } }, (o) => {
  const p = new Pieza('oficina_placa');
  p.caja({ tam: [0.38, 0.03, 0.12], en: [0, 0, 0], color: '#5b3a29' });
  p.cartel({ tam: [0.34, 0.09], texto: o.texto, fondo: '#f2b82e', colorTexto: '#3a2410', borde: '#8a5a12', en: [0, 0.09, 0.03], gira: [-14, 0, 0] });
  return p.fin();
});
