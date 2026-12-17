// Iglesia neogótica de arenisca con campanario y aguja (para el fondo de una calle de Nueva York, 1840-1850). Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('calle_iglesia', {
  mundo: 'comun',
  desc: 'Iglesia neogótica de arenisca con campanario cuadrado y aguja de ~40 m para fondos. Fachada a +Z.',
  op: { color: '#a9794f', aguja: '#5f7f78', alto: 24 },
}, (o) => {
  const p = new Pieza('calle_iglesia', { tinta: 'edificio' });
  const st = tex.sillares({ color: o.color, filas: 5, columnas: 2, metros: 2.2 });
  const T = 7, H = o.alto;
  // nave
  p.caja({ tam: [14, 12, 22], en: [0, 0, -7], textura: st });
  p.extrusion({ forma: [[-7.4, 0], [7.4, 0], [0, 5]], fondo: 22, en: [0, 12, -7], gira: 0, color: tono(o.aguja, 0.9) });
  // torre
  p.caja({ tam: [T, H, T], en: [0, 0, 3.5], textura: st });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.caja({ tam: [1.3, H + 1.6, 1.3], en: [sx * (T / 2 - 0.1), 0, 3.5 + sz * (T / 2 - 0.1)], textura: st });
    p.cilindro({ radio: 0.62, radio2: 0.04, alto: 3.4, en: [sx * (T / 2 - 0.1), H + 1.6, 3.5 + sz * (T / 2 - 0.1)], lados: 4, color: o.aguja });
  }
  // ventanas apuntadas
  for (const [y, h] of [[3, 4.4], [H * 0.5, 3.6], [H - 6.5, 3.6]]) {
    p.caja({ tam: [1.5, h, 0.2], en: [0, y, 3.5 + T / 2 + 0.02], color: '#1d2440' });
    p.cilindro({ radio: 0.75, alto: 0.2, en: [0, y + h, 3.5 + T / 2 + 0.02], gira: [90, 0, 0], arco: 180, lados: 12, color: '#1d2440' });
  }
  p.caja({ tam: [2.4, 4.6, 0.3], en: [0, 0, 3.5 + T / 2 + 0.05], color: '#4a2a18' });
  p.cilindro({ radio: 1.2, alto: 0.3, en: [0, 4.6, 3.5 + T / 2 + 0.05], gira: [90, 0, 0], arco: 180, lados: 14, color: '#4a2a18' });
  // balconcillo, reloj y aguja octogonal
  p.caja({ tam: [T + 0.7, 0.6, T + 0.7], en: [0, H, 3.5], color: tono(o.color, 1.1) });
  p.cilindro({ radio: 3.0, radio2: 0.12, alto: 17, en: [0, H + 0.6, 3.5], lados: 8, color: o.aguja });
  p.cilindro({ radio: 0.12, alto: 2.2, en: [0, H + 17.4, 3.5], lados: 6, color: '#f2c230' });
  p.caja({ tam: [1.2, 0.2, 0.2], en: [0, H + 18.8, 3.5], color: '#f2c230' });
  p.cilindro({ radio: 1.1, alto: 0.2, centro: true, en: [0, H - 2, 3.5 + T / 2 + 0.1], gira: [90, 0, 0], lados: 20, color: '#fff7df' });
  return p.fin();
});
