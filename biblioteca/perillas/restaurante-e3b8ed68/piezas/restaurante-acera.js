// Acera de piedra con bordillo, alcantarilla y el pasillo de alfombra roja con postes y cuerda que lleva de la puerta
// a la cabeza de la fila. Todo pegado al suelo (1-2 cm). La línea de fachada queda en z = −4,4; el bordillo en z = 2,3.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('rest_acera', {
  mundo: 'comun',
  desc: 'Acera (z −4,4 a 2,3) con bordillo y alcantarilla; alfombra roja con postes y cuerda desde la puerta (x = 0) hasta z = 0,9.',
  op: { largo: 80, z0: -4.4, z1: 2.3, color: '#7d7aa0', alfombra: true, x: 0 },
}, (o) => {
  const p = new Pieza('rest_acera', { tinta: 'suelo' });
  const L = o.largo, A = o.z1 - o.z0, zc = (o.z0 + o.z1) / 2;
  p.plano({ tam: [L, A], en: [0, 0.015, zc], suelo: true, textura: tex.baldosa({ color: o.color, color2: '#6e6b92', junta: '#3d3b5e', n: 5, metros: 4 }) });
  const b = new Pieza('rest_bordillo', { tinta: 'objeto' });
  b.caja({ tam: [L, 0.17, 0.26], en: [0, 0, o.z1 + 0.13], color: '#a09cbd' });
  b.caja({ tam: [L, 0.04, 0.12], en: [0, 0.17, o.z1 + 0.07], color: '#bcb8d8', funde: true });
  for (const x of [-9, 3.5, 11]) {               // rejillas de alcantarilla en la cuneta
    b.caja({ tam: [0.9, 0.02, 0.34], en: [x, 0, o.z1 + 0.5], color: '#1b1b2a' });
  }
  const g = b.fin();
  p.pon(g);
  if (o.alfombra) {
    const x0 = o.x, z0 = -3.9, z1 = 0.95;
    p.plano({ tam: [1.5, z1 - z0], en: [x0, 0.03, (z0 + z1) / 2], suelo: true, textura: tex.alfombra({ color: '#b3202c', borde: '#f2c230', motivo: '#7a1f28' }) });
    const post = new Pieza('rest_postes', { tinta: 'objeto' });
    const n = 5;
    for (const s of [-1, 1]) {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const z = z0 + 0.5 + i * (z1 - z0 - 0.7) / (n - 1), x = x0 + s * 0.95;
        post.cilindro({ radio: 0.14, alto: 0.04, en: [x, 0.0, z], color: '#f2c230', lados: 10 });
        post.cilindro({ radio: 0.03, alto: 0.95, en: [x, 0.04, z], color: '#f2c230', lados: 8 });
        post.esfera({ radio: 0.06, en: [x, 1.01, z], color: '#f2c230', lados: 8 });
        pts.push([x, 0.84, z]);
      }
      for (let i = 0; i < n - 1; i++) {
        const a = pts[i], c = pts[i + 1], m = [(a[0] + c[0]) / 2, 0.7, (a[2] + c[2]) / 2];
        post.tubo({ puntos: [a, m, c], radio: 0.025, lados: 5, color: '#a3162a' });
      }
    }
    p.pon(post.fin());
  }
  return p.fin();
});
