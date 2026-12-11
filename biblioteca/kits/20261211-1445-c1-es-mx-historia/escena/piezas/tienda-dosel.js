import { Pieza, registrar } from '../motor/src/motor.js';

// Dosel de tela y oro sobre el trono (la espalda en z = 0, el borde alto en y = alto, cuelga hacia abajo).
registrar('tienda_dosel', { mundo: 'comun', desc: 'Dosel de seda con flecos dorados y borlas para encima de un trono (ancho 3,4 m, cuelga desde `alto`); espalda en z = 0.', op: { ancho: 3.4, alto: 3.45, color: '#7b1a2c', oro: '#f2c230' } }, (o) => {
  const p = new Pieza('tienda_dosel');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W, 0.55, 0.9], en: [0, H - 0.55, 0.0], color: o.color });          // cajón del dosel
  p.caja({ tam: [W + 0.1, 0.1, 0.96], en: [0, H - 0.1, 0.0], color: o.oro, funde: true });
  p.caja({ tam: [W + 0.04, 0.07, 0.96], en: [0, H - 0.6, 0.0], color: o.oro, funde: true });
  const n = 9;
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + 0.2 + (i * (W - 0.4)) / (n - 1);
    p.cilindro({ radio: 0.07, radio2: 0.01, alto: 0.2, lados: 6, en: [x, H - 0.82, 0.47], color: o.oro });
  }
  // cortinajes recogidos a los lados
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.5, H - 0.6, 0.36], en: [s * (W / 2 - 0.12), 0, -0.1], color: o.color });
    p.caja({ tam: [0.2, H - 0.6, 0.12], en: [s * (W / 2 - 0.35), 0, 0.12], color: '#a02640', funde: true });
    p.esfera({ radio: 0.09, en: [s * (W / 2 - 0.25), 1.45, 0.3], lados: 8, color: o.oro });
    p.cilindro({ radio: 0.02, radio2: 0.04, alto: 0.4, lados: 6, en: [s * (W / 2 - 0.25), 1.0, 0.3], color: o.oro, funde: true });
  }
  return p.fin();
});
