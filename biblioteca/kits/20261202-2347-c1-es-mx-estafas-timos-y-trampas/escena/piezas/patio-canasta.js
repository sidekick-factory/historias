// Canasta de básquet de patio escolar (plató «patio»): poste, tablero blanco con su cuadro rojo, aro naranja y red. El
// tablero mira a +Z (gírala para ponerla de lado). Aro a 2,6 m (altura de primaria).
//   ['patio_canasta', { en: [-8, 0, -4], gira: 90 }]
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('patio_canasta', {
  mundo: 'comun',
  desc: 'Canasta de básquet escolar (aro a 2,6 m); el tablero mira a +Z.',
  op: { alto: 2.6, poste: '#3c4a8a', aro: '#ff7a1a' },
}, (o) => {
  const p = new Pieza('patio_canasta');
  const A = o.alto;
  p.caja({ tam: [0.6, 0.12, 0.6], en: [0, 0, -0.55], color: '#9a98a6' });
  p.cilindro({ radio: 0.07, alto: A + 0.6, en: [0, 0.1, -0.55], color: o.poste, lados: 10 });
  p.tubo({ puntos: [[0, A + 0.5, -0.55], [0, A + 0.5, 0]], curva: false, radio: 0.05, color: o.poste });
  p.caja({ tam: [1.5, 1.0, 0.06], en: [0, A - 0.2, 0], color: '#fbf7ee' });
  p.caja({ tam: [0.6, 0.45, 0.02], en: [0, A - 0.05, 0.04], color: '#e23b3b', funde: true });
  p.caja({ tam: [0.5, 0.35, 0.025], en: [0, A, 0.045], color: '#fbf7ee', funde: true });
  const r = 0.24, zc = 0.03 + r + 0.05, aro = [];
  for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI * 2; aro.push([Math.cos(a) * r, A, zc + Math.sin(a) * r]); }
  p.tubo({ puntos: aro, cerrado: true, radio: 0.018, color: o.aro });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    p.tubo({ puntos: [[Math.cos(a) * r, A, zc + Math.sin(a) * r], [Math.cos(a + 0.4) * r * 0.6, A - 0.38, zc + Math.sin(a + 0.4) * r * 0.6]], curva: false, radio: 0.008, color: '#fbf7ee', tinta: false });
  }
  return p.fin();
});
