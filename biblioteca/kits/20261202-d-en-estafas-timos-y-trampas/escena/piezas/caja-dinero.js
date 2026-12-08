// La caja de «imprimir» billetes del Conde: un cofre de caoba con herrajes de latón, dos ranuras, tres palancas de
// adorno y una manivela. Pieza compartida (oficina y pueblo): se registra una vez aquí; los platós solo la importan.
//   ['caja-dinero', { en: [0, 0.75, 0], id: 'caja' }]   (sobre una mesa: y = alto del tablero)
// Partes: palanca0..2 (rotation.z: ±0.5 las mueve), manivela (rotation.x: gira), tapa (rotation.x negativo: abre, -1.2),
// billete (el billete escondido en el doble fondo; visible solo con la tapa abierta).
// Marcas útiles (en coordenadas de la pieza): ranura de salida en [0, 0.17, 0.29] (frente), ranura de entrada arriba en [-0.15, 0.52, 0].
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const LATON = '#f2b83a', OSCURO = '#24161a';

registrar('caja-dinero', { mundo: 'dinero', desc: 'Caja de caoba que «imprime» billetes (0,9 × 0,5 × 0,55 m): dos ranuras, tres palancas, manivela.', op: { color: '#a8442a' } }, (o) => {
  const p = new Pieza('caja-dinero');
  const W = 0.9, H = 0.46, D = 0.55, g = 0.05;
  const madera = tex.madera({ color: o.color, metros: 0.8 });
  // patas de latón
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.esfera({ radio: 0.035, en: [sx * (W / 2 - 0.06), 0.03, sz * (D / 2 - 0.06)], color: LATON });
  const y0 = 0.05;
  // cuerpo: fondo, cuatro paredes
  p.caja({ tam: [W, g, D], en: [0, y0, 0], textura: madera });
  p.caja({ tam: [W, H - g, g], en: [0, y0 + g, D / 2 - g / 2], textura: madera, funde: true });
  p.caja({ tam: [W, H - g, g], en: [0, y0 + g, -D / 2 + g / 2], textura: madera, funde: true });
  p.caja({ tam: [g, H - g, D], en: [-W / 2 + g / 2, y0 + g, 0], textura: madera, funde: true });
  p.caja({ tam: [g, H - g, D], en: [W / 2 - g / 2, y0 + g, 0], textura: madera, funde: true });
  p.caja({ tam: [W - 2 * g, 0.02, D - 2 * g], en: [0, y0 + g + 0.06, 0], color: OSCURO, tinta: false });   // doble fondo
  // billete escondido en el doble fondo
  const b = p.parte('billete', { en: [0, y0 + g + 0.085, 0] });
  b.caja({ tam: [0.5, 0.012, 0.24], en: [0, 0, 0], color: '#7ccf7a' });
  b.caja({ tam: [0.16, 0.014, 0.12], en: [0, 0.001, 0], color: '#3f8f45', funde: true });
  // cantoneras y franja de latón
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.07, H, 0.07], en: [sx * (W / 2 - 0.02), y0, sz * (D / 2 - 0.02)], color: LATON, funde: true });
  p.caja({ tam: [W + 0.02, 0.04, D + 0.02], en: [0, y0 + H * 0.62, 0], color: LATON });
  // frente: ranura de salida, placa con $, indicador
  p.caja({ tam: [0.56, 0.07, 0.03], en: [0, y0 + 0.1, D / 2 + 0.005], color: LATON });
  p.caja({ tam: [0.48, 0.03, 0.02], en: [0, y0 + 0.12, D / 2 + 0.018], color: OSCURO, tinta: false });
  p.cartel({ texto: '$', tam: [0.16, 0.13], en: [0, y0 + 0.36, D / 2 + 0.012], fondo: LATON, colorTexto: '#3b2410', borde: '#8a5a1a' });
  for (const sx of [-1, 1]) {
    p.cilindro({ radio: 0.07, alto: 0.03, lados: 18, en: [sx * 0.29, y0 + 0.34, D / 2 + 0.0], gira: [90, 0, 0], color: '#fff6dc' });
    p.cilindro({ radio: 0.075, alto: 0.02, lados: 18, en: [sx * 0.29, y0 + 0.34, D / 2 - 0.006], gira: [90, 0, 0], color: LATON, funde: true });
  }
  // tapa (bisagra atrás): ranura de entrada y palancas encima
  const tapa = p.parte('tapa', { en: [0, y0 + H, -D / 2] });
  tapa.caja({ tam: [W + 0.04, 0.06, D + 0.04], en: [0, 0, D / 2], textura: madera });
  tapa.caja({ tam: [0.4, 0.03, 0.06], en: [-0.15, 0.06, D / 2], color: LATON });
  tapa.caja({ tam: [0.32, 0.02, 0.025], en: [-0.15, 0.075, D / 2], color: OSCURO, tinta: false });
  // palancas (partes sueltas, pivote en su base)
  for (let i = 0; i < 3; i++) {
    const pl = p.parte('palanca' + i, { en: [0.12 + i * 0.1, y0 + H + 0.06, 0.05 - i * 0.02] });
    pl.cilindro({ radio: 0.025, alto: 0.04, lados: 10, en: [0, 0, 0], color: LATON });
    pl.cilindro({ radio: 0.012, alto: 0.22, lados: 8, en: [0, 0.03, 0], color: '#c9ced8' });
    pl.esfera({ radio: 0.035, en: [0, 0.27, 0], color: ['#e23b3b', '#2a7de1', '#2fb35a'][i] });
  }
  // manivela al lado derecho
  const m = p.parte('manivela', { en: [W / 2 + 0.03, y0 + H * 0.45, 0] });
  m.cilindro({ radio: 0.05, alto: 0.04, lados: 14, en: [0, 0, 0], gira: [0, 0, 90], centro: true, color: LATON });
  m.caja({ tam: [0.03, 0.2, 0.03], en: [0.03, 0, 0], color: '#c9ced8' });
  m.cilindro({ radio: 0.025, alto: 0.1, lados: 10, en: [0.05, 0.2, 0], gira: [0, 0, 90], centro: true, color: OSCURO });
  return p.fin();
});
