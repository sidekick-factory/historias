// Plató «corte»: foco de obra sobre trípode (el charco de luz de la noche).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('corte_foco', {
  mundo: 'comun',
  desc: 'Foco de obra de 2,2 m sobre trípode, la cara hacia +Z (gíralo hacia lo que alumbra), con su luz puntual delante. partes.cabeza.',
  op: { alto: 2.2, color: '#f2c230', luz: true, colorLuz: '#fff0c8', fuerza: 3, alcance: 13 },
}, (o) => {
  const p = new Pieza('corte_foco');
  const H = o.alto;
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; p.tubo({ puntos: [[Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55], [0, H * 0.55, 0]], radio: 0.03, lados: 6, curva: false, color: '#2f3340' }); }
  p.cilindro({ radio: 0.035, alto: H * 0.45, lados: 8, en: [0, H * 0.55, 0], color: '#2f3340' });
  const c = p.parte('cabeza', { en: [0, H, 0], gira: [-12, 0, 0] });
  c.caja({ tam: [0.62, 0.46, 0.22], centro: true, color: o.color });
  c.caja({ tam: [0.54, 0.38, 0.02], en: [0, 0, 0.115], centro: true, color: '#fff7d6', emite: '#fff2c0', fuerza: 2.2, funde: true });
  c.caja({ tam: [0.7, 0.05, 0.05], en: [0, -0.28, 0], centro: true, color: '#2f3340' });
  if (o.luz) p.luz({ en: [0, H, 0.9], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
