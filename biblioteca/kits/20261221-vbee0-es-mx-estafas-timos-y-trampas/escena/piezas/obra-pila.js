// Pila de sacos de dinero con fajos de billetes y monedas encima (≈1,6 m de ancho y 1,3 m de alto en reposo).
// Se hace crecer con `escala` desde alFotograma. Mira a +Z.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';
const { azar } = util;

registrar('obra_pila', { mundo: 'dinero', desc: 'Pila de sacos de dinero con fajos y monedas en lo alto (1,6 × 1,3 m); crece con `escala`.', op: { semilla: 3, filas: 3 } }, (o) => {
  const p = new Pieza('obra_pila');
  const r = azar(o.semilla);
  const cap = [
    ['#d2b57a', '#3f7d3a'], ['#c7a467', '#3f7d3a'], ['#dcc088', '#2f6b34'],
  ];
  // capas: 4, 3, 2 sacos (+ fajos y monedas arriba)
  for (let k = 0; k < o.filas; k++) {
    const n = o.filas + 1 - k, y = k * 0.52;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 0.62 + r.entre(-0.04, 0.04), z = r.entre(-0.12, 0.12) + (k % 2) * 0.1;
      const c = cap[(i + k) % 3];
      p.pon(hacer('saco_dinero', { alto: 0.72, color: c[0], colorSimbolo: c[1] }), { en: [x, y, z], gira: r.entre(-16, 16), escala: [1.0, 1.0, 1.0] });
    }
    // sacos de atrás para que no se vea hueco
    for (let i = 0; i < n - 1; i++) p.pon(hacer('saco_dinero', { alto: 0.72, color: cap[(i + 1) % 3][0] }), { en: [(i - (n - 2) / 2) * 0.62, y + 0.1, -0.42], gira: r.entre(160, 200) });
  }
  const ytop = o.filas * 0.52 + 0.02;
  p.pon(hacer('fajos', { n: 8, tam: 0.3, semilla: o.semilla }), { en: [-0.2, ytop - 0.05, 0.05], gira: 18 });
  p.pon(hacer('monedas', { n: 14, tipo: 'monton', radio: 0.07, semilla: o.semilla }), { en: [0.32, ytop, 0.1] });
  return p.fin();
});
