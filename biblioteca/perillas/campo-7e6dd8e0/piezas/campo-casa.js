// Pieza «campo-casa»: casa de granja de madera blanca (Iowa, años 20) con frontón al frente, porche corrido con barandilla,
// escalones, puerta roja, ventanas con contraventanas verdes y chimenea de ladrillo (6,4 × 5 m + 1,9 m de porche; cumbrera a 5,6 m).
// La fachada y el porche miran a +Z; el origen es el centro del frente del cuerpo (el porche sale hacia +Z).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campo-casa', { mundo: 'comun', desc: 'Casa de granja blanca con porche corrido, puerta roja, contraventanas verdes y chimenea (6,4×5 m; porche +1,9 m hacia +Z).', op: { ancho: 6.4, fondo: 5, color: '#f4eee0', tejado: '#3f6f8f', verde: '#2f8f4e', puerta: '#c9382c' } }, (o) => {
  const p = new Pieza('campo-casa', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, E = 2.7, R = 5.4;
  const tablas = tex.tablones({ color: o.color, junta: '#9a917e', tablas: 7, metros: 1.4, vertical: false });
  p.caja({ tam: [W + 0.2, 0.4, D + 0.2], en: [0, 0, -D / 2], color: '#9d968a' });
  // cuerpo con frontón (el origen z = 0 es el frente)
  p.extrusion({ forma: [[-W / 2, 0.35], [W / 2, 0.35], [W / 2, E], [0, R], [-W / 2, E]], fondo: D, textura: tablas, en: [0, 0, -D / 2] });
  // tejado
  const teja = tex.tejas({ color: o.tejado });
  for (const s of [-1, 1]) {
    const dx = -s * W / 2, dy = R - E, L = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    const nx = s * dy / L, ny = -s * dx / L;
    p.caja({ tam: [L + 0.5, 0.18, D + 0.8], en: [s * W / 4 + nx * 0.09, (E + R) / 2 + ny * 0.09, -D / 2 + 0.2], gira: [0, 0, ang], centro: true, color: o.tejado, textura: teja });
  }
  // marcos blancos del frontón
  for (const s of [-1, 1]) p.caja({ tam: [Math.hypot(W / 2, R - E) + 0.5, 0.14, 0.06], en: [s * W / 4, (E + R) / 2 - 0.02, 0.03], gira: [0, 0, (s > 0 ? -1 : 1) * (Math.atan2(R - E, W / 2) * 180) / Math.PI], centro: true, color: '#ffffff', tinta: false });
  // ventana redonda del desván
  p.cilindro({ radio: 0.5, alto: 0.06, lados: 16, en: [0, 4.0, 0.01], gira: [90, 0, 0], centro: true, color: '#ffffff', tinta: false });
  p.cilindro({ radio: 0.38, alto: 0.07, lados: 16, en: [0, 4.0, 0.02], gira: [90, 0, 0], centro: true, color: '#2b3f68' });
  p.caja({ tam: [0.76, 0.05, 0.08], en: [0, 4.0, 0.04], centro: true, color: '#ffffff', tinta: false });
  p.caja({ tam: [0.05, 0.76, 0.08], en: [0, 4.0, 0.04], centro: true, color: '#ffffff', tinta: false });
  // puerta y ventanas
  p.caja({ tam: [1.2, 2.25, 0.05], en: [0, 0.35, 0.01], color: '#ffffff', tinta: false });
  p.caja({ tam: [0.96, 2.08, 0.07], en: [0, 0.35, 0.03], color: o.puerta });
  p.caja({ tam: [0.5, 0.55, 0.08], en: [0, 1.35, 0.04], color: '#2b3f68' });
  p.esfera({ radio: 0.05, en: [0.34, 1.2, 0.09], lados: 6, color: '#f2c230' });
  for (const sx of [-2.1, 2.1]) {
    p.caja({ tam: [1.1, 1.5, 0.05], en: [sx, 0.9, 0.01], color: '#ffffff', tinta: false });
    p.caja({ tam: [0.9, 1.3, 0.07], en: [sx, 1.0, 0.03], color: '#2b3f68' });
    p.caja({ tam: [0.05, 1.3, 0.09], en: [sx, 1.0, 0.04], color: '#ffffff', tinta: false });
    p.caja({ tam: [0.9, 0.05, 0.09], en: [sx, 1.62, 0.04], color: '#ffffff', tinta: false });
    for (const s of [-1, 1]) p.caja({ tam: [0.36, 1.4, 0.05], en: [sx + s * 0.72, 0.95, 0.04], color: o.verde });
  }
  // porche: suelo, escalones, postes, tejadillo y barandilla
  const PD = 1.9;
  p.caja({ tam: [W + 0.6, 0.3, PD], en: [0, 0, PD / 2], textura: tex.tablones({ color: '#a77a4d', tablas: 6, metros: 1.5, vertical: false }) });
  for (let i = 0; i < 3; i++) p.caja({ tam: [1.6, 0.1 * (3 - i), 0.3], en: [0, 0, PD + 0.15 + i * 0.3], color: '#b58a5a' });
  const postes = [-W / 2 - 0.2, -1.6, 1.6, W / 2 + 0.2];
  for (const x of postes) p.caja({ tam: [0.16, 2.15, 0.16], en: [x, 0.3, PD - 0.15], color: '#ffffff' });
  const rail = (x0, x1) => { p.caja({ tam: [x1 - x0, 0.08, 0.1], en: [(x0 + x1) / 2, 1.1, PD - 0.15], color: '#ffffff', tinta: false }); for (let x = x0 + 0.2; x < x1 - 0.1; x += 0.28) p.caja({ tam: [0.05, 0.8, 0.05], en: [x, 0.3, PD - 0.15], color: '#ffffff', tinta: false }); };
  rail(postes[0], postes[1] - 0.1); rail(postes[2] + 0.1, postes[3]);
  p.caja({ tam: [W + 1.0, 0.14, PD + 0.5], en: [0, 2.55, PD / 2 + 0.1], gira: [6, 0, 0], centro: true, color: o.tejado, textura: teja });
  // chimenea
  p.caja({ tam: [0.7, 3.4, 0.7], en: [-W / 2 + 0.7, 3.4, -D / 2 - 0.3], textura: tex.ladrillo({ color: '#b9553a' }) });
  p.caja({ tam: [0.86, 0.12, 0.86], en: [-W / 2 + 0.7, 6.8, -D / 2 - 0.3], color: '#8d8a84' });
  // farol del porche con su charco de luz
  p.caja({ tam: [0.03, 0.5, 0.03], en: [0.8, 1.85, PD - 0.15], color: '#2f2f3a', tinta: false });
  p.caja({ tam: [0.18, 0.22, 0.18], en: [0.8, 1.62, PD - 0.15], color: '#ffd37a', emite: '#ffb347', fuerza: 1.6 });
  p.luz({ en: [0.8, 1.6, PD + 0.3], color: '#ffc477', fuerza: 1.4, alcance: 6 });
  return p.fin();
});
