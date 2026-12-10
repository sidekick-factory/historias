// Pirámide de oferta: latas apiladas sobre una tarima con cartel. 1 m de ancho, 1,1 m de alto. Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('tienda_pila', { mundo: 'comun', desc: 'Pirámide de latas de oferta sobre tarima con cartel (1,1 m).',
  op: { color: '#e23b3b', color2: '#f2b632', texto: 'SALE', filas: 5, semilla: 1 } }, (o) => {
  const p = new Pieza('tienda_pila');
  const rl = 0.075, hl = 0.17, n = o.filas;
  p.caja({ tam: [n * rl * 2 + 0.18, 0.12, 0.7], color: '#f3e3b0' });
  p.caja({ tam: [n * rl * 2 + 0.2, 0.04, 0.72], en: [0, 0.12, 0], color: o.color2, funde: true });
  for (let f = 0; f < n; f++) {
    const k = n - f, x0 = -(k - 1) * rl;
    for (let i = 0; i < k; i++) for (let z = 0; z < 2; z++)
      p.cilindro({ radio: rl, alto: hl, lados: 9, en: [x0 + i * rl * 2, 0.16 + f * hl, -0.12 + z * 0.24], color: (i + f) % 2 ? o.color : o.color2, funde: i + z > 0 });
  }
  p.cartel({ texto: o.texto, tam: [0.55, 0.22], en: [0, 0.07, 0.365], fondo: o.color, colorTexto: '#fff6a8', borde: '#2a1a2e' });
  return p.fin();
});
