import { Pieza, registrar } from '../motor/src/motor.js';

// Persiana veneciana para un hueco de ventana: cabezal, lamas inclinadas `abre` grados y cordones. `en` = centro-base del
// hueco, trasera en z = 0 (pegada al muro), las lamas arrojan sombra a rayas con el sol. El interior es +Z.
registrar('fbi_persiana', {
  mundo: 'comun',
  desc: 'Persiana veneciana (lamas que dejan rayas de sol). `abre`: grados de inclinación de las lamas. En el centro-base del hueco.',
  op: { ancho: 1.2, alto: 1.4, abre: 32, color: '#f1e3bd', paso: 0.075, recogida: 0.16 },
}, (o) => {
  const p = new Pieza('fbi_persiana');
  const W = o.ancho, H = o.alto;
  const n = Math.floor((H - 0.08) / o.paso);
  p.caja({ tam: [W + 0.08, 0.07, 0.09], en: [0, H - 0.01, 0.03], color: '#6b4a2c' });
  for (let i = 0; i < n; i++) {
    const y = H - 0.1 - i * o.paso;
    p.caja({ tam: [W, 0.01, 0.045], centro: true, en: [0, y, 0.04], gira: [o.abre, 0, 0], color: o.color, tinta: i % 4 === 0 });
  }
  const base = H - 0.1 - n * o.paso;
  p.caja({ tam: [W + 0.02, 0.03, 0.04], en: [0, base - 0.03, 0.04], color: '#6b4a2c' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.008, H - base + 0.1, 0.008], en: [sx * (W / 2 - 0.05), base - 0.03, 0.035], color: '#8a6a3c', tinta: false });
  p.cilindro({ radio: 0.012, radio2: 0.018, alto: 0.07, lados: 6, en: [W / 2 - 0.05, base - 0.1, 0.035], color: '#c9962f' });
  return p.fin();
});
