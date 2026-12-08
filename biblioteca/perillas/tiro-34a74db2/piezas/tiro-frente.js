// Plató «tiro»: lo que rompe la cara del mar de un lienzo de muralla: zarpa de sillares a ras de agua con su banda mojada
// y verdín, y escudos redondos colgados bajo las almenas (los de la guarnición, como en la Tiro antigua).
// `decorarFrente(p, o)` lo dibuja en cualquier Pieza (o parte) con el muro centrado en x = 0 y su cara del
// mar en z = grosor / 2; la pieza `tiro_frente` lo pone suelto delante de un lienzo de «muralla» del kit.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;
const ESCUDOS = ['#8e3fb0', '#f2c230', '#2f9fb8', '#f6eedb', '#6a3fc0'];

export function decorarFrente(p, { largo: L, alto: H, grosor: G, color, escudos = true, libre = [], semilla = 1 }) {
  const zf = G / 2;
  // zarpa: hilada saliente de 1,5 m a ras de agua, más oscura abajo (mojada) con una línea de verdín
  p.caja({ tam: [L, 1.5, 0.4], en: [0, -0.2, zf + 0.2], textura: tex.sillares({ color: tono(color, 0.9), filas: 1, columnas: 3, metros: 1.5, semilla: 3 }) });
  p.caja({ tam: [L + 0.04, 0.16, 0.5], en: [0, 1.3, zf + 0.22], color: tono(color, 1.04), funde: true });
  p.caja({ tam: [L + 0.02, 0.7, 0.03], en: [0, -0.05, zf + 0.41], color: tono(color, 0.62), funde: true, tinta: false });
  p.caja({ tam: [L + 0.02, 0.14, 0.03], en: [0, 0.6, zf + 0.415], color: '#5f9a5a', funde: true, tinta: false });
  // escudos redondos bajo las almenas (saltan los huecos de `libre`: estandartes, antorchas)
  if (escudos) {
    const n = Math.max(2, Math.round(L / 1.4)), paso = L / n;
    for (let i = 0; i < n; i++) {
      const x = -L / 2 + (i + 0.5) * paso;
      if (libre.some(([a, b]) => x > a && x < b)) continue;
      const c = ESCUDOS[(i + semilla) % ESCUDOS.length];
      p.cilindro({ radio: 0.42, alto: 0.1, centro: true, en: [x, H - 1.55, zf + 0.06], gira: [90, 0, 0], lados: 14, color: c });
      p.cilindro({ radio: 0.3, alto: 0.04, centro: true, en: [x, H - 1.55, zf + 0.12], gira: [90, 0, 0], lados: 14, color: tono(c, 0.78), funde: true });
      p.esfera({ radio: 0.1, en: [x, H - 1.55, zf + 0.15], lados: 8, color: '#f2c230', funde: true });
    }
  }
}

registrar('tiro_frente', {
  mundo: 'medieval',
  desc: 'Cara del mar de un lienzo de «muralla»: zarpa mojada con verdín, escudos bajo las almenas. Ponla en el mismo sitio y con el mismo largo, alto y grosor que la muralla.',
  op: { largo: 12, alto: 10, grosor: 2.4, color: '#e3c48d', escudos: true, libre: [], semilla: 1 },
}, (o) => {
  const p = new Pieza('tiro_frente', { tinta: 'edificio' });
  decorarFrente(p, o);
  return p.fin();
});
