// Carro de la compra de alambre (0,9 × 0,55 m, alto 1 m) con ruedas y algo de género. Avanza hacia +X (se ve de lado
// desde +Z); gíralo para otro ángulo. partes.rueda_t / rueda_d no se mueven: es atrezo.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('tienda_carro', { mundo: 'comun', desc: 'Carro de la compra de alambre con ruedas y género (0,9 m de largo, 1 m de alto), mira hacia +X.',
  op: { color: '#c9ced8', asa: '#e23b3b', lleno: true, semilla: 1 } }, (o) => {
  const p = new Pieza('tienda_carro');
  const r = util.azar(o.semilla), L = 0.9, A = 0.5, y0 = 0.28, y1 = 0.78;
  // cesta: fondo de rejilla y paredes de varillas
  p.caja({ tam: [L, 0.03, A], en: [0, y0, 0], color: o.color });
  for (const s of [-1, 1]) {
    p.caja({ tam: [L, 0.025, 0.025], en: [0, y1, s * A / 2], color: o.color });
    p.caja({ tam: [L, 0.02, 0.02], en: [0, (y0 + y1) / 2, s * A / 2], color: o.color });
    p.caja({ tam: [0.025, 0.025, A], en: [s * L / 2, y1, 0], color: o.color });
    for (let i = 0; i <= 6; i++) p.caja({ tam: [0.012, y1 - y0, 0.012], en: [-L / 2 + i * L / 6, y0, s * A / 2], color: o.color, tinta: false });
  }
  p.caja({ tam: [0.012, y1 - y0, A], en: [L / 2, y0, 0], color: o.color, tinta: false });
  // asa y patas
  p.tubo({ puntos: [[-L / 2, y1, -A / 2], [-L / 2 - 0.12, y1 + 0.2, -A / 2], [-L / 2 - 0.12, y1 + 0.2, A / 2], [-L / 2, y1, A / 2]], radio: 0.02, curva: false, lados: 6, color: o.asa });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.01, alto: y0, lados: 5, en: [sx * (L / 2 - 0.05), 0.07, sz * (A / 2 - 0.04)], color: o.color, tinta: false });
    p.cilindro({ radio: 0.065, alto: 0.04, lados: 10, gira: [90, 0, 0], centro: true, en: [sx * (L / 2 - 0.05), 0.065, sz * (A / 2 - 0.02)], color: '#2f3340' });
  }
  if (o.lleno) {
    const cols = ['#e23b3b', '#f2b632', '#2fa866', '#2e7fd9', '#ff7a2f'];
    for (let i = 0; i < 4; i++) p.caja({ tam: [0.14, r.entre(0.22, 0.3), 0.1], en: [-0.3 + i * 0.2, y0 + 0.03, r.entre(-0.1, 0.1)], color: cols[i % 5], gira: r.entre(-12, 12) });
    for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.05, alto: 0.12, lados: 9, en: [-0.25 + i * 0.17, y0 + 0.03, r.entre(-0.14, 0.14)], color: cols[(i + 2) % 5] });
  }
  return p.fin();
});
