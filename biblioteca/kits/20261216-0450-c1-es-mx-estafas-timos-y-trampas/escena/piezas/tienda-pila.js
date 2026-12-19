// Torre de tiras de boletos de lotería (0,6 m por defecto, opción n = pisos) con el 4 y el 6 a la vista en cada piso.
// Se apoya en y = 0 (en el mostrador, en la marca). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_pila_boletos', {
  mundo: 'actual',
  desc: 'Torre de fajos de boletos de lotería de 0,6 m (n pisos de 0,6/n, 0,17 × 0,26 m, algo descentrados), cada piso con la combinación «444» roja o «666» azul en la cara que mira a +Z, goma roja y un boleto grande «4 · 6» arriba. Se apoya en y = 0.',
  op: { n: 8, alto: 0.6, semilla: 1 },
}, (o) => {
  const p = new Pieza('tienda_pila_boletos');
  const n = Math.max(2, o.n | 0), h = o.alto / n;
  const cols = ['#fff6dc', '#ffe27a', '#ffd0dc', '#bfe3ff'];
  let y = 0;
  for (let i = 0; i < n; i++) {
    const t = ((i * 37 + o.semilla * 11) % 17) / 17 - 0.5;
    const seis = i % 2 === 1, col = seis ? '#1f56d6' : '#d6221c';
    const gx = t * 0.03;
    p.caja({ tam: [0.17, h * 0.94, 0.26], en: [gx, y, 0], color: cols[(i + (o.semilla | 0)) % cols.length] });
    // goma fina abajo y cara con la combinación grande arriba
    p.caja({ tam: [0.176, h * 0.14, 0.266], en: [gx, y + h * 0.04, 0], color: col, funde: true });
    p.cartel({ tam: [0.15, h * 0.62], texto: seis ? '666' : '444', fondo: '#fff6dc', colorTexto: col, borde: col, en: [gx, y + h * 0.58, 0.1325] });
    y += h;
  }
  // boleto grande encima, doblado hacia delante, con el 4 y el 6
  p.caja({ tam: [0.19, 0.006, 0.27], en: [0, y, 0], gira: [0, 4, 0], color: '#fff6dc' });
  p.cartel({ tam: [0.16, 0.12], texto: '4  6', fondo: '#fff6dc', colorTexto: '#d6221c', borde: '#d6221c', en: [0, y + 0.008, 0.04], gira: [-90, 0, 0] });
  // tiras sueltas colgando de un lado
  for (let k = 0; k < 3; k++) p.caja({ tam: [0.05, 0.003, 0.14 + k * 0.04], en: [0.13 + k * 0.012, 0.01 + k * 0.004, 0.1 - k * 0.07], gira: [0, 12 - k * 15, 0], color: cols[k % cols.length] });
  return p.fin();
});
