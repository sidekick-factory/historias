// Cable telefónico negro y grueso con abrazaderas blancas y una cinta amarilla de trecho en trecho (para que se siga a la
// vista sobre el suelo). Ruta en coordenadas del mundo: la pieza se coloca en el origen (sin `en`).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_cable', {
  mundo: 'actual',
  desc: 'Cable telefónico negro grueso (tubo) con abrazaderas; sigue `puntos` [[x,y,z]...] en el mundo.',
  op: { puntos: [[0, 0.04, 0], [1, 0.04, 0]], radio: 0.042, color: '#15151d', cintas: 5 },
}, (o) => {
  const p = new Pieza('guarida_cable');
  p.tubo({ puntos: o.puntos, radio: o.radio, lados: 8, color: o.color, tramos: o.puntos.length * 10 });
  p.tubo({ puntos: o.puntos.map(([x, y, z]) => [x, y + o.radio * 0.55, z]), radio: o.radio * 0.28, lados: 5, color: '#4b4b6a', funde: true, sombra: false });   // brillo
  // cintas de colores sobre el cable (visibles desde arriba y de frente)
  const n = o.cintas;
  for (let i = 1; i <= n; i++) {
    const k = i / (n + 1) * (o.puntos.length - 1), a = Math.floor(k), f = k - a;
    const A = o.puntos[a], B = o.puntos[Math.min(a + 1, o.puntos.length - 1)];
    const x = A[0] + (B[0] - A[0]) * f, y = A[1] + (B[1] - A[1]) * f, z = A[2] + (B[2] - A[2]) * f;
    const ang = Math.atan2(B[0] - A[0], B[2] - A[2]) * 180 / Math.PI;
    p.caja({ tam: [o.radio * 2.7, o.radio * 2.7, 0.07], en: [x, y, z], centro: true, gira: [0, ang, 0], color: i % 2 ? '#ffd23f' : '#ff4f81' });
  }
  return p.fin();
});
