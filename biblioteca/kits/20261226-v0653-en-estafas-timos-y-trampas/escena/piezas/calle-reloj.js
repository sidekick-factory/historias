// Reloj de calle de banco, años veinte: columna de hierro verde con farol de dos esferas de reloj (una a cada lado, mirando
// a +X y −X... y una de frente) y remate dorado. Alto ~4,2 m. partes.horaria / partes.minutero no hace falta moverlas.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';

registrar('calle_reloj', {
  mundo: 'dinero',
  desc: 'Reloj de calle de hierro verde (4,2 m) con esfera redonda de frente y de espaldas y remate dorado.',
  op: { color: '#1f5a46', laton: '#e0a83a', hora: 10.1 },
}, (o) => {
  const p = new Pieza('calle_reloj');
  p.cilindro({ radio: 0.32, radio2: 0.24, alto: 0.5, lados: 10, color: o.color });
  p.cilindro({ radio: 0.14, radio2: 0.1, alto: 2.4, lados: 10, en: [0, 0.5, 0], color: o.color, funde: true });
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.3, lados: 10, en: [0, 0.85, 0], color: util.tono(o.color, 1.2), funde: true });
  p.caja({ tam: [1.0, 1.0, 0.34], en: [0, 2.9, 0], color: o.color });
  p.caja({ tam: [1.12, 0.1, 0.46], en: [0, 3.9, 0], color: o.laton });
  p.caja({ tam: [1.12, 0.1, 0.46], en: [0, 2.85, 0], color: o.laton });
  p.cilindro({ radio: 0.06, radio2: 0, alto: 0.4, lados: 8, en: [0, 4.0, 0], color: o.laton });
  p.esfera({ radio: 0.12, en: [0, 4.45, 0], color: o.laton });
  for (const s of [1, -1]) {
    const r = hacer('reloj_pared', { radio: 0.42, hora: o.hora, anda: false, marco: o.laton });
    p.pon(r, { en: [0, 3.4, s * 0.18], gira: [0, s > 0 ? 0 : 180, 0] });
  }
  return p.fin();
});
