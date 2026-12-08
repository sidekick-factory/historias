// Pizza en su caja de cartón. `abierta: true`: caja con tapa levantada y pizza con `trozos` (de 8) que quedan;
// `abierta: false`: caja cerrada. Caja de 38 cm; `en` = el suelo o la mesa.
import { Pieza, util, registrar } from '../motor/src/motor.js';

registrar('guarida_pizza', { mundo: 'comun', desc: 'Caja de pizza (38 cm), abierta con trozos o cerrada.', op: { abierta: true, trozos: 5, color: '#e4a95a', semilla: 1 } }, (o) => {
  const p = new Pieza('guarida_pizza');
  const L = 0.38, r = util.azar(o.semilla);
  p.caja({ tam: [L, 0.04, L], en: [0, 0, 0], color: o.color });
  if (!o.abierta) {
    p.caja({ tam: [L + 0.004, 0.012, L + 0.004], en: [0, 0.04, 0], color: '#f4e6c8' });
    p.caja({ tam: [0.2, 0.004, 0.12], en: [0, 0.0525, 0.02], color: '#d6334e', tinta: false });
    return p.fin();
  }
  const tapa = p.parte('tapa', { en: [0, 0.04, -L / 2], gira: [-100, 0, 0] });
  tapa.caja({ tam: [L, 0.012, L], en: [0, 0, L / 2], color: '#f4e6c8' });
  const n = Math.max(1, Math.min(8, o.trozos)), arco = (n / 8) * 360, fi = 200 - arco / 2;   // el hueco de los trozos que faltan mira al frente
  p.cilindro({ radio: 0.17, alto: 0.016, lados: 32, en: [0, 0.04, 0], arco, gira: [0, fi, 0], color: '#f2b53a' });
  p.cilindro({ radio: 0.15, alto: 0.004, lados: 32, en: [0, 0.056, 0], arco: arco - 6, gira: [0, fi + 3, 0], color: '#e8452c', tinta: false });
  for (let i = 0; i < n * 2; i++) {
    const ps = ((fi + 3 + (arco - 10) * ((i + 0.5) / (n * 2))) * Math.PI) / 180, d = r.entre(0.045, 0.125);
    p.cilindro({ radio: 0.022, alto: 0.006, lados: 8, en: [Math.sin(ps) * d, 0.059, Math.cos(ps) * d], color: '#b3202c', tinta: false });
  }
  return p.fin();
});
