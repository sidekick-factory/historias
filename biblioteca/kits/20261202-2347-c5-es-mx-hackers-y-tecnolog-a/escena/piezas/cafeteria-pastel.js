// Plató cafeteria: el pastel enorme de tres pisos (glaseado rosa, nata, fresas) sobre su pie de pastelería.
// Origen = centro de la base del pie; se pone encima de la mesa (y = 0,765 sobre `mesa_simple` con mantel). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cafeteria_pastel', {
  mundo: 'comun',
  desc: 'Pastel enorme de tres pisos (0,72 m con su pie): glaseado rosa, chorreones de nata, cordón de nata y fresas. Mira a +Z.',
  op: { color: '#ff7fbf', nata: '#fff3f8', fresa: '#ec1f3d', hoja: '#3fbf4a', pie: '#fdfaf3', tam: 1 },
}, (o) => {
  const p = new Pieza('cafeteria_pastel');
  const s = o.tam;
  // pie de pastelería
  p.cilindro({ radio: 0.13 * s, radio2: 0.05 * s, alto: 0.08 * s, lados: 18, en: [0, 0, 0], color: o.pie });
  p.cilindro({ radio: 0.47 * s, radio2: 0.49 * s, alto: 0.025 * s, lados: 32, en: [0, 0.08 * s, 0], color: o.pie });
  const pisos = [[0.38, 0.2], [0.285, 0.17], [0.195, 0.15]];
  let y = 0.105 * s;
  const fresa = (x, yy, z, k = 1) => {
    p.esfera({ radio: 0.034 * s * k, lados: 10, en: [x, yy + 0.036 * s * k, z], escala: [1, 1.25, 1], color: o.fresa });
    p.cilindro({ radio: 0.028 * s * k, radio2: 0.004, alto: 0.022 * s * k, lados: 6, en: [x, yy + 0.072 * s * k, z], color: o.hoja, funde: true });
  };
  pisos.forEach(([r0, h0], i) => {
    const r = r0 * s, h = h0 * s;
    // bizcocho con su glaseado rosa
    p.cilindro({ radio: r, alto: h, lados: 32, en: [0, y, 0], color: o.color });
    // capa de nata arriba y chorreones que caen por el borde
    p.cilindro({ radio: r + 0.012 * s, alto: 0.03 * s, lados: 32, en: [0, y + h - 0.012 * s, 0], color: o.nata });
    const nChorro = Math.round((2 * Math.PI * r) / (0.075 * s));
    for (let k = 0; k < nChorro; k++) {
      const a = (k / nChorro) * Math.PI * 2 + i * 0.3, largo = k % 3 === 0 ? 2.4 : k % 2 ? 1.5 : 1.9;
      p.esfera({ radio: 0.024 * s, lados: 8, en: [Math.sin(a) * (r + 0.006 * s), y + h - 0.02 * s - 0.012 * s * largo, Math.cos(a) * (r + 0.006 * s)], escala: [1, largo, 0.8], color: o.nata, funde: true, tinta: false });
    }
    // cordón de nata en la base del piso
    const nBola = Math.round((2 * Math.PI * r) / (0.05 * s));
    for (let k = 0; k < nBola; k++) {
      const a = (k / nBola) * Math.PI * 2;
      p.esfera({ radio: 0.026 * s, lados: 8, en: [Math.sin(a) * r, y + 0.012 * s, Math.cos(a) * r], color: o.nata, funde: k > 0, tinta: false });
    }
    y += h;
    // fresas en la repisa que deja libre el piso de encima (o arriba del todo)
    if (i < 2) {
      const rr = (r + pisos[i + 1][0] * s) / 2, n = i === 0 ? 13 : 10;
      for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + 0.2; fresa(Math.sin(a) * rr, y + 0.01 * s, Math.cos(a) * rr); }
    } else {
      // corona de nata y fresas grandes arriba
      for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; p.esfera({ radio: 0.03 * s, lados: 8, en: [Math.sin(a) * r * 0.78, y + 0.03 * s, Math.cos(a) * r * 0.78], color: o.nata, tinta: false }); }
      for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.5; fresa(Math.sin(a) * 0.09 * s, y + 0.01 * s, Math.cos(a) * 0.09 * s, 1.25); }
      fresa(0, y + 0.03 * s, 0, 1.5);
    }
  });
  return p.fin();
});
