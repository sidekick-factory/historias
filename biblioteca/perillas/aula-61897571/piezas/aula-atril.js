import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Atril de subasta: más ancho que el del kit, con el rótulo grande y un martillo encima. Mira a +Z; el orador detrás.
registrar('aula_atril', { mundo: 'comun', desc: 'Atril de subasta (1,2 m) con rótulo grande y martillo.', op: { texto: 'SUBASTA', color: '#a56c3a', alto: 1.2, ancho: 0.9 } }, (o) => {
  const p = new Pieza('aula_atril');
  const H = o.alto, W = o.ancho;
  p.caja({ tam: [W + 0.1, 0.06, 0.55], en: [0, 0, 0], color: '#6e4423' });
  p.caja({ tam: [W, H - 0.2, 0.4], en: [0, 0.06, 0], textura: tex.madera({ color: o.color }) });
  p.caja({ tam: [W + 0.14, 0.06, 0.55], en: [0, H - 0.16, -0.03], gira: [-14, 0, 0], color: '#c28a4e' });
  p.cartel({ texto: o.texto, tam: [W - 0.12, 0.42], en: [0, H * 0.45, 0.205], fondo: '#b3202c', colorTexto: '#ffe14a', borde: '#5a0f16' });
  // martillo
  p.cilindro({ radio: 0.015, alto: 0.26, lados: 6, en: [0.22, H - 0.04, -0.03], gira: [0, 0, 80], color: '#5b3a29' });
  p.cilindro({ radio: 0.05, alto: 0.14, lados: 8, en: [0.1, H + 0.02, -0.03], gira: [0, 0, 90], centro: true, color: '#3a2418' });
  return p.fin();
});
