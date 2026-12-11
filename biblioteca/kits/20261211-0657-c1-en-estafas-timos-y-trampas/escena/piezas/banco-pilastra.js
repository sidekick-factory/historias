// Pilastra de mármol de suelo a cornisa (0,34 m de ancho, 3,0 m de alto) con basa y capitel dorado, para adosar a un tabique.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('banco_pilastra', {
  mundo: 'comun',
  desc: 'Pilastra de mármol de 3 m con basa y capitel dorado; la espalda en z = 0, sale 0,2 m hacia +Z.',
  op: { alto: 3.0, color: '#efe4cd' },
}, (o) => {
  const p = new Pieza('banco_pilastra', { tinta: 'edificio' });
  p.caja({ tam: [0.5, 0.18, 0.28], en: [0, 0, 0.1], color: '#c9b78e' });
  p.caja({ tam: [0.34, o.alto - 0.5, 0.2], en: [0, 0.18, 0.1], textura: tex.marmol({ color: o.color, metros: 2 }) });
  p.caja({ tam: [0.5, 0.2, 0.3], en: [0, o.alto - 0.32, 0.1], color: '#c9962f' });
  return p.fin();
});
