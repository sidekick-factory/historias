// Frutero con manzanas, pera y plátanos (nada naranja).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_frutero', {
  mundo: 'comun',
  desc: 'Frutero de cerámica (0,3 m de diámetro) con manzanas rojas, una pera verde y un racimo de plátanos.',
  op: { color: '#f3efe6' },
}, (o) => {
  const p = new Pieza('cocina_frutero');
  p.torno({ perfil: [[0.0, 0.0], [0.07, 0.0], [0.08, 0.02], [0.15, 0.08], [0.16, 0.1], [0.15, 0.1]], lados: 22, color: o.color });
  p.cilindro({ radio: 0.145, alto: 0.006, en: [0, 0.09, 0], lados: 20, color: '#3d7fd9', funde: true, tinta: false });
  for (const [x, z, c] of [[-0.06, 0.04, '#e2434b'], [0.05, 0.05, '#d8343f'], [0.0, -0.05, '#e2434b']]) {
    p.esfera({ radio: 0.055, en: [x, 0.13, z], achata: 0.92, color: c });
    p.cilindro({ radio: 0.005, alto: 0.03, en: [x, 0.175, z], lados: 5, color: '#5b3a29' });
  }
  p.esfera({ radio: 0.05, en: [-0.02, 0.18, -0.01], color: '#8fd14f' });
  p.esfera({ radio: 0.032, en: [-0.02, 0.235, -0.01], color: '#8fd14f', funde: true });
  for (let i = 0; i < 3; i++) p.tubo({ puntos: [[0.1, 0.19, -0.04 + i * 0.03], [0.02, 0.24, -0.03 + i * 0.03], [-0.08, 0.22, -0.02 + i * 0.03]], radio: 0.022, color: '#ffe14d', lados: 8 });
  return p.fin();
});
