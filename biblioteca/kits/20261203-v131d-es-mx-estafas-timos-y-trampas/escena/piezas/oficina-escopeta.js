// Escopeta de dos cañones de atrezo (1,05 m) a lo largo de X: culata hacia −X, bocas hacia +X. El origen es la
// empuñadura (donde la coge la mano), así `lleva(piezas.escopeta, anclaDe('sheriff', 'manoDer'), { camara, acerca: 0.06,
// gira: [0, 0, 25] })` la pone en brazos. En el plató va oculta en reposo; también sirve de adorno en un armero de pared.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('oficina-escopeta', { mundo: 'comun', desc: 'Escopeta de dos cañones (1,05 m) a lo largo de X; origen en la empuñadura; culata en −X.', op: { madera: '#8a4a22', acero: '#3d4250' } }, (o) => {
  const p = new Pieza('oficina-escopeta');
  const mad = tex.madera({ color: o.madera, metros: 0.5 });
  // culata: silueta extruida (de la cantonera a la empuñadura)
  p.extrusion({ forma: [[-0.44, -0.075], [-0.44, 0.04], [-0.1, 0.03], [0.02, 0.02], [0.02, -0.02], [-0.06, -0.035], [-0.12, -0.02]], fondo: 0.05, textura: mad });
  p.caja({ tam: [0.025, 0.12, 0.055], en: [-0.452, -0.08, 0], color: '#2a1d18', funde: true });          // cantonera
  // báscula (cajón de los mecanismos) y gatillo con su guarda
  p.caja({ tam: [0.13, 0.05, 0.055], en: [0.08, -0.025, 0], centro: false, color: '#9aa2b4' });
  p.tubo({ puntos: [[0.03, -0.025, 0], [0.04, -0.06, 0], [0.09, -0.06, 0], [0.1, -0.025, 0]], radio: 0.006, color: '#2a2d38', funde: true });
  p.caja({ tam: [0.008, 0.03, 0.01], en: [0.06, -0.055, 0], color: '#2a2d38', funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.02, 0.025, 0.008], en: [0.03, 0.025, s * 0.012], gira: [0, 0, 30], color: '#2a2d38', funde: true });   // martillos
  // guardamanos de madera bajo los cañones
  p.caja({ tam: [0.22, 0.03, 0.05], en: [0.26, -0.01, 0], textura: mad });
  // dos cañones
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.017, alto: 0.5, lados: 12, en: [0.4, 0.04, s * 0.016], gira: [0, 0, 90], centro: true, color: o.acero, funde: s > 0 });
    p.cilindro({ radio: 0.009, alto: 0.01, lados: 10, en: [0.651, 0.04, s * 0.016], gira: [0, 0, 90], centro: true, color: '#0d0a12', tinta: false });
  }
  p.esfera({ radio: 0.008, lados: 6, en: [0.64, 0.065, 0], color: '#f2c230' });                       // punto de mira
  return p.fin();
});
