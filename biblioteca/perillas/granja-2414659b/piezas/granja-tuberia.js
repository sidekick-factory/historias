// Tubería de la granja de tanques: tramos rectos (los `puntos` en ejes X, Y o Z), bridas, soportes al suelo y, si se
// pide, tramos de aceite dorado que se encienden.
//
// Encender los tramos desde un plano (están ocultos en reposo; el motor los vuelve a ocultar en cada fotograma):
//   alFotograma: (tl, { piezas }) => {
//     const P = piezas.tubo23.userData.partes;
//     for (let k = 0; k < 6; k++) P['tramo' + k].visible = tl > 0.3 + k * 0.28;   // el aceite avanza de t2 a t3
//   }
// (tramo0 es el del lado de `puntos[0]`; para que se apague al pasar: visible = tl > a && tl < a + 0.6).
import { Pieza, registrar } from '../motor/src/motor.js';

const giroDe = (a, b) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]].map(Math.abs);
  if (d[0] >= d[1] && d[0] >= d[2]) return [0, 0, 90];
  if (d[2] >= d[1]) return [90, 0, 0];
  return [0, 0, 0];
};

registrar('granja_tuberia', {
  mundo: 'comun',
  desc: 'Tubería industrial por `puntos` (coordenadas de la pieza, en tramos rectos por los ejes) con bridas, soportes al suelo y una válvula roja opcional (`valvula`: fracción del largo). `tramos: n` añade n tramos de aceite dorado que emiten (partes.tramo0..n-1, ocultos en reposo: visible = true los enciende).',
  op: { puntos: [[0, 1.2, 0], [6, 1.2, 0]], radio: 0.16, color: '#9aa3b2', tramos: 0, oro: '#ffc21a', bridas: 1.5, soportes: 3.5, valvula: null },
}, (o) => {
  const p = new Pieza('granja_tuberia');
  const P = o.puntos, r = o.radio;
  p.tubo({ puntos: P, radio: r, curva: false, lados: 12, color: o.color });
  const segs = []; let L = 0;
  for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); segs.push({ a, b, d, l0: L }); L += d; }
  const en = (s) => { for (const g of segs) if (s <= g.l0 + g.d + 1e-6) { const k = (s - g.l0) / g.d; return { pt: [0, 1, 2].map((i) => g.a[i] + (g.b[i] - g.a[i]) * k), g }; } const g = segs[segs.length - 1]; return { pt: g.b, g }; };
  // juntas en los codos
  for (let i = 1; i < P.length - 1; i++) p.esfera({ radio: r * 1.18, en: P[i], color: o.color, funde: true });
  // bridas
  if (o.bridas) for (let s = o.bridas * 0.5; s < L - 0.2; s += o.bridas) { const { pt, g } = en(s); p.cilindro({ radio: r * 1.38, alto: 0.09, lados: 12, en: pt, gira: giroDe(g.a, g.b), centro: true, color: '#6f7889' }); }
  // soportes: en los tramos horizontales que van en alto
  if (o.soportes) for (const g of segs) {
    if (Math.abs(g.b[1] - g.a[1]) > 0.01 || g.a[1] < r + 0.25) continue;
    const n = Math.max(1, Math.round(g.d / o.soportes));
    for (let j = 0; j < n; j++) {
      const k = (j + 0.5) / n, x = g.a[0] + (g.b[0] - g.a[0]) * k, z = g.a[2] + (g.b[2] - g.a[2]) * k, y = g.a[1] - r;
      p.caja({ tam: [0.5, 0.12, 0.5], en: [x, 0.01, z], color: '#b7b2ad' });
      p.caja({ tam: [0.1, y - 0.12, 0.1], en: [x, 0.12, z], color: '#4a5266', funde: true });
      p.caja({ tam: [r * 2.6, 0.06, r * 2.6], en: [x, y - 0.06, z], color: '#4a5266', funde: true });
    }
  }
  // válvula roja de volante
  if (o.valvula != null) {
    const { pt } = en(L * o.valvula);
    p.cilindro({ radio: r * 1.25, alto: r * 2.2, lados: 12, en: pt, gira: giroDe(segs[0].a, segs[0].b), centro: true, color: '#5b6478' });
    p.cilindro({ radio: 0.04, alto: 0.45, lados: 6, en: [pt[0], pt[1] + r, pt[2]], color: '#3f4254' });
    p.tubo({ puntos: Array.from({ length: 17 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return [pt[0] + Math.cos(a) * 0.3, pt[1] + r + 0.45, pt[2] + Math.sin(a) * 0.3]; }), radio: 0.045, lados: 6, cerrado: true, color: '#e0302c' });
    for (const g of [0, 60, 120]) p.caja({ tam: [0.6, 0.05, 0.05], en: [pt[0], pt[1] + r + 0.43, pt[2]], gira: [0, g, 0], color: '#e0302c', funde: true });
  }
  // tramos de aceite que se encienden
  const n = o.tramos || 0;
  for (let k = 0; k < n; k++) {
    const s0 = (L * k) / n + 0.03, s1 = (L * (k + 1)) / n - 0.03;
    const pts = [en(s0).pt];
    for (const g of segs) if (g.l0 > s0 && g.l0 < s1) pts.push(g.a);
    pts.push(en(s1).pt);
    const t = p.parte('tramo' + k, { en: [0, 0, 0] });
    t.tubo({ puntos: pts, radio: r * 1.14, curva: false, lados: 12, color: o.oro, emite: '#ffb300', fuerza: 1.9, tinta: false, sombra: false });
  }
  const g = p.fin();
  for (let k = 0; k < n; k++) g.userData.partes['tramo' + k].visible = false;
  return g;
});
