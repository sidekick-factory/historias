// sotano-cables: tuberías de calefacción y cables de un sótano (colgados del techo y caídos por la pared).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sotano_cables', {
  mundo: 'actual',
  desc: 'Tuberías de techo y manojos de cables que cuelgan; `ancho` del tramo en X (origen: techo, centro de la pared del fondo).',
  op: { ancho: 6, techo: 3, color: '#8e9aa8', cable: '#e8c547' },
}, (o) => {
  const p = new Pieza('sotano_cables', { tinta: 'edificio' });
  const y = o.techo - 0.18;
  p.cilindro({ radio: 0.07, alto: o.ancho, centro: true, gira: [0, 0, 90], lados: 10, en: [0, y, 0.12], color: o.color });
  p.cilindro({ radio: 0.045, alto: o.ancho, centro: true, gira: [0, 0, 90], lados: 8, en: [0, y - 0.13, 0.1], color: '#c0713f' });
  for (let i = -2; i <= 2; i++) p.caja({ tam: [0.05, 0.05, 0.1], en: [i * o.ancho * 0.22, y - 0.03, 0.12], centro: true, color: '#4a4f5c', funde: true });
  for (const x of [-2.5, -0.8, 0.9, 2.5]) p.caja({ tam: [0.18, 0.2, 5.9], en: [x, o.techo - 0.2, 0], centro: false, color: '#2f2a63' });   // vigas
  // manojos de cables colgando en arcos
  const cols = [o.cable, '#ff5d5d', '#5cb8ff', '#5cf27a'];
  for (let k = 0; k < 4; k++) {
    const x0 = -o.ancho * 0.3 + k * o.ancho * 0.22;
    p.tubo({ puntos: [[x0, y - 0.1, 0.1], [x0 + 0.25, y - 0.55, 0.14], [x0 + 0.6, y - 0.35, 0.12], [x0 + 0.95, y - 0.12, 0.1]], radio: 0.014, color: cols[k % 4], curva: true });
  }
  p.tubo({ puntos: [[o.ancho * 0.25, y - 0.1, 0.1], [o.ancho * 0.25 + 0.05, 1.8, 0.08], [o.ancho * 0.25 - 0.1, 0.9, 0.08], [o.ancho * 0.25, 0.02, 0.1]], radio: 0.02, color: '#ff5d5d', curva: true });
  return p.fin();
});
