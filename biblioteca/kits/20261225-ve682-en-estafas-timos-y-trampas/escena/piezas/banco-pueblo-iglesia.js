// Iglesia de madera blanca de pueblo (1904) con torre y aguja: para el fondo. Fachada en z = 0, cuerpo hacia -Z. Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('pueblo_iglesia', {
  mundo: 'comun',
  desc: 'Iglesia de madera blanca con torre y aguja (unos 17 m de alto) para el fondo. Fachada en z=0.',
  op: { ancho: 7.5, fondo: 12, color: '#f6f0e2', tejado: '#5b6f95', aguja: '#46557a' },
}, (o) => {
  const p = new Pieza('pueblo_iglesia', { tinta: 'edificio' });
  const W = o.ancho, F = o.fondo, H = 5.2;
  const tablas = tex.tablones({ color: o.color, junta: '#b9b2a0', tablas: 10, vertical: false, metros: 1.6 });
  p.caja({ tam: [W, H, F], en: [0, 0, -F / 2], textura: tablas });
  const hf = 3.0, a = W / 2, largo = Math.hypot(a, hf) + 0.4, ang = Math.atan2(hf, a) * 180 / Math.PI;
  p.tejado({ tam: [W, hf, F], en: [0, H, -F / 2], textura: tablas });
  for (const s of [-1, 1]) p.caja({ tam: [largo, 0.14, F + 0.5], en: [s * (a / 2 + 0.05), H + hf / 2 + 0.02, -F / 2], gira: [0, 0, -s * ang], color: o.tejado });
  // torre
  const T = 3.2, Ht = 10.5;
  p.caja({ tam: [T, Ht, T], en: [0, 0, 0.6], textura: tablas });
  p.caja({ tam: [T + 0.3, 0.3, T + 0.3], en: [0, Ht, 0.6], color: '#e4dccb' });
  p.caja({ tam: [T - 0.4, 2.2, T - 0.4], en: [0, Ht + 0.3, 0.6], textura: tablas });
  for (const s of [-1, 1]) p.caja({ tam: [0.9, 1.6, 0.1], en: [s * 0.0, Ht + 0.6, 0.6 + (T - 0.4) / 2 + 0.03], color: '#3a2f40' });
  p.cilindro({ radio: (T - 0.2) * 0.72, radio2: 0.03, alto: 6.5, lados: 4, en: [0, Ht + 2.5, 0.6], gira: 45, color: o.aguja });
  p.cilindro({ radio: 0.04, alto: 1.2, lados: 5, en: [0, Ht + 8.9, 0.6], color: '#f2c230' });
  p.caja({ tam: [0.6, 0.07, 0.07], en: [0, Ht + 9.7, 0.6], color: '#f2c230' });
  // puerta y ventanas
  p.caja({ tam: [1.5, 2.6, 0.12], en: [0, 0, 0.6 + T / 2 + 0.02], color: '#b5473a' });
  p.cilindro({ radio: 0.75, alto: 0.12, lados: 14, arco: 180, en: [0, 2.6, 0.6 + T / 2 + 0.02], gira: [90, 0, 0], color: '#b5473a' });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    p.caja({ tam: [0.1, 2.0, 0.9], en: [s * (W / 2 + 0.01), 1.4, -2.4 - i * 3], color: '#4c6da8' });
  }
  return p.fin();
});
