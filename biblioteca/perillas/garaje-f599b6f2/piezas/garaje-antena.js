// Tejado de tejas con una antena de radioaficionado: mástil de 4 m con yagi grande (varillas verticales sobre un brazo
// largo a lo largo de Z), una yagi pequeña, caja de rotor, cables tensores y una veleta. Origen: pie del tejado.
// partes.yagi gira en Y (rotor): rotation.y = ángulo. Cresta del tejado a y = 1.3 sobre x = 0.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('garaje_antena', {
  mundo: 'actual',
  desc: 'Tejado a dos aguas (cumbrera a lo largo de Z) con mástil de radioaficionado y yagi (partes.yagi gira en Y).',
  op: { ancho: 4.6, largo: 7, cresta: 1.3, mastil: 4.2, color: '#c8532f', metal: '#fff6e0' },
}, (o) => {
  const p = new Pieza('garaje_antena');
  // tejado: prisma con tejas
  p.tejado({ tam: [o.ancho, o.cresta, o.largo], en: [0, 0, 0], textura: tex.tejas({ color: o.color, metros: 0.9 }), gira: [0, 0, 0], tinta: 'edificio' });
  // cumbrera
  p.caja({ tam: [0.14, 0.1, o.largo], en: [0, o.cresta - 0.03, 0], color: '#8a3a22', funde: true });
  // chimenea de ladrillo al fondo
  p.caja({ tam: [0.7, 1.2, 0.7], en: [0.9, 0.2, -2.6], color: '#b5472f' });
  p.caja({ tam: [0.82, 0.1, 0.82], en: [0.9, 1.4, -2.6], color: '#d8d0c0' });

  // mástil
  const h0 = o.cresta, h1 = h0 + o.mastil;
  p.cilindro({ radio: 0.075, alto: o.mastil, en: [0, h0, 0.2], lados: 8, color: '#9aa4b8' });
  p.caja({ tam: [0.6, 0.05, 0.6], en: [0, h0 - 0.05, 0.2], color: '#3a3f4e' }); // base
  for (const [dx, dz] of [[-0.25, 0.2], [0.25, 0.2], [0, 0.45], [0, -0.05]]) p.tubo({ puntos: [[0, h0 + 0.1, 0.2], [dx, h0 - 0.02, dz]], radio: 0.018, lados: 5, curva: false, color: '#5a6076' });
  // anillos de tensores
  const yT = h0 + o.mastil * 0.55;
  p.cilindro({ radio: 0.06, alto: 0.05, en: [0, yT, 0.2], lados: 8, color: '#3a3f4e' });
  for (const [x, z] of [[-1.5, 1.8], [1.5, 1.8], [0.0, -1.7]]) p.tubo({ puntos: [[0, yT + 0.02, 0.2], [x * 0.5, (yT + h0 + 0.2) / 2 - 0.1, 0.2 + (z - 0.2) * 0.5], [x, h0 * 0.1 + 0.15, z]], radio: 0.008, lados: 4, color: '#2a2a33' });

  // yagi grande: brazo a lo largo de Z, varillas verticales (cada una más corta hacia delante)
  const yagi = p.parte('yagi', { en: [0, h1 - 0.9, 0.2] });
  yagi.cilindro({ radio: 0.06, alto: 3.0, centro: true, gira: [90, 0, 0], lados: 8, color: o.metal });
  yagi.caja({ tam: [0.16, 0.2, 0.18], en: [0, -0.1, 0.1], color: '#3a3f4e' });
  const largos = [1.9, 1.5, 1.35, 1.25, 1.18, 1.12, 1.06];
  largos.forEach((L, i) => {
    const z = -1.35 + i * 0.44;
    yagi.cilindro({ radio: 0.035, alto: L, centro: true, en: [0, 0, z], lados: 6, color: o.metal });
    yagi.esfera({ radio: 0.06, lados: 6, en: [0, L / 2, z], color: '#ffb02e', sombra: false });
    yagi.esfera({ radio: 0.06, lados: 6, en: [0, -L / 2, z], color: '#ffb02e', sombra: false });
  });
  // varillas horizontales cruzadas (polarización doble: se ve más «antena»)
  [[-1.35, 1.7], [-0.47, 1.2], [0.85, 0.95]].forEach(([z, L]) => {
    yagi.cilindro({ radio: 0.03, alto: L, centro: true, en: [0, 0, z], gira: [0, 0, 90], lados: 6, color: o.metal });
  });
  // yagi pequeña (VHF) más abajo, girada
  const y2 = p.parte('yagi2', { en: [0, h1 - 2.3, 0.2], gira: [0, 90, 0] });
  y2.cilindro({ radio: 0.05, alto: 1.8, centro: true, gira: [90, 0, 0], lados: 8, color: o.metal });
  [1.0, 0.8, 0.72, 0.66].forEach((L, i) => y2.cilindro({ radio: 0.028, alto: L, centro: true, en: [0, 0, -0.7 + i * 0.45], lados: 6, color: o.metal }));
  // caja del rotor
  p.caja({ tam: [0.26, 0.3, 0.26], en: [0, h1 - 1.35, 0.2], color: '#2d6e5a' });
  // varilla vertical de remate con bola brillante
  p.cilindro({ radio: 0.01, alto: 0.9, en: [0, h1 - 0.9, 0.2], lados: 5, color: o.metal });
  p.esfera({ radio: 0.05, en: [0, h1 + 0.02, 0.2], lados: 8, color: '#ff5a3a', emite: '#ff5a3a', fuerza: 0.8, sombra: false });
  // cable que baja por el tejado hacia la ventana
  p.tubo({ puntos: [[0.05, h1 - 1.2, 0.2], [0.1, h0 + 0.8, 0.3], [-0.6, h0 * 0.6, 1.1], [-1.1, 0.5, 1.4], [-1.3, 0.3, 1.5]], radio: 0.012, lados: 5, color: '#14141c' });
  return p.fin();
});
