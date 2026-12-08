// Montón de escombros de la ciudad vieja: sillares, vigas, tejas rotas, algún trozo de columna.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('costa_escombro', { mundo: 'medieval', desc: 'Montón de escombros (sillares, vigas, tejas, un trozo de columna). `ancho` m, `alto` m; ~1 m de alto por defecto.', op: { ancho: 2.6, alto: 1, semilla: 1, n: 0 } }, (o) => {
  const p = new Pieza('costa_escombro', { tinta: 'objeto' });
  const r = azar(o.semilla * 3 + 1), A = o.ancho / 2;
  const n = o.n || Math.round(o.ancho * 6);
  const piedras = ['#cfc7b4', '#bdb8ae', '#e2d4b4', '#a9a49a'];
  const altura = (x, z) => Math.max(0, 1 - Math.hypot(x / A, z / (A * 0.75))) * o.alto;
  // base de piedras gordas
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * A * 0.92, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.75, y = altura(x, z);
    const k = r.entre(0.7, 1.3) * (0.2 + 0.1 * o.alto);
    const gira = [r.entre(-22, 22), r() * 360, r.entre(-22, 22)];
    const t = r();
    if (t < 0.5) p.caja({ tam: [k * 1.5, k, k * 1.1], en: [x, Math.max(0, y - k * 0.35), z], gira, color: tono(r.elige(piedras), r.entre(0.92, 1.06)) });
    else if (t < 0.75) p.caja({ tam: [0.14, 0.14, k * 4.2], en: [x, Math.max(0.02, y - 0.1), z], gira: [r.entre(-18, 18), r() * 180, r.entre(-14, 14)], color: tono('#8a5a33', r.entre(0.85, 1.15)) });
    else if (t < 0.9) p.caja({ tam: [k * 1.3, 0.07, k * 0.9], en: [x, y, z], gira, color: tono('#d9552f', r.entre(0.85, 1.1)) });
    else p.cilindro({ radio: 0.2, alto: 0.8, en: [x, Math.max(0.15, y * 0.6), z], gira: [r.entre(70, 90), r() * 180, 0], centro: true, lados: 9, color: '#efe8d8' });
  }
  return p.fin();
});
