// Torre de vigilancia de madera: cuatro patas con riostras, plataforma a 4,5 m con caseta, tejado a cuatro aguas y
// reflector encendido (partes.foco: rotation.y lo hace barrer).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('base_torre', {
  mundo: 'actual',
  desc: 'Torre de vigilancia de 7 m: patas de madera, caseta a 4,5 m, tejado y reflector (partes.foco). Frente a +Z.',
  op: { alto: 4.5, color: '#8a6a45', caseta: '#7c7d46', luz: true, barre: 0 },
}, (o) => {
  const p = new Pieza('base_torre');
  const H = o.alto, c = o.color, t = util.tono, b = 1.25, a = 0.95;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.tubo({ puntos: [[sx * b, 0, sz * b], [sx * a, H, sz * a]], radio: 0.09, lados: 6, curva: false, color: c });
  for (const [y0, y1] of [[0.3, 2.2], [2.2, 4.2]]) {
    const k0 = b + (a - b) * (y0 / H), k1 = b + (a - b) * (y1 / H);
    for (const s of [-1, 1]) {
      p.tubo({ puntos: [[-k0, y0, s * k0], [k1, y1, s * k1]], radio: 0.04, lados: 5, curva: false, color: t(c, 0.9) });
      p.tubo({ puntos: [[s * k0, y0, -k0], [s * k1, y1, k1]], radio: 0.04, lados: 5, curva: false, color: t(c, 0.9) });
    }
  }
  // escalerilla
  p.tubo({ puntos: [[0.3, 0, b + 0.5], [0.3, H, a]], radio: 0.03, lados: 5, curva: false, color: c });
  p.tubo({ puntos: [[-0.3, 0, b + 0.5], [-0.3, H, a]], radio: 0.03, lados: 5, curva: false, color: c });
  for (let i = 1; i < 12; i++) { const k = i / 12; p.tubo({ puntos: [[-0.3, H * k, b + 0.5 + (a - b - 0.5) * k], [0.3, H * k, b + 0.5 + (a - b - 0.5) * k]], radio: 0.02, lados: 4, curva: false, color: c }); }
  // plataforma y caseta
  p.caja({ tam: [2.6, 0.16, 2.6], en: [0, H, 0], color: t(c, 0.85) });
  p.caja({ tam: [2.3, 1.6, 2.3], en: [0, H + 0.16, 0], emite: '#ffcf7a', fuerza: 0.9, sombra: false, tinta: false });
  for (const [x, z, g] of [[0, 1.25, 0], [0, -1.25, 0], [1.25, 0, 90], [-1.25, 0, 90]]) p.caja({ tam: [2.6, 0.95, 0.1], en: [x, H + 0.16, z], gira: g, color: o.caseta });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.1, 1.9, 0.1], en: [sx * 1.25, H + 0.16, sz * 1.25], color: t(o.caseta, 0.8) });
  p.cilindro({ radio: 2.1, radio2: 0.05, alto: 0.9, lados: 4, gira: 45, en: [0, H + 2.05, 0], color: '#5b5e4a' });
  // reflector
  const f = p.parte('foco', { en: [0.7, H + 1.2, 1.2] });
  f.cilindro({ radio: 0.16, radio2: 0.22, alto: 0.35, centro: true, gira: [70, 0, 0], color: '#3a3d4a' });
  f.cilindro({ radio: 0.2, alto: 0.02, centro: true, gira: [70, 0, 0], en: [0, -0.06, 0.17], emite: '#fff6d6', fuerza: 4, sombra: false });
  if (o.luz) p.luz({ en: [0.7, H + 0.6, 2.4], color: '#fff0c8', fuerza: 2.4, alcance: 10 });
  if (o.barre) p.anima((tt, g) => { const fo = g.userData.partes.foco; if (fo) fo.rotation.y = Math.sin(tt * o.barre) * 0.6; });
  return p.fin();
});
