// Rótulo colgado del techo sobre una ventanilla: tablero con marco dorado, dos varillas hasta el techo y el nombre del país.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('banco_rotulo', {
  mundo: 'comun',
  desc: 'Rótulo colgante de 2,2 x 0,7 m con el texto del país; `en` es el centro del tablero; las varillas suben `varilla` m.',
  op: { texto: 'LATVIA', fondo: '#7e1d33', colorTexto: '#fff3d0', ancho: 2.2, varilla: 0.7, franja: '#f6c32c' },
}, (o) => {
  const p = new Pieza('banco_rotulo');
  const W = o.ancho, H = 0.7;
  p.caja({ tam: [W + 0.14, H + 0.14, 0.08], en: [0, -(H + 0.14) / 2, 0], color: '#c9962f' });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, 0, 0.045], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.franja });
  const alto = o.varilla;
  for (const s of [-1, 1]) p.cilindro({ radio: 0.02, alto, lados: 6, en: [s * W * 0.4, H / 2 + 0.07, 0], color: '#6b5a3a', tinta: false });
  return p.fin();
});
