// Persiana americana: cajón arriba, lamas inclinadas hasta `baja` (fracción) de la altura y un listón abajo.
// Trasera en z = 0 (se pone 5 cm por delante del hueco), origen en el centro de la ventana.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fbi_persiana', { mundo: 'comun', desc: 'Persiana americana (lamas inclinadas que dejan pasar rayas de sol). Origen en el centro del hueco; trasera en z=0.', op: { ancho: 1.5, alto: 1.6, baja: 0.8, color: '#ffd9a0', inclina: 38 } }, (o) => {
  const p = new Pieza('fbi_persiana');
  const W = o.ancho, H = o.alto;
  const top = H / 2 + 0.06, hasta = H / 2 - H * o.baja;
  p.caja({ tam: [W + 0.12, 0.12, 0.1], en: [0, top + 0.06, 0.05], centro: true, color: '#7a4628' });
  p.plano({ tam: [W, H], en: [0, 0, -0.2], color: '#ffb458', emite: '#ffb458', fuerza: 1.5, tinta: false, sombra: false });
  const paso = 0.075; let y = H / 2 - 0.04, n = 0;
  while (y > hasta) {
    p.caja({ tam: [W, 0.016, 0.1], en: [0, y, 0.06], centro: true, gira: [o.inclina, 0, 0], color: o.color, tinta: false });
    y -= paso; n++;
  }
  p.caja({ tam: [W, 0.05, 0.05], en: [0, y, 0.05], centro: true, color: '#7a4628' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.012, top - y, 0.012], en: [sx * W * 0.4, (top + y) / 2, 0.05], centro: true, color: '#d8c9a4', tinta: false });
  p.caja({ tam: [0.02, 0.5, 0.02], en: [W * 0.44, y - 0.25, 0.06], centro: true, color: '#d8c9a4', tinta: false });
  p.esfera({ radio: 0.03, en: [W * 0.44, y - 0.52, 0.06], color: '#c9962f' });
  return p.fin();
});
