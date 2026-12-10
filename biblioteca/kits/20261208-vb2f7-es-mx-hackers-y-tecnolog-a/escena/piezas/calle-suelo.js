// Pasos de cebra (franjas a lo largo de Z, repartidas en X) y tapa de alcantarilla, pegados a la calzada.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_paso', { mundo: 'comun', desc: 'Paso de cebra: n franjas blancas de 0,5 m a lo largo de Z, repartidas en X (centro en en).',
  op: { n: 7, largo: 4.4, ancho: 0.5, hueco: 0.45, color: '#ece6d6' } }, (o) => {
  const p = new Pieza('calle_paso', { tinta: 'suelo' });
  const paso = o.ancho + o.hueco, x0 = -paso * (o.n - 1) / 2;
  for (let i = 0; i < o.n; i++) p.caja({ tam: [o.ancho, 0.012, o.largo], en: [x0 + i * paso, 0, -o.largo / 2], color: o.color, tinta: false, sombra: false });
  return p.fin();
});

registrar('calle_alcantarilla', { mundo: 'comun', desc: 'Tapa de alcantarilla redonda de 0,7 m con rejillas.', op: { radio: 0.38, color: '#4a4a5e' } }, (o) => {
  const p = new Pieza('calle_alcantarilla', { tinta: 'suelo' });
  p.cilindro({ radio: o.radio, alto: 0.014, en: [0, 0, 0], color: o.color, lados: 16, tinta: false });
  for (const dx of [-0.15, 0, 0.15]) p.caja({ tam: [0.05, 0.016, o.radio * 1.4], en: [dx, 0, -o.radio * 0.7], color: '#25232e', tinta: false, sombra: false });
  return p.fin();
});
