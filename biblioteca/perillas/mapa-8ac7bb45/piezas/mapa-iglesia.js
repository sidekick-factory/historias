// Plató mapa: campanario de pueblo alemán: torre encalada con reloj, campanas y chapitel verde de cobre con cruz (≈19 m).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('mapa_iglesia', { mundo: 'comun', desc: 'Campanario encalado (3 × 3 m, ≈19 m con el chapitel) con reloj, troneras de campanas, chapitel de cobre verde y cruz dorada. El reloj mira a +Z.',
  op: { lado: 3, alto: 11, color: '#fbf1de', chapitel: '#3f9a80', piedra: '#c9b79c' } }, (o) => {
  const p = new Pieza('mapa_iglesia', { tinta: 'edificio' });
  const L = o.lado, H = o.alto, f = L / 2 + 0.01;
  p.caja({ tam: [L + 0.3, 1.0, L + 0.3], textura: tex.sillares({ color: o.piedra }) });
  p.caja({ tam: [L, H - 1, L], en: [0, 1, 0], textura: tex.enlucido({ color: o.color }) });
  p.caja({ tam: [L + 0.25, 0.25, L + 0.25], en: [0, H - 0.1, 0], color: o.piedra });
  // puerta y ventanas de arco
  p.extrusion({ forma: [[-0.6, 0], [0.6, 0], [0.6, 1.6], [0, 2.2], [-0.6, 1.6]], fondo: 0.06, en: [0, 1, f], color: '#6e4a2c' });
  p.extrusion({ forma: [[-0.3, 0], [0.3, 0], [0.3, 0.9], [0, 1.25], [-0.3, 0.9]], fondo: 0.04, en: [0, 4.6, f], color: '#2b3a6e' });
  // troneras de las campanas en las cuatro caras
  for (const [dx, dz, g] of [[0, 1, 0], [0, -1, 180], [1, 0, 90], [-1, 0, -90]]) {
    p.extrusion({ forma: [[-0.45, 0], [0.45, 0], [0.45, 1.0], [0, 1.45], [-0.45, 1.0]], fondo: 0.05, en: [dx * f, H - 2.2, dz * f], gira: g, color: '#241c30' });
  }
  // reloj
  p.cilindro({ radio: 0.78, alto: 0.08, lados: 20, en: [0, H - 3.6, f], gira: [90, 0, 0], color: '#2f3340' });
  p.cilindro({ radio: 0.68, alto: 0.1, lados: 20, en: [0, H - 3.6, f], gira: [90, 0, 0], color: '#fff9ea', funde: true });
  p.caja({ tam: [0.07, 0.5, 0.03], en: [0, H - 3.6, f + 0.11], color: '#1d1a24', funde: true });
  p.caja({ tam: [0.38, 0.07, 0.03], en: [0.17, H - 3.62, f + 0.11], color: '#1d1a24', funde: true });
  // chapitel y cruz
  p.cilindro({ radio: L * 0.78, radio2: 0.03, alto: L * 2.4, lados: 4, gira: 45, plana: true, en: [0, H + 0.15, 0], color: o.chapitel });
  const yc = H + 0.15 + L * 2.4;
  p.cilindro({ radio: 0.18, alto: 0.25, lados: 10, en: [0, yc - 0.1, 0], color: '#f2c230' });
  p.caja({ tam: [0.1, 1.1, 0.1], en: [0, yc + 0.1, 0], color: '#f2c230', emite: '#f2c230', fuerza: 0.4 });
  p.caja({ tam: [0.6, 0.1, 0.1], en: [0, yc + 0.7, 0], color: '#f2c230', emite: '#f2c230', fuerza: 0.4, funde: true });
  return p.fin();
});
