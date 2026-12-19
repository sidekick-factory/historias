// Casa de ladrillo de Nueva York hacia 1849: tres o cuatro pisos, planta baja de tienda (rótulo, escaparate, toldo, puerta)
// o de vivienda con escalinata y barandilla, ventanas con dintel, postigos y cornisa. La fachada mira a +Z; el centro de la
// huella está en (0, 0, 0): fachada en z = fondo/2. Para la fila del lado contrario de la calle, gíralas 180 grados.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

const G = 180 / Math.PI;

registrar('calle_casaladrillo', {
  mundo: 'comun',
  desc: 'Casa de ladrillo neoyorquina de 1849 (tienda o vivienda con escalinata), 3-4 pisos, cornisa, tejado con buhardillas, chimeneas.',
  op: {
    ancho: 6, fondo: 8, pisos: 3, color: '#b4452f', piedra: '#efe2c4', marco: '#2d5a3a', tienda: true, rotulo: 'SOMBRERERO',
    colorRotulo: '#243f7a', colorLetra: '#fff0c0', colorTienda: '#243f7a', toldo: '#c0392b', toldo2: '#f6eedb',
    emblema: null, tejado: 'dos_aguas', colorTejado: '#4d5f86', chimeneas: 2, bandera: false, luces: 0, semilla: 1,
  },
}, (o) => {
  const p = new Pieza('calle_casaladrillo', { tinta: 'edificio' });
  const r = azar(o.semilla * 7 + 3);
  const W = o.ancho, D = o.fondo, zf = D / 2;
  const hb = o.tienda ? 3.7 : 4.0, hp = 3.0, n = o.pisos;
  const H = hb + (n - 1) * hp;
  const ladr = tex.ladrillo({ color: o.color, metros: 1.6, semilla: o.semilla });
  const PIEDRA = o.piedra, PIEDRA_OSC = tono(o.piedra, 0.78);

  // --- el cuerpo ---
  p.caja({ tam: [W, H, D], textura: ladr });
  // zócalo de piedra y esquineros
  p.caja({ tam: [W + 0.08, 0.55, D + 0.08], color: tono(PIEDRA, 0.86) });
  for (const s of [-1, 1]) p.caja({ tam: [0.34, H, 0.16], en: [s * (W / 2 - 0.1), 0, zf + 0.02], color: PIEDRA, funde: false });

  // --- cornisa y cinta entre pisos ---
  for (let i = 1; i < n; i++) p.caja({ tam: [W, 0.14, 0.1], en: [0, hb + (i - 1) * hp - 0.07, zf + 0.04], color: PIEDRA });
  p.caja({ tam: [W + 0.5, 0.3, 0.62], en: [0, H, zf - 0.2], color: PIEDRA });
  p.caja({ tam: [W + 0.3, 0.22, 0.4], en: [0, H - 0.22, zf - 0.1], color: tono(PIEDRA, 0.9) });
  const nm = Math.round(W / 0.62);
  for (let i = 0; i < nm; i++) p.caja({ tam: [0.2, 0.28, 0.3], en: [-W / 2 + 0.31 + i * ((W - 0.62) / (nm - 1)), H - 0.5, zf + 0.04], color: tono(PIEDRA, 0.8) });

  // --- planta baja ---
  const lado = r.signo();           // de qué lado va la puerta
  if (o.tienda) {
    const zs = zf + 0.06;
    const ctd = o.colorTienda, madera = tono(ctd, 1.0);
    const uw = W - 0.7;             // ancho útil entre pilastras
    p.caja({ tam: [W + 0.06, 0.45, 0.14], en: [0, 0, zs], color: tono(PIEDRA, 0.8) });
    for (const s of [-1, 1]) p.caja({ tam: [0.5, hb - 0.45, 0.18], en: [s * (W / 2 - 0.3), 0.45, zs + 0.02], color: madera });
    // friso del rótulo
    p.caja({ tam: [W - 0.1, 0.85, 0.16], en: [0, hb - 0.85, zs + 0.02], color: madera });
    p.cartel({ texto: o.rotulo, tam: [W - 0.85, 0.62], en: [0, hb - 0.74, zs + 0.115], fondo: o.colorRotulo, colorTexto: o.colorLetra, borde: tono(PIEDRA, 0.9) });
    // puerta
    const pw = 1.05, px = lado * (uw / 2 - pw / 2 - 0.05);
    p.caja({ tam: [pw + 0.2, 2.3, 0.12], en: [px, 0.12, zs], color: tono(ctd, 0.7) });
    p.caja({ tam: [pw, 2.15, 0.1], en: [px, 0.12, zs + 0.05], textura: tex.tablones({ color: tono(ctd, 1.05), tablas: 3, metros: 1.1 }) });
    p.caja({ tam: [pw * 0.62, 1.0, 0.04], en: [px, 1.0, zs + 0.11], color: '#f3c875', emite: '#ffb85a', fuerza: 0.45 });
    p.esfera({ radio: 0.055, en: [px + lado * -pw * 0.36, 1.1, zs + 0.14], lados: 8, color: '#f2c230' });
    p.caja({ tam: [pw + 0.4, 0.12, 0.5], en: [px, 0, zf + 0.25], color: PIEDRA_OSC });
    // escaparate
    const ww = uw - pw - 0.55;
    const cx = (lado > 0 ? -uw / 2 + ww / 2 : uw / 2 - ww / 2);
    const wy = 0.75, wh = hb - 0.85 - 0.75 - 0.55;
    p.caja({ tam: [ww + 0.22, wh + 0.22, 0.1], en: [cx, wy - 0.11, zs + 0.01], color: tono(ctd, 0.7) });
    p.caja({ tam: [ww, wh, 0.05], en: [cx, wy, zs + 0.07], color: '#ffd68a', emite: '#ffb85a', fuerza: 0.6 });
    for (let i = 1; i < 4; i++) p.caja({ tam: [0.06, wh, 0.07], en: [cx - ww / 2 + (ww * i) / 4, wy, zs + 0.1], color: tono(ctd, 1.1) });
    p.caja({ tam: [ww, 0.06, 0.07], en: [cx, wy + wh * 0.62, zs + 0.1], color: tono(ctd, 1.1) });
    // género en el escaparate (siluetas oscuras y de colores)
    const gcols = ['#2a1d1d', '#7a1f2b', '#2d5a3a', '#e8a31a', '#3a2a4a', '#2a1d1d'];
    for (let i = 0; i < 5; i++) {
      const gx = cx - ww / 2 + 0.28 + i * ((ww - 0.56) / 4), c = gcols[(i + o.semilla) % gcols.length];
      if (o.emblema === 'sombrero') { p.cilindro({ radio: 0.14, alto: 0.34, en: [gx, wy + 0.28 + (i % 2) * 0.55, zs + 0.13], lados: 10, color: c }); p.cilindro({ radio: 0.24, alto: 0.04, en: [gx, wy + 0.28 + (i % 2) * 0.55, zs + 0.13], lados: 12, color: c }); }
      else p.caja({ tam: [0.28, 0.5 + (i % 3) * 0.18, 0.12], en: [gx, wy + 0.2, zs + 0.13], color: c });
    }
    p.caja({ tam: [ww, 0.07, 0.3], en: [cx, wy + 0.2, zs + 0.2], color: tono(ctd, 0.9) });
    // toldo rayado sobre el escaparate
    const ay = hb - 0.95, tl = tex.tela({ color: o.toldo, color2: o.toldo2, rayas: Math.max(4, Math.round(W * 1.2)), metros: W / 3 });
    p.caja({ tam: [W - 0.45, 0.05, 1.25], centro: true, en: [0, ay - 0.16, zs + 0.7], gira: [-14, 0, 0], textura: tl });
    p.caja({ tam: [W - 0.45, 0.22, 0.04], en: [0, ay - 0.56, zs + 1.27], textura: tl });
    // emblema que cuelga de un brazo de hierro (sombrero, tijeras, pipa)
    if (o.emblema) {
      const sx = (W / 2 - 0.45) * (lado > 0 ? -1 : 1), ey = hb + 0.55, zb = zs + 0.95, hierro = '#1d1f2a';
      p.caja({ tam: [0.14, 0.5, 0.1], en: [sx, ey + 0.2, zs + 0.04], color: hierro });
      p.caja({ tam: [0.09, 0.09, 1.0], en: [sx, ey + 0.62, zs + 0.52], color: hierro });
      p.caja({ tam: [0.05, 0.4, 0.05], en: [sx, ey + 0.28, zb], color: hierro });
      if (o.emblema === 'sombrero') {
        p.cilindro({ radio: 0.46, alto: 0.07, en: [sx, ey - 0.18, zb], lados: 16, color: '#241a22' });
        p.cilindro({ radio: 0.29, alto: 0.7, en: [sx, ey - 0.14, zb], lados: 16, color: '#241a22' });
        p.cilindro({ radio: 0.3, alto: 0.1, en: [sx, ey + 0.0, zb], lados: 16, color: '#c0392b' });
      } else if (o.emblema === 'tijeras') {
        p.caja({ tam: [0.09, 1.3, 0.05], centro: true, en: [sx - 0.1, ey + 0.0, zb], gira: [0, 0, 14], color: '#c9ced8' });
        p.caja({ tam: [0.09, 1.3, 0.05], centro: true, en: [sx + 0.1, ey + 0.0, zb], gira: [0, 0, -14], color: '#c9ced8' });
        for (const s of [-1, 1]) p.cilindro({ radio: 0.2, alto: 0.06, centro: true, en: [sx + s * 0.3, ey - 0.78, zb], gira: [90, 0, 0], lados: 12, color: '#e8a31a' });
      } else {
        p.cilindro({ radio: 0.1, alto: 1.0, centro: true, en: [sx, ey - 0.25, zb], gira: [0, 0, 90], lados: 8, color: '#8a4a22' });
        p.cilindro({ radio: 0.2, alto: 0.34, en: [sx + 0.58, ey - 0.25, zb], lados: 10, color: '#4a2a18' });
        p.cilindro({ radio: 0.045, radio2: 0.11, alto: 0.3, en: [sx - 0.65, ey - 0.4, zb], lados: 8, color: '#2a1d1d' });
      }
    }
  } else {
    // vivienda: sótano con reja, escalinata y puerta alta con montante
    const zs = zf;
    const pw = 1.15, px = lado * (W / 2 - 1.15);
    const ysu = 1.32;
    for (let k = 0; k < 6; k++) p.caja({ tam: [pw + 0.9, 0.22 * (k + 1), 0.34], en: [px, 0, zs + 1.9 - k * 0.34], color: tono(PIEDRA, 0.9 - k * 0.0) });
    p.caja({ tam: [pw + 0.9, ysu, 0.4], en: [px, 0, zs + 0.2], color: tono(PIEDRA, 0.86) });
    // barandilla de hierro
    for (const s of [-1, 1]) {
      const xs = px + s * (pw / 2 + 0.38);
      p.tubo({ puntos: [[xs, 1.12, zs + 1.95], [xs, ysu + 0.92, zs + 0.3]], radio: 0.03, lados: 5, curva: false, color: '#1d1f2a' });
      for (let k = 0; k < 6; k++) p.cilindro({ radio: 0.02, alto: 0.78, en: [xs, 0.22 * (k + 1), zs + 1.9 - k * 0.34], lados: 5, color: '#1d1f2a' });
    }
    p.caja({ tam: [pw + 0.6, 0.12, 0.7], en: [px, ysu, zs + 0.35], color: PIEDRA });
    // puerta
    const dz = zs + 0.05, hd = 2.4;
    p.caja({ tam: [pw + 0.5, hd + 0.5, 0.14], en: [px, ysu, dz], color: PIEDRA });
    p.caja({ tam: [pw + 0.74, 0.22, 0.2], en: [px, ysu + hd + 0.45, dz + 0.02], color: tono(PIEDRA, 0.86) });
    p.caja({ tam: [pw, hd - 0.4, 0.1], en: [px, ysu, dz + 0.09], textura: tex.tablones({ color: tono(o.marco, 0.9), tablas: 2, metros: 1.1 }) });
    p.cilindro({ radio: pw / 2, alto: 0.1, en: [px, ysu + hd - 0.4, dz + 0.09], gira: [90, 0, 0], arco: 180, lados: 14, color: '#f3c875', emite: '#ffb85a', fuerza: 0.5 });
    p.esfera({ radio: 0.06, en: [px + (lado > 0 ? -pw * 0.35 : pw * 0.35), ysu + 1.1, dz + 0.18], lados: 8, color: '#f2c230' });
    // ventanas de sótano con reja y de planta baja
    const nv = Math.max(2, Math.round(W / 2.0));
    for (let i = 0; i < nv; i++) {
      const vx = -W / 2 + (W / nv) * (i + 0.5);
      if (Math.abs(vx - px) < pw / 2 + 0.95) continue;
      p.caja({ tam: [0.8, 0.5, 0.05], en: [vx, 0.5, zs + 0.03], color: '#243a52' });
      for (let k = 0; k < 4; k++) p.caja({ tam: [0.03, 0.5, 0.05], en: [vx - 0.3 + k * 0.2, 0.5, zs + 0.07], color: '#1d1f2a' });
    }
  }

  // --- ventanas de los pisos altos ---
  const nv = Math.max(2, Math.round(W / 1.9)), av = W / nv;
  const post = [o.marco, tono(o.marco, 0.8)];
  const colBuhi = ['#6f93c4', '#f0c27a', '#6f93c4', '#8fb0d8'];
  for (let f = (o.tienda ? 1 : 0); f < n; f++) {
    const y0 = f === 0 ? hb * 0.45 : hb + (f - 1) * hp;
    const hv = f === 0 ? 1.7 : 1.65, yb = y0 + (f === 0 ? 1.4 : 0.75);
    for (let i = 0; i < nv; i++) {
      const cx = -W / 2 + av * (i + 0.5);
      if (f === 0 && !o.tienda) { if (Math.abs(cx - (lado * (W / 2 - 1.15))) < 1.3) continue; }
      const w = Math.min(0.98, av - 0.65), z = zf + 0.01;
      const alta = f === n - 1;
      const col = r() < 0.28 ? '#f0c27a' : colBuhi[(i + f) % colBuhi.length];
      p.caja({ tam: [w + 0.22, hv + 0.2, 0.06], en: [cx, yb - 0.1, z], color: '#2a1d1d' });                       // hueco oscuro
      p.caja({ tam: [w, hv, 0.05], en: [cx, yb, z + 0.03], color: col, ...(o.luces > r() ? { emite: '#ffb85a', fuerza: 0.7 } : {}) });
      p.caja({ tam: [0.05, hv, 0.06], en: [cx, yb, z + 0.07], color: PIEDRA });
      p.caja({ tam: [w, 0.05, 0.06], en: [cx, yb + hv * 0.55, z + 0.07], color: PIEDRA });
      p.caja({ tam: [w + 0.4, 0.2, 0.2], en: [cx, yb + hv + 0.1, z + 0.02], color: PIEDRA });                    // dintel
      p.caja({ tam: [w + 0.32, 0.11, 0.26], en: [cx, yb - 0.15, z + 0.06], color: PIEDRA_OSC });                  // alféizar
      if (alta || r() < 0.65) for (const s of [-1, 1]) p.caja({ tam: [w * 0.5, hv, 0.05], en: [cx + s * (w / 2 + w * 0.27), yb, z + 0.04], color: post[(i + f) % 2] });
      else if (r() < 0.5) p.caja({ tam: [w + 0.16, 0.16, 0.22], en: [cx, yb - 0.32, z + 0.12], color: '#6e4a2c' });
    }
  }

  // --- tejado ---
  const hr = 1.7;
  const chic = o.chimeneas;
  if (o.tejado === 'dos_aguas') {
    p.extrusion({ forma: [[-zf - 0.35, 0], [zf + 0.35, 0], [0, hr]], fondo: W + 0.3, en: [0, H + 0.28, 0], gira: 90, textura: tex.tejas({ color: o.colorTejado, metros: 1.2 }) });
    // buhardillas
    const nb = Math.max(1, Math.round(W / 3.2));
    for (let i = 0; i < nb; i++) {
      const bx = -W / 2 + (W / nb) * (i + 0.5), bz = zf - 1.4;
      p.caja({ tam: [1.05, 1.5, 1.3], en: [bx, H + 0.2, bz], textura: ladr });
      p.caja({ tam: [0.6, 0.78, 0.04], en: [bx, H + 0.8, bz + 0.66], color: '#6f93c4' });
      p.caja({ tam: [0.74, 0.1, 0.1], en: [bx, H + 1.58, bz + 0.66], color: PIEDRA });
      p.extrusion({ forma: [[-0.75, 0], [0.75, 0], [0, 0.55]], fondo: 1.5, en: [bx, H + 1.7, bz - 0.05], gira: 90, color: tono(o.colorTejado, 1.1) });
    }
  } else {
    p.caja({ tam: [W, 0.55, 0.22], en: [0, H + 0.3, zf - 0.11], color: ladr ? tono(o.color, 0.9) : o.color });
    p.caja({ tam: [W + 0.1, 0.1, 0.34], en: [0, H + 0.85, zf - 0.17], color: PIEDRA });
  }
  for (let i = 0; i < chic; i++) {
    const cx = -W * 0.32 + (i / Math.max(1, chic - 1)) * W * 0.64 * (chic > 1 ? 1 : 0.0) + (chic === 1 ? W * 0.2 : 0), cz = -zf * 0.25;
    p.caja({ tam: [0.78, 2.4, 0.78], en: [cx, H + 0.4, cz], textura: ladr });
    p.caja({ tam: [0.98, 0.16, 0.98], en: [cx, H + 2.7, cz], color: PIEDRA_OSC });
    p.caja({ tam: [0.28, 0.2, 0.28], en: [cx - 0.18, H + 2.86, cz], color: '#2a1d1d' }); p.caja({ tam: [0.28, 0.2, 0.28], en: [cx + 0.18, H + 2.86, cz], color: '#2a1d1d' });
  }

  // --- bandera de barras y estrellas en un asta ---
  if (o.bandera) {
    const bx = (W / 2 - 0.5) * (lado > 0 ? 1 : -1) * -1, by = H - 0.8;
    p.cilindro({ radio: 0.04, alto: 3.2, centro: true, en: [bx, by + 0.9, zf + 1.0], gira: [38, 0, 0], lados: 6, color: '#4a3020' });
    const fz = zf + 1.0 + 0.98, fy = by + 0.9 + 1.26, fw = 1.9, fh = 1.2;
    for (let k = 0; k < 7; k++) p.caja({ tam: [fw, fh / 7, 0.03], en: [bx + fw / 2 + 0.02, fy - fh + (k * fh) / 7, fz], color: k % 2 === 0 ? '#c0392b' : '#fbf7ee', sombra: false });
    p.caja({ tam: [fw * 0.42, fh * 0.55, 0.04], en: [bx + fw * 0.21 + 0.02, fy - fh * 0.55, fz + 0.02], color: '#1f3f9a', sombra: false });
    for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) p.caja({ tam: [0.07, 0.07, 0.03], en: [bx + 0.12 + b * 0.18, fy - fh * 0.55 + 0.08 + a * 0.15, fz + 0.04], color: '#fff6dc', sombra: false });
  }
  return p.fin();
});
