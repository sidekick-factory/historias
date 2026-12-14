// campamento_tienda — tienda de campaña con la nieve acumulada en el techo y un ventisquero al pie (campamento, 1775).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('campamento_tienda', { mundo: 'medieval', desc: 'Tienda de campaña (la del kit) cubierta de nieve arriba y con ventisquero alrededor.', op: { radio: 1.7, alto: 3.2, color: '#f3e8cf', color2: '#c0392b', nieve: '#f6f9ff' } }, (o) => {
  const p = new Pieza('campamento_tienda');
  const R = o.radio, H = o.alto, hp = 1.5;
  p.pon(hacer('tienda', { radio: R, alto: H, color: o.color, color2: o.color2 }), {});
  // cono de nieve sobre el tejado (algo por fuera de la tela)
  const y0 = hp + (H - hp) * 0.34, Rc = R * 1.14 * (1 - 0.34) * 1.06;
  p.cilindro({ radio: Rc, radio2: 0.09, alto: H - y0 - 0.05, lados: 14, en: [0, y0, 0], color: o.nieve, sombra: false });
  p.cilindro({ radio: Rc * 1.06, radio2: Rc * 0.9, alto: 0.12, lados: 14, en: [0, y0 - 0.05, 0], color: o.nieve, sombra: false, funde: true });
  // ventisqueros al pie, salvo en la entrada
  for (let i = 0; i < 6; i++) {
    const a = 0.6 + i * 0.84, s = i % 2 ? 0.55 : 0.75;
    p.esfera({ radio: R * s * 0.5, en: [Math.cos(a) * R * 1.05, 0, -Math.sin(a) * R * 1.0 - 0.1], escala: [1.3, 0.5, 1], lados: 10, color: o.nieve, sombra: false, funde: true });
  }
  return p.fin();
});
