import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

// Friso de madera en una pared: trasera en z=0 (la pared), origen en el centro del tramo a pie de pared.
// Rodapié, bastidores con cuarterones, moldura de cierre arriba del friso y cornisa bajo el techo.
registrar('despacho_friso', { mundo: 'comun', desc: 'Friso de madera con cuarterones, moldura y cornisa para forrar un tramo de pared (trasera en z=0, centro a pie de pared). `largo` del tramo, `alto` del friso, `techo` altura de la cornisa (0 = sin cornisa).', op: { largo: 8, alto: 1.05, techo: 3.4, color: '#6b3a1c', oro: '#d9a21f' } }, (o) => {
  const p = new Pieza('despacho_friso', { tinta: 'edificio' });
  const L = o.largo, H = o.alto, mad = tex.madera({ color: o.color });
  p.caja({ tam: [L, 0.14, 0.05], en: [0, 0, 0.065], textura: mad });
  p.caja({ tam: [L, 0.07, 0.1], en: [0, H, 0.05], textura: mad });
  p.caja({ tam: [L, 0.02, 0.12], en: [0, H + 0.07, 0.06], color: o.oro, funde: true });
  const n = Math.max(2, Math.round(L / 1.1)), ancho = L / n;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + ancho * (i + 0.5);
    p.caja({ tam: [ancho - 0.2, H - 0.34, 0.025], en: [x, 0.2, 0.065], color: tono(o.color, 1.22), funde: true });
    p.caja({ tam: [ancho - 0.3, H - 0.46, 0.01], en: [x, 0.26, 0.082], color: tono(o.color, 0.8), funde: true });
    p.caja({ tam: [0.08, H - 0.1, 0.06], en: [-L / 2 + ancho * i, 0.08, 0.065], color: tono(o.color, 0.9), funde: true });
  }
  if (o.techo > 0) {
    p.caja({ tam: [L, 0.16, 0.2], en: [0, o.techo - 0.16, 0.1], color: '#efe3c6', tinta: false });
    p.caja({ tam: [L, 0.05, 0.26], en: [0, o.techo - 0.21, 0.13], color: o.oro, funde: true });
  }
  return p.fin();
});
