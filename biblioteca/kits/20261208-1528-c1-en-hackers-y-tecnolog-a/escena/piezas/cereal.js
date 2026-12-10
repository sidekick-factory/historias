// Pieza compartida del vídeo: una caja de cereales (0,2 × 0,3 m), con su rótulo CEREAL y su sol sonriente. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cereal-caja', { mundo: 'comun', desc: 'Caja de cereales amarilla con rótulo rojo CEREAL y un sol; para el gancho.',
  op: { ancho: 0.2, alto: 0.3 } }, (o) => {
  const p = new Pieza('cereal-caja');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W, H, W * 0.35], en: [0, 0, 0], color: '#ffc928' });
  p.cartel({ texto: 'CEREAL', tam: [W * 0.9, H * 0.22], en: [0, H * 0.66, W * 0.18], fondo: '#e23b3b', colorTexto: '#fff6dc' });
  p.esfera({ radio: W * 0.2, en: [0, H * 0.3, W * 0.19], color: '#ff8a2a' });
  p.caja({ tam: [W * 0.5, H * 0.08, 0.01], en: [0, H * 0.06, W * 0.18], color: '#3aa0ff', tinta: false });
  return p.fin();
});
