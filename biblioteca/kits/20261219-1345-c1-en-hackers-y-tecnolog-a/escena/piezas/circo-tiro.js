// Circo Máximo: pareja de caballos con yugo, para tirar de un «carro» (corren hacia +X, galopan solos).
import { Pieza, registrar } from '../motor/src/motor.js';

function caballo(p, z, k, color, crin, arnes) {
  const c = p.parte('caballo' + k, { en: [0, 0, z] });
  c.esfera({ radio: 0.46, escala: [1.9, 1.0, 0.85], en: [0, 1.12, 0], color, lados: 12 });
  c.cilindro({ radio: 0.24, radio2: 0.15, alto: 0.9, lados: 8, en: [0.68, 1.2, 0], gira: [0, 0, -32], color, funde: true });   // cuello
  c.caja({ tam: [0.62, 0.27, 0.26], en: [1.34, 1.92, 0], gira: [0, 0, -52], centro: true, color });                             // cabeza
  c.caja({ tam: [0.2, 0.2, 0.22], en: [1.58, 1.74, 0], gira: [0, 0, -52], centro: true, color: '#3a2a3a', funde: true });       // hocico
  for (const s of [-1, 1]) c.cilindro({ radio: 0.05, radio2: 0.008, alto: 0.2, lados: 5, en: [1.12, 2.1, s * 0.09], color });
  c.caja({ tam: [0.1, 0.8, 0.09], en: [0.78, 1.28, 0], gira: [0, 0, -32], color: crin, funde: true });                             // crin
  c.tubo({ puntos: [[-0.85, 1.3, 0], [-1.2, 1.2, 0], [-1.35, 0.75, 0]], radio: 0.07, lados: 6, color: crin });                      // cola
  c.caja({ tam: [0.7, 0.07, 1.0], en: [0.2, 1.57, 0], color: arnes });                                                              // manta
  for (const [lx, lz, n] of [[0.6, 0.2, 'a'], [0.6, -0.2, 'b'], [-0.6, 0.2, 'c'], [-0.6, -0.2, 'd']]) {
    const pata = c.parte('pata_' + n + k, { en: [lx, 0.95, lz] });
    pata.cilindro({ radio: 0.095, radio2: 0.06, alto: 0.95, lados: 7, en: [0, 0, 0], gira: [180, 0, 0], color });
    pata.cilindro({ radio: 0.085, alto: 0.12, lados: 7, en: [0, -0.95, 0], color: '#3a2a3a' });
  }
}

registrar('circo_tiro', {
  mundo: 'comun',
  desc: 'Pareja de caballos (2,6 m de largo, 2,1 de alto) con yugo y timón hacia −X, que galopan solos. Su origen es el yugo: ponla a 3,7 m por delante (+X) del centro de un «carro» y muévela con él.',
  op: { color: '#f5efe2', color2: '#7a3b1e', crin: '#2a2030', arnes: '#d8264f' },
}, (o) => {
  const p = new Pieza('circo_tiro');
  caballo(p, -0.55, 0, o.color, o.crin, o.arnes);
  caballo(p, 0.55, 1, o.color2, '#f5efe2', '#2456c8');
  p.caja({ tam: [0.12, 0.12, 1.5], en: [0.5, 1.8, 0], color: '#6e4a2c' });   // yugo
  p.caja({ tam: [2.2, 0.09, 0.09], en: [-0.6, 0.78, 0], color: '#6e4a2c' }); // timón
  p.anima((t, g) => {
    const v = g.userData.partes;
    for (let i = 0; i < 2; i++) {
      const w = t * 12 + i * 1.6, cab = v['caballo' + i];
      if (!cab) continue;
      cab.position.y = Math.abs(Math.sin(w)) * 0.08;
      for (const [n, ph] of [['a', 0], ['b', 0.5], ['c', 1.9], ['d', 2.4]]) { const pt = v['pata_' + n + i]; if (pt) pt.rotation.z = Math.sin(w + ph) * 0.6; }
    }
  });
  return p.fin();
});
