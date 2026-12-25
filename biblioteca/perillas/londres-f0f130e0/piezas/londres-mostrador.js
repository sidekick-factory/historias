// Pieza «londres_mostrador»: mostrador de calle de la joyería (Londres, 1871): mesa de caballetes con paño de rayas, cajas
// abiertas llenas de piedras de colores, balanza de latón y bolsitas. 2,4 x 0,7 m, encimera a 0,95 m; el público delante (+Z).
// Origen: centro, en el suelo. partes.balanza (platillos).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;
const GEMAS = ['#e23b5a', '#2f7bff', '#32d27a', '#f2f6ff', '#ffb02e', '#b05cff', '#2ad0e8'];

registrar('londres_mostrador', { mundo: 'comun', desc: 'Mostrador de calle con cajas de piedras de colores, balanza y paño de rayas (2,4×0,7 m, encimera a 0,95 m).', op: { largo: 2.4, fondo: 0.7, alto: 0.95, color: '#a9703c', pano: '#7b3fa0', pano2: '#fff0cf', semilla: 2 } }, (o) => {
  const p = new Pieza('londres_mostrador');
  const r = azar(o.semilla), L = o.largo, F = o.fondo, A = o.alto;
  const mad = tex.tablones({ color: o.color, tablas: 4, metros: 1.2, vertical: false });
  // tablero con borde y faldón de paño de rayas
  p.caja({ tam: [L, 0.08, F], en: [0, A - 0.08, 0], textura: mad });
  p.caja({ tam: [L + 0.08, 0.05, F + 0.08], en: [0, A - 0.01, 0], color: tono(o.color, 0.8) });
  const n = 12, w = L / n;
  for (let i = 0; i < n; i++) p.caja({ tam: [w + 0.003, 0.52, 0.03], en: [-L / 2 + w * (i + 0.5), A - 0.62, F / 2 - 0.02], color: i % 2 ? o.pano2 : o.pano, tinta: false });
  for (const sx of [-1, 1]) {   // caballetes
    p.caja({ tam: [0.07, A - 0.08, 0.07], en: [sx * (L / 2 - 0.2), 0, F / 2 - 0.1], gira: [0, 0, sx * 4], textura: mad });
    p.caja({ tam: [0.07, A - 0.08, 0.07], en: [sx * (L / 2 - 0.2), 0, -F / 2 + 0.1], gira: [0, 0, sx * 4], textura: mad });
    p.caja({ tam: [0.06, 0.06, F - 0.1], en: [sx * (L / 2 - 0.22), 0.25, 0], textura: mad });
  }
  p.caja({ tam: [L - 0.4, 0.05, 0.4], en: [0, 0.2, 0], textura: mad });
  // cajas abiertas con piedras (a los lados del centro: el centro queda libre para pagar)
  const caja = (cx, cz, w, d, tono0) => {
    p.caja({ tam: [w, 0.12, d], en: [cx, A, cz], color: tono0 });
    p.caja({ tam: [w - 0.06, 0.02, d - 0.06], en: [cx, A + 0.11, cz], color: '#2a1630' });
    for (let i = 0; i < 16; i++) {
      const gx = cx + (r() - 0.5) * (w - 0.14), gz = cz + (r() - 0.5) * (d - 0.14), c = r.elige(GEMAS), s = 0.032 + r() * 0.03;
      p.cilindro({ radio: s, radio2: s * 0.45, alto: s * 1.1, lados: 6, en: [gx, A + 0.11, gz], gira: [0, r() * 90, 0], color: c, plana: true, emite: c, fuerza: 0.6, tinta: false });
    }
  };
  caja(-0.85, -0.02, 0.56, 0.4, '#8a5a34'); caja(-0.35, 0.05, 0.38, 0.3, '#6b4428'); caja(0.85, 0.0, 0.58, 0.42, '#9a6535');
  // montoncitos sueltos de gemas
  for (let i = 0; i < 12; i++) { const c = r.elige(GEMAS), s = 0.05; p.cilindro({ radio: s, radio2: s * 0.4, alto: s, lados: 6, en: [0.2 + r() * 0.45, A, -0.15 + r() * 0.3], gira: [0, r() * 90, 0], color: c, plana: true, emite: c, fuerza: 0.5, tinta: false }); }
  // balanza de latón
  const bx = 0.45;
  p.cilindro({ radio: 0.09, radio2: 0.05, alto: 0.05, lados: 10, en: [bx, A, -0.18], color: '#d9a22b' });
  p.cilindro({ radio: 0.02, alto: 0.4, lados: 6, en: [bx, A, -0.18], color: '#d9a22b' });
  p.caja({ tam: [0.5, 0.025, 0.025], en: [bx, A + 0.4, -0.18], color: '#d9a22b' });
  const bal = p.parte('balanza', { en: [bx, A + 0.4, -0.18] });
  for (const sx of [-1, 1]) { bal.cilindro({ radio: 0.0075, alto: 0.2, lados: 4, en: [sx * 0.24, -0.2, 0], color: '#d9a22b' }); bal.cilindro({ radio: 0.1, radio2: 0.07, alto: 0.03, lados: 12, en: [sx * 0.24, -0.23, 0], color: '#f2c230' }); }
  p.cilindro({ radio: 0.04, radio2: 0.06, alto: 0.05, lados: 8, en: [bx - 0.24, A + 0.17, -0.18], color: '#4aa8e8', emite: '#4aa8e8', fuerza: 0.6, tinta: false });
  // bolsitas de cuero
  for (const [x, z, c] of [[-0.05, 0.1, '#c9ab78'], [0.0, -0.15, '#b98a55']]) { p.esfera({ radio: 0.09, achata: 0.9, en: [x, A + 0.08, z], lados: 8, color: c }); p.cilindro({ radio: 0.03, radio2: 0.05, alto: 0.06, lados: 6, en: [x, A + 0.15, z], color: tono(c, 0.7) }); }
  return p.fin();
});
