// Capó abierto y motor a la vista para el `coche` del kit: se pone con el MISMO `en` y `gira` que el coche
// (morro hacia +X en local). partes.capo gira en Z: rotation.z = 0 cerrado, ~1.15 abierto (o la opción `abierto`, grados).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('mecanico_capo', {
  mundo: 'comun',
  desc: 'Capó abierto con el motor a la vista, para encajar sobre el `coche` del kit (mismo en y gira). partes.capo: rotation.z en radianes (0 cerrado). `abierto` en grados.',
  op: { color: '#e23b3b', abierto: 62 },
}, (o) => {
  const p = new Pieza('mecanico_capo');
  const W = 1.7, x0 = 0.82, x1 = 1.9, y0 = 0.955, y1 = 0.865;
  const pend = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;   // ~ -4.7°
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  // hueco del motor: bandeja oscura sobre la carrocería
  p.caja({ tam: [x1 - x0 - 0.04, 0.05, W - 0.16], centro: true, en: [cx, cy + 0.012, 0], gira: [0, 0, pend], color: '#23252f' });
  // bloque del motor, tapa de balancines, filtro, batería, depósitos
  p.caja({ tam: [0.5, 0.16, 0.78], en: [cx - 0.05, cy + 0.02, 0.05], color: '#8a93a6' });
  p.caja({ tam: [0.42, 0.07, 0.62], en: [cx - 0.05, cy + 0.18, 0.05], color: '#d63a2f' });
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.025, alto: 0.06, en: [cx - 0.05, cy + 0.25, -0.19 + i * 0.16], color: '#1d1f28', lados: 8 });
  p.cilindro({ radio: 0.13, alto: 0.08, en: [cx + 0.4, cy + 0.02, -0.45], color: '#2b2e3a', lados: 14 });
  p.cilindro({ radio: 0.1, alto: 0.02, en: [cx + 0.4, cy + 0.1, -0.45], color: '#c9ced8', lados: 14, funde: true });
  p.caja({ tam: [0.26, 0.2, 0.18], en: [cx + 0.3, cy + 0.0, 0.58], color: '#1d1f28' });
  p.cilindro({ radio: 0.025, alto: 0.04, en: [cx + 0.22, cy + 0.2, 0.58], color: '#e23b3b', lados: 8 });
  p.cilindro({ radio: 0.025, alto: 0.04, en: [cx + 0.38, cy + 0.2, 0.58], color: '#2e2e3a', lados: 8 });
  p.cilindro({ radio: 0.07, alto: 0.16, en: [cx - 0.42, cy + 0.0, 0.6], color: '#f2f2ea', lados: 10 });
  p.cilindro({ radio: 0.035, alto: 0.04, en: [cx - 0.42, cy + 0.16, 0.6], color: '#2fa8e6', lados: 10 });
  p.cilindro({ radio: 0.035, alto: 0.05, en: [cx - 0.08, cy + 0.25, 0.42], color: '#ffd23f', lados: 10 });
  p.tubo({ puntos: [[cx - 0.32, cy + 0.12, -0.3], [cx - 0.1, cy + 0.2, -0.55], [cx + 0.25, cy + 0.1, -0.45]], radio: 0.03, color: '#1d1f28' });
  // el capó: parte con la bisagra junto al parabrisas
  const capo = p.parte('capo', { en: [x0, y0 + 0.01, 0], gira: [0, 0, o.abierto] });
  capo.caja({ tam: [x1 - x0 + 0.1, 0.04, W - 0.04], centro: true, en: [(x1 - x0 + 0.1) / 2, 0.02, 0], gira: [0, 0, pend], color: o.color });
  capo.caja({ tam: [x1 - x0 - 0.15, 0.02, W - 0.4], centro: true, en: [(x1 - x0) / 2, -0.01, 0], gira: [0, 0, pend], color: util.tono(o.color, 0.55), funde: true });
  // varilla que lo sostiene
  if (o.abierto > 20) p.tubo({ puntos: [[x1 - 0.12, y1 + 0.02, -0.72], [x0 + Math.cos(o.abierto * Math.PI / 180) * 0.75, y0 + Math.sin(o.abierto * Math.PI / 180) * 0.75, -0.72]], radio: 0.012, color: '#c9ced8', curva: false });
  return p.fin();
});
