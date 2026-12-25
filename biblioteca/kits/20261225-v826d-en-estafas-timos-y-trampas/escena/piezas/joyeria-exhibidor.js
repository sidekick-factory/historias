// joyeria_exhibidor: mesa-vitrina baja de joyería (1,2 × 0,9 × 0,6 m) de caoba con tapa de cristal y terciopelo con joyas dentro. Se mira desde +Z y desde arriba.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';

const ORO = '#e0b030';
registrar('joyeria_exhibidor', { mundo: 'comun', desc: 'Mesa-vitrina baja (1,2×0,9×0,6 m) de caoba con tapa de cristal y gemas sobre terciopelo.', op: { largo: 1.2, fondo: 0.6, alto: 0.9, color: '#7e2a16', terciopelo: '#7a1d8e', semilla: 1 } }, (o) => {
  const p = new Pieza('joyeria_exhibidor');
  const L = o.largo, D = o.fondo, H = o.alto, mad = tex.madera({ color: o.color, metros: 1.1 });
  const cols = ['#ff2d55', '#2f6bff', '#35e58f', '#ffffff', '#b45cff', '#ffd23f'];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.07, H - 0.2, 0.07], en: [sx * (L / 2 - 0.05), 0, sz * (D / 2 - 0.05)], textura: mad });
  p.caja({ tam: [L, 0.16, D], en: [0, H - 0.34, 0], textura: mad });
  p.caja({ tam: [L - 0.05, 0.012, 0.012], en: [0, H - 0.25, D / 2 + 0.012], color: ORO, funde: true });
  p.caja({ tam: [L - 0.08, 0.03, D - 0.08], en: [0, H - 0.2, 0], color: o.terciopelo });
  for (let i = 0; i < 6; i++) {
    const c = cols[i], x = -L / 2 + 0.16 + i * ((L - 0.32) / 5), z = (i % 2 ? 0.08 : -0.08), r = 0.04;
    p.cilindro({ radio: 0.004, radio2: r, alto: r * 0.8, lados: 6, en: [x, H - 0.17, z], plana: true, color: c, emite: c, fuerza: 1.7 });
    p.cilindro({ radio: r, radio2: r * 0.55, alto: r * 0.42, lados: 6, en: [x, H - 0.17 + r * 0.8, z], plana: true, color: util.mezclaColor(c, '#ffffff', 0.4), emite: c, fuerza: 2.0, funde: true });
  }
  p.caja({ tam: [L, 0.04, 0.04], en: [0, H - 0.04, D / 2 - 0.02], textura: mad });
  p.caja({ tam: [L, 0.04, 0.04], en: [0, H - 0.04, -D / 2 + 0.02], textura: mad });
  for (const sx of [-1, 1]) p.caja({ tam: [0.04, 0.04, D], en: [sx * (L / 2 - 0.02), H - 0.04, 0], textura: mad });
  p.cristal({ tam: [L - 0.08, D - 0.08], en: [0, H - 0.04, 0], suelo: true, opacidad: 0.2 });
  p.cristal({ tam: [L - 0.08, 0.16], en: [0, H - 0.12, D / 2 - 0.01], opacidad: 0.15 });
  return p.fin();
});
