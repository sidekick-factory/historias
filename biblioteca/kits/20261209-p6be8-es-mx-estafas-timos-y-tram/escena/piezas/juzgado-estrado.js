// Plató «juzgado»: el estrado del juez. Tarima de roble (6 × 2,3 m, 0,8 de alto) con peldaño delante, mesa larga del juez
// con paneles y moldura dorada, sillón de respaldo alto rojo y dos mesas laterales más bajas. `en` = centro de la base de
// la tarima. El juez va de pie en local [0, alto, 0.15] (detrás de la mesa). Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const ORO = '#e0b23a';

registrar('juzgado-estrado', {
  mundo: 'comun',
  desc: 'Estrado de juez: tarima de roble con peldaño, mesa larga con paneles y oro, sillón rojo de respaldo alto.',
  op: { ancho: 6, fondo: 2.3, alto: 0.8, mesa: 3.6, altoMesa: 0.72, color: '#8a5228', claro: '#b07a44', sillon: '#8a1f2b' },
}, (o) => {
  const p = new Pieza('juzgado-estrado', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, M = o.altoMesa;
  // tarima y peldaño
  p.caja({ tam: [W, H, D], en: [0, 0, 0], textura: tex.madera({ color: o.color }) });
  p.caja({ tam: [W + 0.04, 0.05, D + 0.04], en: [0, H - 0.05, 0], color: '#5e3518', funde: true });
  p.caja({ tam: [W - 0.4, 0.06, 0.03], en: [0, H - 0.22, D / 2 + 0.01], color: ORO });
  p.caja({ tam: [W * 0.7, H / 2, 0.45], en: [0, 0, D / 2 + 0.225], textura: tex.madera({ color: o.claro }) });
  // mesa del juez
  const zm = 0.5;
  p.caja({ tam: [o.mesa, M, 0.5], en: [0, H, zm], textura: tex.madera({ color: o.color }) });
  p.caja({ tam: [o.mesa + 0.2, 0.07, 0.62], en: [0, H + M, zm], color: '#4a2a14' });
  p.caja({ tam: [o.mesa + 0.24, 0.05, 0.66], en: [0, H + M + 0.07, zm], color: ORO, funde: true });
  for (const k of [-1, 0, 1]) {
    p.caja({ tam: [o.mesa / 3 - 0.3, M - 0.3, 0.04], en: [k * o.mesa / 3, H + 0.15, zm + 0.26], color: o.claro });
    p.caja({ tam: [o.mesa / 3 - 0.36, 0.035, 0.02], en: [k * o.mesa / 3, H + M - 0.22, zm + 0.29], color: ORO });
  }
  // medallón dorado en el centro de la mesa
  p.cilindro({ radio: 0.19, alto: 0.05, lados: 24, en: [0, H + M / 2 + 0.05, zm + 0.3], gira: [90, 0, 0], color: ORO });
  p.cilindro({ radio: 0.12, alto: 0.06, lados: 24, en: [0, H + M / 2 + 0.05, zm + 0.31], gira: [90, 0, 0], color: '#2456c8', funde: true });
  // sillón de respaldo alto
  p.caja({ tam: [0.95, 2.1, 0.14], en: [0, H, -0.6], color: o.sillon });
  p.caja({ tam: [1.1, 0.16, 0.2], en: [0, H + 2.1, -0.6], color: ORO });
  p.esfera({ radio: 0.12, en: [0, H + 2.36, -0.6], color: ORO });
  for (const sx of [-1, 1]) p.caja({ tam: [0.1, 1.0, 0.5], en: [sx * 0.52, H, -0.4], color: '#4a2a14' });
  // mesas laterales (asesores), más bajas
  for (const sx of [-1, 1]) {
    p.caja({ tam: [1.0, M * 0.8, 0.5], en: [sx * (o.mesa / 2 + 0.6), H, zm], textura: tex.madera({ color: o.claro }) });
    p.caja({ tam: [1.1, 0.06, 0.6], en: [sx * (o.mesa / 2 + 0.6), H + M * 0.8, zm], color: '#4a2a14' });
  }
  return p.fin();
});
