// Buque petrolero atracado (fondo de la bahía).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('granja_buque', {
  mundo: 'comun',
  desc: 'Petrolero de dibujos de `largo` 44 m a lo largo de X (la proa a −X, el puente a +X): casco rojo y negro, cubierta con tuberías, puente blanco con ventanas y chimenea. Se hunde `calado` m bajo y = 0.',
  op: { largo: 44, manga: 7, alto: 6, calado: 2.2, casco: '#c23a2e', obra: '#262b40', puente: '#f4f1ea', chimenea: '#f2c230' },
}, (o) => {
  const p = new Pieza('granja_buque', { tinta: 'edificio' });
  const L = o.largo, M = o.manga, H = o.alto, y0 = -o.calado, a = -L / 2, b = L / 2;
  const perfil = (h0, h1) => [[a + 4 * (1 - h0 / H) + 1, y0 + h0], [b - 0.5, y0 + h0], [b, y0 + h1], [a, y0 + h1 + 0.6 * (h1 / H)]];
  p.extrusion({ forma: perfil(0, H * 0.55), fondo: M, color: o.casco });
  p.extrusion({ forma: [[a + 1.8, y0 + H * 0.55], [b, y0 + H * 0.55], [b, y0 + H], [a, y0 + H + 0.6]], fondo: M, color: o.obra, funde: true });
  p.caja({ tam: [L - 3, 0.2, M - 0.4], en: [1, y0 + H, 0], color: '#3f8f5a' });
  // tuberías de cubierta
  for (const z of [-0.8, 0, 0.8]) p.cilindro({ radio: 0.14, alto: L - 14, lados: 8, en: [-4, y0 + H + 0.5, z], gira: [0, 0, 90], centro: true, color: z ? '#d8dce4' : '#f2c230' });
  p.caja({ tam: [1.6, 1.4, 4], en: [-2, y0 + H + 0.2, 0], color: '#e0302c' });
  // puente
  const xp = b - 5;
  p.caja({ tam: [6.5, 7, M - 0.6], en: [xp, y0 + H, 0], color: o.puente });
  for (let i = 0; i < 3; i++) p.caja({ tam: [6.52, 0.5, M - 0.58], en: [xp, y0 + H + 1.6 + i * 2, 0], color: '#2b3558', funde: true });
  p.caja({ tam: [7.5, 0.3, M + 1.2], en: [xp, y0 + H + 7, 0], color: o.puente });
  p.cilindro({ radio: 1.1, alto: 3.2, lados: 14, en: [xp + 1.8, y0 + H + 7.3, 0], color: o.chimenea });
  p.cilindro({ radio: 1.12, alto: 0.6, lados: 14, en: [xp + 1.8, y0 + H + 10.0, 0], color: '#262b40', funde: true });
  p.cilindro({ radio: 0.12, alto: 5, lados: 6, en: [a + 5, y0 + H, 0], color: '#f4f1ea' });
  p.cilindro({ radio: 0.08, alto: 4, lados: 6, en: [xp - 1.5, y0 + H + 7.3, 0], color: '#f4f1ea' });
  return p.fin();
});
