// Frontis de la fila de puertas: panel oscuro con friso, zócalo y cornisa dorados, con rótulo corrido. Trasera en z = 0 (pared), origen en el centro de la base.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('porteria_fila', {
  mundo: 'comun',
  desc: 'Panel decorativo detrás de una fila de puertas (largo × alto), con friso y rótulo.',
  op: { largo: 7, alto: 3.3, color: '#2a2f8a', oro: '#f2d64a', texto: 'ENTRADA  ·  PUERTAS DEL SISTEMA' },
}, (o) => {
  const p = new Pieza('porteria_fila', { tinta: 'edificio' });
  const L = o.largo, H = o.alto;
  p.caja({ tam: [L, H, 0.07], en: [0, 0, 0.035], color: o.color });
  p.caja({ tam: [L + 0.2, 0.14, 0.14], en: [0, H, 0.07], color: o.oro });
  p.caja({ tam: [L + 0.1, 0.12, 0.1], en: [0, 0, 0.05], color: '#1b1f5c' });
  p.cartel({ texto: o.texto, tam: [Math.min(L * 0.7, 4.8), 0.22], en: [0, H - 0.2, 0.082], fondo: '#1b1f5c', colorTexto: o.oro, borde: o.oro });
  for (let i = 0; i < 9; i++) p.esfera({ radio: 0.03, en: [-L / 2 + 0.3 + i * (L - 0.6) / 8, H - 0.46, 0.09], color: '#9fd0ff', emite: '#9fd0ff', fuerza: 1.3, sombra: false });
  return p.fin();
});
