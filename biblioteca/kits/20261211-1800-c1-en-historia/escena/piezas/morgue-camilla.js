// Pieza de plató «morgue»: camilla de ruedas con un cuerpo tapado por una sábana (los pies asoman con su etiqueta).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_camilla', { mundo: 'comun', desc: 'Camilla con ruedas (1,9×0,6 m a lo largo de X, 0,85 de alto) con un cuerpo cubierto; los pies asoman a −X con etiqueta.', op: { cuerpo: true } }, (o) => {
  const p = new Pieza('morgue_camilla');
  const M = '#aab6c3';
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.03, alto: 0.55, lados: 6, en: [sx * 0.8, 0.1, sz * 0.24], color: M });
    p.cilindro({ radio: 0.08, alto: 0.05, lados: 10, en: [sx * 0.8, 0.0, sz * 0.24], gira: [90, 0, 0], centro: false, color: '#262a33' });
  }
  p.caja({ tam: [1.9, 0.05, 0.08], en: [0, 0.4, 0.24], color: M });
  p.caja({ tam: [1.9, 0.05, 0.08], en: [0, 0.4, -0.24], color: M });
  p.caja({ tam: [1.95, 0.06, 0.62], en: [0, 0.65, 0], color: '#dbe3ea' });
  p.caja({ tam: [1.9, 0.05, 0.56], en: [0, 0.71, 0], color: '#3f8f7a' });
  if (o.cuerpo) {
    p.extrusion({ forma: [[-0.9, 0], [-0.9, 0.05], [-0.83, 0.2], [-0.7, 0.22], [-0.6, 0.12], [-0.4, 0.2], [-0.15, 0.17], [0.15, 0.22], [0.5, 0.2], [0.65, 0.27], [0.8, 0.22], [0.9, 0.1], [0.9, 0]], fondo: 0.5, bisel: 0.012, en: [0, 0.76, 0], color: '#fbfdff' });
    p.caja({ tam: [1.8, 0.2, 0.025], en: [0, 0.6, 0.275], color: '#e4ecf6', funde: true });
    p.caja({ tam: [0.06, 0.1, 0.06], en: [-0.88, 0.58, 0.3], color: '#ffd23f' });
  }
  return p.fin();
});
