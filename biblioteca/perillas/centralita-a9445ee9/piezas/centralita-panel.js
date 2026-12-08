// Panel de centralita de clavijas con cables de colores (para la pared del fondo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('centralita_panel', {
  mundo: 'actual',
  desc: 'Panel de centralita de `ancho` m × 1,9 de alto: mueble de madera con mesa, cuadro negro de clavijas con pilotos y cables de colores colgando en arco. Espalda en z = 0, mira a +Z.',
  op: { ancho: 3.2, color: '#7a4a2a', colores: ['#e23b3b', '#f6c32c', '#3d7fd9', '#4faa3c', '#ffffff', '#ff7ad9'] },
}, (o) => {
  const p = new Pieza('centralita_panel');
  const W = o.ancho;
  p.caja({ tam: [W, 0.8, 0.6], en: [0, 0, 0.3], color: o.color });                       // mueble bajo
  p.caja({ tam: [W + 0.06, 0.05, 0.66], en: [0, 0.8, 0.33], color: '#5b3a29' });          // tablero
  p.caja({ tam: [W, 1.1, 0.12], en: [0, 0.85, 0.06], color: o.color });                   // respaldo
  p.caja({ tam: [W - 0.2, 0.95, 0.02], en: [0, 0.92, 0.125], color: '#1b1d26' });         // cuadro negro
  const cols = Math.floor((W - 0.3) / 0.16), filas = 5;
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
    const x = -W / 2 + 0.25 + c * 0.16, y = 1.0 + f * 0.17;
    p.cilindro({ radio: 0.025, alto: 0.02, gira: [90, 0, 0], centro: true, en: [x, y, 0.14], color: '#c9ced8', tinta: false });
    if ((c * 7 + f * 3) % 5 === 0) p.esfera({ radio: 0.02, en: [x, y + 0.07, 0.14], emite: (c + f) % 2 ? '#ffd23f' : '#ff5a4a', fuerza: 1.6, tinta: false });
  }
  for (let k = 0; k < 9; k++) {
    const x0 = -W / 2 + 0.3 + k * (W - 0.6) / 8, y0 = 1.0 + (k % 5) * 0.17;
    const x1 = x0 + ((k % 3) - 1) * 0.5, y1 = 1.0 + ((k * 2) % 5) * 0.17;
    p.tubo({ puntos: [[x0, y0, 0.15], [x0, 0.88, 0.32], [(x0 + x1) / 2, 0.82, 0.45], [x1, 0.88, 0.32], [x1, y1, 0.15]], radio: 0.014, curva: true, color: o.colores[k % o.colores.length] });
  }
  p.cartel({ texto: 'LONG DISTANCE', tam: [W * 0.6, 0.16], en: [0, 2.05, 0.13], fondo: '#2c3f8f', colorTexto: '#fff3c4' });
  return p.fin();
});
