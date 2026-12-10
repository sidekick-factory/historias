// Las dos copas del chiste (plano 12): a la izquierda la fría (hielo azul brillante, escarcha), a la derecha la tibia
// (ámbar, sin hielo), y entre las dos el cartel de precio pequeño con «1». Origen = el tablero; mide ~0,42 m de alto.
import { Pieza, hacer, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

function copa(p, x, vidrio, liquido, frio) {
  const s = 1.5;                                    // copas de atrezo, grandes para el plano detalle
  const per = [[0.001, 0], [0.06, 0], [0.06, 0.015], [0.015, 0.03], [0.015, 0.1], [0.05, 0.13], [0.07, 0.22], [0.06, 0.22], [0.045, 0.14], [0.001, 0.13]];
  p.torno({ perfil: per.map(([r, y]) => [r * s, y * s]), lados: 14, en: [x, 0, 0], color: vidrio, emite: frio ? '#bfeaff' : null, fuerza: frio ? 0.25 : 0 });
  // líquido (disco a ras de la boca)
  p.cilindro({ radio: 0.058 * s, alto: 0.012, lados: 14, en: [x, 0.205 * s, 0], color: liquido, emite: frio ? '#7fd0ff' : '#ff9a2e', fuerza: frio ? 0.6 : 0.25, tinta: false });
}

registrar('taberna_copas', { mundo: 'comun', desc: 'Dos copas (fría con hielo azul, tibia ámbar) con un cartel de precio «1» pequeño entre las dos.', op: { texto: '1', sep: 0.3 } }, (o) => {
  const p = new Pieza('taberna_copas');
  const d = o.sep;
  copa(p, -d, '#dff4ff', '#6fd0ff', true);
  copa(p, d, '#f2e1c2', '#e8892b', false);
  // hielo azul que asoma de la fría: cubos facetados que brillan
  const cubos = [[-0.03, 0.30, 0.01, 18], [0.035, 0.3, -0.015, -12], [0.0, 0.345, 0.0, 30], [-0.05, 0.33, -0.02, 50], [0.05, 0.335, 0.02, 8]];
  for (const [dx, y, dz, g] of cubos) {
    p.caja({ tam: [0.085, 0.075, 0.08], en: [-d + dx, y, dz], gira: [10, g, 8], color: '#7fd8ff', emite: '#bfeaff', fuerza: 0.9, plana: true });
    p.caja({ tam: [0.012, 0.045, 0.012], en: [-d + dx - 0.02, y + 0.012, dz + 0.04], gira: [10, g, 8], color: '#ffffff', emite: '#ffffff', fuerza: 1.2, tinta: false, sombra: false });
  }
  // un poco de vaho en la tibia: rodaja de limón en el borde
  p.cilindro({ radio: 0.05, alto: 0.012, lados: 12, gira: [90, 0, 0], en: [d + 0.085, 0.31, 0.0], color: '#ffe35a', emite: '#ffd84a', fuerza: 0.3 });
  // cartel de precio pequeño entre las dos, ligeramente adelantado
  // (partes.cartel: se puede ocultar con visible = false cuando estorbe a la cara del cantinero)
  const c = p.parte('cartel', { en: [0, 0, 0.1] });
  c.pon(hacer('cartel_precio', { texto: o.texto, tam: 0.7, alto: 1.3 }), { en: [0, 0, 0], escala: 0.3 });
  return p.fin();
});
