// Mostrador de tienda de bebidas: madera cálida con tablero crema, expositor de rasca-y-gana y frasco de propinas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('licoreria_mostrador', {
  mundo: 'actual',
  desc: 'Mostrador de licorería (3,9 × 0,9 m, 1,05 de alto; centrado, el público en +Z, el frente en z = +0,45). Tablero crema a y = 1,05; a la izquierda un expositor de rasca-y-gana y un frasco de propinas.',
  op: { largo: 3.9, fondo: 0.9, alto: 1.05, madera: '#b8692e', tablero: '#f3e8cc', panel: '#8a3f1c' },
}, (o) => {
  const p = new Pieza('licoreria_mostrador');
  const L = o.largo, D = o.fondo, H = o.alto;
  p.caja({ tam: [L - 0.1, 0.1, D - 0.1], en: [0, 0, 0], color: '#3a2418' });
  p.caja({ tam: [L, H - 0.15, D - 0.05], en: [0, 0.1, -0.02], color: o.madera });
  p.caja({ tam: [L + 0.1, 0.05, D + 0.1], en: [0, H - 0.05, 0.02], color: o.tablero });
  // paneles hundidos del frente, con marco
  const n = 5, ancho = (L - 0.4) / n;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + 0.2 + ancho * (i + 0.5);
    p.caja({ tam: [ancho - 0.1, 0.62, 0.03], en: [x, 0.2, D / 2 - 0.02], color: o.panel });
    p.caja({ tam: [ancho - 0.2, 0.5, 0.02], en: [x, 0.26, D / 2], color: '#d98a4a', funde: true });
  }
  p.caja({ tam: [L - 0.2, 0.04, 0.05], en: [0, 0.08, D / 2 - 0.02], color: '#f2c230' });
  // expositor de rasca-y-gana (esquina izquierda del tablero)
  const xr = -L / 2 + 0.38;
  p.caja({ tam: [0.5, 0.04, 0.22], en: [xr, H, 0.12], color: '#2a3f9c' });
  p.caja({ tam: [0.5, 0.22, 0.03], en: [xr, H + 0.04, 0.0], gira: [-14, 0, 0], color: '#d62f2f' });
  ['#f2c230', '#2a5fd0', '#ffffff', '#e8731c', '#e0457b', '#f2c230'].forEach((c, i) => {
    p.caja({ tam: [0.07, 0.17, 0.012], en: [xr - 0.21 + i * 0.084, H + 0.075, 0.14], gira: [-12, (i - 2.5) * 3, 0], color: c });
  });
  // frasco de propinas
  const xf = -L / 2 + 1.0;
  p.cilindro({ radio: 0.09, alto: 0.22, lados: 14, en: [xf, H, 0.15], color: '#cfe6f2' });
  p.cilindro({ radio: 0.091, alto: 0.05, lados: 14, en: [xf, H + 0.22, 0.15], color: '#d62f2f' });
  p.cilindro({ radio: 0.07, alto: 0.07, lados: 10, en: [xf, H + 0.005, 0.15], color: '#f6c32c', funde: true });
  // bolsas de papel
  p.caja({ tam: [0.2, 0.34, 0.16], en: [L / 2 - 0.2, H, -0.05], color: '#c9a56e' });
  p.caja({ tam: [0.2, 0.3, 0.16], en: [L / 2 - 0.34, H, 0.1], gira: 18, color: '#d6b37c' });
  return p.fin();
});
