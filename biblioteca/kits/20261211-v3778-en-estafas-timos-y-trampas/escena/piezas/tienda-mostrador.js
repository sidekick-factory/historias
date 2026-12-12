// Mostrador de tienda de esquina: cuerpo naranja, tablero crema, rótulo «TIENDA» en el frente.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_mostrador', {
  mundo: 'actual',
  desc: 'Mostrador de tienda (3,2 × 0,8 m, tablero a 1,0 m) naranja con paneles claros, tablero crema con canto naranja y rótulo azul «TIENDA»; el público delante (+Z), el tendero detrás.',
  op: { largo: 3.2, fondo: 0.8, alto: 1.0, color: '#f07a2a', tablero: '#fff1cc', texto: 'TIENDA' },
}, (o) => {
  const p = new Pieza('tienda_mostrador');
  const L = o.largo, D = o.fondo, H = o.alto, fz = D / 2 - 0.03;
  p.caja({ tam: [L - 0.04, 0.1, D - 0.1], color: '#3b2250' });
  p.caja({ tam: [L, H - 0.16, D - 0.06], en: [0, 0.1, 0], color: o.color });
  p.caja({ tam: [L + 0.14, 0.05, D + 0.12], en: [0, H - 0.06, 0], color: o.tablero });
  p.caja({ tam: [L + 0.14, 0.03, 0.03], en: [0, H - 0.09, D / 2 + 0.06], color: '#c9531a', funde: true });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.9, 0.56, 0.014], en: [s * 1.15, 0.2, fz + 0.007], color: '#ff9a45' });
  }
  p.caja({ tam: [1.4, 0.5, 0.012], en: [0, 0.18, fz + 0.006], color: '#1d3fb5' });
  p.cartel({ tam: [1.28, 0.38], texto: o.texto, fondo: '#2a56d8', colorTexto: '#fff3c4', borde: '#ffd23a', en: [0, 0.44, fz + 0.016] });
  return p.fin();
});
