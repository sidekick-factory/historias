// Puesto de trabajo: mesa clara con ordenador, taza y papeles, y una silla de oficina apartada.
import { Pieza, registrar, tex, hacer } from '../motor/src/motor.js';

registrar('apple_puesto', {
  mundo: 'actual',
  desc: 'Mesa de oficina (1,6×0,8 m) de roble claro con patas blancas, ordenador con pantalla hacia +Z, taza y papeles; la silla queda apartada a un lado (`lado`: 1 derecha, -1 izquierda; `silla` color).',
  op: { ancho: 1.6, fondo: 0.8, color: '#ecc995', silla: '#27a79e', pantalla: 'escritorio', luz: false, lado: 1, taza: '#f2c230' },
}, (o) => {
  const p = new Pieza('apple_puesto');
  const W = o.ancho, D = o.fondo;
  p.caja({ tam: [W, 0.04, D], en: [0, 0.72, 0], textura: tex.madera({ color: o.color }) });
  for (const s of [-1, 1]) p.caja({ tam: [0.04, 0.72, D - 0.1], en: [s * (W / 2 - 0.06), 0, 0], color: '#f4f5f9' });
  p.caja({ tam: [W - 0.2, 0.32, 0.02], en: [0, 0.38, -D / 2 + 0.12], color: '#e1e6ef' });
  p.pon(hacer('ordenador', { pantalla: o.pantalla, torre: false, luz: o.luz, ancho: 0.62 }), { en: [-0.1, 0.76, -0.12] });
  p.cilindro({ radio: 0.04, alto: 0.09, en: [W / 2 - 0.22, 0.76, 0.02], lados: 12, color: o.taza });
  p.caja({ tam: [0.2, 0.012, 0.27], en: [W / 2 - 0.3, 0.76, 0.22], gira: 14, color: '#ffffff' });
  p.pon(hacer('silla_oficina', { color: o.silla }), { en: [o.lado * (W / 2 + 0.5), 0, 0.28], gira: -o.lado * 62 });
  return p.fin();
});
