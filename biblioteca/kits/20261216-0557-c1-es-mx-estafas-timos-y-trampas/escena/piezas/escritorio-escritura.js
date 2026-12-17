// escritorio_pluma (pluma de ave con la punta en el origen, inclinada hacia +X) y escritorio_tintero (tintero con pluma).
// Pluma: origen = la punta; `largo` 0.5. Tintero: origen = base; `pluma: true` deja una pluma clavada.
import { Pieza, registrar, util } from '../motor/src/motor.js';

function plumaGrupo(largo = 0.5, color = '#f3ecdc', color2 = '#d9a21b') {
  const p = new Pieza('pluma_g');
  const ux = 0.34, uy = 0.94;           // dirección del cañón
  const vx = 0.94, vy = -0.34;          // perpendicular
  p.tubo({ puntos: [[0, 0, 0], [ux * largo * 0.55, uy * largo * 0.55, 0], [ux * largo, uy * largo, 0]], radio: 0.008, lados: 5, curva: false, color: '#d8cfb8' });
  const forma = [], s0 = largo * 0.12, s1 = largo * 1.02, n = 9;
  for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * (i / n), w = largo * 0.11 * Math.pow(Math.sin(Math.PI * (i / n)), 0.65) + 0.004; forma.push([ux * s + vx * w, uy * s + vy * w]); }
  for (let i = n; i >= 0; i--) { const s = s0 + (s1 - s0) * (i / n), w = largo * 0.11 * Math.pow(Math.sin(Math.PI * (i / n)), 0.65) + 0.004; forma.push([ux * s - vx * w, uy * s - vy * w]); }
  p.extrusion({ forma, fondo: 0.008, color });
  p.tubo({ puntos: [[ux * largo * 0.1, uy * largo * 0.1, 0.006], [ux * largo, uy * largo, 0.006]], radio: 0.004, lados: 4, curva: false, color: color2, funde: true });
  return p.fin();
}

registrar('escritorio_pluma', { mundo: 'comun', desc: 'Pluma de ave para escribir (0,5 m); origen = la punta; inclinada hacia +X. Úsala con id y llévala a la mano con `lleva`.', op: { largo: 0.5, color: '#f3ecdc', color2: '#d9a21b' } }, (o) => {
  const p = new Pieza('escritorio_pluma');
  p.pon(plumaGrupo(o.largo, o.color, o.color2), { en: [0, 0, 0] });
  return p.fin();
});

registrar('escritorio_tintero', { mundo: 'comun', desc: 'Tintero de cerámica azul (0,13 m) con una pluma clavada; para mesas.', op: { color: '#2456c8', pluma: true } }, (o) => {
  const p = new Pieza('escritorio_tintero');
  p.torno({ perfil: [[0.001, 0], [0.07, 0], [0.078, 0.04], [0.06, 0.09], [0.034, 0.108], [0.034, 0.125], [0.05, 0.13]], lados: 14, color: o.color });
  p.cilindro({ radio: 0.032, alto: 0.004, lados: 12, en: [0, 0.124, 0], color: '#14121c', funde: true });
  p.torno({ perfil: [[0.0805, 0.052], [0.0805, 0.06], [0.0725, 0.06]], lados: 14, color: '#e3a82a', funde: true });
  if (o.pluma) p.pon(plumaGrupo(0.42, '#fbf3df', '#c0392b'), { en: [0.015, 0.1, 0], gira: [0, 0, 8] });
  return p.fin();
});
