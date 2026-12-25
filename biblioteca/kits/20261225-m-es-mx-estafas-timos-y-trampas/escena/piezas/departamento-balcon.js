// Pieza: balcón de hierro. Origen en el centro de la pared (x = 0 es la cara exterior del muro, z = 0 el eje del balcón);
// sale hacia +X 1,5 m y mide 1,9 m a lo largo de Z. Suelo de tablas, barandilla de hierro con barrotes y macetas con flores.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('departamento_balcon', {
  mundo: 'comun',
  desc: 'Balcón de hierro y tablas (1,5 m de saliente, 1,9 m de largo) con barandilla de barrotes y dos macetas de geranios; sale hacia +X.',
  op: { saliente: 1.5, largo: 1.9, hierro: '#25252f', flor: '#e8283c', alto: 1.05 },
}, (o) => {
  const p = new Pieza('departamento_balcon');
  const L = o.largo, S = o.saliente, H = o.alto;
  p.caja({ tam: [S, 0.12, L], en: [S / 2, -0.1, 0], textura: tex.tablones({ color: '#9a6a3c', tablas: 5, vertical: false, metros: 1.2 }), tinta: 'edificio' });
  const barandilla = (a, b, n) => {   // de a a b (x,z), n barrotes
    p.caja({ tam: [Math.abs(b[0] - a[0]) + 0.06, 0.06, Math.abs(b[1] - a[1]) + 0.06], en: [(a[0] + b[0]) / 2 - (Math.abs(b[0] - a[0]) + 0.06) / 2, H, (a[1] + b[1]) / 2 - (Math.abs(b[1] - a[1]) + 0.06) / 2], color: o.hierro });
    p.caja({ tam: [Math.abs(b[0] - a[0]) + 0.04, 0.04, Math.abs(b[1] - a[1]) + 0.04], en: [(a[0] + b[0]) / 2 - (Math.abs(b[0] - a[0]) + 0.04) / 2, 0.06, (a[1] + b[1]) / 2 - (Math.abs(b[1] - a[1]) + 0.04) / 2], color: o.hierro, funde: true });
    for (let i = 0; i <= n; i++) {
      const k = i / n, x = a[0] + (b[0] - a[0]) * k, z = a[1] + (b[1] - a[1]) * k;
      p.cilindro({ radio: 0.018, alto: H, lados: 6, en: [x, 0.02, z], color: o.hierro, funde: true });
    }
  };
  barandilla([S, -L / 2], [S, L / 2], 13);        // frente
  barandilla([0.1, -L / 2], [S, -L / 2], 9);      // lado del fondo
  barandilla([0.1, L / 2], [S, L / 2], 9);        // lado de la cámara
  for (const [x, z] of [[S, -L / 2], [S, L / 2], [S, 0]]) { p.cilindro({ radio: 0.035, alto: H + 0.1, lados: 6, en: [x, 0, z], color: o.hierro }); p.esfera({ radio: 0.05, en: [x, H + 0.12, z], color: '#d09a2a' }); }
  // macetas con flores sobre el pasamanos delantero
  for (const z of [-0.55, 0.55]) {
    p.cilindro({ radio: 0.14, radio2: 0.11, alto: 0.2, lados: 8, en: [S - 0.02, H + 0.03, z], color: '#c8532f' });
    p.esfera({ radio: 0.2, en: [S - 0.02, H + 0.3, z], color: '#3e9a38', achata: 0.8 });
    for (let i = 0; i < 6; i++) p.esfera({ radio: 0.055, en: [S - 0.02 + Math.cos(i * 1.05) * 0.14, H + 0.36 + (i % 2) * 0.06, z + Math.sin(i * 1.05) * 0.14], color: o.flor });
  }
  return p.fin();
});
