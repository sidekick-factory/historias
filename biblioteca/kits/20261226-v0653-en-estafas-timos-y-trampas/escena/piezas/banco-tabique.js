// Tramo de pared de mármol del banco (crema arriba, zócalo de mármol verde con junquillo de latón y cornisa).
// Con `puerta: true` deja un hueco centrado para la pieza «puerta_interior» (0,95 × 2,05). Centrado en z = 0; mira a +Z.
// Con `cornisa: false, zocaloAlto: 0` es una losa lisa (para chapar el frente de otra pieza).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('banco_tabique', {
  mundo: 'dinero',
  desc: 'Tramo de pared de mármol crema con zócalo de mármol verde y cornisa (ancho × alto × grosor). `puerta` abre un hueco de 0,95 × 2,05 para «puerta_interior».',
  op: { ancho: 2.2, alto: 2.8, grosor: 0.22, color: '#f0dfb8', veta: '#c9a066', zocalo: '#2f8a64', vetaZocalo: '#a9dcc2', zocaloAlto: 1.0, cornisa: true, paneles: 0, puerta: false, anchoPuerta: 0.95, altoPuerta: 2.05, laton: '#e0a83a' },
}, (o) => {
  const p = new Pieza('banco_tabique', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, G = o.grosor;
  const huecos = o.puerta ? [{ x: 0, y: 0, ancho: o.anchoPuerta, alto: o.altoPuerta }] : [];
  const crema = tex.marmol({ color: o.color, veta: o.veta, metros: 1.6, semilla: 3 });
  const verde = tex.marmol({ color: o.zocalo, veta: o.vetaZocalo, metros: 1.2, semilla: 7 });
  p.muro({ tam: [W, H, G], huecos, textura: o.zocaloAlto > 0 ? crema : verde });
  if (o.zocaloAlto > 0) {
    const tramos = o.puerta ? [[-W / 2, -o.anchoPuerta / 2 - 0.09], [o.anchoPuerta / 2 + 0.09, W / 2]] : [[-W / 2, W / 2]];
    for (const [a, b] of tramos) if (b - a > 0.04) {
      p.caja({ tam: [b - a, o.zocaloAlto, 0.03], en: [(a + b) / 2, 0, G / 2 + 0.015], textura: verde, funde: true });
      p.caja({ tam: [b - a, 0.045, 0.05], en: [(a + b) / 2, o.zocaloAlto, G / 2 + 0.02], color: o.laton });
      p.caja({ tam: [b - a, 0.12, 0.05], en: [(a + b) / 2, 0, G / 2 + 0.03], color: util.tono(o.zocalo, 0.6), funde: true });
    }
  }
  if (o.paneles > 0) { // molduras de latón en recuadros sobre la cara delantera
    const n = o.paneles, w = W / n, m = 0.12, z = G / 2 + 0.012, hh = H - 0.3;
    for (let i = 0; i < n; i++) {
      const cx = -W / 2 + (i + 0.5) * w, ww = w - m * 2;
      p.caja({ tam: [ww, 0.025, 0.024], en: [cx, 0.16, z], color: o.laton });
      p.caja({ tam: [ww, 0.025, 0.024], en: [cx, 0.16 + hh, z], color: o.laton });
      for (const sx of [-1, 1]) p.caja({ tam: [0.025, hh, 0.024], en: [cx + sx * ww / 2, 0.16, z], color: o.laton });
      p.esfera({ radio: 0.04, en: [cx, 0.16 + hh / 2, z], lados: 10, color: o.laton });
    }
  }
  if (o.cornisa) {
    p.caja({ tam: [W + 0.02, 0.1, G + 0.12], en: [0, H - 0.1, 0], textura: verde });
    p.caja({ tam: [W + 0.02, 0.035, G + 0.16], en: [0, H - 0.135, 0], color: o.laton, funde: true });
  }
  return p.fin();
});
