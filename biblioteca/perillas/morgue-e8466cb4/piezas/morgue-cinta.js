// Pieza de plató «morgue»: cinta adhesiva en aspa pegada a una ventana (protección antibombas, Londres 1943).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_cinta', { mundo: 'comun', desc: 'Dos tiras de cinta en X y marco de cinta para un cristal de ancho×alto (centrada en x, espalda en z=0, el centro en y=0).', op: { ancho: 1.4, alto: 1.3, color: '#f2e9c8' } }, (o) => {
  const p = new Pieza('morgue_cinta');
  const d = Math.hypot(o.ancho, o.alto), a = Math.atan2(o.alto, o.ancho) * 180 / Math.PI;
  for (const s of [-1, 1]) p.caja({ tam: [d, 0.07, 0.008], centro: true, en: [0, 0, 0.01], gira: [0, 0, s * a], color: o.color, sombra: false });
  p.caja({ tam: [o.ancho, 0.07, 0.008], centro: true, en: [0, 0, 0.012], color: o.color, sombra: false });
  p.caja({ tam: [0.07, o.alto, 0.008], centro: true, en: [0, 0, 0.012], color: o.color, sombra: false });
  return p.fin();
});
