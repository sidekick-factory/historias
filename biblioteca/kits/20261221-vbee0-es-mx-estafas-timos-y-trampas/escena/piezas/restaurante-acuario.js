// Pecera de langostas vivas sobre su mueble (1,6 m de ancho, ~1,6 de alto). Rótulo dorado «LIVE LOBSTERS» en el frente.
// Frente a +Z, espalda en z = 0. Las langostas son oscuras (aún sin cocer) y verdosas: no compiten con la roja del plato.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('restaurante_acuario', { mundo: 'comun', desc: 'Pecera de langostas vivas sobre un mueble de madera, con algas y burbujas.', op: { ancho: 1.6, texto: 'LANGOSTAS VIVAS', agua: '#38c0d8' } }, (o) => {
  const p = new Pieza('restaurante_acuario');
  const W = o.ancho, D = 0.7, yb = 0.7, Ha = 0.7;
  // mueble
  p.caja({ tam: [W, yb, D], en: [0, 0, D / 2], color: '#6a3a24' });
  p.caja({ tam: [W + 0.1, 0.05, D + 0.1], en: [0, yb - 0.05, D / 2], color: '#e3a92a' });
  for (const s of [-1, 1]) p.caja({ tam: [W * 0.4, yb - 0.2, 0.02], en: [s * W * 0.24, 0.1, D + 0.01], color: '#8a4a2c' });
  // agua + arena + cristal
  p.caja({ tam: [W - 0.06, Ha, D - 0.06], en: [0, yb, D / 2], color: o.agua, alfa: 0.0, cristal: 0.4, tinta: false, sombra: false });
  p.caja({ tam: [W - 0.08, 0.06, D - 0.08], en: [0, yb, D / 2], color: '#e8d49a' });
  for (const [x, z, r] of [[-0.45, 0.25, 0.12], [0.5, 0.4, 0.09], [0.1, 0.2, 0.07]]) p.esfera({ radio: r, en: [x, yb + 0.1, z], achata: 0.7, color: '#8a8aa6', lados: 8 });
  // algas
  for (const [x, z, h, c] of [[-0.6, 0.15, 0.5, '#2fa05a'], [-0.55, 0.3, 0.38, '#3fbf6a'], [0.62, 0.2, 0.45, '#2fa05a'], [0.7, 0.4, 0.3, '#52d17a']])
    p.tubo({ puntos: [[x, yb + 0.05, z], [x + 0.04, yb + h * 0.5, z], [x - 0.03, yb + h, z]], radio: 0.018, color: c, tapas: false });
  // langostas verde oscuro dentro
  for (const [x, z, g] of [[-0.2, 0.42, 14], [0.28, 0.3, -24]]) {
    const hh = yb + 0.08;
    p.esfera({ radio: 0.07, en: [x, hh + 0.04, z], achata: 0.7, escala: [1.5, 1, 1], gira: g, color: '#3c4a8c' });
    p.esfera({ radio: 0.05, en: [x - 0.12, hh + 0.03, z], achata: 0.7, escala: [1.5, 1, 1], gira: g, color: '#2f3a76' });
    p.esfera({ radio: 0.04, en: [x + 0.13, hh + 0.04, z + 0.05], achata: 0.6, escala: [1.5, 1, 1], gira: g, color: '#4f60b0' });
    p.esfera({ radio: 0.04, en: [x + 0.13, hh + 0.04, z - 0.05], achata: 0.6, escala: [1.5, 1, 1], gira: g, color: '#4f60b0' });
  }
  // burbujas
  for (const [x, y] of [[-0.1, 0.25], [-0.08, 0.45], [-0.12, 0.6], [0.4, 0.3], [0.38, 0.52]]) p.esfera({ radio: 0.022, en: [x, yb + y, 0.5], color: '#e6fbff', emite: '#cfefff', fuerza: 0.7, tinta: false, lados: 8 });
  // marco superior y tapa de la pecera con rótulo
  p.caja({ tam: [W + 0.06, 0.06, D + 0.06], en: [0, yb + Ha, D / 2], color: '#e3a92a' });
  p.caja({ tam: [W + 0.06, 0.06, 0.05], en: [0, yb, D + 0.0], color: '#e3a92a', tinta: false });
  p.cartel({ tam: [W * 0.9, 0.22], texto: o.texto, fondo: '#1e2c8c', colorTexto: '#ffd35a', borde: '#e3a92a', en: [0, yb + Ha + 0.2, D / 2] });
  p.caja({ tam: [W * 0.9, 0.04, 0.05], en: [0, yb + Ha + 0.03, D / 2], color: '#e3a92a' });
  // luz de la pecera (azul acuario) sin luz puntual: solo el brillo del agua
  return p.fin();
});
