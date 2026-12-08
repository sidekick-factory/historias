// finca_cobertizo: el aserradero de la finca. Cobertizo de tablones con tejado nevado, una puerta grande abierta, una ventana
// alta con su rampa (por donde sale el aserrín) y un rótulo «ASERRADERO». Fachada a +Z; la ventana queda a la derecha (x +2,2).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('finca_cobertizo', { mundo: 'comun', desc: 'Aserradero: cobertizo de tablones (7 x 3 m, paredes de 3 m) con tejado nevado, puerta abierta (x -2,2), ventana alta (x +2,2, y 1,4 a 2,4) y rótulo ASERRADERO.', op: { ancho: 7, fondo: 3, alto: 3.0, color: '#b9854f', tejado: '#6c4a3a', rotulo: 'ASERRADERO' } }, (o) => {
  const p = new Pieza('finca_cobertizo', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, t = tex.tablones({ color: o.color });
  p.muro({ tam: [W, H, 0.2], en: [0, 0, D / 2], textura: t, huecos: [{ x: -2.2, y: 0, ancho: 2.2, alto: 2.3 }, { x: 2.2, y: 1.4, ancho: 1.3, alto: 1.0 }] });
  p.muro({ tam: [W, H, 0.2], en: [0, 0, -D / 2], textura: t });
  for (const s of [-1, 1]) p.caja({ tam: [0.2, H, D], en: [s * (W / 2 - 0.1), 0, 0], textura: t });
  p.caja({ tam: [W - 0.4, 0.05, D - 0.2], en: [0, 0.02, 0], color: '#d9b36a', tinta: false });   // suelo con serrín
  // marco de la ventana y su alféizar
  p.caja({ tam: [1.5, 0.08, 0.3], en: [2.2, 1.34, D / 2 + 0.06], color: '#6e4a2c' });
  p.caja({ tam: [1.5, 0.08, 0.14], en: [2.2, 2.4, D / 2 + 0.03], color: '#6e4a2c' });
  // rampa de madera que baja de la ventana hacia el montón
  p.caja({ tam: [1.1, 0.07, 1.7], en: [2.2, 1.0, D / 2 + 0.85], gira: [26, 0, 0], color: '#a9703c' });
  for (const s of [-1, 1]) p.caja({ tam: [0.06, 0.2, 1.7], en: [2.2 + s * 0.56, 1.0, D / 2 + 0.85], gira: [26, 0, 0], color: '#8a5a33' });
  // tejado a dos aguas, cumbrera a lo largo de X
  p.tejado({ tam: [D + 1.0, 1.35, W + 1.0], en: [0, H, 0], gira: [0, 90, 0], color: o.tejado });
  p.tejado({ tam: [D + 0.8, 1.2, W + 0.9], en: [0, H + 0.18, 0], gira: [0, 90, 0], color: '#f4f8ff', funde: true });
  // rótulo y leña apilada contra el lateral
  p.cartel({ texto: o.rotulo, tam: [2.4, 0.34], fondo: '#2b6f4f', colorTexto: '#fff6dc', en: [-2.2, 2.7, D / 2 + 0.12] });
  return p.fin();
});
