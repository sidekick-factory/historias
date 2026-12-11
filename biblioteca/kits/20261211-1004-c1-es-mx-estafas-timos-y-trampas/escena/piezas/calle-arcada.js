// Puerta de la ciudad de ladrillo (estilo neogótico prusiano): arco central, esquinas de arenisca, almenas, dos garitas
// con tejado cónico y faroles. La fachada queda en z = 0 y el cuerpo crece hacia -Z. El cartel va aparte (kit `cartel`).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('calle_arcada', {
  mundo: 'comun',
  desc: 'Puerta de la ciudad de ladrillo con arco de 2,4 × 2,2 m, esquinas de arenisca, almenas y dos garitas cónicas (6 × 5,6 m, fondo 1,4). Fachada en z = 0. Deja el sitio del cartel sobre el arco (y 2,3 a 2,9).',
  op: { ancho: 6.2, alto: 5.2, fondo: 1.4, color: '#b5502f', piedra: '#e3d6b4', tejado: '#7a3b2e', anchoArco: 2.4, altoArco: 2.2 },
}, (o) => {
  const p = new Pieza('calle_arcada', { tinta: 'edificio' });
  const A = o.ancho, H = o.alto, G = o.fondo, ra = o.anchoArco / 2;
  const ladr = tex.ladrillo({ color: o.color });
  p.muro({ tam: [A, H, G], en: [0, 0, -G / 2], textura: ladr, huecos: [{ x: 0, y: 0, ancho: o.anchoArco, alto: o.altoArco, arco: true }] });
  // dovelas de arenisca alrededor del arco
  const y1 = o.altoArco - ra, pts = [];
  for (let i = 0; i <= 14; i++) { const a = Math.PI - (i / 14) * Math.PI; pts.push([Math.cos(a) * (ra + 0.1), y1 + Math.sin(a) * (ra + 0.1), 0.04]); }
  p.tubo({ puntos: [[-ra - 0.1, 0, 0.04], ...pts, [ra + 0.1, 0, 0.04]], radio: 0.14, lados: 6, color: o.piedra, curva: false });
  // sillares de esquina
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) {
    const w = i % 2 ? 0.55 : 0.8;
    p.caja({ tam: [w, 0.5, 0.12], en: [s * (A / 2 - w / 2 - 0.02), i * 0.55, 0.0], color: o.piedra });
  }
  // zócalo y cornisa de arenisca
  for (const s of [-1, 1]) p.caja({ tam: [(A - o.anchoArco) / 2 + 0.05, 0.5, G + 0.1], en: [s * (o.anchoArco / 2 + (A - o.anchoArco) / 4), 0, -G / 2], color: tono(o.piedra, 0.85) });
  p.caja({ tam: [A + 0.4, 0.3, G + 0.4], en: [0, H, -G / 2 + 0.05], color: o.piedra });
  // almenas
  const nm = 9, pas = A / nm;
  for (let i = 0; i < nm; i += 1) if (i % 2 === 0) p.caja({ tam: [pas * 0.9, 0.7, G * 0.85], en: [-A / 2 + (i + 0.5) * pas, H + 0.3, -G / 2 + 0.05], textura: ladr });
  // friso de ladrillo oscuro bajo la cornisa
  for (let i = 0; i < 12; i++) p.caja({ tam: [0.3, 0.3, 0.05], en: [-A / 2 + 0.5 + i * ((A - 1) / 11), H - 0.65, 0.0], color: tono(o.color, 0.6), tinta: false });
  // garitas con tejado cónico
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.72, alto: 1.6, lados: 12, en: [s * (A / 2 - 0.15), H + 0.3, -0.1], textura: ladr });
    p.cilindro({ radio: 0.9, radio2: 0.0, alto: 1.9, lados: 12, en: [s * (A / 2 - 0.15), H + 1.9, -0.1], color: o.tejado });
    p.cilindro({ radio: 0.03, alto: 0.7, lados: 6, en: [s * (A / 2 - 0.15), H + 3.7, -0.1], color: '#2d2f3a', tinta: false });
    p.caja({ tam: [0.22, 0.45, 0.04], en: [s * (A / 2 - 0.15), H + 0.85, 0.62], color: '#1e1a28', tinta: false });   // aspillera
  }
  // faroles de pared a cada lado del arco
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.05, 0.05, 0.4], en: [s * (ra + 0.65), 2.05, 0.2], color: '#2d2f3a', tinta: false });
    p.caja({ tam: [0.26, 0.4, 0.26], en: [s * (ra + 0.65), 1.6, 0.42], emite: '#ffe0a0', fuerza: 1.4, sombra: false });
    p.caja({ tam: [0.32, 0.08, 0.32], en: [s * (ra + 0.65), 2.0, 0.42], color: '#2d2f3a' });
  }
  return p.fin();
});
