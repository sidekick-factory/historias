// mina_foco — foco de trípode con cabeza redonda que alumbra un cuadro; da un charco de luz cálida. Apunta hacia −Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mina_foco', { mundo: 'comun', desc: 'Foco de trípode (1,7 m) con cabeza emisora y luz puntual cálida.', op: { luz: true, fuerza: 2.4, alcance: 6, alto: 1.7 } }, (o) => {
  const p = new Pieza('mina_foco');
  const H = o.alto;
  for (const a of [0, 120, 240]) { const r = a * Math.PI / 180; p.cilindro({ radio: 0.018, radio2: 0.012, alto: H, lados: 5, en: [Math.sin(r) * 0.28, 0, Math.cos(r) * 0.28], gira: [Math.cos(r) * 9, 0, -Math.sin(r) * 9], color: '#3f4254', tinta: false }); }
  p.cilindro({ radio: 0.03, alto: 0.2, lados: 6, en: [0, H - 0.2, 0], color: '#2c2e3a' });
  p.cilindro({ radio: 0.13, radio2: 0.2, alto: 0.3, lados: 14, en: [0, H, 0.1], gira: [-90, 0, 0], color: '#d9a025' });
  p.cilindro({ radio: 0.17, alto: 0.02, lados: 14, en: [0, H, -0.2], gira: [-90, 0, 0], emite: '#fff0c0', fuerza: 3, sombra: false, tinta: false });
  if (o.luz) p.luz({ en: [0, H, -0.5], color: '#ffe0a0', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
