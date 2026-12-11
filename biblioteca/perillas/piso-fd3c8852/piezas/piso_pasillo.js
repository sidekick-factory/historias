// Rellano oscuro al otro lado de la puerta del piso: se ve cuando la puerta se abre.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_pasillo', {
  mundo: 'comun',
  desc: 'Trozo de rellano de escalera (1,4 m de ancho, 2 m de fondo, 2,5 m de alto) para poner detrás de una puerta: la entrada es +Z, el fondo está en z = −2. Con felpudo y una bombilla desnuda que emite.',
  op: { color: '#4b5aa8', suelo: '#2f3568' },
}, (o) => {
  const p = new Pieza('piso_pasillo', { tinta: 'edificio' });
  p.plano({ tam: [1.4, 2.5], en: [0, 1.25, -2], color: o.color, dobleCara: true });
  for (const sx of [-1, 1]) p.plano({ tam: [2, 2.5], en: [sx * 0.7, 1.25, -1], gira: [0, sx * -90, 0], color: o.color, dobleCara: true });
  p.plano({ tam: [1.4, 2], en: [0, 0.01, -1], suelo: true, color: o.suelo, dobleCara: true });
  p.plano({ tam: [1.4, 2], en: [0, 2.5, -1], suelo: true, color: '#2a2f5e', dobleCara: true });
  p.caja({ tam: [0.7, 0.02, 0.45], en: [0, 0.01, -0.35], color: '#c0392b' });
  p.caja({ tam: [1.3, 0.1, 0.02], en: [0, 0, -1.98], color: '#d9d4ec' });
  p.cilindro({ radio: 0.012, alto: 0.3, en: [0, 2.2, -1.1], lados: 6, color: '#222' });
  p.esfera({ radio: 0.06, en: [0, 2.16, -1.1], emite: '#ffe6a8', fuerza: 3, tinta: false });
  return p.fin();
});
