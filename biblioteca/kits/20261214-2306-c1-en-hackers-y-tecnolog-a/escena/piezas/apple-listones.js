// Panel de pared de listones de roble claro sobre un fondo de color.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('apple_listones', {
  mundo: 'actual',
  desc: 'Panel de pared de listones verticales (`ancho`×`alto` m; trasera en z = 0, base en y = 0) de roble claro sobre fondo de color (se ve entre los listones).',
  op: { ancho: 3.4, alto: 2, fondo: '#1f9a96', madera: '#e0b074', madera2: '#d19b5c' },
}, (o) => {
  const p = new Pieza('apple_listones');
  p.caja({ tam: [o.ancho, o.alto, 0.02], en: [0, 0, 0.01], color: o.fondo });
  const paso = 0.1, n = Math.floor(o.ancho / paso);
  for (let i = 0; i < n; i++) {
    const x = -o.ancho / 2 + paso / 2 + i * paso;
    p.caja({ tam: [0.065, o.alto, 0.07], en: [x, 0, 0.055], color: i % 3 === 1 ? o.madera2 : o.madera, funde: i > 0 });
  }
  p.caja({ tam: [o.ancho + 0.04, 0.04, 0.1], en: [0, o.alto, 0.05], color: '#f4f5f9' });
  return p.fin();
});
