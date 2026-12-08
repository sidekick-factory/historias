// Piezas del plató «ciudad»: isla de Tiro en terrazas, tridente del dios del mar y montón de escombros de la brecha.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

// La isla: bloque de piedra (cima a y = 5,98, caras hacia el mar bajo el agua) y dos terrazas que suben hacia el fondo.
registrar('ciudad_isla', { mundo: 'medieval', desc: 'Isla de Tiro en terrazas (x de −25 a 27,5; z de −9,8 a −46): meseta a y=5,98, terraza a 8,5 y terraza alta a 11.', op: { color: '#dcb985', color2: '#e7cf9a' } }, (o) => {
  const p = new Pieza('ciudad_isla', { tinta: 'edificio' });
  p.caja({ tam: [52.5, 6.98, 36], en: [1.25, -1, -27.8], textura: tex.sillares({ color: o.color, metros: 3 }) });
  p.caja({ tam: [44, 2.5, 18], en: [1.25, 5.98, -29], textura: tex.sillares({ color: o.color2, metros: 3 }) });
  p.caja({ tam: [28, 2.5, 11], en: [1.25, 8.48, -33.5], textura: tex.sillares({ color: tono(o.color, 1.05), metros: 3 }) });
  // escalinata al centro de la terraza (hacia la estatua)
  for (let i = 0; i < 4; i++) p.caja({ tam: [5, 0.3 * (i + 1) , 0.6], en: [-8, 5.98, -19.4 + 0.6 * (3 - i)], color: tono(o.color2, 0.95 - i * 0.02) });
  return p.fin();
});

// Tridente (3 m) de la estatua del dios del mar: el palo vertical con tres puntas doradas arriba.
registrar('ciudad_tridente', { mundo: 'medieval', desc: 'Tridente dorado de 3,4 m, palo vertical con tres puntas; base del palo en y=0.', op: { alto: 3.4, color: '#f2c230' } }, (o) => {
  const p = new Pieza('ciudad_tridente');
  const H = o.alto, c = o.color;
  p.cilindro({ radio: 0.06, alto: H, lados: 8, color: tono(c, 0.9) });
  p.caja({ tam: [0.9, 0.09, 0.09], en: [0, H - 0.5, 0], color: c });
  for (const x of [-0.45, 0, 0.45]) p.cilindro({ radio: 0.07, radio2: 0.0, alto: x ? 0.55 : 0.75, lados: 6, en: [x, H - 0.5, 0], color: tono(c, 1.1) });
  for (const x of [-0.45, 0.45]) p.cilindro({ radio: 0.05, alto: 0.4, lados: 6, en: [x, H - 0.6, 0], color: tono(c, 0.95) });
  return p.fin();
});

// Escombros del lienzo caído: sillares y cascotes amontonados (3,2 m de alto en el centro). Mira a +Z; ancho ~6 m.
registrar('ciudad_escombros', { mundo: 'medieval', desc: 'Montón de sillares y cascotes de muralla (6 m de ancho, ~2,5 de alto).', op: { color: '#d8bc8a', semilla: 4, ancho: 6 } }, (o) => {
  const p = new Pieza('ciudad_escombros');
  const r = azar(o.semilla);
  for (let i = 0; i < 46; i++) {
    const u = r.entre(-1, 1), v = r.entre(-0.75, 1);
    const h = Math.max(0, 1 - u * u * 0.9 - Math.max(0, v) * 0.5) * 2.4;
    const k = r.entre(0.5, 1.2);
    const x = u * o.ancho / 2, z = v * 1.8;
    if (i % 3) p.caja({ tam: [0.9 * k, 0.55 * k, 0.6 * k], en: [x, h * r.entre(0, 0.85), z], gira: [r.entre(-30, 30), r() * 360, r.entre(-25, 25)], color: tono(o.color, r.entre(0.78, 1.1)) });
    else p.esfera({ radio: 0.4 * k, lados: 6, plana: true, en: [x, h * r.entre(0, 0.8) + 0.2, z], escala: [1.2, 0.8, 1], gira: [r() * 40, r() * 360, 0], color: tono('#b9a07a', r.entre(0.85, 1.1)) });
  }
  p.caja({ tam: [o.ancho * 0.8, 0.9, 2], en: [0, 0, 0], color: tono(o.color, 0.85) });
  for (let i = 0; i < 3; i++) p.caja({ tam: [0.2, 0.2, 2.2], en: [r.entre(-2, 2), 0.9 + i * 0.3, r.entre(-0.5, 1)], gira: [r.entre(-20, 20), r.entre(-50, 50), r.entre(-30, 30)], color: '#8a5a33' });
  return p.fin();
});

// Contrafuertes y friso de escudos redondos para la cara de un lienzo de muralla (que esté en z = 0, mira a +Z).
registrar('ciudad_fachada', { mundo: 'medieval', desc: 'Adorno de fachada para una muralla (en su eje, cara delantera en z=grosor/2): contrafuertes cada `paso` m y friso de escudos redondos a `y`.', op: { largo: 20, alto: 9, grosor: 1.8, paso: 5, color: '#e0bf86', y: 7.4, c1: '#7b2d8e', c2: '#f2c230' } }, (o) => {
  const p = new Pieza('ciudad_fachada', { tinta: 'edificio' });
  const zf = o.grosor / 2, n = Math.max(1, Math.round(o.largo / o.paso));
  for (let i = 0; i < n; i++) {
    const x = -o.largo / 2 + (i + 0.5) * o.largo / n;
    p.caja({ tam: [1.1, o.alto - 0.5, 0.55], en: [x, 0, zf + 0.27], color: tono(o.color, 0.93) });
    p.caja({ tam: [1.4, 0.4, 0.75], en: [x, 0, zf + 0.37], color: tono(o.color, 0.85) });
    p.caja({ tam: [1.4, 0.35, 0.75], en: [x, o.alto - 0.9, zf + 0.37], color: tono(o.color, 1.08) });
  }
  const m = Math.floor(o.largo / 1.25);
  for (let i = 0; i < m; i++) {
    const x = -o.largo / 2 + (i + 0.5) * o.largo / m;
    p.cilindro({ radio: 0.42, alto: 0.1, en: [x, o.y, zf + 0.06], gira: [90, 0, 0], centro: true, lados: 14, color: i % 2 ? o.c1 : o.c2 });
    p.cilindro({ radio: 0.12, alto: 0.14, en: [x, o.y, zf + 0.1], gira: [90, 0, 0], centro: true, lados: 8, color: '#5d6275' });
  }
  return p.fin();
});

// Merlones sueltos de un adarve (sin parapeto continuo): `xs` = posiciones en x; cara delantera en z = 0, se apoya en y = 0.
registrar('ciudad_merlones', { mundo: 'medieval', desc: 'Merlones sueltos de 0,9 × 0,9 m en las posiciones `xs` (en x), para dejar huecos en el parapeto.', op: { xs: [-1.6, 1.6], color: '#e0bf86' } }, (o) => {
  const p = new Pieza('ciudad_merlones', { tinta: 'edificio' });
  const t = tex.sillares({ color: o.color });
  for (const x of o.xs) p.caja({ tam: [0.9, 0.9, 0.5], en: [x, 0, 0], textura: t });
  return p.fin();
});
