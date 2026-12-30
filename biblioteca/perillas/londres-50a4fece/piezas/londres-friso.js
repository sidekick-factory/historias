// Revestimiento de pared de un despacho victoriano: zócalo de nogal con paneles y filete dorado, moldura de silla y cornisa con dentículos dorados; arriba, recuadros dorados sobre el papel.
// Trasera en z=0, base en y=0; mira a +Z. `huecos: [[x0, x1], ...]` deja libres tramos de los recuadros altos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('londres_friso', {
  mundo: 'comun',
  desc: 'Zócalo de nogal con paneles, moldura y cornisa dorada, y recuadros dorados arriba, para una pared de despacho (trasera en z=0).',
  op: { ancho: 7, alto: 3.4, madera: '#4a2214', panel: '#6a3318', oro: '#e0a923', zocalo: 1.0, huecos: [], recuadros: true },
}, (o) => {
  const p = new Pieza('londres_friso', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, hz = o.zocalo;
  const n = Math.max(2, Math.round(W / 0.85)), pw = W / n;
  for (let i = 0; i < n; i++) {
    const cx = -W / 2 + pw * (i + 0.5);
    p.caja({ tam: [pw - 0.04, hz - 0.12, 0.06], en: [cx, 0.08, 0.03], color: o.madera });
    p.caja({ tam: [pw - 0.2, hz - 0.36, 0.03], en: [cx, 0.2, 0.075], color: o.panel, funde: true });
    p.caja({ tam: [pw - 0.14, 0.025, 0.035], en: [cx, hz - 0.2, 0.08], color: o.oro, funde: true, tinta: false });
    p.caja({ tam: [pw - 0.14, 0.025, 0.035], en: [cx, 0.11, 0.08], color: o.oro, funde: true, tinta: false });
  }
  p.caja({ tam: [W, 0.12, 0.1], en: [0, hz - 0.1, 0.05], color: o.madera });
  p.caja({ tam: [W, 0.035, 0.12], en: [0, hz + 0.0, 0.06], color: o.oro, funde: true });
  p.caja({ tam: [W, 0.14, 0.08], en: [0, 0, 0.04], color: o.madera, funde: true });
  // recuadros dorados sobre el papel
  if (o.recuadros) {
    const alto = H - hz - 0.55, y0 = hz + 0.22;
    const tramos = []; let x = -W / 2;
    for (const [a, b] of [...o.huecos].sort((a1, b1) => a1[0] - b1[0])) { if (a - x > 0.5) tramos.push([x, a]); x = Math.max(x, b); }
    if (W / 2 - x > 0.5) tramos.push([x, W / 2]);
    for (const [a, b] of tramos) {
      const s = b - a, k = Math.max(1, Math.round(s / 1.5)), w2 = s / k;
      for (let i = 0; i < k; i++) {
        const cx = a + w2 * (i + 0.5), ww = w2 - 0.3;
        p.caja({ tam: [ww, 0.035, 0.03], en: [cx, y0, 0.012], color: o.oro, tinta: false });
        p.caja({ tam: [ww, 0.035, 0.03], en: [cx, y0 + alto, 0.012], color: o.oro, tinta: false });
        p.caja({ tam: [0.035, alto, 0.03], en: [cx - ww / 2 + 0.0175, y0, 0.012], color: o.oro, tinta: false });
        p.caja({ tam: [0.035, alto, 0.03], en: [cx + ww / 2 - 0.0175, y0, 0.012], color: o.oro, tinta: false });
      }
    }
  }
  // cornisa con dentículos
  p.caja({ tam: [W, 0.2, 0.16], en: [0, H - 0.3, 0.08], color: '#f3e6c8' });
  p.caja({ tam: [W, 0.07, 0.22], en: [0, H - 0.1, 0.11], color: o.oro, funde: true });
  const nd = Math.round(W / 0.14);
  for (let i = 0; i < nd; i++) p.caja({ tam: [0.07, 0.07, 0.04], en: [-W / 2 + (i + 0.5) * (W / nd), H - 0.38, 0.18], color: '#fff3d4', tinta: false });
  return p.fin();
});
