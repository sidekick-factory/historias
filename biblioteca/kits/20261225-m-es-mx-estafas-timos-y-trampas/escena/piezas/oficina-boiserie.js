// Revestimiento de madera de pared (boiserie) para el despacho de Newton: zócalo de paneles, paneles altos y cornisa.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_boiserie', {
  mundo: 'comun',
  desc: 'Revestimiento de paneles de madera para una pared (trasera en z=0, base en y=0): zócalo, paneles altos y cornisa. `huecos: [[x0, x1], ...]` deja libres tramos de los paneles altos (ventanas).',
  op: { ancho: 6, alto: 3.2, color: '#8a4a22', marco: '#5c2e14', alto_zocalo: 1.0, huecos: [], panel: 1.3 },
}, (o) => {
  const p = new Pieza('oficina_boiserie', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, hz = o.alto_zocalo;
  const n = Math.max(2, Math.round(W / 0.95)), pw = W / n;
  for (let i = 0; i < n; i++) {
    const cx = -W / 2 + pw * (i + 0.5);
    p.caja({ tam: [pw - 0.06, hz - 0.2, 0.05], en: [cx, 0.12, 0.025], color: o.color });
    p.caja({ tam: [pw - 0.2, hz - 0.36, 0.03], en: [cx, 0.2, 0.065], color: '#a8602c', funde: true });
  }
  p.caja({ tam: [W, 0.1, 0.09], en: [0, hz - 0.08, 0.045], color: o.marco });
  p.caja({ tam: [W, 0.12, 0.07], en: [0, 0, 0.035], color: o.marco, funde: true });
  // paneles altos en los tramos libres
  const cortes = [...o.huecos].sort((a, b) => a[0] - b[0]);
  const tramos = []; let x = -W / 2;
  for (const [a, b] of cortes) { if (a - x > 0.3) tramos.push([x, a]); x = Math.max(x, b); }
  if (W / 2 - x > 0.3) tramos.push([x, W / 2]);
  const h2 = H - hz - 0.5;
  for (const [a, b] of tramos) {
    const s = b - a, k = Math.max(1, Math.round(s / o.panel)), w2 = s / k;
    for (let i = 0; i < k; i++) {
      const cx = a + w2 * (i + 0.5);
      p.caja({ tam: [w2 - 0.12, h2, 0.03], en: [cx, hz + 0.1, 0.015], color: '#6e3519' });
      p.caja({ tam: [w2 - 0.34, h2 - 0.24, 0.03], en: [cx, hz + 0.22, 0.045], color: '#b4662e', funde: true });
    }
  }
  // cornisa con filete de latón
  p.caja({ tam: [W, 0.16, 0.14], en: [0, H - 0.2, 0.07], color: o.marco });
  p.caja({ tam: [W, 0.05, 0.19], en: [0, H - 0.07, 0.095], color: '#d9972a', funde: true });
  return p.fin();
});
