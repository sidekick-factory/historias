// Bandera francesa del plató «tribunales». `colgada: false` (por defecto) va en un mástil de `alto` m con la tela al
// viento hacia +X; `colgada: true` es un paño vertical colgado de una barra (en = la barra, trasera en z = 0; cuelga
// `largo` m) con las tres franjas a lo largo.
import { Pieza, registrar } from '../motor/src/motor.js';

const AZUL = '#2456c8', BLANCO = '#f6f3ea', ROJO = '#d8283a';

registrar('tribunales-bandera', {
  mundo: 'comun',
  desc: 'Bandera tricolor francesa: en mástil (ondea quieta hacia +X) o colgada de una barra como un paño vertical.',
  op: { alto: 5, colgada: false, ancho: 1.4, largo: 3.2 },
}, (o) => {
  const p = new Pieza('tribunales-bandera');
  if (o.colgada) {
    const w = o.ancho / 3, L = o.largo;
    p.cilindro({ radio: 0.04, alto: o.ancho + 0.3, centro: true, gira: [0, 0, 90], en: [0, 0, 0.06], color: '#c9962f', lados: 8 });
    [AZUL, BLANCO, ROJO].forEach((col, i) => p.caja({ tam: [w, L, 0.03], en: [-o.ancho / 2 + w * (i + 0.5), -L, 0.05], color: col, funde: i > 0 }));
    p.extrusion({ forma: [[-o.ancho / 2, 0], [o.ancho / 2, 0], [0, -0.35]], fondo: 0.03, en: [0, -L, 0.05], color: '#c9962f' });
    return p.fin();
  }
  const H = o.alto, w = o.ancho / 3 * 1.4, h = o.ancho * 0.66;
  p.cilindro({ radio: 0.05, radio2: 0.035, alto: H, color: '#3a3d4a', lados: 8 });
  p.esfera({ radio: 0.08, en: [0, H + 0.04, 0], color: '#c9962f' });
  [AZUL, BLANCO, ROJO].forEach((col, i) => {
    const ola = i === 1 ? 0.12 : 0;
    p.caja({ tam: [w, h, 0.03], en: [0.04 + w * (i + 0.5), H - h - 0.05, ola], gira: [0, i === 1 ? -14 : 10, 0], color: col, funde: i > 0 });
  });
  return p.fin();
});
