// Placa de mesa con el nombre del puesto (latón sobre peana de madera).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('laboratorio_placa', {
  mundo: 'actual',
  desc: 'Placa de mesa de `ancho` 0,62 m: peana de madera y placa de latón inclinada con el `texto` (cara que no recibe luz). Mira a +Z; se pone SOBRE el tablero.',
  op: { texto: 'SECRETARY', ancho: 0.62, fondo: '#f2c64e', colorTexto: '#2a1a10' },
}, (o) => {
  const p = new Pieza('laboratorio_placa');
  p.caja({ tam: [o.ancho + 0.04, 0.04, 0.12], en: [0, 0, 0], color: '#5b3a29' });
  const pl = p.parte('placa', { en: [0, 0.03, 0.0], gira: [-18, 0, 0] });
  pl.caja({ tam: [o.ancho, 0.17, 0.02], en: [0, 0, 0], color: '#a8822e' });
  pl.cartel({ texto: o.texto, tam: [o.ancho - 0.03, 0.145], en: [0, 0.085, 0.0115], fondo: o.fondo, colorTexto: o.colorTexto, borde: '#8a6a2a' });
  return p.fin();
});
