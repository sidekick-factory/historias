// Andamio de obra de 1869: postes y largueros de madera atados, tablones de trabajo, aspas y barandilla. Mira a +Z, ocupa
// de x = -largo/2 a +largo/2 y de z = -fondo/2 a +fondo/2.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('obra_andamio', { mundo: 'comun', desc: 'Andamio de madera con tablones, aspas y barandilla (largo 4 m, 3 pisos de 1,9 m).', op: { largo: 4, pisos: 3, alto: 1.9, fondo: 1.1, color: '#9a7448', semilla: 1 } }, (o) => {
  const p = new Pieza('obra_andamio');
  const L = o.largo, F = o.fondo, H = o.alto, n = Math.max(1, Math.round(L / 2));
  const seg = L / n, top = H * o.pisos, madera = tex.tablones({ color: '#b98a55', tablas: 3, vertical: false, metros: 1.2 });
  const poste = o.color, brida = tono(o.color, 0.7);
  for (let i = 0; i <= n; i++) for (const z of [-F / 2, F / 2]) {
    const x = -L / 2 + i * seg;
    p.cilindro({ radio: 0.045, alto: top + 0.9, lados: 6, en: [x, 0, z], color: poste });
  }
  for (let k = 1; k <= o.pisos; k++) {
    const y = H * k - 0.9;
    for (const z of [-F / 2, F / 2]) p.caja({ tam: [L + 0.2, 0.08, 0.08], en: [0, y - 0.04, z], color: brida });
    for (let i = 0; i <= n; i++) p.caja({ tam: [0.08, 0.08, F + 0.1], en: [-L / 2 + i * seg, y - 0.04, 0], color: brida });
    // tablones del piso de trabajo
    for (let i = 0; i < n; i++) p.caja({ tam: [seg - 0.04, 0.05, F + 0.1], en: [-L / 2 + (i + 0.5) * seg, y, 0], textura: madera, tinte: '#ffffff' });
    // barandilla al frente
    p.caja({ tam: [L, 0.06, 0.06], en: [0, y + 0.9, F / 2], color: brida });
    p.caja({ tam: [L, 0.06, 0.06], en: [0, y + 0.45, F / 2], color: brida });
  }
  // aspas en las caras de frente
  for (let k = 0; k < o.pisos; k++) for (let i = 0; i < n; i++) {
    const largo = Math.hypot(seg, H - 0.9), ang = (Math.atan2(H - 0.9, seg) * 180) / Math.PI;
    p.caja({ tam: [largo, 0.06, 0.05], centro: true, en: [-L / 2 + (i + 0.5) * seg, k * H + H / 2 - 0.1, F / 2 + 0.02], gira: [0, 0, (i + k) % 2 ? ang : -ang], color: brida });
  }
  // cuatro cosas dejadas por los obreros en el primer piso
  p.cilindro({ radio: 0.13, radio2: 0.11, alto: 0.3, lados: 8, en: [-L / 4, H - 0.9 + 0.025, 0.1], color: '#8a96a4' });
  p.caja({ tam: [0.5, 0.18, 0.3], en: [L / 4, H - 0.9 + 0.025, -0.1], color: '#d6c9a3', gira: [0, 20, 0] });
  return p.fin();
});
