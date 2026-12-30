// Revestimiento de pared del despacho del Home Office (Londres, 1922): zócalo de roble y paños altos verde botella con
// cornisa y filete de latón. Como «oficina_boiserie» pero con la paleta como opciones (trasera en z=0, base en y=0).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('despacho_friso', {
  mundo: 'comun',
  desc: 'Friso de pared: zócalo de roble y paños altos verde azulado con cornisa y filete de latón (trasera en z=0, base en y=0). `huecos: [[x0, x1], ...]` deja libres tramos de los paños altos (ventanas).',
  op: { ancho: 6, alto: 3.2, color: '#6b4428', interior: '#84572f', marco: '#2e1e14', pano: '#27554f', pano2: '#3b7a72', filete: '#c9a24a', alto_zocalo: 1.0, huecos: [], panel: 1.3 },
}, (o) => {
  const p = new Pieza('despacho_friso', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, hz = o.alto_zocalo;
  const n = Math.max(2, Math.round(W / 0.95)), pw = W / n;
  for (let i = 0; i < n; i++) {
    const cx = -W / 2 + pw * (i + 0.5);
    p.caja({ tam: [pw - 0.06, hz - 0.2, 0.05], en: [cx, 0.12, 0.025], color: o.color });
    p.caja({ tam: [pw - 0.2, hz - 0.36, 0.03], en: [cx, 0.2, 0.065], color: o.interior, funde: true });
  }
  p.caja({ tam: [W, 0.1, 0.09], en: [0, hz - 0.08, 0.045], color: o.marco });
  p.caja({ tam: [W, 0.12, 0.07], en: [0, 0, 0.035], color: o.marco, funde: true });
  const cortes = [...o.huecos].sort((a, b) => a[0] - b[0]);
  const tramos = []; let x = -W / 2;
  for (const [a, b] of cortes) { if (a - x > 0.3) tramos.push([x, a]); x = Math.max(x, b); }
  if (W / 2 - x > 0.3) tramos.push([x, W / 2]);
  const h2 = H - hz - 0.5;
  for (const [a, b] of tramos) {
    const s = b - a, k = Math.max(1, Math.round(s / o.panel)), w2 = s / k;
    for (let i = 0; i < k; i++) {
      const cx = a + w2 * (i + 0.5);
      p.caja({ tam: [w2 - 0.12, h2, 0.03], en: [cx, hz + 0.1, 0.015], color: o.pano });
      p.caja({ tam: [w2 - 0.34, h2 - 0.24, 0.03], en: [cx, hz + 0.22, 0.045], color: o['pano2'], funde: true });
    }
  }
  p.caja({ tam: [W, 0.16, 0.14], en: [0, H - 0.2, 0.07], color: o.marco });
  p.caja({ tam: [W, 0.05, 0.19], en: [0, H - 0.07, 0.095], color: o.filete, funde: true });
  return p.fin();
});

// Vigas del techo del despacho: roble oscuro con un filete de latón fino (como «oficina_techo» pero con la paleta como opciones).
registrar('despacho_vigas', {
  mundo: 'comun',
  desc: 'Vigas de roble oscuro cruzadas que cuelgan del techo (centradas en `en`, que es la altura del techo).',
  op: { ancho: 7, fondo: 6, color: '#3a2a1e', filete: '#8a6a30', vigas: 4 },
}, (o) => {
  const p = new Pieza('despacho_vigas', { tinta: 'edificio' });
  for (let i = 0; i < o.vigas; i++) {
    const z = -o.fondo / 2 + (o.fondo / (o.vigas + 1)) * (i + 1);
    p.caja({ tam: [o.ancho, 0.22, 0.26], en: [0, -0.22, z], color: o.color });
    p.caja({ tam: [o.ancho, 0.015, 0.28], en: [0, -0.235, z], color: o.filete, funde: true });
  }
  p.caja({ tam: [0.24, 0.16, o.fondo], en: [-o.ancho / 2 + 1.2, -0.16, 0], color: o.color });
  p.caja({ tam: [0.24, 0.16, o.fondo], en: [o.ancho / 2 - 1.2, -0.16, 0], color: o.color });
  return p.fin();
});
