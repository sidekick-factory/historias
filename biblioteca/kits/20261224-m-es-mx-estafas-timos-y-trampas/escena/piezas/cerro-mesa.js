// cerro_mesa: mesa/peñasco de arenisca rojiza (itacolumita) de cima plana: estratos facetados que sobresalen y se hunden,
// falda de derrubios y matorral seco arriba. radio y alto en metros. Sin partes; va en el fondo (z de -9 a -60).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, mezclaColor, azar } from '../motor/src/util.js';

registrar('cerro-mesa', { mundo: 'comun', desc: 'Mesa de arenisca rojiza de cima plana con estratos facetados (radio 10 · alto 12 por defecto).', op: { radio: 10, alto: 12, bandas: 7, color: '#c8582e', color2: '#f0b070', matorral: '#9aa63c', semilla: 1, achata: 1 } }, (o) => {
  const p = new Pieza('cerro-mesa', { tinta: 'edificio' });
  const r = azar(o.semilla), R = o.radio, H = o.alto;
  const paleta = [o.color, mezclaColor(o.color, '#f0904a', 0.45), tono(o.color, 0.8), mezclaColor(o.color, '#f2c07a', 0.5), tono(o.color, 0.92)];
  const ek = (k) => [k * r.entre(0.92, 1.1) * (o.achata > 1 ? 1 : 1), 1, k * r.entre(0.92, 1.1)];
  // falda de derrubios (talud suave más claro)
  const hT = H * 0.24;
  p.cilindro({ radio: R * 1.3, radio2: R * 0.98, alto: hT, lados: 10, plana: true, color: mezclaColor(o.color, '#e8a868', 0.55), gira: [0, r() * 360, 0], escala: [1, 1, 0.85] });
  let y = hT * 0.9, prev = R * 0.98;
  const n = o.bandas, hb = (H - hT) / n;
  for (let i = 0; i < n; i++) {
    const dura = i % 2 === 0;                       // estrato duro sobresale, estrato blando se hunde
    const k = dura ? 1 : 0.9;
    const h = hb * (dura ? r.entre(0.9, 1.3) : r.entre(0.6, 0.9));
    const r0 = R * k * (1 - i * 0.012), r1 = r0 * (dura ? 0.985 : 0.97);
    const e = ek(1);
    p.cilindro({ radio: r0, radio2: r1, alto: h, lados: 9, plana: true, en: [0, y, 0], gira: [0, r() * 360, 0], escala: e, color: paleta[i % paleta.length] });
    y += h * 0.98; prev = r1;
  }
  // cima plana de arenisca clara con matorral
  p.cilindro({ radio: prev * 1.01, radio2: prev * 0.99, alto: H * 0.03 + 0.1, lados: 9, plana: true, en: [0, y - 0.02, 0], color: o.color2, gira: [0, r() * 360, 0] });
  const top = y + H * 0.03 + 0.07;
  const nm = Math.round(R * 1.4);
  for (let i = 0; i < nm; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * prev * 0.82, s = r.entre(0.18, 0.4) * Math.max(0.6, R / 8);
    p.esfera({ radio: s, lados: 6, plana: true, en: [Math.cos(a) * d, top + s * 0.3, Math.sin(a) * d], escala: [1.2, 0.7, 1], color: tono(o.matorral, r.entre(0.8, 1.15)), tinta: false });
  }
  return p.fin();
});
