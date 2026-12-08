// Balda de cocina llena: botes con tapas de colores, platos de pie, tazas colgadas.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('cocina_estante', {
  mundo: 'comun',
  desc: 'Balda de pared de cocina (`ancho` 1,2 m; trasera en z = 0; la tabla en y = 0) llena de botes, platos de pie y tazas colgadas debajo. Cambia con `semilla`.',
  op: { ancho: 1.2, color: '#b8854f', semilla: 1, tazas: true },
}, (o) => {
  const p = new Pieza('cocina_estante');
  const W = o.ancho, D = 0.26;
  let s = o.semilla * 9301 + 49297;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  p.caja({ tam: [W, 0.035, D], en: [0, -0.035, D / 2], textura: tex.madera({ color: o.color }) });
  for (const sx of [-1, 1]) p.extrusion({ forma: [[0, 0], [0.18, 0], [0, -0.18]], fondo: 0.03, en: [sx * (W / 2 - 0.12), -0.035, 0.0], gira: [0, -90, 0], color: o.color });
  const tapas = ['#e2434b', '#3d7fd9', '#4faa3c', '#f6c32c', '#b06cff', '#2fa7a0'];
  const llenos = ['#f6e7c1', '#c0392b', '#7fbf4a', '#f2d16b', '#e9e2cf', '#8a5a33'];
  let x = -W / 2 + 0.07;
  while (x < W / 2 - 0.08) {
    const k = r();
    if (k < 0.62) { // bote
      const rr = 0.045 + r() * 0.02, h = 0.12 + r() * 0.1;
      if (x + rr * 2 > W / 2 - 0.04) break;
      const cx = x + rr;
      p.cilindro({ radio: rr, alto: h, en: [cx, 0, 0.13], lados: 14, color: llenos[Math.floor(r() * llenos.length)] });
      p.cilindro({ radio: rr + 0.006, alto: 0.03, en: [cx, h, 0.13], lados: 14, color: tapas[Math.floor(r() * tapas.length)] });
      p.plano({ tam: [rr * 1.2, h * 0.35], en: [cx, h * 0.45, 0.13 + rr + 0.002], color: '#fff9ea', tinta: false });
      x += rr * 2 + 0.03;
    } else { // dos platos de pie
      const rr = 0.1;
      if (x + rr * 2 > W / 2 - 0.04) break;
      const c = tapas[Math.floor(r() * tapas.length)];
      for (let j = 0; j < 2; j++) {
        p.cilindro({ radio: rr, alto: 0.016, en: [x + rr, rr, 0.05 + j * 0.03], gira: [76, 0, 0], centro: true, lados: 20, color: '#fbf7ee' });
        p.cilindro({ radio: rr * 0.62, alto: 0.004, en: [x + rr, rr + 0.002, 0.059 + j * 0.03], gira: [76, 0, 0], centro: true, lados: 18, color: c, tinta: false, funde: true });
      }
      x += rr * 2 + 0.03;
    }
  }
  if (o.tazas) for (let i = 0; i < 3; i++) {
    const cx = -W / 4 + i * 0.16, c = tapas[(i + o.semilla) % tapas.length];
    p.tubo({ puntos: [[cx, -0.035, 0.18], [cx, -0.06, 0.19]], radio: 0.004, color: '#8a93a3', lados: 4 });
    p.cilindro({ radio: 0.04, alto: 0.08, en: [cx, -0.155, 0.19], lados: 14, color: c });
    p.tubo({ puntos: [[cx + 0.035, -0.09, 0.19], [cx + 0.07, -0.11, 0.19], [cx + 0.035, -0.135, 0.19]], radio: 0.008, color: c, lados: 6 });
  }
  return p.fin();
});
