// mina_vagoneta — vagoneta de mina cargada de cajas y lienzos sobre un tramo de raíl. Va a lo largo de X (se ve de costado desde +Z).
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';

registrar('mina_vagoneta', { mundo: 'comun', desc: 'Vagoneta de mina (2,0 × 0,95 m, alto ~1,4 con la carga) sobre raíles; `carga: false` la deja vacía. partes.rueda_a / rueda_b.', op: { largo: 2.0, color: '#2f6fb0', carga: true, rail: 5 } }, (o) => {
  const p = new Pieza('mina_vagoneta');
  const L = o.largo, H = 0.75, A = 0.95;
  // raíles y traviesas
  for (let x = -o.rail / 2; x <= o.rail / 2 + 0.01; x += 0.55) p.caja({ tam: [0.14, 0.05, 1.15], en: [x, 0, 0], color: '#7a4a24', tinta: false });
  for (const z of [-0.4, 0.4]) p.caja({ tam: [o.rail, 0.06, 0.06], en: [0, 0.05, z], color: '#8a8fa6' });
  // caja de la vagoneta
  p.caja({ tam: [L, H, A], en: [0, 0.22, 0], color: o.color });
  p.caja({ tam: [L + 0.1, 0.1, A + 0.1], en: [0, 0.22 + H - 0.05, 0], color: '#244f84' });
  p.caja({ tam: [0.1, 0.5, 0.1], en: [-L / 2 - 0.1, 0.3, 0], color: '#3a3d4a' });
  p.caja({ tam: [0.3, 0.06, 0.06], en: [-L / 2 - 0.22, 0.75, 0], color: '#3a3d4a' });
  for (const [i, x] of [[0, -L * 0.3], [1, L * 0.3]]) for (const z of [-A / 2 - 0.03, A / 2 + 0.03]) {
    const rueda = p.parte('rueda_' + 'ab'[i] + (z > 0 ? 'd' : 'i'), { en: [x, 0.2, z] });
    rueda.cilindro({ radio: 0.17, alto: 0.06, gira: [90, 0, 0], centro: true, lados: 12, color: '#33364a' });
  }
  if (o.carga) {
    p.pon(hacer('caja', { tam: [0.8, 0.55, 0.7], color: '#d9a05a' }), { en: [-0.45, 0.22 + H, 0], gira: 6 });
    p.pon(hacer('caja', { tam: [0.7, 0.45, 0.6], color: '#c98a45' }), { en: [0.45, 0.22 + H, 0.05], gira: -8 });
    p.pon(hacer('mina_lienzo', { ancho: 0.55, alto: 0.7, semilla: 4 }), { en: [0.05, 0.22 + H + 0.45, 0.2], gira: [-12, 12, 0] });
    p.esfera({ radio: 0.22, lados: 7, plana: true, en: [0.1, 0.22 + H + 0.05, -0.2], escala: [1.3, 0.8, 1], color: '#f0a58a' });
  }
  return p.fin();
});
