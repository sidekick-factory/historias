// Mata de flores altas con tallo (siempre enterradas en el suelo; sin cúpula de mata): para praderas y laderas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('prado_flor', {
  mundo: 'naturaleza',
  desc: 'Racimo de flores con tallo (0,4 m de alto, `ancho` m de diámetro). `colores` de los pétalos, `n` flores.',
  op: { ancho: 0.9, n: 7, colores: ['#ff3d6e', '#ffd21f', '#ffffff'], semilla: 1 },
}, (o) => {
  const p = new Pieza('prado_flor');
  let s = Math.floor(o.semilla * 9301 + 49297) % 233280 + 1;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < o.n; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * o.ancho / 2, h = 0.28 + r() * 0.3;
    const x = Math.cos(a) * d, z = Math.sin(a) * d, col = o.colores[i % o.colores.length];
    p.cilindro({ radio: 0.012, alto: h, lados: 5, en: [x, -0.03, z], color: '#2f8f2f', tinta: false });
    p.esfera({ radio: 0.1, en: [x, h, z], escala: [1, 0.55, 1], lados: 8, color: col, tinta: false });
    p.esfera({ radio: 0.045, en: [x, h + 0.035, z], lados: 6, color: '#ff9a00', funde: true, tinta: false });
  }
  return p.fin();
});
