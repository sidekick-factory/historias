// Pasarela acristalada entre dos torres (se ve de frente desde +Z). `largo` a lo largo de X, 3,4 m de alto, 3,2 de fondo.
// El origen está en el centro, en la base (con `y` de la pieza a la altura del suelo de la pasarela). Dos pilares hasta el suelo.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campus_pasarela', {
  mundo: 'comun',
  desc: 'Pasarela de cristal entre torres: caja blanca con banda acristalada, cuatro pilares (que bajan al suelo si `y` > 0, con `pilares` = altura).',
  op: { largo: 6, color: '#f2efe6', color2: '#2f7fe0', pilares: 0 },
}, (o) => {
  const p = new Pieza('campus_pasarela', { tinta: 'edificio' });
  const L = o.largo;
  p.caja({ tam: [L, 0.4, 3.0], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [L, 0.35, 3.1], en: [0, 3.05, 0], color: o.color });
  p.caja({ tam: [L - 0.2, 2.2, 2.7], en: [0, 0.4, 0], color: '#1a2a4a', tinta: false });
  p.cristal({ tam: [L - 0.2, 2.2], en: [0, 1.5, 1.36], color: '#8fd0ff', opacidad: 0.55 });
  for (let i = 0; i <= 4; i++) p.caja({ tam: [0.08, 2.2, 0.08], en: [-L / 2 + 0.1 + (i * (L - 0.2)) / 4, 0.4, 1.38], color: o.color2, funde: true });
  p.caja({ tam: [L, 0.1, 3.0], en: [0, 3.4, 0], color: o.color2, funde: true });
  if (o.pilares > 0) for (const s of [-1, 1]) p.caja({ tam: [0.5, o.pilares, 0.6], en: [s * (L / 2 - 0.5), -o.pilares, 0], color: tono(o.color, 0.9) });
  return p.fin();
});
