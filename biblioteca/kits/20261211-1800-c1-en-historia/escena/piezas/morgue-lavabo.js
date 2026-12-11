// Pieza de plató «morgue»: lavabo de pared con grifo alto de cuello de cisne y espejo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_lavabo', { mundo: 'comun', desc: 'Lavabo de pared de porcelana con grifo y espejo (espalda en z=0, nace en el suelo; pila a 0,9 m, 0,7 m de ancho).', op: { espejo: true } }, (o) => {
  const p = new Pieza('morgue_lavabo');
  p.caja({ tam: [0.8, 0.14, 0.5], en: [0, 0.82, 0.25], color: '#f7fbff' });
  p.caja({ tam: [0.62, 0.02, 0.36], en: [0, 0.95, 0.27], color: '#8fb9d4', sombra: false });
  p.caja({ tam: [0.8, 0.3, 0.06], en: [0, 0.96, 0.03], color: '#f7fbff' });
  p.cilindro({ radio: 0.04, alto: 0.7, lados: 8, en: [0, 0.1, 0.18], color: '#e1e8ee' });
  p.cilindro({ radio: 0.12, alto: 0.1, lados: 12, en: [0, 0.0, 0.18], color: '#d5dde4' });
  p.cilindro({ radio: 0.02, alto: 0.35, lados: 6, en: [0, 0.97, 0.1], color: '#c3ccd5' });
  p.tubo({ puntos: [[0, 1.3, 0.1], [0, 1.34, 0.18], [0, 1.28, 0.28], [0, 1.2, 0.3]], radio: 0.018, color: '#c3ccd5' });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.03, alto: 0.04, lados: 8, en: [s * 0.14, 1.13, 0.1], color: s < 0 ? '#e23b3b' : '#2a57c9' });
  if (o.espejo) {
    p.caja({ tam: [0.62, 0.86, 0.04], en: [0, 1.5, 0.02], color: '#c9d4de' });
    p.plano({ tam: [0.54, 0.78], en: [0, 1.93, 0.045], color: '#bfe6f5', emite: '#9fd4ea', fuerza: 0.4, tinta: false });
  }
  return p.fin();
});
