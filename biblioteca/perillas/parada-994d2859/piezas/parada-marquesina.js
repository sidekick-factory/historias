import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Marquesina de parada de camión: techo ligeramente inclinado con faldón y letrero «PARADA», dos postes delanteros,
// panel trasero de cristal con cartel de anuncio y costado izquierdo cerrado. Mira a +Z; centrada en x, el fondo en z = -0.75.
registrar('parada_marquesina', {
  mundo: 'comun',
  desc: 'Marquesina de parada de camión (3,4 × 1,5 m, 2,6 m de alto): techo con letrero, postes, cristal trasero y anuncio. Mira a +Z; centrada en x, ocupa z de −0,75 a +0,75.',
  op: { ancho: 3.4, fondo: 1.5, alto: 2.6, color: '#2f5fd0', color2: '#ffd23f', texto: 'PARADA', anuncio: '#d6336c' },
}, (o) => {
  const p = new Pieza('parada_marquesina');
  const W = o.ancho, D = o.fondo, H = o.alto, z0 = -D / 2;
  const metal = '#2b2d44';
  // postes delanteros y traseros
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.1, H, 0.1], en: [sx * (W / 2 - 0.08), 0, D / 2 - 0.1], color: metal });
    p.caja({ tam: [0.1, H, 0.1], en: [sx * (W / 2 - 0.08), 0, z0 + 0.06], color: metal });
  }
  // techo con ligera caída hacia delante
  const techo = p.parte('techo', { en: [0, H, 0], gira: [4, 0, 0] });
  techo.caja({ tam: [W + 0.3, 0.12, D + 0.3], en: [0, 0, 0], color: o.color });
  techo.caja({ tam: [W + 0.34, 0.06, D + 0.34], en: [0, 0.12, 0], color: o.color2 });
  // faldón frontal con el letrero
  p.caja({ tam: [W + 0.3, 0.4, 0.1], en: [0, H - 0.4, D / 2 + 0.2], color: o.color2 });
  p.cartel({ texto: o.texto, tam: [W * 0.62, 0.3], en: [0, H - 0.3, D / 2 + 0.255], fondo: '#1b2a6b', colorTexto: '#fff6a8', borde: '#10183f' });
  // panel trasero de cristal con marco y anuncio
  p.caja({ tam: [W - 0.2, 0.08, 0.06], en: [0, 0.18, z0 + 0.06], color: metal });
  p.caja({ tam: [W - 0.2, 0.08, 0.06], en: [0, H - 0.5, z0 + 0.06], color: metal });
  p.cristal({ tam: [W - 0.2, H - 0.8], en: [0, 0.22 + (H - 0.8) / 2, z0 + 0.08], opacidad: 0.2 });
  // anuncio iluminado en el panel trasero (al lado derecho) y barras del panel
  p.caja({ tam: [0.9, 1.45, 0.07], en: [-(W / 2 - 0.95), 0.55, z0 + 0.1], color: '#171a2c' });
  p.cartel({ texto: 'OFERTAS', tam: [0.76, 1.3], en: [-(W / 2 - 0.95), 1.275, z0 + 0.14], fondo: o.anuncio, colorTexto: '#fff6a8', borde: '#7a1f46' });
  p.caja({ tam: [0.05, H - 0.8, 0.05], en: [0.2, 0.22, z0 + 0.08], color: metal });
  // costado izquierdo cerrado con cristal
  p.cristal({ tam: [D - 0.2, H - 0.8], en: [-W / 2 + 0.08, 0.22 + (H - 0.8) / 2, 0], gira: [0, 90, 0], opacidad: 0.2 });
  // zócalo de chapa en los postes y bandas amarillas de seguridad
  for (const sx of [-1, 1]) p.caja({ tam: [0.12, 0.25, 0.12], en: [sx * (W / 2 - 0.08), 0.9, D / 2 - 0.1], color: o.color2, funde: true });
  // plafón de luz bajo el techo
  p.caja({ tam: [W * 0.6, 0.04, 0.12], en: [0, H - 0.07, 0.1], color: '#fff2c4', emite: '#fff2c4', fuerza: 1.2, tinta: false });
  return p.fin();
});
