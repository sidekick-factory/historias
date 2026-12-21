// Cercado de obra con conos y cinta de rayas amarillas y negras, y conos sueltos.
import { Pieza, registrar } from '../motor/src/motor.js';

function cono(p, x, z, alto = 0.7, color = '#ff7a1a') {
  p.caja({ tam: [alto * 0.55, 0.04, alto * 0.55], en: [x, 0, z], color: '#2a2250' });
  p.cilindro({ radio: alto * 0.22, radio2: alto * 0.04, alto, lados: 10, en: [x, 0.04, z], color });
  p.cilindro({ radio: alto * 0.15, radio2: alto * 0.12, alto: alto * 0.18, lados: 10, en: [x, 0.04 + alto * 0.38, z], color: '#fff6dc', funde: true });
}

registrar('estacionamiento_cono', { mundo: 'actual', desc: 'Cono de tráfico naranja con franja blanca (0,7 m).', op: { alto: 0.7, color: '#ff7a1a' } }, (o) => {
  const p = new Pieza('estacionamiento_cono');
  cono(p, 0, 0, o.alto, o.color);
  return p.fin();
});

registrar('estacionamiento_cercado', {
  mundo: 'actual',
  desc: 'Rectángulo de `ancho` × `fondo` m (centrado en `en`) cercado con conos en las esquinas y cada ~1,3 m, y cinta de rayas a 0,55 m. Todo en una pieza para poder ocultarla.',
  op: { ancho: 3, fondo: 2.5, cinta: true, color: '#ff7a1a' },
}, (o) => {
  const p = new Pieza('estacionamiento_cercado');
  const hx = o.ancho / 2, hz = o.fondo / 2;
  const lados = [[-hx, -hz, hx, -hz], [hx, -hz, hx, hz], [hx, hz, -hx, hz], [-hx, hz, -hx, -hz]];
  for (const [x0, z0, x1, z1] of lados) {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.3));
    for (let i = 0; i < n; i++) cono(p, x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * i) / n, 0.78, o.color);
    if (o.cinta) {
      const m = Math.round(L / 0.3), ang = (Math.atan2(-(z1 - z0), x1 - x0) * 180) / Math.PI;
      for (let j = 0; j < m; j++) {
        const t = (j + 0.5) / m;
        p.caja({ tam: [L / m + 0.005, 0.1, 0.03], en: [x0 + (x1 - x0) * t, 0.5, z0 + (z1 - z0) * t], gira: ang, color: j % 2 ? '#1b1740' : '#ffd23a', tinta: false, sombra: false });
      }
    }
  }
  return p.fin();
});
