// Plató «costa»: el arranque del dique. Una calzada de piedra de `ancho` m que nace en la arena (local z = +2, a ras
// de suelo) y se mete en el mar hacia −Z `largo` m, subiendo despacio hasta `alto` sobre la arena; bordes de escollera,
// montones de piedras y una punta de escombro. Se gira entera con `gira` para apuntarla a la isla.
// La superficie en la distancia s (metros desde el origen hacia −Z) está en y = alto · (s + 2) / (largo + 2).
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

const { azar, tono } = util;

registrar('costa_dique', { mundo: 'medieval', desc: 'Arranque del dique de Tiro: calzada de piedra que sale de la arena hacia −Z, con escollera a los lados y punta de escombro.', op: { largo: 34, ancho: 8, alto: 0.7, color: '#b8a27a', semilla: 4 } }, (o) => {
  const p = new Pieza('costa_dique', { tinta: 'edificio' });
  const r = azar(o.semilla), L = o.largo, A = o.ancho, H = o.alto;
  const yS = (s) => (H * (s + 2)) / (L + 2);
  // núcleo: perfil lateral (s, y) extruido a lo ancho
  const perfil = [[-2, -1.4], [L, -1.4], [L, H], [-2, 0]];
  p.extrusion({ forma: perfil, fondo: A, en: [0, 0, 0], gira: [0, 90, 0], textura: tex.roca({ color: o.color, metros: 3 }) });
  // camino de tierra apisonada encima (1 cm por encima)
  const camino = [[-2, 0.012], [L - 0.5, H + 0.012], [L - 0.5, H + 0.03], [-2, 0.03]];
  p.extrusion({ forma: camino, fondo: A * 0.62, en: [0, 0, 0], gira: [0, 90, 0], textura: tex.tierra({ color: '#d6bd86', metros: 3, piedras: 60, semilla: 2 }), tinta: false });
  // escollera: rocas a los dos lados, medio hundidas
  const roca = (x, s, tam, y, col) => p.pon(hacer('roca', { tam, color: col || tono(o.color, r.entre(0.82, 1.12)), semilla: r.entero(1, 99) }), { en: [x, y, -s], gira: r() * 360 });
  for (const lado of [-1, 1]) {
    for (let s = 0.5; s < L; s += r.entre(1.0, 1.5)) {
      const tam = r.entre(0.9, 1.6);
      roca(lado * (A / 2 + r.entre(-0.1, 0.35)), s, tam, yS(s) - tam * 0.55, null);
      if (r() < 0.45) roca(lado * (A / 2 + r.entre(0.7, 1.3)), s + r.entre(-0.4, 0.4), tam * 0.7, -0.15 - tam * 0.25, tono(o.color, 0.8));
    }
  }
  // punta: escombro que cae al agua (no una caja limpia)
  for (let i = 0; i < 16; i++) {
    const x = r.entre(-A / 2 - 0.5, A / 2 + 0.5), s = L + r.entre(-1.2, 1.8), tam = r.entre(1.0, 2.0);
    roca(x, s, tam, Math.min(H, yS(s)) - tam * 0.5 - Math.max(0, s - L) * 0.4, null);
  }
  // piedras sueltas encima del camino
  for (let i = 0; i < 26; i++) { const s = r.entre(1, L - 2), x = r.entre(-A / 2 + 0.6, A / 2 - 0.6); if (Math.abs(x - 1) < 1.1) continue; roca(x, s, r.entre(0.25, 0.5), yS(s) + 0.01, null); }
  // montones de piedras para echar al agua
  for (const [x, s, n] of [[-2.6, 9, 7], [2.7, 17, 6], [-2.4, 25, 8], [2.4, L - 3, 6]]) {
    for (let k = 0; k < n; k++) roca(x + r.entre(-0.8, 0.8), s + r.entre(-0.8, 0.8), r.entre(0.45, 0.85), yS(s) + (k > n * 0.6 ? 0.35 : 0), null);
  }
  return p.fin();
});
