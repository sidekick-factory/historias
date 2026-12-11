import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from './tienda-comun.js';

const CASACAS = [
  ['#2e5fb8', '#c0392b'], ['#c0392b', '#f2c230'], ['#2a9d6a', '#e8d9b0'], ['#e9a82c', '#2e5fb8'], ['#7a3fa0', '#f2c230'],
  ['#d9622b', '#2a3a6a'], ['#3a7ca5', '#e9a82c'], ['#8f2d56', '#e8d9b0'], ['#5b8a3a', '#c0392b'], ['#e8d9b0', '#2e5fb8'],
];

/** Una casaca colgada: la espalda en z = 0 y el cuello en y = 0 (cuelga hacia abajo). */
function casaca(p, x, yTop, z, color, vuelta, largo, r) {
  const L = [[-0.09, 0], [-0.29, -0.06], [-0.35, -0.2], [-0.38, -0.8 * largo], [-0.3, -0.81 * largo], [-0.27, -0.45], [-0.28, -0.98 * largo]];
  const forma = [...L, ...L.slice().reverse().map(([a, b]) => [-a, b])];
  p.extrusion({ forma, fondo: 0.09, en: [x, yTop, z], color });
  // tira delantera, cuello, puños, botones y hombreras
  p.caja({ tam: [0.07, 0.95 * largo, 0.012], en: [x, yTop - 0.96 * largo, z + 0.047], color: tono(vuelta, 0.9), tinta: false });
  p.caja({ tam: [0.22, 0.07, 0.1], en: [x, yTop - 0.08, z], color: vuelta });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, 0.06, 0.1], en: [x + s * 0.335, yTop - 0.8 * largo, z], color: vuelta });
    p.caja({ tam: [0.12, 0.025, 0.1], en: [x + s * 0.27, yTop - 0.095, z], gira: [0, 0, s * -14], color: '#f2c230', tinta: false });
  }
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.cilindro({ radio: 0.02, alto: 0.012, lados: 8, gira: [90, 0, 0], en: [x + s * 0.045, yTop - 0.2 - i * 0.14 * largo, z + 0.052], color: '#f2c230', tinta: false, centro: true });
}

registrar('tienda_perchero', { mundo: 'comun', desc: 'Perchero largo de ropa usada (riel a 1,95 m, espalda en z = 0, centrado en x): casacas de colores colgadas y, en un extremo, un casco de pincho y dos botas distintas. `accesorios`: "der" | "izq" | null.', op: { largo: 2.6, accesorios: 'der', semilla: 1 } }, (o) => {
  const p = new Pieza('tienda_perchero');
  const L = o.largo, r = azar(o.semilla), RAIL = 1.96;
  const MAD = '#6b4426', LAT = '#c9962f';
  // armazón
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.07, RAIL, 0.07], en: [s * L / 2, 0, 0.04], color: MAD });
    p.caja({ tam: [0.08, 0.05, 0.7], en: [s * L / 2, 0, 0.04], color: MAD });
    p.esfera({ radio: 0.055, en: [s * L / 2, RAIL + 0.05, 0.04], lados: 10, color: LAT, funde: true });
  }
  p.cilindro({ radio: 0.025, alto: L, lados: 8, centro: true, en: [0, RAIL, 0.04], gira: [0, 0, 90], color: LAT });
  p.caja({ tam: [L, 0.04, 0.04], en: [0, 0.3, 0.04], color: MAD });
  // casacas
  const zona = o.accesorios ? L - 0.85 : L - 0.2, x0 = (o.accesorios === 'izq' ? L / 2 - zona : -L / 2) + 0.2;
  const n = Math.max(4, Math.floor(zona / 0.17));
  for (let i = 0; i < n; i++) {
    const [c, v] = CASACAS[(i * 3 + o.semilla) % CASACAS.length];
    const x = x0 + (i + 0.5) * (zona - 0.3) / n + 0.15, z = 0.04 + (i % 3) * 0.075;
    const largo = r.entre(0.78, 1.05);
    casaca(p, x, RAIL - 0.12, z, c, v, largo, r);
    p.cilindro({ radio: 0.012, alto: 0.1, lados: 6, en: [x, RAIL - 0.12, z], color: '#3a3a44', tinta: false });
  }
  // casco de pincho y botas
  if (o.accesorios) {
    const s = o.accesorios === 'der' ? 1 : -1, xc = s * (L / 2 - 0.82), xb = s * (L / 2 - 0.4);
    p.tubo({ puntos: [[xc, RAIL, 0.1], [xc, RAIL - 0.2, 0.1]], radio: 0.008, color: '#3a3a44', curva: false });
    p.torno({ perfil: [[0.0, 0.1], [0.14, 0.07], [0.17, 0.01], [0.2, 0], [0.19, -0.02]], lados: 16, en: [xc, RAIL - 0.42, 0.1], color: '#8e98ab' });
    p.cilindro({ radio: 0.2, radio2: 0.2, alto: 0.03, lados: 16, en: [xc, RAIL - 0.44, 0.1], color: '#2a2a34' });
    p.cilindro({ radio: 0.02, radio2: 0.0, alto: 0.12, lados: 8, en: [xc, RAIL - 0.3, 0.1], color: '#f2c230' });
    p.caja({ tam: [0.06, 0.07, 0.01], centro: true, en: [xc, RAIL - 0.4, 0.3], color: '#f2c230', tinta: false });
    const bota = (x, c, z, h) => {
      p.tubo({ puntos: [[x, RAIL, z], [x, RAIL - 0.3, z]], radio: 0.007, color: '#3a3a44', curva: false });
      p.caja({ tam: [0.13, h, 0.13], en: [x, RAIL - 0.3 - h, z], color: c });
      p.caja({ tam: [0.13, 0.1, 0.28], en: [x, RAIL - 0.3 - h, z + 0.07], color: tono(c, 0.8) });
      p.caja({ tam: [0.135, 0.03, 0.05], en: [x, RAIL - 0.3 - h, z - 0.04], color: '#c9962f', tinta: false });
    };
    bota(xb - 0.09, '#6b3a1c', 0.12, 0.34);
    bota(xb + 0.1, '#d9301f', 0.12, 0.3);
    // un par más al fondo, colgado más bajo
    bota(xb + 0.34, '#1f2230', 0.1, 0.36);
  }
  return p.fin();
});
