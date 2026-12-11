// Barra LED de techo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('redaccion_luz_techo', {
  mundo: 'comun',
  desc: 'Barra LED colgante de `largo` m a lo largo de X (el origen es el punto del techo; cuelga `cae` m), emite luz fría.',
  op: { largo: 3, cae: 0.4, color: '#cfe6ff', luz: false },
}, (o) => {
  const p = new Pieza('redaccion_luz_techo');
  for (const sx of [-1, 1]) p.cilindro({ radio: 0.008, alto: o.cae, en: [sx * (o.largo / 2 - 0.2), -o.cae, 0], lados: 5, color: '#2f3340', sombra: false });
  p.caja({ tam: [o.largo, 0.06, 0.12], en: [0, -o.cae - 0.06, 0], color: '#e9ebf0', sombra: false });
  p.caja({ tam: [o.largo - 0.1, 0.01, 0.08], en: [0, -o.cae - 0.065, 0], color: o.color, emite: o.color, fuerza: 1.6, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, -o.cae - 0.3, 0], color: o.color, fuerza: 1.0, alcance: 5 });
  return p.fin();
});
