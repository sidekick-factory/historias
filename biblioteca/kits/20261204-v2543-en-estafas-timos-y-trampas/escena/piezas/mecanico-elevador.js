// Elevador de tijera de taller: dos pistas amarillas sobre tijeras, con su marco pintado en el suelo.
// Largo a lo largo de X (como el coche); el coche va encima con `en: [x, alto, z]` y el mismo `gira`.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('mecanico_elevador', {
  mundo: 'comun',
  desc: 'Elevador de tijera (4,6 m a lo largo de X): pistas amarillas a `alto` m sobre tijeras y cilindro hidráulico; `marco` pinta la franja amarilla y negra en el suelo. El coche encima a y = alto.',
  op: { largo: 4.6, ancho: 1.9, alto: 0.45, color: '#ffc21a', metal: '#3a3f52', marco: true },
}, (o) => {
  const p = new Pieza('mecanico_elevador');
  const L = o.largo, A = o.alto, zs = [-o.ancho / 2 + 0.3, o.ancho / 2 - 0.3];
  const oscuro = util.tono(o.color, 0.55);
  for (const z of zs) {
    // base y pista
    p.caja({ tam: [L - 0.3, 0.07, 0.42], en: [0, 0.01, z], color: o.metal });
    p.caja({ tam: [L, 0.1, 0.5], en: [0, A - 0.1, z], color: o.color });
    p.caja({ tam: [L + 0.02, 0.03, 0.52], en: [0, A - 0.06, z], color: oscuro, funde: true });
    // rampas de los extremos
    for (const s of [-1, 1]) p.extrusion({ forma: [[0, 0.01], [0, A - 0.02], [s * 0.7, 0.01]], fondo: 0.46, en: [s * L / 2, 0, z], color: '#2b2e3a' });
    // tijeras: dos aspas a lo largo
    for (const cx of [-L * 0.24, L * 0.24]) {
      const w = L * 0.4, h = A - 0.18, ang = Math.atan2(h, w) * 180 / Math.PI, lg = Math.hypot(w, h);
      for (const s of [-1, 1]) p.caja({ tam: [lg, 0.07, 0.06], centro: true, en: [cx, 0.08 + h / 2, z + s * 0.12], gira: [0, 0, s * ang], color: '#d63a2f' });
      p.cilindro({ radio: 0.045, alto: 0.34, centro: true, gira: [90, 0, 0], en: [cx, 0.08 + h / 2, z], color: '#22242e', lados: 10 });
    }
  }
  // cilindro hidráulico en el centro
  p.cilindro({ radio: 0.09, alto: A - 0.12, en: [0, 0.06, 0], color: '#c9ced8', lados: 12 });
  p.caja({ tam: [0.5, 0.18, 0.5], en: [0, 0.02, 0], color: o.metal });
  if (o.marco) {
    // franja de peligro amarilla y negra pegada al suelo alrededor
    const ML = L + 0.8, MA = o.ancho + 0.8, b = 0.14, n = 22;
    for (const s of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const x = -ML / 2 + (i + 0.5) * (ML / n);
        p.caja({ tam: [ML / n, 0.012, b], en: [x, 0.006, s * MA / 2], color: i % 2 ? '#1d1f28' : o.color, sombra: false, tinta: false });
      }
      for (let i = 0; i < 6; i++) {
        const z = -MA / 2 + (i + 0.5) * (MA / 6);
        p.caja({ tam: [b, 0.012, MA / 6], en: [s * ML / 2, 0.006, z], color: i % 2 ? '#1d1f28' : o.color, sombra: false, tinta: false });
      }
    }
  }
  return p.fin();
});
