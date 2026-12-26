// Pieza compartida: la Estatua de la Libertad estilizada (alto total ≈ `alto` m con pedestal). Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('estatua_libertad', {
  mundo: 'comun',
  desc: 'Estatua de la Libertad de dibujos: pedestal de piedra con fuerte en estrella, túnica verde, corona de rayos y antorcha que emite (alto total 46 m por defecto).',
  op: { alto: 46, verde: '#5fbfa0', piedra: '#cdbfa6', llama: '#ffb43a' },
}, (o) => {
  const p = new Pieza('estatua_libertad', { tinta: 'edificio' });
  const k = o.alto / 46, s = (v) => v * k;
  const sill = tex.sillares({ color: o.piedra, columnas: 3 });
  p.caja({ tam: [s(30), s(5), s(30)], en: [0, 0, 0], textura: sill });
  p.caja({ tam: [s(22), s(9), s(22)], en: [0, s(5), 0], textura: sill });
  p.caja({ tam: [s(16), s(8), s(16)], en: [0, s(14), 0], textura: sill });
  p.caja({ tam: [s(18), s(1.2), s(18)], en: [0, s(22), 0], color: '#b9a98a' });
  // túnica
  p.cilindro({ radio: s(5.2), radio2: s(3.1), alto: s(14), lados: 14, en: [0, s(23.2), 0], color: o.verde });
  p.cilindro({ radio: s(3.1), radio2: s(2.4), alto: s(3), lados: 12, en: [0, s(37.2), 0], color: o.verde });
  p.esfera({ radio: s(2.0), en: [0, s(41.6), 0], color: o.verde });
  // corona de rayos
  for (let i = 0; i < 7; i++) {
    const a = (-0.5 + i / 6) * Math.PI * 1.15;
    p.cilindro({ radio: s(0.34), radio2: 0.01, alto: s(3.6), lados: 5, en: [Math.sin(a) * s(1.6), s(42.6), Math.cos(a) * s(1.6) * 0.2], gira: [0, 0, -a * 57.3 * 0.9], color: o.verde });
  }
  // brazo con antorcha (a la derecha de la pantalla)
  p.cilindro({ radio: s(0.8), alto: s(10), lados: 8, en: [s(3.6), s(36), 0], gira: [0, 0, -12], color: o.verde });
  p.cilindro({ radio: s(0.9), radio2: s(0.5), alto: s(2), lados: 8, en: [s(5.7), s(45), 0], color: o.verde });
  p.esfera({ radio: s(1.1), en: [s(5.75), s(47.6), 0], color: o.llama, emite: o.llama, fuerza: 1.6 });
  // tablilla en el brazo izquierdo
  p.caja({ tam: [s(3.6), s(5), s(1)], en: [-s(4.6), s(30), s(0.2)], gira: [0, 0, 8], color: '#4aa88a' });
  p.luz({ en: [s(5.7), s(47.6), s(1)], color: '#ffd9a0', fuerza: 1.5, alcance: s(30) });
  return p.fin();
});
