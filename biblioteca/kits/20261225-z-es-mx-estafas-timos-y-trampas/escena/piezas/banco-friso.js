// Friso alto de la línea de cajas: pared de mármol crema de `alto` m que va de la cornisa de las ventanillas al techo,
// con una banda de mármol verde abajo, crestería de latón y el rótulo del banco. `en` = su base (y de la cornisa).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('banco_friso', {
  mundo: 'dinero',
  desc: 'Friso de mármol crema sobre la línea de ventanillas (ancho × alto) con banda verde, crestería de latón y rótulo dorado. `en` = su base. Mira a +Z.',
  op: { ancho: 8.8, alto: 1.6, grosor: 0.22, color: '#f0dfb8', verde: '#2f8a64', texto: 'BANK', laton: '#e0a83a' },
}, (o) => {
  const p = new Pieza('banco_friso', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, G = o.grosor;
  p.muro({ tam: [W, H, G], textura: tex.marmol({ color: o.color, veta: '#c9a066', metros: 1.6, semilla: 5 }) });
  const verde = tex.marmol({ color: o.verde, veta: '#a9dcc2', metros: 1.2, semilla: 9 });
  p.caja({ tam: [W, 0.26, G + 0.14], en: [0, 0, 0], textura: verde });
  p.caja({ tam: [W, 0.04, G + 0.2], en: [0, 0.26, 0], color: o.laton, funde: true });
  // crestería: puntas de latón sobre la cornisa
  const n = Math.round(W / 0.22);
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + (i + 0.5) * (W / n);
    p.cilindro({ radio: 0.03, radio2: 0, alto: i % 2 ? 0.16 : 0.24, lados: 6, en: [x, 0.3, G / 2 + 0.05], color: o.laton, tinta: false });
  }
  // rótulo
  if (o.texto) {
    p.caja({ tam: [2.7, 0.66, 0.05], en: [0, 0.62, G / 2 + 0.02], color: o.laton });
    p.cartel({ texto: o.texto, tam: [2.5, 0.52], en: [0, 0.95, G / 2 + 0.05], fondo: util.tono(o.verde, 0.7), colorTexto: '#ffd45a', borde: '#1a3a2c' });
  }
  // casetones a los lados
  for (const sx of [-1, 1]) for (const k of [0.6, 1.0]) {
    p.caja({ tam: [0.9, 0.7, 0.04], en: [sx * W * 0.5 * k - sx * 0.55, 0.55, G / 2 + 0.02], color: util.tono(o.color, 0.93) });
  }
  return p.fin();
});
