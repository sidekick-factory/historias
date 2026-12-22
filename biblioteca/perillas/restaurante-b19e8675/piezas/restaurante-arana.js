// Araña de luz dorada con diez velas y gotas de cristal. `en` = el punto del techo; cuelga `alto` m (1,1 por defecto).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('restaurante_arana', { mundo: 'comun', desc: 'Araña de luz dorada de dos aros con velas y cristales; luz cálida opcional. Cuelga del techo.', op: { alto: 1.1, radio: 0.65, oro: '#e3a92a', luz: true, fuerza: 2.2, alcance: 9, colorLuz: '#ffd9a0' } }, (o) => {
  const p = new Pieza('restaurante_arana');
  const R = o.radio, H = o.alto, ORO = o.oro;
  p.cilindro({ radio: 0.02, alto: H * 0.55, en: [0, -H * 0.55, 0], lados: 6, color: ORO });
  p.cilindro({ radio: 0.12, radio2: 0.02, alto: 0.08, en: [0, -0.06, 0], lados: 10, color: ORO });
  const ys = -H * 0.7;
  p.esfera({ radio: 0.09, en: [0, ys, 0], color: ORO, lados: 10 });
  p.torno({ perfil: [[0.001, ys - 0.2], [0.05, ys - 0.15], [0.09, ys - 0.06]], lados: 10, color: ORO });
  // dos aros
  const aro = (r, y, c) => p.tubo({ puntos: Array.from({ length: 12 }, (_, i) => [Math.cos(i * Math.PI / 6) * r, y, Math.sin(i * Math.PI / 6) * r]), radio: 0.018, cerrado: true, color: c, tramos: 36, lados: 6 });
  aro(R, ys, ORO); aro(R * 0.55, ys + 0.2, ORO);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; p.tubo({ puntos: [[0, ys + 0.02, 0], [Math.cos(a) * R * 0.5, ys + 0.14, Math.sin(a) * R * 0.5], [Math.cos(a) * R, ys, Math.sin(a) * R]], radio: 0.012, color: ORO, tapas: false, lados: 5 }); }
  // velas y llamas
  const vela = (x, y, z) => {
    p.cilindro({ radio: 0.03, alto: 0.025, en: [x, y, z], lados: 8, color: ORO });
    p.cilindro({ radio: 0.017, alto: 0.12, en: [x, y + 0.02, z], lados: 8, color: '#fff3d6' });
    p.esfera({ radio: 0.022, en: [x, y + 0.175, z], achata: 1.7, lados: 8, color: '#ffd35a', emite: '#ffc24a', fuerza: 3, tinta: false });
  };
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2; vela(Math.cos(a) * R, ys + 0.02, Math.sin(a) * R); }
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.8; vela(Math.cos(a) * R * 0.55, ys + 0.22, Math.sin(a) * R * 0.55); }
  // gotas de cristal colgando del aro grande
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; const x = Math.cos(a) * R, z = Math.sin(a) * R;
    p.cilindro({ radio: 0.022, radio2: 0.0, alto: 0.12, en: [x, ys - 0.14, z], gira: [180, 0, 0], lados: 5, color: i % 2 ? '#bfe6ff' : '#ffffff', emite: '#cfeaff', fuerza: 0.9, tinta: false }); }
  if (o.luz) p.luz({ en: [0, ys + 0.3, 0], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
