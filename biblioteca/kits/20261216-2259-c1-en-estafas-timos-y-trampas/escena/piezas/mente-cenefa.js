// Cenefa (bambalina) de teatro: banda granate con galón dorado y borlas, que cuelga sobre las cortinas. Trasera en z = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mente_cenefa', { mundo: 'comun', desc: 'Cenefa de teatro de `ancho` m con galón dorado y borlas; origen en el borde inferior, centrada. Trasera en z = 0.', op: { ancho: 18, alto: 0.8, color: '#7e1530', oro: '#f2c230' } }, (o) => {
  const p = new Pieza('mente_cenefa');
  p.caja({ tam: [o.ancho, o.alto, 0.3], en: [0, 0, 0.15], color: o.color });
  p.caja({ tam: [o.ancho, 0.1, 0.34], en: [0, o.alto - 0.1, 0.16], color: o.oro });
  p.caja({ tam: [o.ancho, 0.07, 0.34], en: [0, 0.02, 0.16], color: o.oro });
  const n = Math.round(o.ancho / 0.9);
  for (let i = 0; i < n; i++) {
    const x = -o.ancho / 2 + 0.45 + i * ((o.ancho - 0.9) / (n - 1));
    p.cilindro({ radio: 0.02, alto: 0.2, en: [x, -0.18, 0.34], lados: 5, color: o.oro, tinta: false });
    p.cilindro({ radio: 0.12, radio2: 0.02, alto: 0.3, en: [x, -0.48, 0.34], lados: 8, color: o.oro });
  }
  return p.fin();
});
