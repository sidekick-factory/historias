// Pieza del plató cuarto: la caja azul del hacker (0,30 × 0,20 m, 0,07 de alto) con 13 botones: teclado de 4 × 3 y el
// botón rojo grande a un lado. Echada sobre una superficie, el teclado hacia arriba; los botones miran al cielo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto_caja_azul', { mundo: 'comun', desc: 'Caja azul de ~0,30 × 0,20 m con 13 botones (4×3 + uno rojo), antena y cable; echada.',
  op: { color: '#2a62e0', tapa: '#1a3f9e', botones: '#f6f1df', rojo: '#e23b3b' } }, (o) => {
  const p = new Pieza('cuarto_caja_azul');
  const W = 0.30, D = 0.20, H = 0.07;
  p.caja({ tam: [W, H, D], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [W * 1.02, 0.012, D * 1.02], en: [0, H, 0], color: o.tapa });       // tapa más oscura
  p.caja({ tam: [W * 0.62, 0.006, D * 0.82], en: [-W * 0.12, H + 0.012, 0], color: '#0f2a6e', tinta: false }); // placa del teclado
  const cols = ['#f6f1df', '#ffd23f'];
  let n = 0;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      p.caja({ tam: [0.036, 0.016, 0.036], en: [-W * 0.12 - 0.066 + i * 0.044, H + 0.018, -0.056 + j * 0.056],
        color: n % 5 === 0 ? cols[1] : o.botones, tinta: false });
      n++;
    }
  }
  // botón 13: el rojo grande, a la derecha
  p.cilindro({ radio: 0.03, alto: 0.025, en: [W * 0.36, H + 0.012, 0], color: o.rojo, lados: 14 });
  // rejilla del altavoz (rayas) abajo-derecha
  for (let k = 0; k < 3; k++) p.caja({ tam: [0.05, 0.004, 0.005], en: [W * 0.36, H + 0.013, 0.07 + k * 0.01 - 0.0], color: '#0f2a6e', tinta: false });
  // antena corta atrás y cable que sale por un lado
  p.cilindro({ radio: 0.004, alto: 0.12, en: [-W * 0.4, H, -D * 0.4], gira: [0, 0, 22], color: '#c9ced8', lados: 6, tinta: false });
  p.tubo({ puntos: [[-W * 0.5, 0.03, 0.02], [-W * 0.62, 0.012, 0.06], [-W * 0.78, 0.012, 0.0]], radio: 0.006, curva: true, color: '#1d1d24' });
  return p.fin();
});
