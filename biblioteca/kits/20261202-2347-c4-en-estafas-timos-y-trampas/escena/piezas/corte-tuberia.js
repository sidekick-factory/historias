// Platós «corte» y «techo»: tubería gris sobre soportes, a lo largo de X.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('corte_tuberia', {
  mundo: 'comun',
  desc: 'Dos tubos grises paralelos sobre soportes en H (largo `largo` a lo largo de X, a `alto` m), con una brida cada 3 m y un codo que baja al suelo en cada punta.',
  op: { largo: 10, alto: 1.2, radio: 0.16, color: '#9aa3b2', soporte: '#5b6478', codos: true },
}, (o) => {
  const p = new Pieza('corte_tuberia');
  const L = o.largo, h = o.alto, rr = o.radio;
  for (const [dz, k] of [[-0.22, 1], [0.22, 0.75]]) {
    const y = h + rr, r2 = rr * k;
    p.tubo({ puntos: [[-L / 2, y, dz], [L / 2, y, dz]], radio: r2, lados: 12, curva: false, color: o.color, tapas: false });
    for (let x = -L / 2 + 1.5; x < L / 2; x += 3) p.cilindro({ radio: r2 * 1.35, alto: 0.1, lados: 12, en: [x, y, dz], gira: [0, 0, 90], centro: true, color: '#7d8698', funde: true });
    if (o.codos) for (const sx of [-1, 1]) p.tubo({ puntos: [[sx * L / 2, y, dz], [sx * (L / 2 + 0.35), y - 0.05, dz], [sx * (L / 2 + 0.45), 0, dz]], radio: r2, lados: 12, color: o.color });
  }
  for (let x = -L / 2 + 0.6; x <= L / 2 - 0.5; x += 2.4) {
    for (const dz of [-0.45, 0.45]) p.caja({ tam: [0.1, h, 0.1], en: [x, 0, dz], color: o.soporte });
    p.caja({ tam: [0.12, 0.1, 1.0], en: [x, h - 0.1, 0], color: o.soporte, funde: true });
  }
  return p.fin();
});
