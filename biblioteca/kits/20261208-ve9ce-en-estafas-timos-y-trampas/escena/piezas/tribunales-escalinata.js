// La escalinata del plató «tribunales»: tres tramos de `peldanos` peldaños que suben hacia −Z con dos rellanos, zancas de
// sillares a los lados (con dados para farolas) y la terraza del palacio arriba, con su pretil.
// Con las opciones por defecto: tramo de 4 m (10 × 0,4) que sube 2,5 m; rellanos de 4 m; arriba y = 7,5 desde z = −20.
//   rellano1: y 2,5, z −4..−8 · rellano2: y 5, z −12..−16 · terraza: y 7,5, z −20..−44
import { Pieza, registrar, tex } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('tribunales-escalinata', {
  mundo: 'comun',
  desc: 'Escalinata monumental de tres tramos con rellanos, zancas de sillares y terraza con pretil (sube hacia −Z).',
  op: { ancho: 8, peldanos: 10, tramos: 3, huella: 0.4, contrahuella: 0.25, rellano: 4, color: '#eadfca', piedra: '#d9c39c', terraza: [46, 24] },
}, (o) => {
  const p = new Pieza('tribunales-escalinata', { tinta: 'edificio' });
  const W = o.ancho, n = o.peldanos, hu = o.huella, ch = o.contrahuella, R = o.rellano;
  const H = n * ch, L = n * hu, S = o.tramos * L + (o.tramos - 1) * R, top = o.tramos * H;
  const sill = tex.sillares({ color: o.piedra, junta: tono(o.piedra, 0.6), metros: 2.4 });
  const losa = tex.baldosa({ color: tono(o.color, 1.02), color2: tono(o.color, 0.9), junta: tono(o.color, 0.62), n: 4, metros: 3 });
  for (let f = 0; f < o.tramos; f++) {
    const y0 = f * H, z0 = -f * (L + R);
    for (let i = 0; i < n; i++) p.caja({ tam: [W, y0 + ch * (i + 1), hu], en: [0, 0, z0 - (i + 0.5) * hu], color: tono(o.color, i % 2 ? 0.94 : 1.03) });
    if (f < o.tramos - 1) p.caja({ tam: [W, y0 + H, R], en: [0, 0, z0 - L - R / 2], textura: losa });
  }
  // zancas
  const perfil = [[0, 0], [0, 1.0]];
  for (let f = 0; f < o.tramos; f++) {
    const s0 = f * (L + R);
    perfil.push([s0, f * H + 1.0], [s0 + L, (f + 1) * H + 1.0]);
    if (f < o.tramos - 1) perfil.push([s0 + L + R, (f + 1) * H + 1.0]);
  }
  perfil.push([S + 0.4, top + 1.0], [S + 0.4, 0]);
  const forma = perfil.filter((q, i) => i === 0 || q[0] !== perfil[i - 1][0] || q[1] !== perfil[i - 1][1]);
  for (const sx of [-1, 1]) {
    p.extrusion({ forma, fondo: 0.8, en: [sx * (W / 2 + 0.4), 0, 0], gira: [0, 90, 0], textura: sill });
    // albardilla: una lámina clara sobre la zanca
    for (let f = 0; f < o.tramos; f++) {
      const s0 = f * (L + R), ang = Math.atan2(H, L), lar = Math.hypot(L, H);
      p.caja({ tam: [0.9, 0.1, lar], centro: true, en: [sx * (W / 2 + 0.4), f * H + 1.0 + H / 2 + 0.05, -(s0 + L / 2)], gira: [ang * 57.2958, 0, 0], color: o.color });
      if (f < o.tramos - 1) p.caja({ tam: [0.9, 0.1, R], en: [sx * (W / 2 + 0.4), (f + 1) * H + 1.0, -(s0 + L + R / 2)], color: o.color });
    }
    // dados (pedestales de las farolas)
    for (const [s, y] of dados(o)) {
      p.caja({ tam: [1.05, y, 1.05], en: [sx * (W / 2 + 0.4), 0, -s], textura: sill });
      p.caja({ tam: [1.25, 0.16, 1.25], en: [sx * (W / 2 + 0.4), y, -s], color: o.color });
    }
  }
  // terraza del palacio
  const [TW, TD] = o.terraza;
  for (const sx of [-1, 1]) {
    const w = TW / 2 - W / 2 - 0.8;
    p.caja({ tam: [w, top, 0.6], en: [sx * (W / 2 + 0.8 + w / 2), 0, -S - 0.3], textura: sill });
  }
  p.caja({ tam: [TW, top - 0.02, TD], en: [0, 0, -S - TD / 2 - 0.3], color: tono(o.piedra, 0.85) });
  p.caja({ tam: [TW, 0.02, TD + 0.3], en: [0, top - 0.02, -S - TD / 2 - 0.15], textura: losa });
  // pretil con huecos
  for (const sx of [-1, 1]) {
    const w = TW / 2 - W / 2 - 1.4, huecos = [];
    for (let k = 0; k < Math.floor(w / 0.9); k++) huecos.push({ x: -w / 2 + 0.6 + k * 0.9, y: 0.2, ancho: 0.45, alto: 0.6, arco: true });
    p.muro({ tam: [w, 1.05, 0.35], en: [sx * (W / 2 + 1.4 + w / 2), top, -S - 0.3], huecos, color: o.color });
    p.caja({ tam: [w, 0.12, 0.5], en: [sx * (W / 2 + 1.4 + w / 2), top + 1.05, -S - 0.3], color: tono(o.color, 0.95) });
  }
  return p.fin();
});

/** Dónde van los dados de las farolas: [distancia subiendo, altura de su tapa]. */
export function dados(o = {}) {
  const n = o.peldanos ?? 10, hu = o.huella ?? 0.4, ch = o.contrahuella ?? 0.25, R = o.rellano ?? 4, tr = o.tramos ?? 3;
  const H = n * ch, L = n * hu, S = tr * L + (tr - 1) * R, out = [[0.3, 1.5]];
  for (let f = 1; f < tr; f++) out.push([f * (L + R) - 0.6, f * H + 1.45]);
  out.push([S - 0.1, tr * H + 1.45]);
  return out;
}
