// Tazas, latas de bebida energética y una caja de pizza: los restos de una noche delante del ordenador.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_latas', {
  mundo: 'comun',
  desc: 'Restos de una noche de trabajo sobre una superficie (y = 0 del origen): caja de pizza abierta, dos tazas, tres latas de bebida energética (una caída). Ocupa unos 0,5 × 0,4 m. `pizza: false` la quita.',
  op: { pizza: true, semilla: 1 },
}, (o) => {
  const p = new Pieza('piso_latas');
  const lata = (x, z, c, caida) => {
    if (caida) { p.cilindro({ radio: 0.032, alto: 0.12, en: [x, 0.032, z], gira: [0, 0, 90], centro: false, lados: 10, color: c }); return; }
    p.cilindro({ radio: 0.032, alto: 0.12, en: [x, 0, z], lados: 10, color: c });
    p.cilindro({ radio: 0.028, alto: 0.01, en: [x, 0.12, z], lados: 10, color: '#cfd4de', funde: true });
    p.cilindro({ radio: 0.0335, alto: 0.03, en: [x, 0.045, z], lados: 10, color: '#ffffff', funde: true, tinta: false });
  };
  lata(0.05, 0.0, '#39d353');
  lata(0.12, -0.05, '#1fb6ff');
  lata(-0.12, 0.08, '#ff3d7f', true);
  // tazas
  const taza = (x, z, c) => {
    p.cilindro({ radio: 0.045, alto: 0.09, en: [x, 0, z], lados: 12, color: c });
    p.torno({ perfil: [[0.0, 0.0], [0.034, 0.0], [0.034, 0.004], [0.0, 0.004]], en: [x, 0.083, z], color: '#4a2e1f', tinta: false });
    p.tubo({ puntos: [[x + 0.044, 0.07, z], [x + 0.08, 0.065, z], [x + 0.08, 0.03, z], [x + 0.043, 0.025, z]], radio: 0.008, color: c, lados: 6 });
  };
  taza(-0.2, -0.06, '#f2c230');
  taza(0.22, 0.1, '#e5575a');
  if (o.pizza) {
    p.caja({ tam: [0.34, 0.035, 0.34], en: [-0.02, 0, 0.0], gira: [0, 12, 0], color: '#c9a36a', funde: true });
    p.cilindro({ radio: 0.14, alto: 0.01, en: [-0.02, 0.035, 0.0], lados: 18, color: '#f0a83a' });
    p.cilindro({ radio: 0.1, alto: 0.012, en: [-0.02, 0.04, 0.0], lados: 18, color: '#d9402f', funde: true });
    p.caja({ tam: [0.34, 0.02, 0.08], en: [-0.04, 0.05, -0.18], gira: [-50, 12, 0], color: '#b98a55' });
  }
  return p.fin();
});
