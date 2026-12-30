// Puerta de despacho de nogal con paneles, jambas doradas y picaporte de bronce (1,1 × 2,45 m). Trasera en z=0; mira a +Z. partes.hoja (gira en Y; negativo abre hacia dentro).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('londres_puerta', {
  mundo: 'comun',
  desc: 'Puerta de nogal de despacho con paneles y marco dorado; partes.hoja con bisagra a la izquierda.',
  op: { ancho: 1.1, alto: 2.35, color: '#5a2a14', oro: '#e0a923', abierta: 0 },
}, (o) => {
  const p = new Pieza('londres_puerta', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, m = 0.12;
  p.caja({ tam: [W + m * 2, H + m, 0.12], en: [0, 0, 0.06], color: '#f3e6c8' });                // marco
  p.caja({ tam: [W + m * 2 + 0.1, 0.1, 0.16], en: [0, H + m - 0.04, 0.08], color: o.oro, funde: true });   // dintel
  p.caja({ tam: [W, H, 0.05], en: [0, 0, 0.04], color: '#1a0c08' });                              // hueco oscuro
  const hoja = p.parte('hoja', { en: [-W / 2, 0, 0.1], gira: o.abierta ? -o.abierta : 0 });
  hoja.caja({ tam: [W - 0.02, H - 0.02, 0.07], en: [W / 2, 0, 0], color: o.color });
  for (const [y, h2] of [[0.15, 0.85], [1.15, 1.0]]) hoja.caja({ tam: [W - 0.3, h2, 0.03], en: [W / 2, y, 0.04], color: '#7a3a1c', funde: true });
  for (const [y, h2] of [[0.15, 0.85], [1.15, 1.0]]) hoja.caja({ tam: [W - 0.2, 0.03, 0.04], en: [W / 2, y + h2 + 0.02, 0.045], color: o.oro, funde: true, tinta: false });
  hoja.esfera({ radio: 0.055, en: [W - 0.12, 1.05, 0.1], color: o.oro, lados: 8 });
  hoja.caja({ tam: [0.1, 0.03, 0.02], en: [W - 0.12, 1.05, 0.06], color: o.oro, tinta: false });
  return p.fin();
});
