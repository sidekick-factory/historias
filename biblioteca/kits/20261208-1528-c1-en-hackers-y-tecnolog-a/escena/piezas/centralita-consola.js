// Consola de operadora (1,4 × 0,7 m, 1,0 m de alto): mueble con panel inclinado lleno de clavijas y bombillitas. Frente a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('centralita_consola', { mundo: 'actual', desc: 'Consola de operadora con panel inclinado de clavijas y bombillitas (1,4 × 0,7 m, 1 m de alto). Frente a +Z.', op: { ancho: 1.4, color: '#7a4a28', panel: '#2a3050', semilla: 1 } }, (o) => {
  const p = new Pieza('centralita_consola'), r = azar(o.semilla), w = o.ancho;
  p.caja({ tam: [w, 0.78, 0.7], color: o.color });
  p.caja({ tam: [w + 0.06, 0.04, 0.76], en: [0, 0.78, 0], color: '#d9b27a' });
  const pan = p.parte('panel', { en: [0, 0.82, -0.05], gira: [-62, 0, 0] });                    // panel levantado hacia atrás
  pan.caja({ tam: [w - 0.1, 0.5, 0.05], color: o.panel });
  const cols = Math.floor((w - 0.3) / 0.115), cx = -((cols - 1) * 0.115) / 2;
  for (let f = 0; f < 3; f++) for (let c = 0; c < cols; c++) {
    const y = 0.1 + f * 0.13, x = cx + c * 0.115, on = r() < 0.4;
    pan.cilindro({ radio: 0.026, alto: 0.02, gira: [90, 0, 0], en: [x, y, 0.06], color: '#9aa3b2', lados: 8, centro: true });
    if (f < 2) pan.esfera({ radio: 0.022, en: [x, y + 0.055, 0.06], ...(on ? { emite: ['#ff4b3a', '#ffd23f', '#3dffb0'][c % 3], fuerza: 3 } : { color: '#3a3f56' }), tinta: false });
  }
  for (let c = 0; c < 4; c++) p.cilindro({ radio: 0.024, alto: 0.12, gira: [0, 0, 0], en: [-0.4 + c * 0.27, 0.82, 0.22], color: c % 2 ? '#d6283a' : '#2a57c9', lados: 8 });   // clavijas en la mesa
  return p.fin();
});
