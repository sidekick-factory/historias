import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Fuente de plaza: pilón de piedra con agua azul, columna central y dos tazas; chorro que no se mueve (sin parpadeos).
registrar('plaza_fuente', { mundo: 'comun', desc: 'Fuente de plaza de 3,2 m de diámetro y 2,6 m de alto.', op: { radio: 1.6, piedra: '#d8d0c0', agua: '#3fa9f5' } }, (o) => {
  const p = new Pieza('plaza_fuente');
  const R = o.radio;
  p.torno({ perfil: [[R, 0], [R, 0.55], [R - 0.2, 0.55], [R - 0.2, 0.15]], lados: 24, textura: tex.sillares({ color: o.piedra }) });
  p.cilindro({ radio: R - 0.22, alto: 0.04, lados: 24, en: [0, 0.4, 0], color: o.agua, emite: o.agua, fuerza: 0.35, sombra: false });
  p.cilindro({ radio: 0.18, radio2: 0.12, alto: 1.5, lados: 10, en: [0, 0.2, 0], color: o.piedra });
  p.torno({ perfil: [[0.0, 1.35], [0.4, 1.45], [0.75, 1.62], [0.78, 1.7], [0.68, 1.68], [0.0, 1.55]], lados: 20, color: o.piedra });
  p.cilindro({ radio: 0.62, alto: 0.03, lados: 20, en: [0, 1.62, 0], color: o.agua, emite: o.agua, fuerza: 0.35, sombra: false });
  p.cilindro({ radio: 0.08, radio2: 0.06, alto: 0.7, lados: 8, en: [0, 1.6, 0], color: o.piedra });
  p.torno({ perfil: [[0.0, 2.2], [0.3, 2.28], [0.36, 2.33], [0.3, 2.34], [0, 2.3]], lados: 16, color: o.piedra });
  // chorro: tubo blanco azulado + gotas
  p.tubo({ puntos: [[0, 2.3, 0], [0, 2.75, 0]], radio: 0.045, lados: 6, color: '#bfe8ff', emite: '#9fd8ff', fuerza: 0.4, tinta: false });
  for (const [a, h] of [[0, 2.6], [60, 2.5], [120, 2.65], [180, 2.55], [240, 2.5], [300, 2.6]]) {
    const x = Math.cos(a * Math.PI / 180) * 0.35, z = Math.sin(a * Math.PI / 180) * 0.35;
    p.tubo({ puntos: [[0, 2.34, 0], [x * 0.5, h, z * 0.5], [x, 2.0, z]], radio: 0.02, lados: 4, color: '#bfe8ff', emite: '#9fd8ff', fuerza: 0.4, tinta: false, sombra: false });
  }
  return p.fin();
});
