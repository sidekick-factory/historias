import { Pieza, registrar } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

const { azar, tono } = util;

// Árbol desnudo de invierno: tronco que se adelgaza, ramas que se abren y ramitas finas (alto ~6 m).
registrar('valle_arbolseco', {
  mundo: 'naturaleza',
  desc: 'Árbol desnudo de invierno (tronco, ramas y ramitas; 6 m). `semilla` cambia la silueta.',
  op: { alto: 6, color: '#3f2f48', escarcha: '#c9d6ea', semilla: 1 },
}, (o) => {
  const p = new Pieza('valle_arbolseco');
  const r = azar(o.semilla), H = o.alto;
  const dark = tono(o.color, 0.8);
  p.cilindro({ radio: H * 0.05, radio2: H * 0.026, alto: H * 0.46, lados: 7, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: H * 0.062, radio2: H * 0.05, alto: H * 0.07, lados: 7, en: [0, 0, 0], color: dark, funde: true, tinta: false });
  const ramas = 6 + Math.floor(r() * 3);
  for (let i = 0; i < ramas; i++) {
    const a = (i / ramas) * Math.PI * 2 + r() * 0.7;
    const y0 = H * (0.3 + r() * 0.3), L = H * (0.22 + r() * 0.2), sube = 0.6 + r() * 0.5;
    const x0 = Math.cos(a) * H * 0.01, z0 = Math.sin(a) * H * 0.01;
    const x1 = x0 + Math.cos(a) * L * 0.6, z1 = z0 + Math.sin(a) * L * 0.6, y1 = y0 + L * sube * 0.7;
    const x2 = x0 + Math.cos(a + 0.25) * L, z2 = z0 + Math.sin(a + 0.25) * L, y2 = y0 + L * sube * 1.25;
    p.tubo({ puntos: [[x0, y0, z0], [x1, y1, z1], [x2, y2, z2]], radio: H * 0.011, lados: 5, color: o.color, funde: true });
    for (let k = 0; k < 3; k++) {
      const b = a + (r() - 0.5) * 1.6, t = 0.45 + k * 0.25;
      const bx = x0 + (x2 - x0) * t, by = y0 + (y2 - y0) * t, bz = z0 + (z2 - z0) * t, l = L * (0.32 - k * 0.06);
      p.tubo({ puntos: [[bx, by, bz], [bx + Math.cos(b) * l * 0.5, by + l * 0.45, bz + Math.sin(b) * l * 0.5], [bx + Math.cos(b) * l, by + l * 0.95, bz + Math.sin(b) * l]], radio: H * 0.0055, lados: 4, color: dark, funde: true, sombra: false });
    }
  }
  // remate: dos ramas casi verticales
  for (const s of [-1, 1]) p.tubo({ puntos: [[0, H * 0.42, 0], [s * H * 0.05, H * 0.62, r() * 0.2], [s * H * 0.09, H * 0.82, r() * 0.3 - 0.1]], radio: H * 0.01, lados: 5, color: o.color, funde: true });
  // escarcha en el nudo del tronco
  p.esfera({ radio: H * 0.034, en: [0, H * 0.45, 0], escala: [1, 0.45, 1], lados: 7, color: o.escarcha, funde: true, tinta: false, sombra: false });
  return p.fin();
});
