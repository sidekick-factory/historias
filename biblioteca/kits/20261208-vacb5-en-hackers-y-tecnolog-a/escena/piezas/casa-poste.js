// Poste de madera de la compañía eléctrica (origen en el pie). Travesaño a lo largo de Z; aisladores arriba; transformador.
// `hacia: [dx, dz]` tiende un cable con holgura hasta el siguiente poste (a esa distancia).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('casa_poste', { mundo: 'comun', desc: 'Poste de madera con travesaño, aisladores y transformador (6,4 m). `hacia: [dx, dz]` tiende un cable al siguiente poste.', op: { alto: 6.4, hacia: null, transformador: true } }, (o) => {
  const p = new Pieza('casa_poste');
  const H = o.alto, madera = tex.madera({ color: '#8f5d34' });
  p.cilindro({ radio: 0.17, radio2: 0.12, alto: H, lados: 10, textura: madera });
  // travesaño
  p.caja({ tam: [0.12, 0.12, 1.5], centro: true, en: [0, 4.88, 0], color: '#6c4526' });
  for (const z of [-0.6, 0, 0.6]) p.cilindro({ radio: 0.045, radio2: 0.03, alto: 0.2, en: [0, 4.93, z], lados: 8, color: '#3fb8a8' });
  // arriostre
  p.caja({ tam: [0.07, 0.07, 0.9], centro: true, en: [0.0, 4.55, 0.38], gira: [32, 0, 0], color: '#6c4526' });
  p.caja({ tam: [0.07, 0.07, 0.9], centro: true, en: [0.0, 4.55, -0.38], gira: [-32, 0, 0], color: '#6c4526' });
  // cartelito de peligro
  p.cartel({ texto: '!', tam: [0.3, 0.3], en: [0.0, 2.3, 0.2], fondo: '#ffd23f', colorTexto: '#1a1a22', gira: [0, 0, 0] });
  if (o.transformador) {
    p.cilindro({ radio: 0.34, alto: 0.78, en: [0.38, 5.35, 0], lados: 14, color: '#8a93a3' });
    p.cilindro({ radio: 0.36, alto: 0.07, en: [0.38, 6.1, 0], lados: 14, color: '#4a5262' });
    p.caja({ tam: [0.28, 0.06, 0.06], centro: true, en: [0.2, 5.1, 0], color: '#4a5262' });
  }
  p.cilindro({ radio: 0.2, alto: 0.1, lados: 10, color: '#8a8f99' });
  if (o.hacia) {
    const [dx, dz] = o.hacia, y0 = 4.99;
    const pts = [];
    for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push([dx * t, y0 - 4 * 0.8 * t * (1 - t) - 0.0, dz * t]); }
    p.tubo({ puntos: pts, radio: 0.035, lados: 6, tramos: 60, color: '#1d1d28' });
  }
  return p.fin();
});
