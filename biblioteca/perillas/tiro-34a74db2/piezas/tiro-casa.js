// Plató «tiro»: casas fenicias de azotea plana (cubos encalados de 2 a 4 pisos) y un barrio entero de ellas.
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';

const { azar, tono } = util;
const COLORES = ['#f4e9d2', '#efd9b0', '#f2c9a0', '#e9d3c0', '#f7efe0', '#e8c38c', '#f0b98e'];
const TOLDOS = ['#8e3fb0', '#2f9fb8', '#f2c230', '#6a3fc0', '#3fae8a'];

registrar('tiro_casa', {
  mundo: 'medieval',
  desc: 'Casa fenicia de azotea plana: cubo encalado de `pisos` × 3 m con ventanas oscuras, puerta, pretil y, según la semilla, toldo o torrecilla en la azotea. Fachada a +Z.',
  op: { ancho: 4, fondo: 4, pisos: 2, color: null, semilla: 1 },
}, (o) => {
  const r = azar(o.semilla * 7 + 3);
  const p = new Pieza('tiro_casa', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.pisos * 3, c = o.color || r.elige(COLORES);
  const t = tex.enlucido({ color: c, semilla: (o.semilla % 3) + 1 });
  p.caja({ tam: [W, H, D], textura: t });
  // pretil de la azotea
  const pr = tono(c, 0.93);
  p.caja({ tam: [W + 0.1, 0.45, 0.22], en: [0, H, D / 2 - 0.06], color: pr });
  p.caja({ tam: [W + 0.1, 0.45, 0.22], en: [0, H, -D / 2 + 0.06], color: pr, funde: true });
  p.caja({ tam: [0.22, 0.45, D], en: [W / 2 - 0.06, H, 0], color: pr, funde: true });
  p.caja({ tam: [0.22, 0.45, D], en: [-W / 2 + 0.06, H, 0], color: pr, funde: true });
  // cornisa de color en algunas
  if (r() < 0.5) p.caja({ tam: [W + 0.16, 0.18, D + 0.16], en: [0, H - 0.3, 0], color: r.elige(['#c98a4a', '#b9603f', '#7f5fb8', '#2f8fa8']) });
  // puerta y ventanas (fachada +Z)
  const zf = D / 2 + 0.012, osc = '#3a2436';
  const xp = r.entre(-W * 0.25, W * 0.25);
  p.caja({ tam: [0.95, 1.95, 0.05], en: [xp, 0, zf], color: r.elige(['#6b3f2a', '#2f6f8f', '#7a3f8e']) });
  const nv = Math.max(1, Math.round(W / 1.6));
  for (let f = 0; f < o.pisos; f++) for (let i = 0; i < nv; i++) {
    const x = -W / 2 + ((i + 0.5) * W) / nv;
    if (f === 0 && Math.abs(x - xp) < 1) continue;
    if (r() < 0.2) continue;
    const y = f * 3 + (f === 0 ? 1.1 : 0.9);
    const arco = r() < 0.4;
    p.caja({ tam: [0.5, arco ? 1.0 : 0.8, 0.05], en: [x, y, zf], color: osc });
    if (arco) p.caja({ tam: [0.7, 0.12, 0.08], en: [x, y + 1.02, zf], color: tono(c, 0.8) });
    if (r() < 0.3) p.caja({ tam: [0.75, 0.08, 0.25], en: [x, y - 0.08, zf + 0.1], color: tono(c, 0.85) });
  }
  // ventanas laterales (se ven en los planos de tres cuartos)
  for (const s of [1, -1]) for (let f = 0; f < o.pisos; f++) if (r() < 0.6) p.caja({ tam: [0.05, 0.8, 0.5], en: [s * (W / 2 + 0.012), f * 3 + 1, r.entre(-D * 0.25, D * 0.25)], color: osc });
  // azotea
  const az = r();
  if (az < 0.35) { // toldo sobre cuatro palos
    const tc = r.elige(TOLDOS), w = Math.min(2.6, W * 0.6), d = Math.min(2.2, D * 0.6), x0 = r.entre(-W * 0.15, W * 0.15);
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) p.cilindro({ radio: 0.05, alto: 2, en: [x0 + sx * w / 2, H, sz * d / 2], lados: 5, color: '#7a5233' });
    p.caja({ tam: [w + 0.3, 0.08, d + 0.3], en: [x0, H + 2, 0], gira: [0, 0, 4], textura: tex.tela({ color: tc, color2: '#f6eedb', rayas: 3, metros: 1.4 }) });
  } else if (az < 0.6) { // torrecilla o cuarto en la azotea
    const w = W * 0.4, d = D * 0.45, x0 = (r() < 0.5 ? -1 : 1) * (W / 2 - w / 2 - 0.2);
    p.caja({ tam: [w, 2.4, d], en: [x0, H, -D / 2 + d / 2 + 0.2], textura: t });
    p.caja({ tam: [0.45, 0.7, 0.05], en: [x0, H + 1.1, -D / 2 + d + 0.22], color: osc });
    p.caja({ tam: [w + 0.15, 0.2, d + 0.15], en: [x0, H + 2.4, -D / 2 + d / 2 + 0.2], color: pr });
  } else if (az < 0.8) { // tinajas
    for (let i = 0; i < 3; i++) p.pon(hacer('jarra', { tipo: 'anfora', color: r.elige(['#c9683f', '#b5562f', '#d9824a']) }), { en: [r.entre(-W / 3, W / 3), H, r.entre(-D / 3, D / 3)], escala: 0.9 });
  }
  return p.fin();
});

registrar('tiro_barrio', {
  mundo: 'medieval',
  desc: 'Barrio de casas «tiro_casa» repartidas en filas dentro de la zona [x0, z0, x1, z1], fachadas a +Z, pisos entre `pisos` [min, max]. Una sola pieza.',
  op: { zona: [-10, -10, 10, -2], filas: 2, pisos: [2, 3], hueco: 0.4, semilla: 1, libre: [] },
}, (o) => {
  const r = azar(o.semilla * 13 + 1);
  const p = new Pieza('tiro_barrio', { tinta: 'edificio' });
  const [x0, z0, x1, z1] = o.zona, filas = o.filas, fondoFila = (z1 - z0) / filas;
  let k = 0;
  for (let f = 0; f < filas; f++) {
    let x = x0 + r.entre(0, 1.2);
    const zc = z1 - fondoFila * (f + 0.5);
    while (x < x1 - 2.5) {
      const W = Math.min(r.entre(3.2, 5.8), x1 - x), D = Math.min(fondoFila - o.hueco, r.entre(3.5, 5.5));
      const cx = x + W / 2, cz = zc + r.entre(-0.4, 0.4);
      if (!o.libre.some(([lx, lz, lr]) => Math.hypot(cx - lx, cz - lz) < lr)) {
        const pisos = r.entero(o.pisos[0], o.pisos[1]);
        p.pon(hacer('tiro_casa', { ancho: W, fondo: D, pisos, semilla: o.semilla * 31 + k++ }), { en: [cx, 0, cz] });
      }
      x += W + r.entre(0.05, 0.9);
    }
  }
  return p.fin();
});
