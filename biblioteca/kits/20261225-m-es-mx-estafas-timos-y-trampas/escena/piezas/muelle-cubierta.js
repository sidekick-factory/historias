// Piezas del muelle: cubierta de tablones sobre pilotes, baúles, maletas y gaviotas.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muelle_cubierta', {
  mundo: 'comun',
  desc: 'Cubierta de muelle de tablones sobre pilotes: rectángulo x0..x1, z0..z1 con la cara superior en y = 0, tope de borde y pilotes alrededor.',
  op: { x0: -60, x1: 6, z0: -1.2, z1: 44, parches: true, semilla: 1, bordes: ['n', 'o', 'e'] },
}, (o) => {
  const p = new Pieza('muelle_cubierta', { tinta: 'suelo' });
  const W = o.x1 - o.x0, D = o.z1 - o.z0, cx = (o.x0 + o.x1) / 2, cz = (o.z0 + o.z1) / 2;
  p.caja({ tam: [W, 1.7, D], en: [cx, -1.72, cz], color: '#4a3426' });
  p.plano({ suelo: true, tam: [W, D], en: [cx, 0.0, cz], textura: tex.tablones({ color: '#b08052', tablas: 7, metros: 4.2, vertical: false, semilla: o.semilla }), sombra: false });
  if (o.parches) {
    const tr = [[-3.5, 4, 2.6, 1.6], [-1, 10.5, 3.4, 1.5], [-9, 14, 2.2, 2.4], [2.5, 1, 1.8, 1.4], [-16, 6, 3, 2.4], [-2, -12, 2.6, 2], [1.5, -22, 2, 2.6]];
    tr.forEach(([x, z, a, b], i) => {
      if (x - a / 2 < o.x0 || x + a / 2 > o.x1 || z - b / 2 < o.z0 || z + b / 2 > o.z1) return;
      p.plano({ suelo: true, tam: [a, b], en: [x, 0.012 + i * 0.001, z], textura: tex.tablones({ color: i % 2 ? '#8e6038' : '#c99c66', tablas: 3, metros: 2, vertical: false, semilla: i + 3 }), sombra: false, tinta: false });
    });
  }
  const borde = (x, z, a, b) => p.caja({ tam: [a, 0.2, b], en: [x, 0, z], color: '#3a2a22' });
  const pil = (x, z) => { p.cilindro({ radio: 0.23, alto: 3.4, en: [x, -2.8, z], lados: 8, color: '#3b2a20' }); p.cilindro({ radio: 0.27, alto: 0.12, en: [x, 0.5, z], lados: 8, color: '#2a1d16' }); };
  const L = o.bordes || [];
  if (L.includes('n')) { borde(cx, o.z0 + 0.16, W, 0.32); for (let x = o.x0 + 1; x <= o.x1 - 0.9; x += 4) pil(x, o.z0 + 0.12); }
  if (L.includes('o')) { borde(o.x0 + 0.16, cz, 0.32, D); for (let z = o.z0 + 3; z <= o.z1 - 0.9; z += 4) pil(o.x0 + 0.12, z); }
  if (L.includes('e')) { borde(o.x1 - 0.16, cz, 0.32, D); for (let z = o.z0 + 3; z <= o.z1 - 0.9; z += 4) pil(o.x1 - 0.12, z); }
  return p.fin();
});

registrar('muelle_baul', {
  mundo: 'comun',
  desc: 'Baúl de viaje de 1900 con tapa curva, correas y esquineras de latón (0,95 × 0,6 × 0,55 m). Mira a +Z.',
  op: { ancho: 0.95, alto: 0.6, fondo: 0.55, color: '#7a4a2a', correa: '#2b1d14' },
}, (o) => {
  const p = new Pieza('muelle_baul', { tinta: 'objeto' });
  const W = o.ancho, H = o.alto * 0.62, D = o.fondo;
  p.caja({ tam: [W, H, D], en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: D / 2, alto: W, en: [0, H, 0], gira: [0, 0, 90], lados: 10, color: o.color, escala: [1, (o.alto - H) / (D / 2), 1] });
  for (const x of [-W * 0.3, W * 0.3]) p.caja({ tam: [0.07, H + 0.02, D + 0.03], en: [x, 0, 0], color: o.correa, tinta: false });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.1, 0.1, 0.1], en: [sx * (W / 2 - 0.04), 0, sz * (D / 2 - 0.04)], color: '#d9a93c', tinta: false });
  p.caja({ tam: [0.12, 0.1, 0.03], en: [0, H - 0.18, D / 2 + 0.01], color: '#d9a93c', tinta: false });
  return p.fin();
});

registrar('muelle_maleta', {
  mundo: 'comun',
  desc: 'Maleta de cuero de pie con asa y cierres (0,55 × 0,4 × 0,17 m). Mira a +Z.',
  op: { ancho: 0.55, alto: 0.4, color: '#8a4a26', tumbada: false },
}, (o) => {
  const p = new Pieza('muelle_maleta', { tinta: 'objeto' });
  const W = o.ancho, H = o.alto, D = 0.17;
  p.caja({ tam: [W, H, D], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [W + 0.02, 0.05, D + 0.02], en: [0, H * 0.45, 0], color: '#2b1d14', tinta: false });
  p.tubo({ puntos: [[-0.1, H, 0], [-0.1, H + 0.08, 0], [0.1, H + 0.08, 0], [0.1, H, 0]], radio: 0.018, lados: 5, color: '#2b1d14', curva: false, tinta: false });
  for (const x of [-0.17, 0.17]) p.caja({ tam: [0.05, 0.06, 0.02], en: [x, H * 0.62, D / 2 + 0.005], color: '#d9a93c', tinta: false });
  return p.fin();
});

registrar('muelle_gaviotas', {
  mundo: 'comun',
  desc: 'Tres gaviotas blancas que vuelan en círculos sobre el muelle (radio `radio` en torno a `en`), aleteando.',
  op: { radio: 9, n: 3, tam: 0.5 },
}, (o) => {
  const p = new Pieza('muelle_gaviotas', { tinta: 'objeto' });
  for (let i = 0; i < o.n; i++) {
    const g = p.parte('g' + i, { en: [0, 0, 0] }), k = o.tam;
    g.esfera({ radio: 0.2 * k, achata: 0.55, en: [0, 0, 0], color: '#f6f6f2', lados: 8, tinta: false, sombra: false });
    g.esfera({ radio: 0.09 * k, en: [0.19 * k, 0.05 * k, 0], color: '#f6f6f2', lados: 6, tinta: false, sombra: false });
    g.caja({ tam: [0.1 * k, 0.03 * k, 0.03 * k], en: [0.28 * k, 0.04 * k, 0], color: '#f2a81d', tinta: false, sombra: false });
    for (const s of [-1, 1]) g.caja({ tam: [0.1 * k, 0.03 * k, 0.55 * k], centro: true, en: [0, 0.02 * k, s * 0.32 * k], gira: [s * 10, 0, 0], color: '#ffffff', tinta: false, sombra: false });
  }
  p.anima((t, g) => {
    for (let i = 0; i < o.n; i++) {
      const gr = g.userData.partes['g' + i], a = t * (0.35 + 0.07 * i) + i * 2.1, r = o.radio * (0.7 + 0.25 * i);
      gr.position.set(Math.cos(a) * r, 5.5 + i * 1.3 + Math.sin(t * 1.3 + i) * 0.4, Math.sin(a) * r * 0.7);
      gr.rotation.y = -a - Math.PI / 2 + Math.PI;
      gr.rotation.x = Math.sin(t * 7 + i * 2) * 0.28;
    }
  });
  return p.fin();
});
