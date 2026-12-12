// Pila de boletos de lotería (taco apilado) y expositor de dulces para el mostrador.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_boletos', {
  mundo: 'actual',
  desc: 'Pila de boletos de lotería (14 hojas crema, amarillas y rosas, algo torcidas; 0,13 × 0,22 m, ~0,1 de alto) con «$1» en el de arriba. Se apoya en y = 0.',
  op: { n: 14, semilla: 1 },
}, (o) => {
  const p = new Pieza('tienda_boletos');
  const cols = ['#fff6dc', '#ffe27a', '#ffd0dc', '#fff6dc', '#bfe3ff'];
  let top = 0;
  for (let i = 0; i < o.n; i++) {
    const t = ((i * 37 + o.semilla * 11) % 17) / 17 - 0.5;
    p.caja({ tam: [0.13, 0.0065, 0.22], en: [t * 0.012, i * 0.0066 + 0.0005, t * 0.01], gira: [0, t * 14, 0], color: cols[i % cols.length], funde: i > 0 });
    top = i * 0.0066 + 0.007;
  }
  p.caja({ tam: [0.134, 0.0065, 0.05], en: [0, top, 0.075], color: '#e0312a', funde: true });
  p.cartel({ tam: [0.1, 0.1], texto: '$1', fondo: '#fff6dc', colorTexto: '#d6221c', borde: '#fff6dc', en: [0, top + 0.009, -0.03], gira: [-90, 0, 0] });
  p.caja({ tam: [0.016, 0.0065, 0.24], en: [0.0, top * 0.5, 0.0], color: '#e0312a', funde: true });
  return p.fin();
});

registrar('tienda_dulces', {
  mundo: 'actual',
  desc: 'Expositor de dulces de mostrador (0,5 × 0,3 m, 0,22 de alto): bandeja roja con tres filas de golosinas de colores. Se apoya en y = 0.',
  op: { ancho: 0.5 },
}, (o) => {
  const p = new Pieza('tienda_dulces');
  const W = o.ancho, cols = ['#ffd23a', '#e63b3b', '#2f6fe0', '#ff8a2a', '#e8509a', '#8a4fd6', '#ffffff'];
  p.caja({ tam: [W, 0.04, 0.3], color: '#e0312a' });
  for (const s of [-1, 1]) p.caja({ tam: [0.02, 0.1, 0.3], en: [s * (W / 2 - 0.01), 0.04, 0], color: '#e0312a', funde: true });
  for (let f = 0; f < 3; f++) {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const x = -W / 2 + 0.05 + i * ((W - 0.1) / (n - 1));
      p.caja({ tam: [0.058, 0.09 - f * 0.03, 0.07], en: [x, 0.04, -0.1 + f * 0.09], gira: [-10, 0, 0], color: cols[(i * 2 + f * 3) % cols.length] });
    }
  }
  return p.fin();
});
