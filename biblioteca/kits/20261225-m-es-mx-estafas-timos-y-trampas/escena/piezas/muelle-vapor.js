// Piezas del muelle: vapor de pasajeros de 1900, pasarela y amarras. Casco negro, chimeneas rojas.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const NEGRO = '#1b1d2a', ROJO = '#d8352b', CREMA = '#f2e8d0', MADERA = '#a9703c', BLANCO = '#f6f0e0';
const G = Math.PI / 180;
const DECK = 2.05;   // cubierta de embarque sobre el muelle (y = 0)

registrar('muelle_vapor', {
  mundo: 'comun',
  desc: 'Vapor de pasajeros de 1900 (42 m): casco negro con franja roja, dos chimeneas rojas con humo, mástiles, botes y ojos de buey. Proa a +X (x = 8), popa en x = -34. Flanco visible en z = lado·4,6 (lado -1 por defecto: para ponerlo con `gira: 90` y que la banda mire a -X). Hundido hasta y = -1,6. Cubierta en y = 2,05; hueco de pasarela en x = `puerta`.',
  op: { humo: true, nombre: 'S.S. ATLANTIC', lado: -1, puerta: -30.8 },
}, (o) => {
  const p = new Pieza('muelle_vapor', { tinta: 'edificio' });
  const f = o.lado, gx = o.puerta;
  const planta = (k = 1) => [[-34, -3.0], [-31, -4.6], [2.5, -4.6], [5, -3.4], [7.4, -1.2], [8, 0], [7.4, 1.2], [5, 3.4], [2.5, 4.6], [-31, 4.6], [-34, 3.0]].map(([x, y]) => [x * k, y * k]);
  const capa = (ya, yb, k, color) => p.extrusion({ forma: planta(k), fondo: yb - ya, en: [0, (ya + yb) / 2, 0], gira: [-90, 0, 0], color });
  capa(-1.9, -1.0, 1.012, '#b3262b');
  capa(-1.0, 1.5, 1, NEGRO);
  capa(1.5, 1.78, 1.015, '#f1ead8');
  capa(1.78, DECK, 0.97, MADERA);
  const seg = (x1, z1, x2, z2, h, y0, color, gr = 0.14) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    p.caja({ tam: [len, h, gr], centro: true, en: [(x1 + x2) / 2, y0 + h / 2, (z1 + z2) / 2], gira: [0, -Math.atan2(z2 - z1, x2 - x1) / G, 0], color });
  };
  const A = DECK, hb = 0.9, zf = f * 4.45, zo = -f * 4.45;
  // amurada blanca; en el flanco, con hueco en x = gx ± 1
  seg(-30.6, zf, gx - 1, zf, hb, A, BLANCO); seg(gx + 1, zf, 2.5, zf, hb, A, BLANCO);
  seg(-30.6, zo, 2.5, zo, hb, A, BLANCO);
  for (const s of [1, -1]) {
    seg(2.5, s * 4.45, 5, s * 3.3, hb, A, BLANCO); seg(5, s * 3.3, 7.3, s * 1.2, hb, A, BLANCO); seg(7.3, s * 1.2, 7.9, 0, hb, A, BLANCO);
    seg(-33, s * 2.9, -30.6, s * 4.45, hb, A, BLANCO);
  }
  seg(-33, -2.9, -33, 2.9, hb, A, BLANCO);
  seg(-30.6, zf, gx - 1, zf, 0.06, A + hb, '#8c5a2e', 0.2); seg(gx + 1, zf, 2.5, zf, 0.06, A + hb, '#8c5a2e', 0.2);
  for (const x of [gx - 1, gx + 1]) p.cilindro({ radio: 0.06, alto: 1.2, en: [x, A, zf], lados: 6, color: BLANCO });
  p.tubo({ puntos: [[gx - 1, A + 0.95, zf], [gx, A + 0.6, zf], [gx + 1, A + 0.95, zf]], radio: 0.03, lados: 4, color: '#2a2a30', tinta: false });
  // franja dorada, ojos de buey y nombre en el flanco
  p.caja({ tam: [40, 0.14, 0.04], en: [-14, 1.1, f * 4.6], color: '#c9a64a', tinta: false, sombra: false });
  for (let x = -31; x < 3; x += 2.1) {
    if (Math.abs(x - gx) < 1.3) continue;
    p.cilindro({ radio: 0.2, alto: 0.05, en: [x, 0.5, f * 4.63], gira: [90, 0, 0], centro: true, lados: 10, color: '#ffe9a8', tinta: false, sombra: false });
  }
  p.cartel({ texto: o.nombre, tam: [5.6, 0.8], fondo: NEGRO, colorTexto: '#f4ead0', borde: '#c9a64a', en: [-13, 0.0 + 0.95, f * 4.63], gira: f < 0 ? [0, 180, 0] : [0, 0, 0] });
  // cubiertas
  p.caja({ tam: [26, 2.8, 6.8], en: [-15.5, A, 0], color: CREMA });
  p.caja({ tam: [26.6, 0.2, 7.2], en: [-15.5, A + 2.8, 0], color: '#a9372b' });
  p.caja({ tam: [17, 2.4, 4.0], en: [-14, A + 3.0, 0], color: CREMA });
  p.caja({ tam: [17.6, 0.2, 4.4], en: [-14, A + 5.4, 0], color: '#8c5a2e' });
  p.caja({ tam: [4.2, 2.6, 4.2], en: [-1.8, A, 0], color: CREMA });
  p.caja({ tam: [3.4, 1.8, 3.4], en: [-1.8, A + 2.6, 0], color: CREMA });
  p.caja({ tam: [4.2, 0.2, 4.2], en: [-1.8, A + 4.4, 0], color: '#8c5a2e' });
  for (const s of [1, -1]) p.caja({ tam: [3.0, 1.0, 0.06], en: [-1.8, A + 2.9, s * 1.72], color: '#25405f', tinta: false });
  for (let x = -27.5; x < -3.5; x += 1.7) p.caja({ tam: [0.9, 0.75, 0.05], en: [x, A + 1.1, f * 3.43], color: '#2b4a78', tinta: false, funde: true, sombra: false });
  for (let x = -21; x < -6; x += 1.7) p.caja({ tam: [0.9, 0.75, 0.05], en: [x, A + 3.7, f * 2.03], color: '#2b4a78', tinta: false, funde: true, sombra: false });
  // chimeneas
  const yc = A + 5.6;
  for (const x of [-11.5, -18.5]) {
    p.cilindro({ radio: 1.7, alto: 5.8, en: [x, yc, 0], lados: 16, color: ROJO });
    p.cilindro({ radio: 1.73, alto: 0.35, en: [x, yc + 2.7, 0], lados: 16, color: BLANCO });
    p.cilindro({ radio: 1.74, alto: 1.1, en: [x, yc + 4.7, 0], lados: 16, color: NEGRO });
    p.cilindro({ radio: 1.2, alto: 0.1, en: [x, yc + 5.78, 0], lados: 14, color: '#0a0a10', tinta: false });
  }
  for (const [x, h] of [[3.4, 17], [-30, 12]]) {
    p.cilindro({ radio: 0.16, radio2: 0.1, alto: h, en: [x, A, 0], lados: 6, color: '#7a5a3a' });
    p.caja({ tam: [0.1, 0.1, 4.2], centro: true, en: [x, A + h * 0.7, 0], color: '#7a5a3a', tinta: false });
  }
  p.tubo({ puntos: [[3.4, A + 16.8, 0], [-3, A + 9, 0], [-11.5, yc + 5.8, 0]], radio: 0.025, lados: 4, color: '#2a2a30', curva: false, tinta: false });
  for (const x of [-24, -20.5, -9, -5.5]) {
    p.caja({ tam: [2.8, 0.7, 1.1], en: [x, A + 3.0 + 0.0 + 0.2 + 0.0, f * 2.85 + 0], color: '#f5f1e6' });
    p.caja({ tam: [2.9, 0.2, 1.2], en: [x, A + 3.9, f * 2.85], color: '#e87a1d' });
  }
  const humo = p.parte('humo', { en: [0, 0, 0] });
  if (o.humo) for (let i = 0; i < 6; i++) humo.esfera({ radio: 1.0, en: [-11.5, yc + 6.2, 0], color: '#a3a8b8', lados: 8, sombra: false, tinta: false });
  p.anima((t, g) => {
    g.userData.partes.humo.children.forEach((c, i) => {
      const u = (t * 0.12 + i / 6) % 1;
      c.position.set(-u * 12, u * 9, 0);
      const s = 0.8 + u * 2.4; c.scale.set(s, s * 0.85, s);
    });
  });
  return p.fin();
});

registrar('muelle_pasarela', {
  mundo: 'comun',
  desc: 'Pasarela de embarque de madera con listones y barandilla. Se construye a lo largo de +Z local: descansillo junto al casco en z = 0 (y = 2,05), rampa desde z = 0,8 hasta el suelo en z = 5,0. Ancho 1,3, eje en x = 0. Para ponerla de lado, `gira: -90` (+Z local pasa a -X).',
  op: { z0: 0.8, y0: 2.05, z1: 5.0, y1: 0.04, ancho: 1.3 },
}, (o) => {
  const p = new Pieza('muelle_pasarela');
  const dz = o.z1 - o.z0, dy = o.y0 - o.y1, len = Math.hypot(dz, dy), ang = Math.atan2(dy, dz);
  const yr = (z) => o.y0 - (z - o.z0) * dy / dz;
  const W = o.ancho, gd = ang / G;
  p.caja({ tam: [W + 0.1, 0.12, 0.95], en: [0, o.y0 - 0.12, 0.35], color: MADERA });
  p.caja({ tam: [W, 0.1, len], centro: true, en: [0, (o.y0 + o.y1) / 2 - 0.06, (o.z0 + o.z1) / 2], gira: [gd, 0, 0], textura: tex.tablones({ color: MADERA, tablas: 4, vertical: false, metros: 1.4 }) });
  for (const sx of [-1, 1]) p.caja({ tam: [0.12, 0.22, len], centro: true, en: [sx * (W / 2 + 0.02), (o.y0 + o.y1) / 2 - 0.12, (o.z0 + o.z1) / 2], gira: [gd, 0, 0], color: '#6e4524' });
  for (let s = 0.4; s < len - 0.3; s += 0.55) {
    const z = o.z0 + s * Math.cos(ang), y = o.y0 - s * Math.sin(ang);
    p.caja({ tam: [W - 0.1, 0.05, 0.07], centro: true, en: [0, y + 0.0, z], gira: [gd, 0, 0], color: '#5b3a1e', tinta: false, funde: true });
  }
  const zr = o.z1 - 1.0;
  for (const sx of [-1, 1]) {
    const x = sx * (W / 2 + 0.08);
    for (let z = o.z0 + 0.3; z <= zr + 0.01; z += 1.3) p.caja({ tam: [0.07, 1.0, 0.07], en: [x, yr(z) - 0.05, z], color: BLANCO });
    const za = o.z0 + 0.3, zc = (za + zr) / 2, L = (zr - za) / Math.cos(ang);
    p.caja({ tam: [0.06, 0.06, L], centro: true, en: [x, yr(zc) + 0.95, zc], gira: [gd, 0, 0], color: '#8c5a2e' });
    p.caja({ tam: [0.03, 0.03, L], centro: true, en: [x, yr(zc) + 0.5, zc], gira: [gd, 0, 0], color: '#d9cba8', tinta: false });
    p.caja({ tam: [0.07, 1.0, 0.07], en: [x, o.y0 - 0.05, 0.05], color: BLANCO });
    p.caja({ tam: [0.06, 0.06, 0.95], centro: true, en: [x, o.y0 + 0.9, 0.35], color: '#8c5a2e' });
  }
  for (const z of [2.6, 4.4]) for (const sx of [-1, 1]) p.cilindro({ radio: 0.05, alto: Math.max(0.1, yr(z) - 0.2), en: [sx * 0.55, 0, z], lados: 6, color: '#4a2f1a' });
  return p.fin();
});

registrar('muelle_amarras', {
  mundo: 'comun',
  desc: 'Bolardos de hierro en el borde del muelle con amarras que suben al casco del vapor y defensas de neumático. Pensado para un casco que corre a lo largo de Z con la banda en x = `casco`: bolardos en x = `x`, en las z de `zs`.',
  op: { zs: [-26, -15, -6], x: 4.2, casco: 5.75 },
}, (o) => {
  const p = new Pieza('muelle_amarras');
  for (const z of o.zs) {
    p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.5, en: [o.x, 0, z], lados: 10, color: '#262833' });
    p.esfera({ radio: 0.24, en: [o.x, 0.55, z], achata: 0.6, lados: 10, color: '#262833' });
    p.tubo({ puntos: [[o.x, 0.5, z], [o.x + 0.6, 1.4, z + 0.5], [o.casco - 0.2, 2.6, z + 1.4], [o.casco, 2.95, z + 2.2]], radio: 0.045, lados: 5, color: '#cdb48a', tinta: false });
    p.cilindro({ radio: 0.34, alto: 0.3, en: [o.casco - 0.15, 0.5, z + 3], gira: [0, 0, 90], centro: true, lados: 10, color: '#14151c' });
  }
  return p.fin();
});
