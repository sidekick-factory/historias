// Reja de latón para el hueco en arco de la «ventanilla» del kit (hueco de 1,1 m de ancho, de y = 1,05 a 2,25, arco
// desde 1,7). Deja libre la franja de las caras (de `bajo` a `alto`): barrotes solo en el arco y una barandilla baja con
// su ventanuco para pasar el dinero. Va con la ventanilla en `reja: false`, en el mismo `en`.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('banco_reja', {
  mundo: 'dinero',
  desc: 'Reja de latón para el arco de «ventanilla» (con reja: false): barrotes en el arco y barandilla baja; la franja de las caras queda libre.',
  op: { color: '#d8961a', bajo: 1.2, alto: 1.8 },
}, (o) => {
  const p = new Pieza('banco_reja');
  const R = 0.55, y1 = 1.7, z = 0;
  // travesaño alto y barrotes del arco
  p.caja({ tam: [1.1, 0.04, 0.04], en: [0, o.alto, z], color: o.color });
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.11; const top = y1 + Math.sqrt(Math.max(0, R * R - x * x)) - 0.01;
    if (top - o.alto > 0.03) p.cilindro({ radio: 0.014, alto: top - o.alto, lados: 6, en: [x, o.alto, z], color: o.color, funde: true });
  }
  // abanico: tres radios desde el centro del travesaño
  for (const a of [-50, 0, 50]) {
    const r = (a * Math.PI) / 180;
    p.tubo({ puntos: [[0, o.alto + 0.02, z + 0.02], [Math.sin(r) * 0.42, o.alto + Math.cos(r) * 0.36, z + 0.02]], radio: 0.012, lados: 5, curva: false, color: o.color });
  }
  // barandilla baja con barrotes cortos y el ventanuco en medio
  p.caja({ tam: [1.1, 0.035, 0.035], en: [0, o.bajo, z + 0.12], color: o.color });
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.1; if (Math.abs(x) < 0.2) continue;
    p.cilindro({ radio: 0.011, alto: o.bajo - 1.065, lados: 6, en: [x, 1.065, z + 0.12], color: o.color, funde: true });
  }
  return p.fin();
});
