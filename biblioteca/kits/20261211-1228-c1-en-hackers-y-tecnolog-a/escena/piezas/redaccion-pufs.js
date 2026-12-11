// Puf (sillón de saco).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('redaccion_puf', {
  mundo: 'comun',
  desc: 'Puf de 0,8 m de ancho y 0,55 de alto, de color vivo, con un cojín caído.',
  op: { color: '#7b4ccf' },
}, (o) => {
  const p = new Pieza('redaccion_puf');
  p.esfera({ radio: 0.4, achata: 0.7, en: [0, 0.28, 0], color: o.color });
  p.esfera({ radio: 0.14, achata: 0.7, en: [0.12, 0.62, 0.05], color: '#ffd84a' });
  return p.fin();
});
