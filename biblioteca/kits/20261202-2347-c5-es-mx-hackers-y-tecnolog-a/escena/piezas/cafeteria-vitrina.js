// Plató cafeteria: vitrina refrigerada de pasteles (1,6 × 0,8 m; 1,3 m de alto) con dos baldas de pasteles,
// cupcakes y donas detrás del cristal. El cliente mira por +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cafeteria_vitrina', {
  mundo: 'comun',
  desc: 'Vitrina de pasteles de 1,6 × 0,8 m y 1,3 de alto: mueble bajo, caja de cristal con dos baldas de pasteles, cupcakes y donas, y tira de luz arriba. Mira a +Z.',
  op: { largo: 1.6, fondo: 0.8, color: '#ff5f7e', remate: '#fff4e2', semilla: 1 },
}, (o) => {
  const p = new Pieza('cafeteria_vitrina');
  const L = o.largo, D = o.fondo, hb = 0.78, hc = 0.55;
  // mueble
  p.caja({ tam: [L, hb, D], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [L - 0.16, hb - 0.24, 0.02], en: [0, 0.14, D / 2], color: '#fff4e2' });
  p.caja({ tam: [L - 0.3, hb - 0.38, 0.02], en: [0, 0.21, D / 2 + 0.012], color: o.color, funde: true });
  p.caja({ tam: [L + 0.04, 0.05, D + 0.04], en: [0, hb, 0], color: o.remate });
  // marco de la caja de cristal
  const y0 = hb + 0.05, H = hc;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.035, H, 0.035], en: [sx * (L / 2 - 0.02), y0, sz * (D / 2 - 0.02)], color: '#cfd6e0' });
  p.caja({ tam: [L + 0.04, 0.06, D + 0.04], en: [0, y0 + H, 0], color: o.remate });
  p.caja({ tam: [L - 0.1, 0.02, 0.05], en: [0, y0 + H - 0.02, 0.2], emite: '#fff2cf', fuerza: 2.2, tinta: false, sombra: false });
  // balda de cristal
  p.caja({ tam: [L - 0.06, 0.02, D - 0.1], en: [0, y0 + 0.26, -0.03], color: '#dff3ff', tinta: false });
  // fondo de espejo claro
  p.caja({ tam: [L - 0.06, H, 0.02], en: [0, y0, -D / 2 + 0.03], color: '#ffe9f0' });
  // pasteles redondos abajo
  const pasteles = [['#7a4a2e', '#fff3e6'], ['#ffe066', '#fffbe8'], ['#ff9ccf', '#fff3f8'], ['#c9f27a', '#fff6e8']];
  pasteles.forEach(([c, n], i) => {
    const x = -L / 2 + 0.22 + i * ((L - 0.44) / 3);
    p.cilindro({ radio: 0.05, alto: 0.015, lados: 16, en: [x, y0, 0.02], color: '#ffffff' });
    p.cilindro({ radio: 0.14, alto: 0.12, lados: 20, en: [x, y0 + 0.015, 0.02], color: c });
    p.cilindro({ radio: 0.145, alto: 0.025, lados: 20, en: [x, y0 + 0.125, 0.02], color: n, funde: true });
    p.esfera({ radio: 0.028, lados: 8, en: [x, y0 + 0.17, 0.02], color: '#e8213b' });
  });
  // cupcakes y donas arriba
  const yb = y0 + 0.28;
  const cobertura = ['#ff7fbf', '#fff3e6', '#7fd6ff', '#ffe066', '#c58cff'];
  for (let i = 0; i < 6; i++) {
    const x = -L / 2 + 0.16 + i * ((L - 0.32) / 5);
    if (i % 2 === 0) {
      p.cilindro({ radio: 0.04, radio2: 0.055, alto: 0.06, lados: 12, en: [x, yb, 0.08], color: ['#ff5f7e', '#ffd23f', '#5fc4ff'][(i / 2) % 3] });
      p.esfera({ radio: 0.058, lados: 12, en: [x, yb + 0.075, 0.08], escala: [1, 0.85, 1], color: cobertura[i % 5], funde: true });
      p.esfera({ radio: 0.016, lados: 6, en: [x, yb + 0.13, 0.08], color: '#e8213b' });
    } else {
      // dona: un toro hecho a torno
      const R = 0.07, r = 0.03, perfil = [];
      for (let k = 0; k <= 12; k++) { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; perfil.push([R + Math.cos(a) * r, r + Math.sin(a) * r]); }
      p.torno({ perfil, lados: 16, en: [x, yb, 0.06], gira: [-25, 0, 0], color: '#d9a066' });
      p.cilindro({ radio: R + r * 0.8, alto: 0.012, lados: 16, en: [x, yb + r * 1.75, 0.06 - 0.02], gira: [-25, 0, 0], color: cobertura[(i + 2) % 5], funde: true });
    }
  }
  // cristal delante y a los lados
  p.cristal({ tam: [L - 0.04, H - 0.02], en: [0, y0 + H / 2, D / 2 - 0.01], opacidad: 0.18 });
  for (const sx of [-1, 1]) p.cristal({ tam: [D - 0.04, H - 0.02], en: [sx * (L / 2 - 0.01), y0 + H / 2, 0], gira: 90, opacidad: 0.18 });
  return p.fin();
});
