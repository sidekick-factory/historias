// Pieza «paso_risco»: pared de roca en terrazas de prismas facetados (estratos), de 6-14 m, para las paredes de un desfiladero.
// Su frente mira a +Z; las columnas se reparten en x en [-ancho/2, ancho/2]. Cada columna son 2-3 pisos que se estrechan, de
// colores alternos (estratos claros y oscuros), con peñascos en las cornisas y cascajo al pie. Sin puntas: parece roca, no torre.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar, mezclaColor } = util;

registrar('paso_risco', { mundo: 'medieval', desc: 'Risco de roca en terrazas facetadas (alto 9 m, ancho 8 m por defecto) con peñascos, musgo y cascajo al pie. Sirve de pared de desfiladero.', op: { alto: 9, ancho: 8, fondo: 5, color: '#8a62c8', color2: '#5a74d8', claro: '#c8a2e8', musgo: '#4aa862', semilla: 1, n: 5 } }, (o) => {
  const p = new Pieza('paso_risco', { tinta: 'objeto' });
  const r = azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const k = o.n === 1 ? 0.5 : i / (o.n - 1);
    const x = (k - 0.5) * o.ancho * 0.85 + r.entre(-0.4, 0.4);
    const z = r.entre(-o.fondo * 0.35, o.fondo * 0.3);
    const cresta = 0.62 + 0.38 * Math.sin(Math.PI * (0.1 + 0.8 * k));
    const H = o.alto * cresta * r.entre(0.78, 1.02);
    const R = r.entre(1.15, 1.7) * (o.ancho / 8);
    const pisos = H > o.alto * 0.7 ? 3 : 2;
    let y = 0, rad = R, cx = x, cz = z;
    for (let s = 0; s < pisos; s++) {
      const h = (H / pisos) * r.entre(0.85, 1.15);
      const col = s % 2 ? o.color2 : o.color;
      p.cilindro({ radio: rad, radio2: rad * r.entre(0.82, 0.95), alto: h, en: [cx, y, cz], lados: r() < 0.5 ? 5 : 6, plana: true, gira: [0, r() * 90, 0], color: tono(col, r.entre(0.9, 1.1)) });
      // cornisa clara arriba de cada piso
      p.cilindro({ radio: rad * 0.93, radio2: rad * 0.88, alto: 0.22, en: [cx, y + h - 0.02, cz], lados: 6, plana: true, color: mezclaColor(col, o.claro, 0.45), funde: true });
      y += h; rad *= r.entre(0.84, 0.92); cx += r.entre(-0.3, 0.3); cz += r.entre(-0.1, 0.4);
    }
    // peñasco en lo alto y mancha de musgo en una cornisa
    p.esfera({ radio: rad * 0.85 + 0.15, lados: 6, plana: true, en: [cx + r.entre(-0.3, 0.3), y + rad * 0.3, cz], escala: [1.25, 0.55, 1.05], gira: [0, r() * 360, 0], color: tono(o.color, 1.1) });
    if (r() < 0.6) p.esfera({ radio: R * 0.5, lados: 7, plana: true, media: true, en: [x + r.entre(-0.5, 0.5), H * r.entre(0.3, 0.5), z + R * 0.6], escala: [1.1, 0.6, 0.7], color: o.musgo });
  }
  for (let i = 0; i < 7; i++) {
    p.esfera({ radio: r.entre(0.35, 0.85) * (o.ancho / 8), lados: 6, plana: true, en: [r.entre(-0.55, 0.55) * o.ancho, 0.25, o.fondo * r.entre(0.15, 0.55)], escala: [1.2, 0.7, 1], gira: [0, r() * 360, 0], color: tono(i % 2 ? o.color : o.color2, r.entre(0.75, 1.0)) });
  }
  return p.fin();
});
