// Ayuntamiento prusiano de ladrillo rojo con torre central y reloj (Köpenick, 1906).
// Origen: centro de la fachada de las alas, a ras de suelo; la fachada de las alas está en z = 0, la torre sobresale a z = +1.2
// y el cuerpo se hunde hacia −Z. Mira a +Z. Ancho 16 m, torre de ~22 m (24 con la asta).
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';

const { tono } = util;

// arco apuntado (gótico equilátero): ancho w, alto total h (arranque a h − 0,866·w)
function arco(w, h) {
  const hs = h - 0.866 * w, pts = [[-w / 2, 0], [-w / 2, hs]];
  for (let i = 1; i <= 5; i++) { const a = Math.PI - (i / 6) * (Math.PI / 3); pts.push([w / 2 + w * Math.cos(a), hs + w * Math.sin(a)]); }
  pts.push([0, hs + 0.866 * w]);
  for (let i = 5; i >= 1; i--) { const a = Math.PI - (i / 6) * (Math.PI / 3); pts.push([-(w / 2 + w * Math.cos(a)), hs + w * Math.sin(a)]); }
  pts.push([w / 2, hs], [w / 2, 0]);
  return pts;
}

registrar('plaza_ayuntamiento', {
  mundo: 'comun',
  desc: 'Ayuntamiento prusiano de ladrillo rojo (16 m) con torre central de reloj y aguja de pizarra (22 m), portal gótico, ventanas apuntadas, buhardillas, chimeneas y torreones. Mira a +Z; fachada de alas en z = 0, torre en z = 1,2.',
  op: { ancho: 16, alto: 9, fondo: 8, ladrillo: '#c24a2b', piedra: '#ecd49c', tejado: '#3f5ab0', hora: 10.17, texto: 'RATHAUS' },
}, (o) => {
  const p = new Pieza('plaza_ayuntamiento', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, F = o.fondo, TW = 5.4, ZT = 1.2, TH = 15;
  const ladr = tex.ladrillo({ color: o.ladrillo, metros: 1.6 });
  const ladr2 = tex.ladrillo({ color: tono(o.ladrillo, 0.88), metros: 1.6, semilla: 3 });
  const piedra = o.piedra, piedra2 = tono(o.piedra, 0.86);
  const teja = tex.tejas({ color: o.tejado, metros: 2 });
  const cristal = '#79b7ee', madera = '#6b3a22';
  const zc = -F / 2;

  // --- cuerpo: zócalo, alas, torre
  p.caja({ tam: [W + 0.4, 1.1, F + 0.4], en: [0, 0, zc], color: tono(piedra, 0.8) });
  p.caja({ tam: [W, H - 1.1, F], en: [0, 1.1, zc], textura: ladr });
  p.caja({ tam: [TW + 0.4, 1.1, TW + 0.2 - 0.0], en: [0, 0, ZT - TW / 2 + 0.1], color: tono(piedra, 0.8) });
  p.caja({ tam: [TW, TH - 1.1, TW], en: [0, 1.1, ZT - TW / 2], textura: ladr2 });
  // esquinas de sillar en la torre y en los extremos de las alas
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.4, TH - 1.1, 0.4], en: [s * (TW / 2 - 0.05), 1.1, ZT - 0.15], color: piedra, funde: true });
    p.caja({ tam: [0.45, H - 1.1, 0.4], en: [s * (W / 2 - 0.2), 1.1, 0.0], color: piedra });
  }
  // cornisas y cintas de piedra
  p.caja({ tam: [W + 0.5, 0.4, F + 0.5], en: [0, H - 0.4, zc], color: piedra });
  p.caja({ tam: [W + 0.1, 0.22, 0.14], en: [0, 4.4, 0.0], color: piedra });
  for (const y of [4.4, 8.2]) p.caja({ tam: [TW + 0.3, 0.26, TW + 0.3], en: [0, y, ZT - TW / 2 + 0.0], color: piedra });
  p.caja({ tam: [TW + 0.7, 0.45, TW + 0.7], en: [0, TH, ZT - TW / 2], color: piedra });
  for (let i = 0; i < 9; i++) { // almenillas bajo la cornisa de las alas (dentículos)
    const x = -W / 2 + 0.9 + i * ((W - 1.8) / 8);
    if (Math.abs(x) < TW / 2 + 0.2) continue;
    p.caja({ tam: [0.45, 0.3, 0.18], en: [x, H - 0.72, 0.1], color: piedra, funde: true });
  }

  // --- ventanas de las alas (dos pisos)
  const vent = (x, y, w, h, z, gira = 0) => {
    p.extrusion({ forma: arco(w + 0.5, h + 0.35), fondo: 0.14, en: [x, y - 0.2, z + 0.07], gira, color: piedra });
    p.extrusion({ forma: arco(w, h), fondo: 0.14, en: [x, y, z + 0.14], gira, color: cristal, funde: true, tinta: false });
    p.caja({ tam: [0.07, h - 0.2, 0.06], en: [x, y, z + 0.22], color: '#f4efe0', funde: true, tinta: false });
    p.caja({ tam: [w, 0.07, 0.06], en: [x, y + (h - 0.866 * w) * 0.62, z + 0.22], color: '#f4efe0', funde: true, tinta: false });
    p.caja({ tam: [w + 0.9, 0.12, 0.3], en: [x, y - 0.12, z + 0.1], color: piedra, funde: true }); // alféizar
  };
  for (const s of [-1, 1]) for (const ax of [4.45, 6.65]) {
    vent(s * ax, 1.75, 1.15, 2.4, 0.0);
    vent(s * ax, 5.0, 1.15, 2.4, 0.0);
  }

  // --- tejado de las alas, cumbrera a lo largo de X
  p.tejado({ tam: [F + 0.8, 3.5, W + 0.7], en: [0, H, zc], gira: 90, textura: teja });
  p.caja({ tam: [W + 0.8, 0.2, 0.32], en: [0, H + 3.5 - 0.02, zc], color: '#9a2f26' });
  // buhardillas
  for (const s of [-1, 1]) for (const ax of [4.45, 6.65]) {
    const x = s * ax;
    p.caja({ tam: [1.5, 1.5, 1.1], en: [x, H + 0.14, -0.85], textura: ladr });
    p.tejado({ tam: [1.9, 0.95, 1.5], en: [x, H + 1.64, -0.85], textura: teja });
    p.extrusion({ forma: arco(0.8, 1.15), fondo: 0.1, en: [x, H + 0.55, -0.27], color: piedra });
    p.extrusion({ forma: arco(0.55, 0.95), fondo: 0.1, en: [x, H + 0.55, -0.22], color: cristal, funde: true, tinta: false });
  }
  // chimeneas
  for (const [x, z] of [[-5.6, -5.3], [5.6, -5.3], [-1.8, -6.6], [1.8, -6.6]]) {
    p.caja({ tam: [0.9, 2.6, 0.9], en: [x, H + 1.3, z], textura: ladr });
    p.caja({ tam: [1.1, 0.18, 1.1], en: [x, H + 3.8, z], color: piedra });
  }
  // torreones redondos en las esquinas de las alas
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 1.15, alto: H + 1.4, lados: 12, en: [s * (W / 2 - 0.1), 0, -0.2], textura: ladr });
    p.cilindro({ radio: 1.35, alto: 0.28, lados: 12, en: [s * (W / 2 - 0.1), H + 1.2, -0.2], color: piedra });
    p.cilindro({ radio: 1.4, radio2: 0, alto: 3.2, lados: 12, en: [s * (W / 2 - 0.1), H + 1.48, -0.2], color: o.tejado });
    p.esfera({ radio: 0.14, en: [s * (W / 2 - 0.1), H + 4.85, -0.2], color: '#f6c32c', emite: '#f6c32c', fuerza: 0.3 });
    vent(s * (W / 2 - 0.1), 2.0, 0.7, 1.8, 0.97 - 0.2, 0);
    vent(s * (W / 2 - 0.1), 5.2, 0.7, 1.8, 0.97 - 0.2, 0);
  }

  // --- portal gótico en la base de la torre
  const zf = ZT;
  p.caja({ tam: [7.0, 0.12, 0.7], en: [0, 0, zf], color: tono(piedra, 0.9) });                // peldaño
  p.extrusion({ forma: arco(3.5, 5.0), fondo: 0.3, en: [0, 0.12, zf + 0.02], color: piedra });
  p.extrusion({ forma: arco(2.7, 4.3), fondo: 0.3, en: [0, 0.12, zf + 0.08], color: '#3a2316', funde: true });
  p.extrusion({ forma: arco(2.5, 4.1), fondo: 0.2, en: [0, 0.12, zf + 0.14], textura: tex.tablones({ color: madera, tablas: 6, metros: 2.5 }) });
  p.caja({ tam: [0.07, 3.0, 0.06], en: [0, 0.12, zf + 0.28], color: tono(madera, 0.5), funde: true });
  for (const s of [-1, 1]) p.esfera({ radio: 0.09, en: [s * 0.22, 1.35, zf + 0.33], color: '#f6c32c', emite: '#f6c32c', fuerza: 0.3 });
  p.cartel({ texto: o.texto, tam: [3.4, 0.62], en: [0, 5.15, zf + 0.04], fondo: '#1f2a52', colorTexto: '#f6c32c', borde: '#0f1630' });
  // farolillos a los lados del portal
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, 0.1, 0.4], en: [s * 2.3, 3.1, zf + 0.2], color: '#2f3340', funde: true });
    p.caja({ tam: [0.26, 0.36, 0.26], en: [s * 2.3, 2.75, zf + 0.42], color: '#ffd66b', emite: '#ffd66b', fuerza: 0.9 });
  }
  // --- ventanas de la torre
  vent(0, 6.0, 1.3, 2.3, zf, 0);
  for (const s of [-1, 1]) vent(s * 1.85, 6.0, 0.9, 2.3, zf, 0);
  for (const s of [-1, 1]) for (const dz of [-1.2, 0.0]) { // costados de la torre
    const cz = ZT - TW / 2 + dz * 1.3 - (dz ? 0 : 0.0);
    p.extrusion({ forma: arco(1.4, 2.7), fondo: 0.14, en: [s * (TW / 2 + 0.07), 5.0, cz], gira: s * 90, color: piedra });
    p.extrusion({ forma: arco(0.95, 2.3), fondo: 0.14, en: [s * (TW / 2 + 0.14), 5.0, cz], gira: s * 90, color: cristal, funde: true, tinta: false });
  }

  // --- reloj (frente y los dos costados)
  const reloj = () => hacer('reloj_pared', { radio: 1.25, hora: o.hora, anda: false, color: '#fff6dc', marco: '#c9962f' });
  const rf = reloj(); p.pon(rf, { en: [0, 10.2, zf + 0.04] });
  for (const s of [-1, 1]) { const rl = reloj(); p.pon(rl, { en: [s * (TW / 2 + 0.04), 10.2, ZT - TW / 2], gira: s * 90 }); }

  // --- campanario: arcos altos en las cuatro caras
  p.caja({ tam: [TW + 0.1, 0.18, TW + 0.1], en: [0, 11.65, ZT - TW / 2], color: piedra2, funde: true });
  const aberturas = (cara) => {
    for (const dx of [-1.15, 1.15]) {
      const cx = cara === 0 ? dx : cara * (TW / 2);
      const cz = cara === 0 ? zf : ZT - TW / 2 + dx;
      p.extrusion({ forma: arco(1.1, 2.9), fondo: 0.14, en: [cx, 11.95, cz + (cara === 0 ? 0.07 : 0)], gira: cara === 0 ? 0 : cara * 90, color: piedra });
    }
  };
  aberturas(0); aberturas(1); aberturas(-1);
  for (const dx of [-1.15, 1.15]) p.extrusion({ forma: arco(0.8, 2.6), fondo: 0.14, en: [dx, 12.05, zf + 0.14], color: '#241a3d' });
  for (const s of [-1, 1]) for (const dx of [-1.15, 1.15]) p.extrusion({ forma: arco(0.8, 2.6), fondo: 0.14, en: [s * (TW / 2 + 0.07), 12.05, ZT - TW / 2 + dx], gira: s * 90, color: '#241a3d' });

  // --- aguja de pizarra con remate dorado, pináculos y bandera
  const R = (TW / 2 + 0.35) * Math.SQRT2;
  p.cilindro({ radio: R, radio2: 0.12, alto: 8.2, lados: 4, gira: [0, 45, 0], en: [0, TH + 0.45, ZT - TW / 2], color: o.tejado });
  p.cilindro({ radio: R * 0.5, radio2: R * 0.5 + 0.05, alto: 0.14, lados: 4, gira: [0, 45, 0], en: [0, TH + 3.4, ZT - TW / 2], color: '#9a2f26', funde: true });
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const x = dx * (TW / 2 - 0.1), z = ZT - TW / 2 + dz * (TW / 2 - 0.1);
    p.cilindro({ radio: 0.38, alto: 1.5, lados: 8, en: [x, TH + 0.45, z], textura: ladr });
    p.cilindro({ radio: 0.5, radio2: 0, alto: 1.5, lados: 8, en: [x, TH + 1.95, z], color: '#b03a2a' });
  }
  p.esfera({ radio: 0.26, en: [0, TH + 8.75, ZT - TW / 2], color: '#f6c32c', emite: '#f6c32c', fuerza: 0.35 });
  p.cilindro({ radio: 0.04, alto: 2.4, lados: 6, en: [0, TH + 8.9, ZT - TW / 2], color: '#2f3340' });
  const zb = ZT - TW / 2, yb = TH + 11.2;
  p.caja({ tam: [1.5, 0.26, 0.03], en: [0.78, yb - 0.26 * 0, zb], color: '#1d1d24' });
  p.caja({ tam: [1.5, 0.26, 0.03], en: [0.78, yb - 0.26, zb], color: '#f4f4f4' });
  p.caja({ tam: [1.5, 0.26, 0.03], en: [0.78, yb - 0.52, zb], color: '#d62f2f' });
  return p.fin();
});
