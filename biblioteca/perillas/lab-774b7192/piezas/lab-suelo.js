// Prolongación del suelo de baldosas por delante de la sala (que no tiene pared de frente), para que una cámara baja y
// retrasada no vea el vacío. `en` = centro del tramo; 12 m de ancho por `fondo`.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('lab_suelo', { mundo: 'actual', desc: 'Tramo de suelo de baldosas que prolonga la sala hacia la cámara.', op: { ancho: 12, fondo: 8 } }, (o) => {
  const p = new Pieza('lab_suelo', { tinta: 'suelo' });
  p.plano({ tam: [o.ancho, o.fondo], suelo: true, textura: tex.baldosa({ color: '#f2e3b8', color2: '#e0c88a', junta: '#a8946a', n: 4, metros: 2.4 }) });
  return p.fin();
});
