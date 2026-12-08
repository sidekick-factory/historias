// Acera de losas con su bordillo de granito (largo a lo largo de X, el bordillo da a +Z). Pegada al suelo.
//   import '../piezas/calle-acera.js';   ['calle_acera', { en: [-5.6, 0, -30], gira: 90, largo: 84, ancho: 2.8 }]
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('calle_acera', {
  mundo: 'comun',
  desc: 'Acera de losas (largo en X × ancho en Z) con bordillo de granito de 12 cm en su borde +Z. Pegada al suelo (1,5 cm).',
  op: { largo: 20, ancho: 2.8, color: '#cfc6b4', bordillo: '#9a97a6' },
}, (o) => {
  const p = new Pieza('calle_acera', { tinta: 'suelo' });
  p.plano({ suelo: true, tam: [o.largo, o.ancho - 0.24], en: [0, 0.015, -0.12], textura: tex.baldosa({ color: o.color, color2: '#bfb5a2', junta: '#8b8276', n: 4, metros: 2.4 }), sombra: false });
  p.caja({ tam: [o.largo, 0.12, 0.24], en: [0, 0, o.ancho / 2 - 0.12], color: o.bordillo });
  return p.fin();
});
