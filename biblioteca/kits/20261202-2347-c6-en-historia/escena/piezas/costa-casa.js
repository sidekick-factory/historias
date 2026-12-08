// Plató «costa»: casa vieja del pueblo de la playa (adobe encalado, azotea plana con vigas que asoman, puerta y ventanucos
// oscuros, toldo opcional). La fachada mira a +Z. `pivote`: 'centro' (el origen en el centro de la base), 'izq' o 'der'
// (el origen en la arista de abajo de ese lado, para que rotation.z la tumbe hacia ese lado: + hacia la izquierda).
// `cuerdas`: lista de puntos [x, y, z] (relativos al origen) adonde van las cuerdas desde la esquina alta del lado del
// pivote; quedan en partes.cuerdas (escóndela cuando la casa caiga). `grietas: true` le pinta grietas.
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

const { azar, tono } = util;

registrar('costa_casa', { mundo: 'medieval', desc: 'Casa vieja de adobe de azotea plana (4 × 3,6 × 3 m), fachada a +Z; pivote en una arista de la base para tumbarla (rotation.z); partes.cuerdas.', op: { ancho: 4, fondo: 3.6, alto: 3, color: '#e8cf9f', toldo: null, pivote: 'centro', cuerdas: null, grietas: false, pisos: 1, semilla: 1 } }, (o) => {
  const p = new Pieza('costa_casa', { tinta: 'edificio' });
  const r = azar(o.semilla), A = o.ancho, F = o.fondo, H = o.alto;
  const ox = o.pivote === 'izq' ? A / 2 : o.pivote === 'der' ? -A / 2 : 0;
  const zf = F / 2;
  p.caja({ tam: [A, H, F], en: [ox, 0, 0], textura: tex.enlucido({ color: o.color, semilla: o.semilla, metros: 2.5 }) });
  // zócalo de piedra
  p.caja({ tam: [A + 0.08, 0.45, F + 0.08], en: [ox, 0, 0], textura: tex.roca({ color: '#b8a27a', metros: 1.5 }), funde: true });
  // azotea: losa y pretil
  p.caja({ tam: [A + 0.24, 0.16, F + 0.24], en: [ox, H, 0], color: tono(o.color, 0.82) });
  p.caja({ tam: [A + 0.24, 0.32, 0.14], en: [ox, H + 0.16, zf + 0.05], color: tono(o.color, 0.95) });
  // segundo cuerpo (una habitación en la azotea)
  if (o.pisos > 1) {
    p.caja({ tam: [A * 0.48, H * 0.7, F * 0.55], en: [ox - A * 0.2, H + 0.16, -F * 0.15], textura: tex.enlucido({ color: tono(o.color, 1.04), semilla: o.semilla + 3, metros: 2.5 }) });
    p.caja({ tam: [A * 0.48 + 0.2, 0.12, F * 0.55 + 0.2], en: [ox - A * 0.2, H + 0.16 + H * 0.7, -F * 0.15], color: tono(o.color, 0.82) });
    p.caja({ tam: [0.45, 0.5, 0.06], en: [ox - A * 0.2, H + 0.75, -F * 0.15 + F * 0.275 + 0.02], color: '#2a1d24' });
  }
  // vigas que asoman por la fachada
  for (let i = 0; i < 5; i++) p.cilindro({ radio: 0.07, alto: 0.4, gira: [90, 0, 0], centro: true, en: [ox - A / 2 + 0.4 + (i * (A - 0.8)) / 4, H - 0.22, zf + 0.14], color: '#6e4a2c', lados: 6 });
  // puerta con dintel de madera y ventanucos
  const xp = ox + (r() < 0.5 ? -1 : 1) * A * 0.16;
  p.caja({ tam: [0.95, 1.95, 0.08], en: [xp, 0, zf + 0.01], color: '#3a2a30' });
  p.caja({ tam: [1.3, 0.16, 0.16], en: [xp, 1.95, zf + 0.04], color: '#7a5230' });
  const xv = xp > ox ? ox - A * 0.3 : ox + A * 0.3;
  p.caja({ tam: [0.5, 0.55, 0.06], en: [xv, 1.45, zf + 0.01], color: '#2a1d24' });
  p.caja({ tam: [0.7, 0.09, 0.14], en: [xv, 1.38, zf + 0.04], color: '#7a5230' });
  // toldo de tela sobre la puerta
  if (o.toldo) {
    p.caja({ tam: [1.8, 0.05, 1.1], en: [xp, 2.25, zf + 0.55], gira: [-16, 0, 0], color: o.toldo });
    for (const s of [-1, 1]) p.cilindro({ radio: 0.04, alto: 2.15, en: [xp + s * 0.85, 0, zf + 1.05], color: '#7a5230', lados: 6 });
  }
  if (o.grietas) {
    // grietas en zigzag (tramos cortos y finos)
    for (const [x0, y0, pasos] of [[ox + A * 0.36, H * 0.92, [[-0.18, -0.3], [0.12, -0.28], [-0.15, -0.3], [0.1, -0.25]]], [ox - A * 0.4, H * 0.9, [[0.15, -0.25], [-0.1, -0.3], [0.14, -0.22]]]]) {
      let x = x0, y = y0;
      for (const [dx, dy] of pasos) {
        const l = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
        p.caja({ tam: [l + 0.03, 0.035, 0.02], centro: true, en: [x + dx / 2, y + dy / 2, zf + 0.012], gira: [0, 0, ang], color: '#4a3326', tinta: false, sombra: false });
        x += dx; y += dy;
      }
    }
    // un trozo de pretil caído
    p.caja({ tam: [0.9, 0.3, 0.4], en: [ox + A * 0.3, 0, zf + 0.6], gira: 14, color: tono(o.color, 0.9) });
  }
  if (o.cuerdas) {
    const c = p.parte('cuerdas', { en: [0, 0, 0] });
    const xa = o.pivote === 'der' ? ox + A / 2 - 0.3 : ox - A / 2 + 0.3;
    for (const q of o.cuerdas) {
      const a = [xa, H + 0.1, zf - 0.1], m = [(a[0] + q[0]) / 2, (a[1] + q[1]) / 2 - 0.12, (a[2] + q[2]) / 2];
      c.tubo({ puntos: [a, m, q], radio: 0.035, color: '#c9a66b', lados: 6 });
    }
  }
  return p.fin();
});

// Montón de escombro de adobe y piedra (para las casas ya derribadas y lo que se lleva al dique).
registrar('costa_escombro', { mundo: 'medieval', desc: 'Montón de escombro de adobe y piedra (~3 m de ancho, 1 m de alto).', op: { ancho: 3, alto: 1, color: '#d9bb88', semilla: 1 } }, (o) => {
  const p = new Pieza('costa_escombro');
  const r = azar(o.semilla), W = o.ancho, H = o.alto;
  p.esfera({ radio: W / 2, media: true, achata: (H * 0.7) / (W / 2), en: [0, -0.02, 0], textura: tex.tierra({ color: tono(o.color, 0.92), metros: 2, piedras: 50 }), lados: 12, plana: true });
  for (let i = 0; i < 16; i++) {
    const a = r() * 6.28, d = r.entre(0, W * 0.42), x = Math.cos(a) * d, z = Math.sin(a) * d * 0.8;
    const y = Math.max(0, H * 0.7 * Math.sqrt(Math.max(0, 1 - (d / (W / 2)) ** 2)) - 0.18);
    if (r() < 0.55) p.caja({ tam: [r.entre(0.35, 0.6), r.entre(0.18, 0.28), r.entre(0.25, 0.4)], en: [x, y, z], gira: [r.entre(-25, 25), r() * 180, r.entre(-25, 25)], color: tono(o.color, r.entre(0.85, 1.12)) });
    else p.pon(hacer('roca', { tam: r.entre(0.35, 0.6), color: tono('#b8a27a', r.entre(0.85, 1.1)), semilla: r.entero(1, 90) }), { en: [x, y - 0.05, z], gira: r() * 360 });
  }
  // una viga rota
  p.cilindro({ radio: 0.08, alto: W * 0.6, gira: [0, 30, 72], centro: true, en: [0.1, H * 0.55, 0.2], color: '#6e4a2c', lados: 6 });
  return p.fin();
});
