// Pieza «paso_ladera»: ladera de monte ancha y de pendiente suave (cuatro lomas facetadas solapadas) con una fila quebrada de
// lucecitas lejanas (antorchas de los bueyes) subiendo por su cara frontal (+Z). Las lucecitas son emisivos pequeños SIN luz
// puntual y están en la parte `lucecitas` (visible/oculta, parpadean). El origen es el centro de la base de la loma mayor.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('paso_ladera', { mundo: 'naturaleza', desc: 'Ladera ancha de monte (loma facetada, ~48 m) con una fila quebrada de lucecitas emisivas subiendo por ella (sin luz puntual). partes.lucecitas.', op: { radio: 22, alto: 24, color: '#3f9aa0', color2: '#6a60c8', luces: 18, tam: 0.34, colorLuz: '#ffb23a', semilla: 2 } }, (o) => {
  const p = new Pieza('paso_ladera', { tinta: 'edificio' });
  const R = o.radio, H = o.alto, G = Math.PI / 180;
  const lomas = [[0, 0, 1, 1, 0], [-0.95, -0.15, 0.7, 0.65, 40], [0.85, 0.1, 0.65, 0.55, 200], [-1.7, 0.3, 0.55, 0.4, 100]];
  lomas.forEach(([dx, dz, kr, kh, g], i) => {
    p.cilindro({ radio: R * kr * 1.2, radio2: R * kr * 0.05, alto: H * kh, lados: 7, plana: true, en: [dx * R, -0.5, dz * R * 0.5], gira: [0, g, 0], escala: [1.2, 1, 0.62], color: tono(i % 2 ? o.color2 : o.color, 1 - i * 0.04), sombra: false, funde: i > 0 });
  });
  // la fila quebrada de lucecitas: sube en zigzag por la cara frontal de la loma mayor (elipse de radios 1.44 R × 0.74 R)
  const L = p.parte('lucecitas', { en: [0, 0, 0] });
  for (let i = 0; i < o.luces; i++) {
    const k = i / (o.luces - 1);
    const zig = i % 3 === 0 ? 0.05 : i % 3 === 1 ? -0.04 : 0;
    const h = 0.4 + 0.46 * k + zig;                              // fracción de altura de la loma
    const rx = 1.44 * R * (1 - h), rz = 0.74 * R * (1 - h);
    const lado = 0.8 - 1.2 * k + 0.16 * Math.sin(i * 2.3);      // de la derecha-abajo a la izquierda-arriba, en zigzag
    const x = Math.max(-0.88, Math.min(0.88, lado)) * rx;
    const z = rz * Math.sqrt(Math.max(0.02, 1 - (x / rx) ** 2)) + 1.3;
    L.esfera({ radio: o.tam * (0.8 + 0.4 * ((i * 7) % 5) / 4), lados: 8, en: [x, H * h, z], color: o.colorLuz, emite: i % 4 === 3 ? '#ffd27a' : o.colorLuz, fuerza: 3.2, tinta: false, sombra: false });
  }
  // pinos oscuros al pie de la ladera
  const r = azar(o.semilla);
  for (let i = 0; i < 14; i++) {
    const a = r.entre(-0.95, 0.95), rx = 1.44 * R * 0.93, rz = 0.74 * R * 0.93;
    const x = a * rx * 0.9, z = rz * Math.sqrt(1 - (x / rx) ** 2) * r.entre(0.78, 1.0);
    p.pon(hacer('arbol', { tipo: 'pino', alto: 9, semilla: i + 1, color: i % 2 ? '#1f8a6a' : '#2a9a5a' }), { en: [x, 0, z], escala: r.entre(0.9, 1.5) });
  }
  return p.fin();
});
