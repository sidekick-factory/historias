// Armazón de focos sobre el ring: marco de tubos a `alto` m con cuatro focos que miran hacia abajo (haz de luz
// translúcido y luz puntual cálida cada uno) y cables que suben fuera de cuadro. Origen en el centro del ring (suelo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('ring_truss', {
  mundo: 'comun',
  desc: 'Armazón de focos de ring: marco a `alto` m, 4 focos con haz de luz y luces puntuales cálidas.',
  op: { alto: 7.6, lado: 9, fuerza: 5.5, color: '#ffd9a0', haces: true },
}, (o) => {
  const p = new Pieza('ring_truss');
  const H = o.alto, m = o.lado / 2, T = '#262a45';
  const tubo = (a, b) => p.tubo({ puntos: [a, b], radio: 0.09, lados: 6, curva: false, color: T });
  tubo([-m, H, -m], [m, H, -m]); tubo([-m, H, m], [m, H, m]); tubo([-m, H, -m], [-m, H, m]); tubo([m, H, -m], [m, H, m]);
  tubo([-m, H, -2], [m, H, -2]);
  tubo([-m, H - 0.5, -m], [m, H - 0.5, -m]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.tubo({ puntos: [[sx * m, H, sz * m], [sx * m, H + 9, sz * m]], radio: 0.03, lados: 5, curva: false, color: '#15172a' });
  const fx = [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]];
  for (const [x, z] of fx) {
    tubo([x, H, z], [x, H - 0.35, z]);
    p.cilindro({ radio: 0.34, alto: 0.55, en: [x, H - 0.95, z], lados: 14, color: '#1f2236' });
    p.cilindro({ radio: 0.3, alto: 0.06, en: [x, H - 1.0, z], lados: 14, color: '#fff3d0', emite: o.color, fuerza: 2.6 });
    p.cilindro({ radio: 0.4, alto: 0.12, en: [x, H - 0.55, z], lados: 14, color: '#3a3f66' });
    if (o.haces) p.cilindro({ radio: 1.7, radio2: 0.3, alto: H - 1.8, en: [x, 0.85, z], lados: 20, color: o.color, cristal: 0.075 });
    p.luz({ en: [x * 0.7, H - 1.3, z * 0.7], color: o.color, fuerza: o.fuerza, alcance: 13, caida: 1.5 });
  }
  return p.fin();
});
