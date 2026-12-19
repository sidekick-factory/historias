// Pieza del plató «taller»: estantería de madera de 1,5 × 2,1 m con botes de pintura de colores, tarros de pinceles y rodillos.
// Mira a +Z (espalda en z = -0,2). `semilla` cambia el reparto de colores.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

const PAL = ['#e23b3b', '#f6c32c', '#2f6fd0', '#2fa866', '#f4eee0', '#d6279b', '#ff8a1f', '#7a4bd0'];

export function bote(p, x, y, z, color, r, alto) {
  p.cilindro({ radio: r, alto, lados: 12, en: [x, y, z], color: '#c9ced9' });
  p.cilindro({ radio: r * 1.03, alto: alto * 0.42, lados: 12, en: [x, y + alto * 0.28, z], color, funde: true });
  p.cilindro({ radio: r * 1.06, alto: 0.014, lados: 12, en: [x, y + alto, z], color: tono(color, 0.9) });
  p.cilindro({ radio: r * 0.82, alto: 0.006, lados: 12, en: [x, y + alto + 0.014, z], color, tinta: false });
  p.caja({ tam: [0.016, alto * 0.38, 0.01], en: [x + r * 0.5, y + alto * 0.66, z + r * 0.9], color, tinta: false });   // chorreón
}

registrar('taller_botes', {
  mundo: 'comun',
  desc: 'Estantería con botes de pintura de colores, tarros de pinceles y rodillos (1,5 × 2,1 m, fondo 0,4). Mira a +Z.',
  op: { ancho: 1.5, alto: 2.1, madera: '#b8854f', semilla: 1 },
}, (o) => {
  const p = new Pieza('taller_botes');
  const r = azar(o.semilla), W = o.ancho, H = o.alto, D = 0.4;
  p.caja({ tam: [W, H, 0.03], en: [0, 0, -D / 2 + 0.02], color: tono(o.madera, 0.7) });
  for (const s of [-1, 1]) p.caja({ tam: [0.05, H, D], en: [s * (W / 2 - 0.025), 0, 0], color: o.madera });
  const ys = [0.08, 0.62, 1.16, 1.68];
  ys.forEach((y, k) => {
    p.caja({ tam: [W - 0.04, 0.04, D], en: [0, y, 0], color: tono(o.madera, 1.08) });
    const top = y + 0.04;
    let x = -W / 2 + 0.17;
    while (x < W / 2 - 0.15) {
      const m = r();
      if (m < 0.68) {
        const rr = r.entre(0.075, 0.1), al = r.entre(0.12, 0.2), c = PAL[Math.floor(r() * PAL.length)];
        bote(p, x, top, r.entre(-0.04, 0.06), c, rr, al);
        if (k < 3 && r() < 0.45) bote(p, x, top + al + 0.02, 0.0, PAL[Math.floor(r() * PAL.length)], rr * 0.9, al * 0.8);
        x += rr * 2 + 0.05;
      } else if (m < 0.86) {            // tarro con pinceles
        p.cilindro({ radio: 0.06, radio2: 0.07, alto: 0.15, lados: 10, en: [x, top, 0.02], color: '#9ad0c9' });
        for (let i = 0; i < 4; i++) { const g = r.entre(-16, 16); p.cilindro({ radio: 0.008, alto: 0.24, lados: 5, en: [x + (i - 1.5) * 0.02, top + 0.1, 0.02], gira: [r.entre(-10, 10), 0, g], color: '#a9703c', tinta: false }); p.esfera({ radio: 0.016, en: [x + (i - 1.5) * 0.02 + Math.sin(g * Math.PI / 180) * -0.24, top + 0.1 + 0.24 * Math.cos(g * Math.PI / 180), 0.02], lados: 6, color: PAL[(i + k) % PAL.length], tinta: false }); }
        x += 0.2;
      } else {                            // rodillo
        p.cilindro({ radio: 0.04, alto: 0.2, lados: 10, en: [x, top + 0.04, 0.03], gira: [0, 0, 90], centro: true, color: '#f4eee0' });
        p.cilindro({ radio: 0.042, alto: 0.06, lados: 10, en: [x + 0.04, top + 0.04, 0.03], gira: [0, 0, 90], centro: true, color: PAL[Math.floor(r() * PAL.length)], funde: true });
        x += 0.28;
      }
    }
  });
  p.caja({ tam: [W, 0.05, D + 0.04], en: [0, H, 0], color: tono(o.madera, 0.85) });
  return p.fin();
});
export default 'taller_botes';
