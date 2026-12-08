// Vigas metálicas de techo de nave, con un tubo de aire comprimido y canaletas, para que el techo no quede liso.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mecanico_techo', {
  mundo: 'comun',
  desc: 'Vigas de techo de taller: `n` vigas en I a lo largo de X (de `largo` m) repartidas en Z entre `desde` y `hasta`, colgando del techo en y = `alto`; más un tubo de aire amarillo y una canaleta gris. El origen es el centro del techo en el suelo.',
  op: { largo: 9, alto: 3.8, n: 4, desde: -3.4, hasta: 3.2, color: '#ff7a1a', tubo: '#ffc21a' },
}, (o) => {
  const p = new Pieza('mecanico_techo');
  const H = o.alto;
  for (let i = 0; i < o.n; i++) {
    const z = o.desde + (o.hasta - o.desde) * (o.n === 1 ? 0 : i / (o.n - 1));
    p.caja({ tam: [o.largo, 0.04, 0.2], en: [0, H - 0.04, z], color: o.color });
    p.caja({ tam: [o.largo, 0.24, 0.05], en: [0, H - 0.26, z], color: o.color, funde: true });
    p.caja({ tam: [o.largo, 0.04, 0.2], en: [0, H - 0.3, z], color: o.color, funde: true });
  }
  p.cilindro({ radio: 0.04, alto: 8, centro: true, gira: [90, 0, 0], en: [o.largo / 2 - 0.5, H - 0.45, -0.2], color: o.tubo, lados: 8 });
  p.caja({ tam: [0.14, 0.08, 8], en: [-o.largo / 2 + 0.6, H - 0.4, -0.2], color: '#8e98aa' });
  return p.fin();
});
