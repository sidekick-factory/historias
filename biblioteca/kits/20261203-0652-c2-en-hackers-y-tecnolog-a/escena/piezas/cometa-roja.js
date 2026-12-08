// Cometa roja de rombo con cola de lazos. El origen es el PUNTO DE AMARRE de la cuerda (el cruce de las varillas):
// `piezas.cometa.position` es donde acaba la cuerda. Mira a +Z (se ve de frente). Partes: `cola` (pivote en la punta de abajo,
// rotation.z la hace ondear). `anima` la mece sola (rotation.z de la pieza y de la cola): si alFotograma la mueve, que
// ESCRIBA (=) rotation, no sume.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_roja', { mundo: 'comun', desc: 'Cometa roja de rombo (≈2,9 m de alto con tam 1,3) con cola de lazos; origen en el amarre de la cuerda. partes.cola.', op: { tam: 1.3, color: '#e8262b', color2: '#ffd23f', mece: 1 } }, (o) => {
  const s = o.tam, p = new Pieza('cometa_roja');
  const T = [0, 0.95], L = [-0.8, 0], R = [0.8, 0], B = [0, -1.25], C = [0, 0];
  const k = (v) => [v[0] * s, v[1] * s];
  const tri = (a, b, c, color, z = 0, fondo = 0.035) => p.extrusion({ forma: [k(a), k(b), k(c)], fondo, en: [0, 0, z], color });
  tri(C, T, L, o.color); tri(C, R, T, '#c81d2a'); tri(C, L, B, '#ff4a3d'); tri(C, B, R, o.color);
  // rombo amarillo interior
  const m = 0.42;
  const mi = (v) => [v[0] * m, v[1] * m];
  p.extrusion({ forma: [k(mi(T)), k(mi(R)), k(mi(B)), k(mi(L))], fondo: 0.03, en: [0, 0, 0.03], color: o.color2 });
  // varillas
  p.caja({ tam: [0.05 * s, 2.2 * s, 0.05 * s], centro: true, en: [0, -0.15 * s, 0.05], color: '#f2c230' });
  p.caja({ tam: [1.6 * s, 0.05 * s, 0.05 * s], centro: true, en: [0, 0, 0.065], color: '#f2c230' });
  p.esfera({ radio: 0.07 * s, en: [0, 0, 0.09], color: '#ffffff', lados: 8 });
  // cola con lazos
  const cola = p.parte('cola', { en: [0, B[1] * s, 0.02] });
  const xs = [0, 0.18, -0.16, 0.2, -0.12, 0.14];
  cola.tubo({ puntos: xs.map((x, i) => [x * s, -i * 0.8 * s, 0]), radio: 0.02 * s, lados: 5, color: '#fff6dc', tinta: false });
  const cols = ['#ffd23f', '#2f7bff', '#27c15a', '#ff5ca8', '#ffffff'];
  for (let i = 1; i < xs.length; i++) {
    const x = xs[i] * s, y = -i * 0.8 * s, w = 0.28 * s, h = 0.17 * s, c = cols[(i - 1) % cols.length];
    cola.extrusion({ forma: [[0, 0], [-w, h], [-w, -h]], fondo: 0.03, en: [x, y, 0], color: c });
    cola.extrusion({ forma: [[0, 0], [w, h], [w, -h]], fondo: 0.03, en: [x, y, 0], color: c });
    cola.esfera({ radio: 0.05 * s, en: [x, y, 0.03], color: '#fff6dc', lados: 6 });
  }
  p.anima((t, g) => {
    g.rotation.z = Math.sin(t * 1.1) * 0.05 * o.mece;
    const c = g.userData.partes?.cola; if (c) c.rotation.z = Math.sin(t * 2.6) * 0.14 * o.mece;
  });
  return p.fin();
});
