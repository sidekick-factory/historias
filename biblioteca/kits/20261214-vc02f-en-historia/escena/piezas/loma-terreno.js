// loma_terreno / loma_monticulo — el suelo nevado de la loma de Dorchester (Boston, 1776): una meseta llana en la cima,
// que baja en cúpula hasta el mar, y montículos de nieve. Comparten la textura de nieve azulada.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
import { tono, mezclaColor, rgba } from '../motor/src/util.js';

export const R_LLANO = 12.2;       // la cima es llana hasta aquí
export const R_COSTA = 38;         // aquí la cúpula llega al mar
export const Y_MAR = -5.2;         // altura del mar
/** Altura de la loma a r metros del centro (para asentar pinos y piedras en la ladera). */
export function alturaLoma(r) {
  if (r <= R_LLANO) return 0;
  const t = Math.min(1, (r - R_LLANO) / (R_COSTA - R_LLANO));
  return (Y_MAR - 0.12) * t * t * (3 - 2 * t);
}

export function nieve(color = '#eef2ff', metros = 6) {
  return texturaPropia('loma_nieve:' + color + metros, metros, 512, (g, w, h, r) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    const azul = mezclaColor(color, '#8fa4ee', 0.5), cielo = mezclaColor(color, '#ffffff', 0.7), lila = mezclaColor(color, '#a58fe0', 0.35);
    const env = (x, y, rr, fn) => { for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) { const X = x + dx, Y = y + dy; if (X > -rr && X < w + rr && Y > -rr && Y < h + rr) fn(X, Y); } };
    // ventisqueros: manchas suaves azules y blancas
    for (let i = 0; i < 28; i++) {
      const x = r() * w, y = r() * h, rx = r.entre(18, 50), ry = rx * r.entre(0.3, 0.7), a = r.entre(-0.3, 0.3);
      g.fillStyle = rgba(r() < 0.6 ? azul : lila, 0.12);
      env(x, y, rx, (X, Y) => { g.beginPath(); g.ellipse(X, Y, rx, ry, a, 0, 7); g.fill(); });
      g.fillStyle = rgba(cielo, 0.3);
      env(x, y, rx, (X, Y) => { g.beginPath(); g.ellipse(X - rx * 0.12, Y - ry * 0.3, rx * 0.8, ry * 0.5, a, 0, 7); g.fill(); });
    }
    // chispas de hielo
    for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, s = r.entre(1.2, 3); g.fillStyle = rgba('#ffffff', 0.9); g.fillRect(x, y, s, s); }
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; g.fillStyle = rgba(azul, 0.5); g.fillRect(x, y, r.entre(3, 8), 2); }
  });
}

registrar('loma_terreno', { mundo: 'comun', desc: 'Cima nevada llana (radio 12 m) que baja en cúpula hasta el mar (a 38 m, y = −5,3). Usa alturaLoma(r) para asentar cosas en la ladera.', op: { color: '#eef2ff' } }, (o) => {
  const p = new Pieza('loma_terreno', { tinta: 'suelo' });
  const t = nieve(o.color, 6);
  p.cilindro({ radio: R_LLANO + 0.06, alto: 0.3, lados: 56, en: [0, -0.3, 0], textura: t, sombra: false });
  const perfil = [];
  for (let r = R_LLANO; r <= R_COSTA + 0.01; r += 1.3) perfil.push([r, alturaLoma(r)]);
  perfil.push([R_COSTA + 3, Y_MAR - 0.3]);
  // el torno gira el perfil de dentro a fuera; se invierte para que la cara de arriba mire a la luz
  p.torno({ perfil: perfil.slice().reverse(), lados: 56, textura: t, sombra: false });
  return p.fin();
});

registrar('loma_monticulo', { mundo: 'comun', desc: 'Montículo de nieve (radio 8, alto 1,4) con la misma textura que el terreno.', op: { radio: 8, alto: 1.4, fondo: 1, color: '#eef2ff' } }, (o) => {
  const p = new Pieza('loma_monticulo', { tinta: 'suelo' });
  p.esfera({ radio: o.radio, en: [0, -0.02, 0], escala: [1, o.alto / o.radio, o.fondo], media: true, lados: 28, textura: nieve(o.color, 6), sombra: false, tinta: false });
  return p.fin();
});
