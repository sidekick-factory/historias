// Placa de mesa «SECRETARY»: peana de madera y letrero dorado inclinado.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_placa', {
  mundo: 'comun',
  desc: 'Placa de sobremesa SECRETARY (0,5 m de ancho), base en y = 0, mira a +Z.',
  op: { texto: 'SECRETARY', ancho: 0.5 },
}, (o) => {
  const p = new Pieza('oficina_placa');
  p.caja({ tam: [o.ancho + 0.04, 0.035, 0.1], en: [0, 0, 0], color: '#4a2a14' });
  p.caja({ tam: [o.ancho + 0.02, 0.03, 0.04], en: [0, 0.035, 0.0], color: '#6e4220' });
  p.cartel({ tam: [o.ancho, 0.115], texto: o.texto, fondo: '#f2b31f', colorTexto: '#2a1606', borde: '#7a4a10', en: [0, 0.1, 0.03], gira: [-22, 0, 0] });
  return p.fin();
});
