// Pieza del plató secreta: arcada apuntada de sillares con un nicho oscuro violeta al fondo (espalda en z = 0, mira a +Z).
// Se pega a una pared. Dentro puede ir un candelabro. Anchura 2 m por defecto, alto 4 m.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('secreta_arcada', {
  mundo: 'comun',
  desc: 'Arcada gótica apuntada de piedra con nicho oscuro violeta al fondo; para paredes (espalda en z = 0).',
  op: { ancho: 2.0, alto: 4.0, grosor: 0.45, piedra: '#6a5aa0', fondo: '#2a1458', brillo: '#7b3ad6' },
}, (o) => {
  const p = new Pieza('secreta_arcada', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, G = o.grosor, m = 0.3;
  const arco = (w, h, n = 8) => {
    // arco apuntado de dos arcos de radio w: la punta queda a y = h
    const y0 = h - 0.866 * w, pts = [[-w / 2, 0], [w / 2, 0], [w / 2, y0]];
    for (let i = 1; i <= n; i++) { const a = (i / n) * (Math.PI / 3); pts.push([-w / 2 + w * Math.cos(a), y0 + w * Math.sin(a)]); }
    for (let i = n - 1; i >= 0; i--) { const a = Math.PI - (i / n) * (Math.PI / 3); pts.push([w / 2 + w * Math.cos(a), y0 + w * Math.sin(a)]); }
    return pts;
  };
  const ext = arco(W + m * 2, H + m + 0.3).map(([x, y]) => [x, y - 0.3]);
  const hueco = arco(W, H);
  p.extrusion({ forma: ext, agujeros: [hueco.map(([x, y]) => [x, y])], fondo: G, en: [0, 0, G / 2], textura: tex.sillares({ color: o.piedra }) });
  // fondo oscuro del nicho + resplandor
  p.extrusion({ forma: hueco, fondo: 0.05, en: [0, 0, 0.05], color: o.fondo, emite: o.brillo, fuerza: 0.35, sombra: false });
  // clave del arco
  p.caja({ tam: [0.24, 0.3, 0.14], en: [0, H + m - 0.5, G + 0.04], centro: true, color: '#d9a634', emite: '#e0961f', fuerza: 0.35 });
  p.caja({ tam: [W + m * 2 + 0.3, 0.1, 0.18], en: [0, 0, G * 0.5], color: '#4a3a7a' });
  return p.fin();
});
