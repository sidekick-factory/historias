// Menudencias de calle de barrio de la Ciudad de México: banquito de plástico, tanque de gas, garrafón de agua y caja de refrescos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('taqueria_banquito', {
  mundo: 'actual', desc: 'Banquito de plástico de 0,32 m para sentarse a comer en la calle.', op: { color: '#e0262b' },
}, (o) => {
  const p = new Pieza('taqueria_banquito');
  p.cilindro({ radio: 0.2, alto: 0.05, lados: 12, en: [0, 0.3, 0], color: o.color });
  for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.78; p.cilindro({ radio: 0.025, radio2: 0.02, alto: 0.3, lados: 6, en: [Math.cos(a) * 0.14, 0, Math.sin(a) * 0.14], color: o.color, funde: true }); }
  return p.fin();
});

registrar('taqueria_tanque', {
  mundo: 'actual', desc: 'Tanque de gas estacionario naranja de 1,1 m con su válvula y su asa.', op: { color: '#f2802a' },
}, (o) => {
  const p = new Pieza('taqueria_tanque');
  p.cilindro({ radio: 0.2, alto: 0.7, lados: 14, en: [0, 0.1, 0], color: o.color });
  p.esfera({ radio: 0.2, media: true, en: [0, 0.8, 0], color: o.color, lados: 14 });
  p.esfera({ radio: 0.2, media: true, en: [0, 0.1, 0], gira: [180, 0, 0], color: o.color, lados: 14, funde: true });
  p.cilindro({ radio: 0.21, alto: 0.1, lados: 14, color: '#4a4650' });
  p.cilindro({ radio: 0.04, alto: 0.12, lados: 8, en: [0, 0.98, 0], color: '#cfa23a' });
  p.tubo({ puntos: [[-0.12, 0.92, 0], [-0.12, 1.12, 0], [0.12, 1.12, 0], [0.12, 0.92, 0]], radio: 0.015, curva: false, color: '#4a4650' });
  p.cilindro({ radio: 0.2, alto: 0.04, lados: 14, en: [0, 0.45, 0], color: '#fff4de', funde: true });
  return p.fin();
});

registrar('taqueria_garrafon', {
  mundo: 'actual', desc: 'Garrafón de agua de 0,5 m (azul translúcido con tapa).', op: { color: '#4aa8f0' },
}, (o) => {
  const p = new Pieza('taqueria_garrafon');
  p.cilindro({ radio: 0.17, radio2: 0.17, alto: 0.38, lados: 12, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.17, radio2: 0.07, alto: 0.12, lados: 12, en: [0, 0.38, 0], color: o.color, funde: true });
  p.cilindro({ radio: 0.07, alto: 0.08, lados: 10, en: [0, 0.5, 0], color: '#e8f4ff', funde: true });
  p.cilindro({ radio: 0.075, alto: 0.04, lados: 10, en: [0, 0.57, 0], color: '#1f5fd0' });
  return p.fin();
});

registrar('taqueria_cajon', {
  mundo: 'actual', desc: 'Cajón de plástico de refrescos (0,45 m), con botellas de colores.', op: { color: '#d9261c', botellas: true },
}, (o) => {
  const p = new Pieza('taqueria_cajon');
  p.caja({ tam: [0.45, 0.3, 0.32], en: [0, 0, 0], color: o.color });
  if (o.botellas) for (let i = 0; i < 6; i++) { const x = -0.16 + (i % 3) * 0.16, z = -0.08 + Math.floor(i / 3) * 0.16; p.cilindro({ radio: 0.04, alto: 0.2, lados: 8, en: [x, 0.3, z], color: i % 2 ? '#7a3a1c' : '#e8c030' }); p.cilindro({ radio: 0.018, alto: 0.07, lados: 6, en: [x, 0.5, z], color: i % 2 ? '#7a3a1c' : '#e8c030', funde: true }); }
  return p.fin();
});

registrar('taqueria_bordillo', {
  mundo: 'actual', desc: 'Bordillo de acera de `largo` m a lo largo de X (0,1 m de alto) con tramos pintados de amarillo (prohibido estacionar).', op: { largo: 60, color: '#cfc9bf', pintura: '#f2c230' },
}, (o) => {
  const p = new Pieza('taqueria_bordillo');
  p.caja({ tam: [o.largo, 0.1, 0.22], en: [0, 0, 0], color: o.color, tinta: false });
  for (let x = -o.largo / 2 + 1; x < o.largo / 2 - 1; x += 7) p.caja({ tam: [3.4, 0.104, 0.224], en: [x + 1.7, 0, 0], color: o.pintura, tinta: false, funde: true });
  return p.fin();
});
