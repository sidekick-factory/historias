// El montoncito de oro del lote vacío: dos pilas de lingotes que brillan, con un resplandor cálido.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('estacionamiento_oro', {
  mundo: 'dinero',
  desc: 'Montón de lingotes de oro (pirámide de ~1,4 m y otra menor) con halo y una luz cálida que tiñe el asfalto. Base en y = 0.',
  op: { tam: 0.5, luz: true, fuerza: 2.6 },
}, (o) => {
  const p = new Pieza('estacionamiento_oro');
  p.pon(hacer('lingotes', { n: 21, tam: o.tam, color: '#ffc928' }), { en: [0, 0, 0] });
  p.pon(hacer('lingotes', { n: 6, tam: o.tam * 0.9, color: '#ffd44a' }), { en: [-1.1, 0, 0.5], gira: 20 });
  p.pon(hacer('lingotes', { n: 3, tam: o.tam * 0.9, color: '#ffbf1f' }), { en: [0.8, 0, 0.95], gira: -15 });
  // charco de brillo en el suelo y destellos de cuatro puntas
  p.plano({ tam: [3.4, 2.6], suelo: true, en: [0, 0.018, 0.1], color: '#ffe27a', emite: '#ffd25a', fuerza: 0.9, tinta: false, sombra: false, alfa: 0.35 });
  for (const [x, y, z, s] of [[-0.4, 1.3, 0.7, 0.34], [0.55, 0.8, 0.8, 0.24]]) {
    p.plano({ tam: [s * 0.14, s * 1.6], en: [x, y, z], emite: '#fff6c0', fuerza: 3, tinta: false, sombra: false, dobleCara: true });
    p.plano({ tam: [s * 1.6, s * 0.14], en: [x, y, z], emite: '#fff6c0', fuerza: 3, tinta: false, sombra: false, dobleCara: true });
  }
  if (o.luz) p.luz({ en: [0, 1.5, 1.4], color: '#ffd36b', fuerza: o.fuerza, alcance: 8 });
  return p.fin();
});
