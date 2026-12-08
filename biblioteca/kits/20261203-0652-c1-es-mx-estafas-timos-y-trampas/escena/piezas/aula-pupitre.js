import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Pupitre de alumno de universidad: tablero con su silla detrás (+Z); el alumno mira hacia −Z (al frente de la clase).
registrar('aula_pupitre', { mundo: 'comun', desc: 'Mesa de alumno con silla detrás (a +Z).', op: { color: '#c98a3e', asiento: '#2e6fd0' } }, (o) => {
  const p = new Pieza('aula_pupitre');
  p.caja({ tam: [0.9, 0.05, 0.55], en: [0, 0.72, 0], textura: tex.madera({ color: o.color }) });
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, 0.72, 0.05], en: [sx * 0.4, 0, -0.2], color: '#3a3d4a' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, 0.72, 0.05], en: [sx * 0.4, 0, 0.2], color: '#3a3d4a' });
  p.caja({ tam: [0.46, 0.06, 0.44], en: [0, 0.42, 0.78], color: o.asiento });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.04, 0.42, 0.04], en: [sx * 0.2, 0, 0.78 + sz * 0.18], color: '#3a3d4a' });
  p.caja({ tam: [0.46, 0.4, 0.05], en: [0, 0.62, 1.0], color: o.asiento });
  return p.fin();
});
