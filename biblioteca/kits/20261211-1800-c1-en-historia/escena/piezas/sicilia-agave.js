// Agave de dibujos: roseta de hojas carnosas puntiagudas con su espiga de flores (Sicilia).
import { Pieza, registrar } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

registrar('sicilia_agave', { mundo: 'comun', desc: 'Agave de 1,2 m: roseta de hojas azul verdosas con espiga alta opcional.', op: { alto: 1.2, color: '#4f9a78', espiga: true, semilla: 1 } }, (o) => {
  const p = new Pieza('sicilia_agave');
  const k = o.alto / 1.2;
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 360 + (o.semilla * 37) % 40, inc = 18 + (i % 3) * 22;
    const e = p.parte('h' + i, { en: [0, 0.12 * k, 0], gira: [0, -a, 0] });
    e.cilindro({ radio: 0.14 * k, radio2: 0.0, alto: (1.0 - (i % 3) * 0.18) * k, gira: [0, 0, -(90 - inc)], en: [0, 0, 0], color: i % 2 ? o.color : '#5fb18a', lados: 4, plana: true });
  }
  p.esfera({ radio: 0.2 * k, en: [0, 0.2 * k, 0], color: '#3f7f64', lados: 8 });
  if (o.espiga) {
    p.cilindro({ radio: 0.045 * k, radio2: 0.025 * k, alto: 2.4 * k, en: [0, 0, 0], color: '#a88a4a', lados: 6 });
    for (let i = 0; i < 4; i++) p.esfera({ radio: 0.11 * k, en: [(i % 2 ? 0.14 : -0.14) * k, (1.9 + i * 0.22) * k, 0], color: '#f0c43a', lados: 6 });
  }
  return p.fin();
});
