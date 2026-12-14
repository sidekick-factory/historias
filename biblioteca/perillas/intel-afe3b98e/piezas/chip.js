// Pieza compartida: el chip Pentium (cuadrado, de pie, mira a +Z). Base dorada con patillas, núcleo oscuro con rótulo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('chip', { mundo: 'actual', desc: 'Chip de procesador de atrezo (0,6 m por defecto), de pie y mirando a +Z: placa dorada, núcleo oscuro con rótulo y patillas abajo.', op: { tam: 0.6, color: '#d9a82f', nucleo: '#2a2f45', texto: 'PENTIUM' } }, (o) => {
  const p = new Pieza('chip');
  const t = o.tam, g = t * 0.1;
  // patillas
  const n = 9;
  for (let i = 0; i < n; i++) {
    const x = (-0.5 + (i + 0.5) / n) * t * 0.9;
    p.caja({ tam: [t * 0.05, t * 0.16, g * 0.5], en: [x, 0, 0], color: '#c9ced8' });
  }
  p.caja({ tam: [t, t, g], en: [0, t * 0.16, 0], color: o.color });
  p.caja({ tam: [t * 0.7, t * 0.7, g * 0.5], en: [0, t * 0.16 + t * 0.15, g], color: o.nucleo });
  p.cartel({ texto: o.texto, tam: [t * 0.62, t * 0.2], en: [0, t * 0.16 + t * 0.5, g * 1.55], fondo: o.nucleo, colorTexto: '#f6f3ea' });
  return p.fin();
});
