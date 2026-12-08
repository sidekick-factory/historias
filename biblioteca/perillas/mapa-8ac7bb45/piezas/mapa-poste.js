// Plató mapa: poste de teléfono de madera (5,2 m) con travesaño a lo largo de Z y tres aisladores de vidrio.
// El cable principal va sobre el aislador de delante: [x, 5.0, +0.55] respecto al pie del poste.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mapa_poste', { mundo: 'comun', desc: 'Poste de teléfono de madera (5,2 m) con travesaño a lo largo de Z (1,6 m) y tres aisladores de vidrio verde; el cable se apoya en y = 5,0, z = ±0,55 y 0.',
  op: { alto: 5.2, color: '#8a5a33', aislador: '#63e0b0', travesano: 1.6 } }, (o) => {
  const p = new Pieza('mapa_poste');
  const H = o.alto, yT = H - 0.5, L = o.travesano;
  p.cilindro({ radio: 0.13, radio2: 0.1, alto: H, lados: 8, color: o.color });
  p.cilindro({ radio: 0.1, radio2: 0.02, alto: 0.14, lados: 8, en: [0, H, 0], color: '#5b3a22', funde: true });
  // travesaño y sus dos tornapuntas
  p.caja({ tam: [0.14, 0.14, L], en: [0, yT, 0], color: '#a46a3a' });
  for (const s of [-1, 1]) p.caja({ tam: [0.05, 0.62, 0.05], en: [0, yT - 0.5, s * 0.22], gira: [s * -38, 0, 0], color: '#5b3a22' });
  // aisladores: base de madera y campana de vidrio
  for (const z of [-0.55, 0, 0.55]) {
    p.cilindro({ radio: 0.025, alto: 0.06, lados: 6, en: [0, yT + 0.14, z], color: '#5b3a22', funde: true });
    p.cilindro({ radio: 0.07, radio2: 0.045, alto: 0.16, lados: 10, en: [0, yT + 0.18, z], color: o.aislador, emite: o.aislador, fuerza: 0.25 });
  }
  // grapas y una placa con número para que no sea un palo liso
  p.caja({ tam: [0.16, 0.2, 0.02], en: [0, 2.2, 0.12], color: '#e9e2cf' });
  return p.fin();
});
