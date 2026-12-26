// Fachada de casa baja de barrio de la Ciudad de México: muro pintado, zócalo, cornisa, local con cortina metálica o puerta,
// ventanas con balcón de herrería, rótulo y tinaco en la azotea. Mira a +Z; la fachada está en z = 0 y el cuerpo va hacia −Z.
import { Pieza, registrar, tex } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('taqueria_fachada', {
  mundo: 'actual',
  desc: 'Casa baja de colores de la Ciudad de México (1-3 pisos): zócalo, local con cortina o puerta, balcones de herrería, rótulo y tinaco.',
  op: { ancho: 6, pisos: 2, color: '#f2b236', color2: '#ffffff', zocalo: '#2459c4', local: 'cortina', rotulo: '', colorRotulo: '#c0262d', fondo: 7, luces: false, tinaco: true, semilla: 1, abierta: false },
}, (o) => {
  const p = new Pieza('taqueria_fachada', { tinta: 'edificio' });
  const r = azar(o.semilla * 31 + 7);
  const W = o.ancho, F = o.fondo, h0 = 3.3, hp = 3.0;
  const H = h0 + (o.pisos - 1) * hp;
  // cuerpo y zócalo
  p.caja({ tam: [W, H, F], en: [0, 0, -F / 2], color: o.color });
  p.caja({ tam: [W + 0.04, 0.85, 0.06], en: [0, 0, 0.03], color: o.zocalo });
  // cornisa y pretil
  p.caja({ tam: [W + 0.3, 0.32, 0.34], en: [0, H, -0.08], color: o.color2 });
  p.caja({ tam: [W + 0.1, 0.2, 0.2], en: [0, H + 0.32, -0.15], color: o.color });
  // cornisa intermedia
  for (let k = 1; k < o.pisos; k++) p.caja({ tam: [W + 0.1, 0.14, 0.14], en: [0, h0 + (k - 1) * hp - 0.07, 0.04], color: o.color2 });
  // local de planta baja
  const lw = Math.min(2.6, W * 0.5), lx = -W / 2 + lw / 2 + 0.55;
  if (o.local === 'cortina') {
    p.caja({ tam: [lw + 0.24, 2.7, 0.08], en: [lx, 0, 0.04], color: '#2a2630' });
    p.caja({ tam: [lw, 2.55, 0.06], en: [lx, 0, 0.1], color: o.abierta ? '#241f2c' : '#9aa3b2' });
    if (!o.abierta) for (let i = 0; i < 17; i++) p.caja({ tam: [lw, 0.025, 0.02], en: [lx, 0.1 + i * 0.15, 0.14], color: '#5f6879', tinta: false });
    else p.caja({ tam: [lw, 0.3, 0.1], en: [lx, 2.25, 0.12], color: '#9aa3b2' });
  } else if (o.local === 'puerta') {
    p.caja({ tam: [1.2, 2.5, 0.08], en: [lx, 0, 0.04], color: o.color2 });
    p.caja({ tam: [1.0, 2.4, 0.06], en: [lx, 0, 0.1], color: '#6a3a1c' });
    p.caja({ tam: [0.6, 0.8, 0.02], en: [lx, 1.3, 0.14], color: '#273257', centro: false });
  }
  // rótulo del local
  if (o.rotulo) p.cartel({ tam: [Math.min(W - 0.6, 3.0), 0.62], texto: o.rotulo, fondo: o.colorRotulo, colorTexto: '#fff3c4', en: [lx + (o.local ? 0.0 : 0), 2.95, 0.1] });
  // ventana de planta baja
  const wx0 = lx + lw / 2 + 0.9;
  const ventana = (x, y, ancho, alto, lit) => {
    p.caja({ tam: [ancho + 0.26, alto + 0.26, 0.1], en: [x, y - 0.13, 0.05], color: o.color2 });
    if (lit) p.caja({ tam: [ancho, alto, 0.06], en: [x, y, 0.1], color: '#ffd68a', emite: '#ffc45e', fuerza: 1.5 });
    else p.caja({ tam: [ancho, alto, 0.06], en: [x, y, 0.1], color: '#2b3c6e' });
    p.caja({ tam: [0.05, alto, 0.05], en: [x, y, 0.14], color: o.color2 });
    p.caja({ tam: [ancho, 0.05, 0.05], en: [x, y + alto / 2, 0.14], color: o.color2 });
  };
  const hierro = '#1c1a22';
  if (wx0 + 0.6 < W / 2) {
    ventana(wx0 + (W / 2 - wx0 - 0.4) / 2 - 0.2, 1.1, Math.min(1.4, W / 2 - wx0 - 0.9), 1.2, r() < 0.3 && o.luces);
  }
  // pisos altos: ventanas y balcones
  const n = Math.max(1, Math.floor(W / 2.3));
  for (let k = 1; k < o.pisos; k++) {
    const y0 = h0 + (k - 1) * hp;
    for (let i = 0; i < n; i++) {
      const x = -W / 2 + (W / n) * (i + 0.5);
      const lit = o.luces && r() < 0.55;
      ventana(x, y0 + 0.75, 0.95, 1.55, lit);
      // balcón de herrería
      p.caja({ tam: [1.5, 0.1, 0.55], en: [x, y0 + 0.02, 0.27], color: o.color2 });
      p.caja({ tam: [1.5, 0.04, 0.04], en: [x, y0 + 1.0, 0.52], color: hierro });
      for (let j = -3; j <= 3; j++) p.cilindro({ radio: 0.013, alto: 0.95, lados: 5, en: [x + j * 0.24, y0 + 0.07, 0.52], color: hierro, funde: true, tinta: false });
      for (const s of [-1, 1]) p.caja({ tam: [0.04, 0.95, 0.5], en: [x + s * 0.73, y0 + 0.07, 0.27], color: hierro, tinta: false });
      if (r() < 0.45) p.cilindro({ radio: 0.13, radio2: 0.1, alto: 0.2, lados: 8, en: [x + 0.4, y0 + 0.12, 0.34], color: '#c9683f' }).esfera({ radio: 0.2, achata: 0.8, en: [x + 0.4, y0 + 0.42, 0.34], color: '#3fae4a' });
    }
  }
  // tinaco y antena en la azotea
  if (o.tinaco) {
    const tx = -W * 0.2 + r() * W * 0.3;
    for (const [dx, dz] of [[-0.35, -0.2], [0.35, -0.2], [-0.35, -0.9], [0.35, -0.9]]) p.cilindro({ radio: 0.04, alto: 0.4, lados: 5, en: [tx + dx, H + 0.5, dz - 0.6], color: '#59606e', funde: true, tinta: false });
    p.cilindro({ radio: 0.55, radio2: 0.5, alto: 1.0, lados: 14, en: [tx, H + 0.9, -1.2], color: '#e7f0f6' });
    p.esfera({ radio: 0.55, media: true, en: [tx, H + 1.9, -1.2], color: '#e7f0f6', achata: 0.55 });
    p.cilindro({ radio: 0.5, alto: 0.06, lados: 14, en: [tx, H + 1.35, -1.2], color: '#2f6fe0', funde: true });
    p.tubo({ puntos: [[tx + 1.6, H + 0.52, -1.1], [tx + 1.6, H + 2.6, -1.1]], radio: 0.02, color: '#4a4a56', curva: false });
    p.tubo({ puntos: [[tx + 1.2, H + 2.2, -1.1], [tx + 2.0, H + 2.2, -1.1]], radio: 0.015, color: '#4a4a56', curva: false });
  }
  return p.fin();
});
