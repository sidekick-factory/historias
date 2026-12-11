// Faro de rayas rojas y blancas con casa del farero sobre un cabo de roca y arena. Mira a +Z (la casa del farero delante). Haz de luz suave hacia +X/-Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('costahuelva_faro', { mundo: 'comun', desc: 'Faro de 14 m (franjas blancas y rojas, galería, linterna que emite con luz puntual) sobre un cabo de piedra de radio 7 m y su casita de farero (tejado rojo). Base en y=0 del suelo; el cabo sobresale 1,6 m.', op: { alto: 13, luz: true, haz: true, radio: 7 } }, (o) => {
  const p = new Pieza('costahuelva_faro');
  const R = o.radio, H = o.alto, base = 1.5;
  // cabo: montículo de roca con arena arriba
  p.esfera({ radio: R, media: true, lados: 18, en: [0, -0.2, 0], escala: [1, 0.24, 0.8], color: '#8d7f6c', tinta: false, plana: true });
  p.esfera({ radio: R * 0.8, media: true, lados: 18, en: [0, 0.2, 0.2], escala: [1, 0.2, 0.8], textura: tex.tierra({ color: '#e0b878', metros: 3 }), tinta: false });
  // torre en tres tramos cónicos
  const rad = (y) => 1.55 - (y / H) * 0.65;
  const tr = [[0, 0.3, '#f6f1e4'], [0.3, 0.55, '#d63a2b'], [0.55, 0.8, '#f6f1e4'], [0.8, 1.0, '#d63a2b']];
  for (const [a, b, c] of tr) p.cilindro({ radio: rad(H * a) + 0.01, radio2: rad(H * b) + 0.01, alto: H * (b - a), en: [0, base + H * a, 0], lados: 14, color: c });
  // galería y barandilla
  p.cilindro({ radio: 1.35, alto: 0.2, en: [0, base + H, 0], lados: 14, color: '#2f3a4e' });
  p.cilindro({ radio: 1.3, radio2: 1.3, alto: 0.5, en: [0, base + H + 0.2, 0], lados: 14, abierto: true, color: '#aab4c8', tinta: false });
  // linterna: cristal que emite, travesaños y cúpula roja
  p.cilindro({ radio: 0.78, alto: 1.4, en: [0, base + H + 0.2, 0], lados: 12, color: '#fff2b0', emite: '#ffe9a0', fuerza: 2.8, tinta: false });
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; p.caja({ tam: [0.07, 1.4, 0.07], en: [Math.cos(a) * 0.8, base + H + 0.2, Math.sin(a) * 0.8], color: '#2f3a4e' }); }
  p.cilindro({ radio: 0.95, radio2: 0.05, alto: 0.9, en: [0, base + H + 1.6, 0], lados: 12, color: '#d63a2b' });
  p.esfera({ radio: 0.12, lados: 8, en: [0, base + H + 2.55, 0], color: '#f2c230' });
  // puerta y ventanitas
  p.caja({ tam: [0.5, 0.9, 0.2], en: [0, base, 1.45], color: '#5a3a22' });
  for (const y of [0.35, 0.65]) p.caja({ tam: [0.22, 0.4, 0.1], en: [0.05, base + H * y, rad(H * y) - 0.02], color: '#2c3550', emite: '#ffd27a', fuerza: 0.8, tinta: false });
  // casita del farero, a un lado y por delante
  p.caja({ tam: [4.2, 2.3, 3.0], en: [3.3, base - 0.15, 2.0], color: '#f6ecd6' });
  p.tejado({ tam: [3.8, 1.3, 4.6], en: [3.3, base + 2.15, 2.0], gira: [0, 90, 0], color: '#c4492f' });
  p.caja({ tam: [0.7, 1.4, 0.1], en: [2.6, base - 0.15, 3.52], color: '#3a5a8a' });
  p.caja({ tam: [0.9, 0.7, 0.1], en: [4.3, base + 0.9, 3.52], color: '#ffd27a', emite: '#ffd27a', fuerza: 1.4, tinta: false });
  p.caja({ tam: [0.4, 0.8, 0.4], en: [4.4, base + 2.3, 1.2], color: '#d9cdb3' });
  // piedras y cantos del cabo
  const r = util.azar(11);
  for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = R * r.entre(0.7, 1.0); p.esfera({ radio: r.entre(0.5, 1.1), lados: 6, plana: true, en: [Math.cos(a) * d, 0.2, Math.sin(a) * d * 0.8], escala: [1.3, 0.7, 1], color: '#7f7360' }); }
  if (o.haz) {
    p.cilindro({ radio: 0.5, radio2: 4.2, alto: 56, lados: 12, gira: [0, 185, -90], en: [-28.09, base + H + 0.9, 2.46], color: '#fff0b0', cristal: 0.06, emite: '#fff0b0', fuerza: 0.6, centro: true, sombra: false });
  }
  if (o.luz) p.luz({ en: [1.2, base + H + 1.2, 1.5], color: '#ffe9a0', fuerza: 2.4, alcance: 30 });
  return p.fin();
});
