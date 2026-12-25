// joyeria_vitrina: vitrina alta de joyería (1,0 × 1,95 × 0,5 m) de caoba y cristal, con tres baldas de terciopelo, gemas, collares y un reloj.
// Frente a +Z. `luz` pone un charco suave dentro.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';

const ORO = '#e0b030';
registrar('joyeria_vitrina', { mundo: 'comun', desc: 'Vitrina alta de caoba y cristal (1,0×1,95×0,5 m) con tres baldas de joyas que brillan. Frente a +Z.', op: { ancho: 1.0, alto: 1.95, fondo: 0.5, color: '#7e2a16', terciopelo: '#1d34a8', luz: true, semilla: 1 } }, (o) => {
  const p = new Pieza('joyeria_vitrina');
  const W = o.ancho, H = o.alto, D = o.fondo, mad = tex.madera({ color: o.color, metros: 1.1 });
  let s = o.semilla * 7919 + 13; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const cols = ['#ff2d55', '#2f6bff', '#35e58f', '#ffffff', '#b45cff', '#ffd23f', '#7fe9ff'];
  p.caja({ tam: [W, 0.55, D], textura: mad });                                  // armario inferior
  p.caja({ tam: [W + 0.06, 0.05, D + 0.06], en: [0, 0.55, 0], color: util.tono(o.color, 0.6) });
  p.caja({ tam: [W - 0.2, 0.34, 0.02], en: [0, 0.14, D / 2], color: util.tono(o.color, 0.72) });
  p.caja({ tam: [W - 0.26, 0.012, 0.012], en: [0, 0.3, D / 2 + 0.014], color: ORO, funde: true });
  const yTop = H - 0.12;
  p.caja({ tam: [W - 0.04, yTop - 0.6, 0.03], en: [0, 0.6, -D / 2 + 0.025], color: '#1a2463' });  // fondo azul
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.05, yTop - 0.6, 0.05], en: [sx * (W / 2 - 0.025), 0.6, sz * (D / 2 - 0.025)], textura: mad });
  p.caja({ tam: [W + 0.06, 0.1, D + 0.06], en: [0, yTop, 0], textura: mad });
  p.caja({ tam: [W - 0.1, 0.12, 0.02], en: [0, yTop + 0.1, 0], color: ORO });                      // remate dorado
  p.esfera({ radio: 0.07, en: [0, yTop + 0.2, 0], lados: 8, color: ORO, emite: '#f0c040', fuerza: 0.5 });
  p.cristal({ tam: [W - 0.06, yTop - 0.6], en: [0, 0.6 + (yTop - 0.6) / 2, D / 2 - 0.02], opacidad: 0.16 });
  for (const sx of [-1, 1]) p.cristal({ tam: [D - 0.06, yTop - 0.6], en: [sx * (W / 2 - 0.02), 0.6 + (yTop - 0.6) / 2, 0], gira: 90, opacidad: 0.16 });
  const n = 3, paso = (yTop - 0.6) / n;
  for (let b = 0; b < n; b++) {
    const y = 0.6 + b * paso + 0.02;
    p.caja({ tam: [W - 0.08, 0.025, D - 0.1], en: [0, y, 0.0], color: '#c9a24a' });
    p.caja({ tam: [W - 0.16, 0.03, D - 0.2], en: [0, y + 0.025, 0.02], color: o.terciopelo });
    for (let i = 0; i < 4; i++) {
      const c = cols[Math.floor(az() * cols.length)], x = -W / 2 + 0.17 + i * ((W - 0.34) / 3), r = 0.03 + az() * 0.025, z = (az() - 0.5) * 0.12 + 0.04;
      p.cilindro({ radio: 0.004, radio2: r, alto: r * 0.8, lados: 6, en: [x, y + 0.055, z], plana: true, color: c, emite: c, fuerza: 1.6 });
      p.cilindro({ radio: r, radio2: r * 0.55, alto: r * 0.42, lados: 6, en: [x, y + 0.055 + r * 0.8, z], plana: true, color: util.mezclaColor(c, '#ffffff', 0.4), emite: c, fuerza: 1.9, funde: true });
    }
    if (b === 1) p.tubo({ puntos: [[-0.3, y + 0.28, 0.08], [-0.2, y + 0.12, 0.14], [0, y + 0.08, 0.16], [0.2, y + 0.12, 0.14], [0.3, y + 0.28, 0.08]], radio: 0.009, color: ORO, emite: '#ffd26a', fuerza: 0.5 });
    if (b === 2) { p.cilindro({ radio: 0.06, alto: 0.012, lados: 14, en: [0.25, y + 0.052, 0.08], color: '#e8c050' }); p.cilindro({ radio: 0.048, alto: 0.004, lados: 14, en: [0.25, y + 0.064, 0.08], color: '#fff6e0', funde: true }); }
  }
  if (o.luz) p.luz({ en: [0, 1.4, 0.35], color: '#ffe8c0', fuerza: 0.7, alcance: 2.4 });
  return p.fin();
});
